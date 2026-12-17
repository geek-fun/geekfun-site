"""Run after generate-sqlite-sales.mjs or after changing any sample query or export."""
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

root = Path(__file__).resolve().parents[1] / "docs" / "public" / "examples"
files = (
    "sales.sqlite", "broken-join.sql", "order-10001.sql", "reconcile-orders.sql",
    "sqlite-sales.sql", "sqlite-product-mix.sql", "return-cases.sql",
    "warehouse-events.jsonl", "warehouse-receipts.js", "macos-launch.csv",
    "sqlkit-november.csv", "dbeaver-november.csv", "dbeaver-fetched.csv", "check-close.py",
)
with ZipFile(root / "november-close.zip", "w") as bundle:
    for name in files:
        bundle.writestr(ZipInfo(name), (root / name).read_bytes(), compress_type=ZIP_DEFLATED)
