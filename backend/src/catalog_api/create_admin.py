from getpass import getpass

from sqlalchemy import select
from sqlalchemy.orm import Session

from catalog_api.db import get_engine
from catalog_api.models import User
from catalog_api.passwords import hash_password


def main() -> None:
    username = input("Логин администратора: ").strip()
    if not username:
        raise SystemExit("Логин не может быть пустым.")

    password = getpass("Пароль (не менее 8 символов): ")
    if len(password) < 8:
        raise SystemExit("Пароль слишком короткий. Аккаунт не создан.")
    if password != getpass("Повтори пароль: "):
        raise SystemExit("Пароли не совпали. Аккаунт не создан.")

    password_hash = hash_password(password)

    with Session(get_engine()) as db, db.begin():
        existing_admin = db.scalar(select(User.id).where(User.role == "admin").limit(1))
        if existing_admin is not None:
            raise SystemExit("Администратор уже существует. Ничего не изменено.")

        db.add(User(username=username, password_hash=password_hash, role="admin"))

    print(f"Администратор {username} создан.")


if __name__ == "__main__":
    main()
