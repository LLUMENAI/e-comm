import json
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PRODUCTS_DIR = ROOT / "products"
OUT_FILE = ROOT / "data" / "catalog.json"

REQUIRED_KEYS = {"id", "name", "price", "currency", "category", "stock", "description"}


def main() -> None:
    products = []
    for path in sorted(PRODUCTS_DIR.glob("*.json")):
        item = json.loads(path.read_text(encoding="utf-8"))
        missing = REQUIRED_KEYS - item.keys()
        if missing:
            raise ValueError(f"{path.name} is missing keys: {sorted(missing)}")
        products.append(item)

    payload = {
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "total_items": len(products),
        "in_stock_items": sum(1 for p in products if p["stock"] > 0),
        "products": products,
    }

    OUT_FILE.parent.mkdir(parents=True, exist_ok=True)
    OUT_FILE.write_text(json.dumps(payload, indent=2), encoding="utf-8")
    print(f"Built {OUT_FILE} with {len(products)} products.")


if __name__ == "__main__":
    main()
