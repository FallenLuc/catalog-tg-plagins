def error_body(code: str, message: str, fields: dict[str, str] | None = None) -> dict[str, object]:
    return {
        "error": {
            "code": code,
            "message": message,
            "fields": fields or {},
        }
    }
