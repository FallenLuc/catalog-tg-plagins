def error_body(code: str, message: str, fields: dict[str, str] | None = None) -> dict[str, object]:
    return {
        "error": {
            "code": code,
            "message": message,
            "fields": fields or {},
        }
    }


class AccessError(Exception):
    def __init__(self, status_code: int, code: str, message: str) -> None:
        super().__init__(message)
        self.status_code = status_code
        self.code = code
        self.message = message
