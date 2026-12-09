# Project instructions

## Scope

- Build a U.S. Starbucks café menu nutrition lookup and customization calculator.
- Keep the Drinks and Food workbook tabs. Use one record per market, product ID, form, and size.
- Use the Starbucks U.S. menu and product feeds for baseline nutrition. Include the source URL and retrieval date for each snapshot. Keep other market data as research evidence.

## Nutrition data

- Preserve published zeroes. Leave unavailable nutrient values blank and identify missing nutrition panels in the source status.
- Show both endpoints for a published caffeine range. Use the upper endpoint for maximum filters and the lower endpoint for minimum filters. A missing value cannot satisfy a filter on that nutrient.
- Show Starbucks standard-recipe values for the selected size. Label customization results as estimates and show material assumptions beside them.
- Use the published U.S. Signature Espresso Solo serving for one added shot. The latte calorie estimate assumes the milk amount stays the same.
- Add other customization estimates when their ingredient contribution or finished-drink comparison has a traceable source for the same market.
- Apply the [website acceptance checks](PROJECT_DOCUMENTATION.md#website-data-rules-and-acceptance-checks) when implementing the drink picker and customization controls.

## Verification and evidence

- Verify workbook and webpage values against the same records. Check a standard order, a supported customization, a size change, and an unavailable nutrient.
- Update [PROJECT_DOCUMENTATION.md](PROJECT_DOCUMENTATION.md) after each meaningful step. Record what the project owner decided, what Codex produced, and how the result was checked.
- Record the model and reasoning effort from the session settings when available.
