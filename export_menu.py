"""Export the verified workbook to the static site's menu snapshot."""

import argparse
import json
from datetime import date
from pathlib import Path

from openpyxl import load_workbook


def export_sheet(sheet, images):
    headers = next(sheet.iter_rows(min_row=6, max_row=6, values_only=True))
    for cells in sheet.iter_rows(min_row=7, values_only=True):
        row = dict(zip(headers, cells))
        if row["Item"] is None:
            continue
        product_key = f"{row['Product ID']}/{row['Form'].lower()}"
        yield {
            "id": row["Product ID"],
            "form": row["Form"],
            "name": row["Item"],
            "size": row["Size"],
            "serving": row["Serving as listed"],
            "category": row["Category"],
            "calories": row["Energy (kcal)"],
            "sugar": row["Total sugar (g)"],
            "protein": row["Protein (g)"],
            "fat": row["Fat (g)"],
            "carbs": row["Carbs (g)"],
            "sodium": row["Sodium (mg)"],
            "caffeine": row["Caffeine (mg)"],
            "caffeineMax": row["Caffeine max (mg)"],
            "source": row["Nutrition page"],
            "ingredients": row["Ingredients"],
            "allergens": row["Allergens as listed"],
            "image": images.get(product_key),
        }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("workbook", type=Path)
    parser.add_argument("collected_on", type=date.fromisoformat)
    parser.add_argument("--output", type=Path, default=Path("docs/menu-data.js"))
    parser.add_argument("--food-images", type=Path,
                        default=Path(__file__).resolve().with_name("food-images.json"))
    args = parser.parse_args()
    images = json.loads(args.food_images.read_text(encoding="utf-8"))
    workbook = load_workbook(args.workbook, read_only=True, data_only=True)
    try:
        menu = {
            "drinks": list(export_sheet(workbook["Drinks"], {})),
            "food": list(export_sheet(workbook["Food"], images)),
        }
    finally:
        workbook.close()
    for rows in menu.values():
        keys = {(row["id"], row["form"], row["size"]) for row in rows}
        if len(keys) != len(rows):
            raise ValueError("Duplicate product, form, and size in the workbook")
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(
        "window.cafeMenuData = " +
        json.dumps({"collectedOn": args.collected_on.isoformat(), **menu},
                   ensure_ascii=True, separators=(",", ":")) + ";\n",
        encoding="utf-8",
    )


if __name__ == "__main__":
    main()
