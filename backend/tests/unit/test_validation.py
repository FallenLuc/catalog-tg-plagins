import json

from fastapi.responses import JSONResponse

from catalog_api.schemas import PluginWrite
from catalog_api.validation import (
    check_files_used_once,
    detect_image_extension,
    parse_payload,
)


class TestParsePayload:
    def test_valid_payload_returns_plugin_write(self):
        data = {
            "name": "Плагин",
            "description": "Описание",
            "external_url": None,
            "price": "990 ₽",
            "tag_ids": [1],
            "images": [],
        }
        result = parse_payload(json.dumps(data, ensure_ascii=False))
        assert isinstance(result, PluginWrite)
        assert result.name == "Плагин"

    def test_invalid_json_returns_422(self):
        result = parse_payload("{not json")
        assert isinstance(result, JSONResponse)
        assert result.status_code == 422

    def test_missing_required_field_returns_422(self):
        result = parse_payload(json.dumps({"name": "Плагин"}))
        assert isinstance(result, JSONResponse)
        assert result.status_code == 422


class TestDetectImageExtension:
    def test_detects_jpeg(self):
        import io

        from PIL import Image

        buf = io.BytesIO()
        Image.new("RGB", (4, 4)).save(buf, format="JPEG")
        assert detect_image_extension(buf.getvalue()) == ".jpg"

    def test_detects_png(self):
        import io

        from PIL import Image

        buf = io.BytesIO()
        Image.new("RGB", (4, 4)).save(buf, format="PNG")
        assert detect_image_extension(buf.getvalue()) == ".png"

    def test_detects_webp(self):
        import io

        from PIL import Image

        buf = io.BytesIO()
        Image.new("RGB", (4, 4)).save(buf, format="WEBP")
        assert detect_image_extension(buf.getvalue()) == ".webp"

    def test_rejects_garbage_bytes(self):
        assert detect_image_extension(b"definitely not an image") is None


class TestCheckFilesUsedOnce:
    def test_accepts_contiguous_usage(self):
        assert check_files_used_once([0, 1, 2], 3) is None

    def test_accepts_unordered_usage(self):
        assert check_files_used_once([2, 0, 1], 3) is None

    def test_rejects_skipped_file(self):
        assert check_files_used_once([0, 2], 3) is not None

    def test_rejects_duplicated_file(self):
        assert check_files_used_once([0, 0, 1], 3) is not None
