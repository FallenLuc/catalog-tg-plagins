from __future__ import annotations

from datetime import datetime

from sqlalchemy import (
    CheckConstraint,
    Column,
    DateTime,
    ForeignKey,
    Index,
    Integer,
    String,
    Table,
    Text,
    UniqueConstraint,
    func,
)
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column, relationship


class Base(DeclarativeBase):
    pass


plugin_tags = Table(
    "plugin_tags",
    Base.metadata,
    Column("plugin_id", ForeignKey("plugins.id", ondelete="CASCADE"), primary_key=True),
    Column("tag_id", ForeignKey("tags.id", ondelete="CASCADE"), primary_key=True),
    Index("ix_plugin_tags_tag_id", "tag_id"),
)


class Plugin(Base):
    __tablename__ = "plugins"
    __table_args__ = (CheckConstraint("btrim(name) <> ''", name="ck_plugins_name_not_blank"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    name: Mapped[str] = mapped_column(Text)
    description: Mapped[str] = mapped_column(Text)
    external_url: Mapped[str | None] = mapped_column(Text)
    price: Mapped[str | None] = mapped_column(Text)

    tags: Mapped[list[Tag]] = relationship(secondary=plugin_tags, order_by="Tag.text")
    images: Mapped[list[PluginImage]] = relationship(
        back_populates="plugin",
        order_by="PluginImage.position",
        cascade="all, delete-orphan",
        passive_deletes=True,
    )


class Tag(Base):
    __tablename__ = "tags"
    __table_args__ = (CheckConstraint("btrim(text) <> ''", name="ck_tags_text_not_blank"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    text: Mapped[str] = mapped_column(Text)
    telegram_channel_id: Mapped[str | None] = mapped_column(Text)


Index("uq_tags_normalized_text", func.lower(func.btrim(Tag.text)), unique=True)


class PluginImage(Base):
    __tablename__ = "plugin_images"
    __table_args__ = (
        CheckConstraint("position >= 0", name="ck_plugin_images_position_nonnegative"),
        UniqueConstraint("plugin_id", "position", name="uq_plugin_images_position"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    plugin_id: Mapped[int] = mapped_column(ForeignKey("plugins.id", ondelete="CASCADE"))
    storage_key: Mapped[str] = mapped_column(Text)
    position: Mapped[int] = mapped_column(Integer)

    plugin: Mapped[Plugin] = relationship(back_populates="images")


class User(Base):
    __tablename__ = "users"
    __table_args__ = (
        CheckConstraint("btrim(username) <> ''", name="ck_users_username_not_blank"),
        CheckConstraint("role = 'admin'", name="ck_users_role"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    username: Mapped[str] = mapped_column(Text, unique=True)
    password_hash: Mapped[str] = mapped_column(Text)
    role: Mapped[str] = mapped_column(Text)


class AuthSession(Base):
    __tablename__ = "auth_sessions"
    __table_args__ = (CheckConstraint("expires_at > created_at", name="ck_auth_sessions_expiry"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id", ondelete="CASCADE"), index=True)
    token_hash: Mapped[str] = mapped_column(String(64), unique=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True))
    expires_at: Mapped[datetime] = mapped_column(DateTime(timezone=True))
