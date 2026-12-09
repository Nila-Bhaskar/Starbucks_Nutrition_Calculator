"""Export the verified workbook to the static site's menu snapshot."""

import argparse
import json
from datetime import date
from pathlib import Path

from openpyxl import load_workbook


def export_sheet(sheet):
    headers = next(sheet.iter_rows(min_row=6, max_row=6, values_only=True))
    for cells in sheet.iter_rows(min_row=7, values_only=True):
        row = dict(zip(headers, cells))
        if row["Item"] is None:
            continue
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
        }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("workbook", type=Path)
    parser.add_argument("collected_on", type=date.fromisoformat)
    parser.add_argument("--output", type=Path, default=Path("docs/menu-data.js"))
    args = parser.parse_args()
    workbook = load_workbook(args.workbook, read_only=True, data_only=True)
    try:
        menu = {key: list(export_sheet(workbook[tab])) for key, tab in
                (("drinks", "Drinks"), ("food", "Food"))}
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
