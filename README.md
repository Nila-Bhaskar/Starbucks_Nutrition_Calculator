# Drink Nutrition Calculator

## Problem

When I worked as a Starbucks barista inside a Giant grocery store, customers sometimes asked how many calories were in a drink or how that number would change if they swapped the milk, ordered fewer pumps of syrup, or added espresso. I knew how to make their orders, but I couldn't reliably calculate the nutrition of a customized drink at the counter. This project gives customers a quick way to look up the standard recipe and see estimated changes when the data supports them.

## Three-day build

The workbook and demo use Starbucks U.S. drinks. Other markets below are research references.

1. Record the standard recipes, serving sizes, nutrition, and source URLs in a dataset that feeds both the webpage and the Excel workbook.
2. Build a drink picker and a working extra-shot control for the hot latte. Verify the standard values and show the assumptions beside the estimate.
3. Verify the webpage and workbook, publish a live demo or runnable release, and finish the public GitHub submission with commit history, `AGENTS.md`, and a Codex Evidence Pack.

See the [project documentation](PROJECT_DOCUMENTATION.md) for the build log, verification results, next steps, and Codex Evidence Pack.

## Run the website locally

Open `docs/index.html` in a browser. Keep `app.js`, `styles.css`, and `menu-data.js` in the same folder. To refresh the menu from an updated workbook, install `openpyxl` and run `python scripts/export_menu.py <workbook-path> <collection-date>` with a `YYYY-MM-DD` collection date.

## Publish on GitHub Pages

Upload the repository files to a new public GitHub repository, keeping the folders together. In **Settings → Pages**, choose **Deploy from a branch**, select the branch you uploaded to, and choose `/docs`. Save and open the URL GitHub displays after the first deployment.

## Source audit

On December 10, 2026, the [Starbucks U.S. menu feed](https://www.starbucks.com/apiproxy/v1/ordering/menu) listed 213 unique drinks and 80 unique food products after removing repeated category listings and excluding the At Home Coffee section. The workbook records 704 drink-size rows and 80 food rows from Starbucks product feeds. Each row includes its product ID, form, source URLs, and standard recipe or ingredients where supplied. Five drink sizes have no nutrition panel in the product feed: four Starbucks 1971 Roast™ Clover Vertica™ sizes and the Grande Sugar Cookie Pink Drink. Their nutrition cells are blank.

| Standard drink | Serving | Calories | Caffeine | Source |
| --- | --- | ---: | ---: | --- |
| Hot Caffè Latte | Grande, 16 fl oz | 190 | ~150 mg | [Nutrition](https://www.starbucks.com/menu/product/407/hot/nutrition) |
| Hot Chocolate | Grande, 16 fl oz | 370 | ~25 mg | [Nutrition](https://www.starbucks.com/menu/product/471/hot/nutrition) |
| Steamed Milk | Grande, 16 fl oz | 200 | 0 mg | [Nutrition](https://www.starbucks.com/menu/product/747/hot/nutrition) |
| Signature Espresso | Doppio, 1.5 fl oz | 10 | ~150 mg | [Nutrition](https://www.starbucks.com/menu/product/410/hot/nutrition) and [shot count](https://www.starbucks.com/menu/product/410/hot) |

The published Signature Espresso Solo serving supplies 5 calories and about 75 mg caffeine. A Grande Hot Caffè Latte with one added shot comes to about 225 mg caffeine and 195 calories if the amount of milk stays the same.

Milk swaps need ingredient quantities and nutrition or a published comparison for the same drink and size. Changes to mocha pumps or whipped cream need per-serving values or a published comparison that isolates the change.

The [Starbucks Ireland and Northern Ireland Spring FY26 beverage guide](https://www.starbucks.ie/sites/starbucks-ie-pwa/files/2026-03/Beverage%20Nutritionals%20Spring%20.pdf#page=1) publishes finished drinks by size and milk choice. For example, a Tall Caffè Latte is listed at 162 calories with whole milk and 145 calories with oat drink. These values support comparisons for that market and guide edition. The U.S. calculator uses the U.S. menu sources above.

The supplied excerpt from the [Tata Starbucks India nutrition guide](https://www.starbucks.in/assets/pdf/TATA%20Starbucks_NI_Guide_Food_and_Bev.pdf) contains four Americano sizes (237, 354, 473, and 591 mL) and three Blonde Roast sizes (237, 354, and 473 mL). All seven rows list 0 kcal and a vegan classification. The excerpt includes total and added sugar, dietary classification, and allergens. It has no caffeine column, so caffeine is missing for these rows. Preserve the guide's `NA` allergen entry as source text.

A second supplied excerpt adds 12 India beverage rows: three Cold Coffees, one Cortado, four Lattes, and four Mochas. All list milk as an allergen and a vegetarian classification. A 473 mL Grande Latte lists 220 kcal, 17.6 g total sugar, 0 g added sugar, and 12.1 g protein. A 473 mL Grande Cold Coffee lists 473 kcal, 74.2 g total sugar, and 66.5 g added sugar. Keep the serving volume and energy in separate fields even where the figures coincide. The copied Mocha rows list `NA` for cholesterol and 2.0–4.8 mg for sodium. Preserve the transcription and check those fields against the PDF layout before publishing them. The `% RDA contribution` lines are reference percentages for the preceding row.
