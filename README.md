# Каталог плагинов

Публичный каталог для демонстрации плагинов клиентам. У каждого плагина — постоянная ссылка на карточку с описанием и скриншотами. Для просмотра не нужна учётная запись.

**Статус:** проектирование MVP. Стек и контракт API зафиксированы в документации.

## Возможности MVP

- **Для клиента:** поиск по названию и описанию, фильтр по тегу и просмотр галереи скриншотов.
- **Для администратора:** создание, редактирование и удаление плагинов, управление тегами, загрузка скриншотов и изменение их порядка перетаскиванием.

Рассылки в Telegram не входят в первую версию.

## Стек

| Часть проекта | Основные технологии |
| --- | --- |
| Фронтенд | React, TypeScript, Ant Design, TanStack Query, React Hook Form, Webpack |
| Бэкенд | Python, FastAPI, Pydantic, SQLAlchemy |
| Хранение | PostgreSQL, миграции Alembic; файлы изображений — на отдельном томе |

## Git-хуки (pre-commit)

Перед каждым коммитом автоматически запускаются проверки через [pre-commit](https://pre-commit.com):

- **backend (Python):** `ruff format` + `ruff check --fix`
- **frontend (TypeScript/React):** `lint-staged` (Prettier + ESLint + Stylelint)

### Установка (один раз)

```sh
cd backend
uv sync                      # ставит зависимости, включая ruff и pre-commit
uv run pre-commit install    # устанавливает git-хук
```

После этого хук срабатывает при каждом `git commit` — в том числе из IDE.

Запустить все проверки вручную:

```sh
cd backend && uv run pre-commit run --all-files
```

## Тесты

Бэкенд покрыт unit- и интеграционными тестами (`pytest`):

- `tests/unit/` — быстрые тесты чистой логики (схемы, валидация, настройки, пароли), без БД;
- `tests/integration/` — тесты HTTP-API на настоящей PostgreSQL (база `catalog_test`).

Интеграционным тестам нужна PostgreSQL — поднимите её одной командой. Тестовую
базу `catalog_test` `conftest.py` создаёт сам.

```sh
cd backend
uv run poe db_up            # поднять PostgreSQL в Docker (нужно для интеграционных)
uv run poe test             # всё сразу: unit + интеграционные + покрытие (порог 85%)
uv run poe test_unit        # только unit (без БД)
uv run poe test_integration # только интеграционные
uv run poe db_down          # остановить PostgreSQL
```

## Документация

[Контракт API и примеры JSON](docs/api.md) · [Архитектура фронтенда](docs/frontend.md) · [Архитектура бэкенда](docs/backend.md)

## Storybook и Chromatic

UI-кит компонентов живёт в Storybook, а визуальные регрессии и ревью — в Chromatic:

[![Storybook](https://img.shields.io/badge/Storybook-master-FF4785?style=for-the-badge&logo=storybook&logoColor=white)](https://master--6b25b2aed36f31e5be2961c3.chromatic.com)
[![Chromatic](https://img.shields.io/badge/Chromatic-master-FC521F?style=for-the-badge&logo=chromatic&logoColor=white)](https://www.chromatic.com/library?appId=6b25b2aed36f31e5be2961c3&branch=master)

## Запуск в Docker

Образ собирается из корня репозитория: фронтенд компилируется внутри контейнера,
а FastAPI отдаёт собранную статику, API и изображения с одного адреса.

```sh
# из корня репозитория
docker build -t catalog-plugins .

# запустить контейнер на http://localhost:8082
docker run --rm --name catalog-plugins -p 8082:8082 catalog-plugins

# остановить контейнер (Ctrl+C в том же терминале) или из другого:
docker stop catalog-plugins
```

Приложение доступно по адресу <http://localhost:8082>. Для локальной разработки
Docker не обязателен: Uvicorn запускается как обычно (`cd backend && uv run uvicorn
catalog_api.main:app --reload --port 8082`), а Webpack Dev Server проксирует `/api`
и `/media` на бэкенд.