import pytest
from pydantic import ValidationError

from catalog_api.schemas import ImageRef, PluginWrite, TagCreate, TagUpdate

# --- TagCreate / TagUpdate -------------------------------------------------


class TestTagCreate:
    def test_normalizes_text(self):
        tag = TagCreate(text="  Звук  ")
        assert tag.text == "Звук"

    def test_empty_text_is_rejected(self):
        with pytest.raises(ValidationError):
            TagCreate(text="   ")

    def test_channel_id_defaults_to_none(self):
        assert TagCreate(text="Звук").telegram_channel_id is None

    def test_channel_id_accepts_numeric_string(self):
        tag = TagCreate(text="Звук", telegram_channel_id="-1001234567890")
        assert tag.telegram_channel_id == "-1001234567890"

    def test_channel_id_strips_whitespace(self):
        assert TagCreate(text="Звук", telegram_channel_id=" 42 ").telegram_channel_id == "42"

    def test_channel_id_rejects_non_numeric(self):
        with pytest.raises(ValidationError):
            TagCreate(text="Звук", telegram_channel_id="@channel")

    def test_channel_id_rejects_url(self):
        with pytest.raises(ValidationError):
            TagCreate(text="Звук", telegram_channel_id="https://t.me/channel")


class TestTagUpdate:
    def test_normalizes_text(self):
        assert TagUpdate(text=" Титры ", telegram_channel_id=None).text == "Титры"

    def test_empty_text_is_rejected(self):
        with pytest.raises(ValidationError):
            TagUpdate(text="", telegram_channel_id=None)


# --- PluginWrite -----------------------------------------------------------


class TestPluginWrite:
    def test_normalizes_name(self):
        plugin = PluginWrite(
            name="  Плагин  ",
            description="",
            external_url=None,
            price="990 ₽",
            tag_ids=[],
            images=[],
        )
        assert plugin.name == "Плагин"

    def test_empty_name_is_rejected(self):
        with pytest.raises(ValidationError):
            PluginWrite(
                name=" ", description="", external_url=None, price="x", tag_ids=[], images=[]
            )

    def test_external_url_accepts_http_and_https(self):
        for url in ("https://example.org/a", "http://example.org"):
            plugin = PluginWrite(
                name="a", description="", external_url=url, price="x", tag_ids=[], images=[]
            )
            assert plugin.external_url == url

    def test_external_url_none_or_blank_becomes_none(self):
        for value in (None, "", "   "):
            plugin = PluginWrite(
                name="a", description="", external_url=value, price="x", tag_ids=[], images=[]
            )
            assert plugin.external_url is None

    def test_external_url_rejects_non_http_scheme(self):
        with pytest.raises(ValidationError):
            PluginWrite(
                name="a",
                description="",
                external_url="ftp://example.org",
                price="x",
                tag_ids=[],
                images=[],
            )

    def test_external_url_rejects_missing_host(self):
        with pytest.raises(ValidationError):
            PluginWrite(
                name="a", description="", external_url="https://", price="x", tag_ids=[], images=[]
            )

    def test_price_is_required(self):
        with pytest.raises(ValidationError):
            PluginWrite(
                name="a", description="", external_url=None, price="  ", tag_ids=[], images=[]
            )

    def test_price_is_normalized(self):
        plugin = PluginWrite(
            name="a", description="", external_url=None, price=" 0 ₽ ", tag_ids=[], images=[]
        )
        assert plugin.price == "0 ₽"

    def test_duplicate_tag_ids_are_rejected(self):
        with pytest.raises(ValidationError):
            PluginWrite(
                name="a", description="", external_url=None, price="x", tag_ids=[1, 2, 1], images=[]
            )

    def test_non_positive_tag_ids_are_rejected(self):
        with pytest.raises(ValidationError):
            PluginWrite(
                name="a", description="", external_url=None, price="x", tag_ids=[0], images=[]
            )


# --- ImageRef --------------------------------------------------------------


class TestImageRef:
    def test_accepts_id_only(self):
        assert ImageRef(id=3).file_index is None

    def test_accepts_file_index_only(self):
        assert ImageRef(file_index=0).id is None

    def test_rejects_neither_field(self):
        with pytest.raises(ValidationError):
            ImageRef()

    def test_rejects_both_fields(self):
        with pytest.raises(ValidationError):
            ImageRef(id=3, file_index=0)
