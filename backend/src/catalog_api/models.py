from __future__ import annotations

from sqlalchemy import (
    CheckConstraint,
    Column,
    ForeignKey,
    Index,
    Integer,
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
