"""add plugin price

Revision ID: 5f266a25695a
Revises: e7193bd48bfa
Create Date: 2026-12-13 00:00:00.000000

"""

from collections.abc import Sequence

import sqlalchemy as sa
from alembic import op

# revision identifiers, used by Alembic.
revision: str = "5f266a25695a"
down_revision: str | Sequence[str] | None = "e7193bd48bfa"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    """Upgrade schema."""
    op.add_column("plugins", sa.Column("price", sa.Text(), nullable=True))


def downgrade() -> None:
    """Downgrade schema."""
    op.drop_column("plugins", "price")
