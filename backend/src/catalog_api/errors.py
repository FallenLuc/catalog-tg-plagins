from collections.abc import Mapping, Sequence
from typing import Any


def error_body(code: str, message: str, fields: dict[str, str] | None = None) -> dict[str, object]:
    return {
        "error": {
            "code": code,
            "message": message,
            "fields": fields or {},
        }
    }


def validation_fields(errors: Sequence[Mapping[str, Any]]) -> dict[str, str]:
    fields: dict[str, str] = {}

    for err in errors:
        loc = [str(part) for part in err.get("loc", []) if part not in ("body", "query", "path")]
        key = ".".join(loc) or "request"
        msg = str(err.get("msg", "Некорректное значение"))
        if msg.startswith("Value error, "):
            msg = msg.removeprefix("Value error, ")
        fields[key] = msg

    return fields


class AccessError(Exception):
    def __init__(self, status_code: int, code: str, message: str) -> None:
        super().__init__(message)
        self.status_code = status_code
        self.code = code
        self.message = message
