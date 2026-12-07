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

## Документация

[Контракт API и примеры JSON](docs/api.md) · [Архитектура фронтенда](docs/frontend.md) · [Архитектура бэкенда](docs/backend.md)

## Запуск в Docker

Образ собирается из корня репозитория: фронтенд компилируется внутри контейнера,
а FastAPI отдаёт собранную статику, API и изображения с одного адреса.

```sh
# из корня репозитория
docker build -t catalog-plugins .

# запустить контейнер на http://localhost:8000
docker run --rm --name catalog-plugins -p 8000:8000 catalog-plugins

# остановить контейнер (Ctrl+C в том же терминале) или из другого:
docker stop catalog-plugins
```

Приложение доступно по адресу <http://localhost:8000>. Для локальной разработки
Docker не обязателен: Uvicorn запускается как обычно (`cd backend && uv run uvicorn
catalog_api.main:app --reload --port 8000`), а Webpack Dev Server проксирует `/api`
и `/media` на бэкенд.