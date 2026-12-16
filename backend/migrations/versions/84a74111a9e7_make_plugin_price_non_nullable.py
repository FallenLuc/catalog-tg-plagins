"""make plugin price non-nullable

Revision ID: 84a74111a9e7
Revises: cc12a2d9a4cc
Create Date: 2026-12-17 00:08:03.713896

"""

from collections.abc import Sequence

import sqlalchemy as sa
from alembic import op

# revision identifiers, used by Alembic.
revision: str = "84a74111a9e7"
down_revision: str | Sequence[str] | None = "cc12a2d9a4cc"
branch_labels: str | Sequence[str] | None = None
depends_on: str | Sequence[str] | None = None


def upgrade() -> None:
    """Upgrade schema."""
    op.execute("UPDATE plugins SET price = 'Бесплатно' WHERE price IS NULL")
    op.alter_column("plugins", "price", existing_type=sa.Text(), nullable=False)


def downgrade() -> None:
    """Downgrade schema."""
    op.alter_column("plugins", "price", existing_type=sa.Text(), nullable=True)
