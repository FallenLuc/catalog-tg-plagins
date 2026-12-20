from catalog_api.helpers import to_plugin_read
from catalog_api.models import Plugin, PluginImage, Tag


def test_to_plugin_read_maps_all_fields():
    plugin = Plugin(
        id=1,
        name="Плагин",
        description="Описание",
        external_url="https://example.org",
        price="990 ₽",
        tags=[Tag(id=2, text="Звук"), Tag(id=3, text="Титры")],
        images=[
            PluginImage(id=10, storage_key="uploads/one.png", position=0),
            PluginImage(id=11, storage_key="uploads/two.png", position=1),
        ],
    )

    read = to_plugin_read(plugin)

    assert read.id == 1
    assert read.name == "Плагин"
    assert read.description == "Описание"
    assert read.external_url == "https://example.org"
    assert read.price == "990 ₽"
    assert [tag.text for tag in read.tags] == ["Звук", "Титры"]
    assert [image.url for image in read.images] == [
        "/media/uploads/one.png",
        "/media/uploads/two.png",
    ]


def test_to_plugin_read_quotes_url_path():
    plugin = Plugin(
        id=1,
        name="Плагин",
        description="",
        external_url=None,
        price="x",
        tags=[],
        images=[PluginImage(id=1, storage_key="uploads/мой скрин.png", position=0)],
    )

    read = to_plugin_read(plugin)

    assert (
        read.images[0].url
        == "/media/uploads/%D0%BC%D0%BE%D0%B9%20%D1%81%D0%BA%D1%80%D0%B8%D0%BD.png"
    )


def test_to_plugin_read_handles_empty_relations():
    plugin = Plugin(
        id=1, name="Плагин", description="", external_url=None, price="x", tags=[], images=[]
    )

    read = to_plugin_read(plugin)

    assert read.tags == []
    assert read.images == []
