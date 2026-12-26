import json
import sys
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PRODUCTS_DIR = ROOT / "products"
OUT_FILE = ROOT / "data" / "catalog.json"

REQUIRED_KEYS = {"id", "name", "price", "category", "stock", "description"}


def load_product_file(path: Path) -> list[dict]:
    """Read a JSON file containing either a single product dict or a list of products."""
    raw = json.loads(path.read_text(encoding="utf-8"))
    if isinstance(raw, dict):
        return [raw]
    if isinstance(raw, list):
        return raw
    raise ValueError(f"{path.name}: expected a JSON object or array, got {type(raw).__name__}")


def validate_product(product: dict, source: Path, seen_ids: set[str]) -> dict:
    """Validate required fields, normalize defaults, and ensure unique IDs."""
    if not isinstance(product, dict):
        raise ValueError(f"{source.name}: each product must be a JSON object")

    missing = REQUIRED_KEYS - product.keys()
    if missing:
        raise ValueError(f"{source.name}: missing required keys: {sorted(missing)}")

    product_id = str(product["id"]).strip()
    if not product_id:
        raise ValueError(f"{source.name}: 'id' cannot be empty")
    if product_id in seen_ids:
        raise ValueError(f"{source.name}: duplicate product id '{product_id}'")
    seen_ids.add(product_id)

    # Normalize numeric and optional fields
    product["id"] = product_id
    product["price"] = float(product["price"]) if "." in str(product["price"]) else int(product["price"])
    product["stock"] = int(product["stock"])
    product.setdefault("currency", "INR")
    product.setdefault("badge", "")
    product.setdefault("accent", "#38bdf8")

    return product


def main() -> None:
    if not PRODUCTS_DIR.exists():
        print(f"Error: products directory not found at {PRODUCTS_DIR}", file=sys.stderr)
        sys.exit(1)

    products: list[dict] = []
    seen_ids: set[str] = set()

    json_files = sorted(PRODUCTS_DIR.rglob("*.json"))
    if not json_files:
        print(f"Warning: no .json files found in {PRODUCTS_DIR}", file=sys.stderr)

    for path in json_files:
        try:
            items = load_product_file(path)
            for item in items:
                products.append(validate_product(item, path, seen_ids))
        except Exception as exc:
            print(f"Failed processing {path.relative_to(ROOT)}: {exc}", file=sys.stderr)
            sys.exit(1)

    payload = {
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "total_items": len(products),
        "in_stock_items": sum(1 for p in products if p["stock"] > 0),
        "products": products,
    }

    OUT_FILE.parent.mkdir(parents=True, exist_ok=True)
    OUT_FILE.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Built {OUT_FILE.relative_to(ROOT)} with {len(products)} products ({payload['in_stock_items']} in stock).")


if __name__ == "__main__":
    main()
