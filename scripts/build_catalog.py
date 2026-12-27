import json
import sys
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PRODUCTS_DIR = ROOT / "products"
OUT_FILE = ROOT / "data" / "catalog.json"

REQUIRED_KEYS = {"id", "title", "category", "gender", "price", "images"}


def main() -> None:
    if not PRODUCTS_DIR.exists():
        print(f"Error: {PRODUCTS_DIR} not found", file=sys.stderr)
        sys.exit(1)

    products = []
    seen_ids = set()

    for path in sorted(PRODUCTS_DIR.rglob("*.json")):
        raw = json.loads(path.read_text(encoding="utf-8"))
        items = raw if isinstance(raw, list) else [raw]
        for p in items:
            missing = REQUIRED_KEYS - p.keys()
            if missing:
                raise ValueError(f"{path.name}: missing {sorted(missing)}")
            if p["id"] in seen_ids:
                raise ValueError(f"{path.name}: duplicate id '{p['id']}'")
            seen_ids.add(p["id"])
            products.append(p)

    payload = {
        "generated_at": datetime.now(timezone.utc).isoformat(),
        "total_items": len(products),
        "products": products,
    }
    OUT_FILE.parent.mkdir(parents=True, exist_ok=True)
    OUT_FILE.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Built {OUT_FILE.relative_to(ROOT)} with {len(products)} products.")


if __name__ == "__main__":
    main()
