from sqlalchemy import select
from sqlalchemy.orm import Session

from catalog_api.db import get_engine
from catalog_api.models import Plugin, PluginImage, Tag

FCP = "Final Cut Pro"
RESOLVE = "DaVinci Resolve"
PREMIERE = "Adobe Premiere Pro"

# Название, описание, редактор, категория, цена.
DEMO_PLUGINS = [
    (
        "Film Grain 35",
        "Добавляет плёночное зерно поверх изображения. Размер зерна и его "
        "интенсивность можно настроить отдельно для теней и светлых участков.",
        FCP,
        "Плёнка",
        "990 ₽",
    ),
    (
        "Magnetic Whip",
        "Набор быстрых переходов со смазом движения. Направление смаза "
        "можно подобрать под движение камеры в соседних планах.",
        FCP,
        "Переходы",
        "1 490 ₽",
    ),
    (
        "Interview Lower Thirds",
        "Комплект нижних третей для интервью: имя, должность и короткая подпись. "
        "Длина плашки подстраивается под текст.",
        FCP,
        "Титры",
        "790 ₽",
    ),
    (
        "Split Screen Studio",
        "Раскладки для двух, трёх и четырёх кадров с настройкой полей. "
        "Подходит для сравнений и одновременного показа нескольких камер.",
        FCP,
        "Композиция",
        "1 990 ₽",
    ),
    (
        "Soft Halation",
        "Имитирует мягкий красноватый ореол вокруг ярких источников света. "
        "Порог позволяет оставить эффект только на фонарях и бликах.",
        FCP,
        "Плёнка",
        "990 ₽",
    ),
    (
        "Cutout Callouts",
        "Анимированные выноски со стрелкой и подписью для обзоров техники и обучающих роликов.",
        FCP,
        "Инфографика",
        "690 ₽",
    ),
    (
        "Room Tone Loop",
        "Собирает фоновый шум помещения в плавную петлю, чтобы заполнить "
        "тишину между репликами после монтажа интервью.",
        FCP,
        "Звук",
        "590 ₽",
    ),
    (
        "Film Grain 35",
        "Версия плёночного зерна для цветовой обработки в Resolve. "
        "Позволяет отдельно подобрать зернистость для ночных и дневных сцен.",
        RESOLVE,
        "Плёнка",
        "1 490 ₽",
    ),
    (
        "Skin Tone Monitor",
        "Выделяет диапазон оттенков кожи, чтобы колорист мог сравнить лицо "
        "в соседних планах при разном освещении.",
        RESOLVE,
        "Цветокоррекция",
        "Бесплатно",
    ),
    (
        "Highlight Bloom",
        "Создаёт мягкое свечение в светах. Порог и радиус помогают отделить "
        "блики на металле от общего освещения кадра.",
        RESOLVE,
        "Свечение",
        "990 ₽",
    ),
    (
        "Fusion Map Route",
        "Шаблон Fusion для анимации маршрута на карте: линия движения, "
        "остановки и подписи городов.",
        RESOLVE,
        "Инфографика",
        "2 490 ₽",
    ),
    (
        "Luma Dissolves",
        "Переходы по яркости: новый план проявляется сначала в светлых "
        "или тёмных участках исходного кадра.",
        RESOLVE,
        "Переходы",
        "1 190 ₽",
    ),
    (
        "Letterpress Titles",
        "Титры для Fusion с фактурой печатной краски, лёгким смещением "
        "слоёв и регулируемой скоростью появления.",
        RESOLVE,
        "Титры",
        "1 290 ₽",
    ),
    (
        "Dialogue Presence",
        "Набор настроек для Fairlight: выравнивает громкость реплик "
        "и смягчает резкие свистящие согласные в записи голоса.",
        RESOLVE,
        "Звук",
        "1 490 ₽",
    ),
    (
        "Editorial Lower Thirds",
        "Набор MOGRT-плашек для репортажей. Имя спикера, цвет акцента "
        "и подпись редактируются прямо в Premiere Pro.",
        PREMIERE,
        "Титры",
        "890 ₽",
    ),
    (
        "Match Cut Frames",
        "Накладывает направляющие для совмещения объектов между планами. "
        "Помогает собрать склейку по форме, положению лица или линии горизонта.",
        PREMIERE,
        "Композиция",
        "1 990 ₽",
    ),
    (
        "Analog Light Leaks",
        "Имитирует засветку плёнки с края кадра. Направление и длительность "
        "можно подогнать под склейку или музыкальный акцент.",
        PREMIERE,
        "Плёнка",
        "890 ₽",
    ),
    (
        "Handheld Transitions",
        "Переходы с коротким движением ручной камеры: толчок, наклон "
        "и поворот с настраиваемой амплитудой.",
        PREMIERE,
        "Переходы",
        "1 190 ₽",
    ),
    (
        "Product Callouts",
        "Графические указатели для предметной съёмки: размер, цена "
        "и обозначение детали с анимированной линией.",
        PREMIERE,
        "Инфографика",
        "690 ₽",
    ),
    (
        "Night Neon Glow",
        "Подсвечивает яркие цветные вывески в ночных сценах. Диапазон оттенков "
        "можно сузить, чтобы не добавлять свечение на лица.",
        PREMIERE,
        "Свечение",
        "990 ₽",
    ),
    (
        "Podcast Voice Leveler",
        "Выравнивает уровень голосов ведущего и гостя, записанных на разные "
        "микрофоны, сохраняя естественные паузы разговора.",
        PREMIERE,
        "Звук",
        "1 490 ₽",
    ),
]

# Порядок файлов в кортеже определяет порядок просмотра в карточке.
# Ключ включает редактор: одинаковые названия плагинов не смешивают галереи.
DEMO_GALLERIES = {
    (FCP, "Film Grain 35"): (
        "demo/fcp/film-grain-35/before.webp",
        "demo/fcp/film-grain-35/after.webp",
        "demo/fcp/film-grain-35/controls.webp",
    ),
    (RESOLVE, "Fusion Map Route"): (
        "demo/resolve/fusion-map-route/map.webp",
        "demo/resolve/fusion-map-route/nodes.webp",
    ),
    (PREMIERE, "Editorial Lower Thirds"): (
        "demo/premiere/editorial-lower-thirds/title.webp",
        "demo/premiere/editorial-lower-thirds/controls.webp",
    ),
}


def seed_demo() -> None:
    with Session(get_engine()) as session, session.begin():
        has_plugins = session.scalar(select(Plugin.id).limit(1)) is not None
        has_tags = session.scalar(select(Tag.id).limit(1)) is not None

        if has_plugins or has_tags:
            print("Каталог не пуст. Ничего не изменено.")
            return

        tags_by_text: dict[str, Tag] = {}

        for name, description, editor, category, price in DEMO_PLUGINS:
            for text in (editor, category):
                if text not in tags_by_text:
                    tags_by_text[text] = Tag(text=text)

            image_keys = DEMO_GALLERIES.get((editor, name), ())
            plugin = Plugin(
                name=name,
                description=description,
                price=price,
                tags=[tags_by_text[editor], tags_by_text[category]],
                images=[
                    PluginImage(storage_key=key, position=position)
                    for position, key in enumerate(image_keys)
                ],
            )
            session.add(plugin)

    print(f"Демокаталог создан: {len(DEMO_PLUGINS)} плагин, {len(tags_by_text)} тегов.")


if __name__ == "__main__":
    seed_demo()
