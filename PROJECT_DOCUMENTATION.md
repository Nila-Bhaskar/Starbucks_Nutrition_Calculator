# Project Documentation

This document includes the Codex Evidence Pack for the build challenge.

## Current state

The Excel workbook contains the U.S. café menu snapshot and a working extra-shot calculator. The static website prototype is in `docs/`, with a reusable workbook-to-JSON export in `scripts/`. Browser testing, the public release, and submission links are pending.

- [Project brief and source audit](README.md)
- [Drink nutrition workbook](Drink%20Nutrition.xlsx)
- [Starbucks U.S. menu feed](https://www.starbucks.com/apiproxy/v1/ordering/menu)

## Build log

| Step | What happened | Evidence |
| --- | --- | --- |
| Understand the counter question | The project owner described customers asking how milk, syrup, or espresso changes their order. The first demo answers the extra-shot question. | Problem statement in the README |
| Audit the sources | The owner shared Starbucks product pages and the India and Ireland nutrition guides. The U.S. and Ireland pages published different values for Doppio. The owner selected U.S. drinks for the project. | Market comparison and source audit |
| Verify nutrition by size | The browser initially surfaced the default Grande panel. Codex selected Short, Tall, and Venti on the U.S. product page before opening its nutrition panel and verified nine sets of values across latte, hot chocolate, and steamed milk. | Starbucks sources on the workbook rows |
| Verify the one-shot input | The owner supplied the Solo and Triple nutrition panels. The workbook switched from half the Doppio to the published Solo values of 5 kcal and approximately 75 mg caffeine. | Solo row and Extra Shot formulas |
| Collect and organize the catalog | Codex used the public Starbucks feeds to collect the December 10, 2026 café menu. Repeated category listings were deduplicated by product and form. Drinks and food went into separate sheets. | Drinks and Food tabs, with product IDs, forms, and source URLs |
| Check the workbook | All 293 product requests succeeded, and every listed café menu size code appeared in its product response. Workbook rows and formulas were checked after export. The source omitted panels for five drink servings, which remain blank. | 704 drink rows for 213 products, 80 food rows, and the Source status column |
| Build the local website | Codex exported the workbook to JSON and implemented the drink and food picker, serving sizes, nutrition and source display, caffeine limits, and the hot latte extra-shot control. | Node checks passed for data counts, missing and zero caffeine, range filters, and the Tall and Grande espresso estimates. A local HTTP check served the HTML, JavaScript, and menu JSON. The in-app browser timed out reaching localhost, so rendered interaction testing is pending. |
| Design the ordering flow | The project owner chose a café-style greeting, hot drinks, cold drinks, and food as the entry points, and a compact preview and nutrition panel on the right. Codex implemented a green and cream palette, responsive layout, and a schematic cup that reflects temperature, size, and added shots. | Category, nutrition calculation, and HTML control binding checks passed. The chart page is deferred. |
| Prepare the GitHub handoff | The owner asked for a warmer, Starbucks-inspired café design. Codex added a light-brown backdrop, an original coffee-cup motif, and a self-contained site folder that loads its menu through a local script. | The same files can be opened from disk or served by GitHub Pages. The README records the publishing settings. |
| Prioritize nutrition on desktop and mobile | The owner wanted the results visible without scrolling past the illustration. Codex moved calories, total sugar, protein, and caffeine to the top of the results, made the desktop panel sticky on taller screens, and added a compact mobile summary with a link to the full panel. | Scripted checks verified content order, mobile estimate updates, and unavailable values. Visual testing on real devices is pending. |
| Add item visuals | The owner requested more recognizable cold-drink colors and food photos. Codex mapped clear-cup illustration colors to drink styles and used image URLs from the Starbucks menu feed for the 80 food records. | Scripted checks verified matcha and coffee colors, food photo selection, and hiding the photo when it fails to load. The desktop design preview is a mockup. The in-app browser blocked direct access to the local page. |
| Make the deployment independent of companion files | After the owner reported a menu-loading error, Codex generated a single HTML file containing the stylesheet, app, and menu snapshot. | A scripted check ran the generated page's inline script and verified 704 drink servings, 80 food items, latte nutrition, matcha coloring, and the food-photo selection. The deployed URL was unavailable for direct verification. |
| Simplify the GitHub upload | The owner asked to remove unnecessary files and folders. Codex prepared a flat release archive with the standalone page, workbook, and three Markdown documents. | Archive contents and the workbook link were checked. |
| Compare illustration placement | The owner reviewed three layouts using the same Grande Iced Matcha Latte and chose Café Counter. They asked to keep the coffee cup on the green greeting banner and the subtle pattern on the light-brown background. | Codex placed the drink illustration or food photo beside the nutrition. The picker and result stack on narrow screens. Scripted checks verified the layout markup, standalone data load, calorie estimate, cold-drink color, and food photo selection. |
| Correct the cup proportions | The owner noticed that the Venti illustration could appear smaller than Grande. Codex replaced fixed per-size heights with a shared responsive height and ordered size multipliers. | Venti remains taller than Grande across the responsive width range. Illustrations are schematic. |
| Keep desktop columns in sync | The owner found it distracting that one side stuck while the other scrolled. Codex removed desktop stickiness so both columns scroll with the page. | The phone nutrition bar remains available on narrow screens. |

## Calculator checks

| Selection | Calories | Caffeine |
| --- | ---: | ---: |
| Grande hot latte, zero added shots | 190 kcal | ~150 mg |
| Grande hot latte, one added shot | ~195 kcal | ~225 mg |
| Tall hot latte, one added shot | ~155 kcal | ~150 mg |

The calorie estimates assume the amount of milk stays the same. Published zeroes are numeric and unavailable values are blank. Milk, syrup, and whipped cream changes need a source that isolates the amount added or removed.

## Menu analysis

The saved workbook has 184 Grande drink records, of which 182 have a published nutrition panel. Filtering to those records, 14 have at most 10 g total sugar and a published caffeine value of at least 75 mg. For rows with a caffeine range, this check uses the lower published value. These cutoffs are an example customer preference. Grande Cold Brew has 0 g total sugar and about 205 mg caffeine, and the Grande Hot Caffè Americano has 0 g and about 225 mg.

The hot latte has 75 mg caffeine in Short and Tall and 150 mg in Grande and Venti. Calories rise from 100 to 150 to 190 to 250 kcal across the four sizes. The webpage should look up the selected serving when it displays a size change.

The source omitted added sugar for all 704 drink rows, so the project owner removed the Added sugar field from the workbook. Use Total sugar for comparisons. Five drink rows lack a published nutrition panel, and 46 have a published caffeine range. The webpage should show caffeine ranges where available and treat missing values as unavailable in filters.

| Coverage check | Finding | Website implication |
| --- | --- | --- |
| Drinks | 699 of 704 servings publish calories, total sugar, protein, and caffeine. Of the 699 caffeine values, 70 are published zeroes and 46 are ranges. | Keep zero, a range, and a missing value distinct. |
| Food | All 80 items publish calories, total sugar, and protein. The source supplies caffeine for none of them. | Food can use calorie, sugar, and protein filters. Its caffeine field is unavailable. |
| Example food filter | 13 of 80 items have at least 15 g protein and at most 400 kcal. | Demonstrates how customer-selected thresholds can work with published data. |

## Website data rules and acceptance checks

The ordering page uses category, name, and serving size. Caffeine thresholds are reserved for a future comparison view. The rules below specify how that view should handle published ranges and missing values.

The project owner requires source-backed values. Use the published U.S. entry for the exact product, form, and size. Display the source link. Keep published nutrition and calculated estimates labeled in the interface.

| Scenario | Expected behavior |
| --- | --- |
| A customer opens a serving with no nutrition panel | Keep it available in the picker. Show that nutrition is unavailable and omit it from any nutrient filter it cannot satisfy. Test with the Grande Sugar Cookie Pink Drink and the four Starbucks 1971 Roast Clover Vertica sizes. |
| A serving has a published caffeine range | Show both endpoints. For example, the Grande Starbucks Christmas Blonde shows approximately 315–390 mg. |
| A customer sets a caffeine limit | Check the upper endpoint for an «at most» limit and the lower endpoint for an «at least» target. The 315–390 mg example fails a 350 mg maximum and meets a 300 mg minimum. One published value is both endpoints. |
| A customer filters for zero caffeine | A serving with published 0 mg can match. A blank value is unavailable. |
| A customer adds one Signature Espresso Solo to a Grande hot latte | Show the published contribution of 5 kcal and about 75 mg caffeine. The estimated caffeine total is about 225 mg. Show a 195 kcal total only with the explicit condition that the amount of milk stays the same. |
| A customer selects another customization | Use a published nutrition panel for the exact configuration when available. Otherwise, calculate only metrics with a sourced adjustment and a known baseline. Explain which value is unavailable when the necessary recipe amount or nutrient is missing. |

Menu recipe options show what can be ordered. A listed milk, syrup, or topping option needs its own published comparison or verified serving quantity and nutrient data before it can drive a nutrition estimate.

## Remaining work

The proposed release is a static website hosted on GitHub Pages from the challenge repository. The browser can load a checked-in U.S. menu snapshot and calculate the supported adjustments locally. Before release, verify the public URL, direct reload, and the source, missing-value, and caffeine-range behaviors on a phone. [GitHub Pages publishing settings](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

1. **Make collection repeatable.** Put the collector and workbook generation path in the repo. The current website snapshot exports from the workbook and validates the product, form, and size key.
2. **Check the webpage in a browser.** Walk through the item and serving pickers, nutrition source display, and the hot latte extra-shot control using the workbook checks as acceptance examples.
3. **Verify the experience.** Try the demo on a phone. Check that changing size updates the baseline, zero shots returns the standard values, and missing nutrients remain visibly unavailable.
4. **Prepare the submission.** Review the files and commit history, publish a live URL or runnable release, and include `AGENTS.md` and links to the evidence.
5. **Automate verification.** Validate unique product/form/size keys and report nutrition gaps before a catalog update reaches the workbook or site.

## Codex sessions and judging evidence

Codex capabilities used so far include public-source research, browser interaction for size-specific panels, menu-feed collection, Excel generation, and formula and file checks. The project owner supplied the counter scenario, source links, the market decision, and the Solo and Triple nutrition panels.

For each remaining session, record the exact model and reasoning effort shown in Codex, the task, why the setting was chosen, the output, and the check. Earlier model and reasoning settings have not been confirmed in this log. The challenge brief names the first and final lifecycle stages as Understand and Automate. Use the workshop’s exact middle-stage labels when mapping this log to the submission rubric.
