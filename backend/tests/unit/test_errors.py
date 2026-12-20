from catalog_api.errors import error_body, validation_fields


class TestErrorBody:
    def test_builds_body_with_empty_fields_by_default(self):
        assert error_body("code", "message") == {
            "error": {"code": "code", "message": "message", "fields": {}}
        }

    def test_builds_body_with_fields(self):
        assert error_body("code", "message", {"a": "b"}) == {
            "error": {"code": "code", "message": "message", "fields": {"a": "b"}}
        }


class TestValidationFields:
    def test_joins_location_parts_and_filters_meta(self):
        errors = [
            {"loc": ("body", "tag_ids"), "msg": "Value error, bad"},
            {"loc": ("query", "page"), "msg": "must be positive"},
        ]
        assert validation_fields(errors) == {"tag_ids": "bad", "page": "must be positive"}

    def test_strips_value_error_prefix(self):
        assert validation_fields([{"loc": ("name",), "msg": "Value error, empty"}]) == {
            "name": "empty"
        }

    def test_falls_back_to_request_key(self):
        assert validation_fields([{"loc": (), "msg": "boom"}]) == {"request": "boom"}

    def test_uses_default_message_when_missing(self):
        assert validation_fields([{"loc": ("x",)}]) == {"x": "Некорректное значение"}
