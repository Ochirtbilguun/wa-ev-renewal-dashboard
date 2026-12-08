# Washington EV renewal workload

**Ochirtbilguun Caldwell · MSBA 604**

This dashboard helps county licensing managers choose an annual EV renewal workload forecast by comparing last year's count with a county-specific linear trend using mean absolute error, weighted absolute percentage error and mean signed error.

## Open the project

On Windows, extract the whole ZIP, then double-click `Open-Dashboard.cmd`. Leave its terminal window open while using the dashboard. It uses Node.js already installed on the project PC. On any computer with Node.js, run `npm start` inside the project folder and open the address it prints. The four pages and both data files are bundled, so viewing them requires no package download. Select **Decision dashboard**, **React**, **Vega-Lite** or **Plotly** in the top navigation. To run the user test, use `Tester-Notes.txt`.

## From last week's dashboard to this one

Last week's dashboard explored total transactions, renewal share, powertrain and vehicle make. Its exact semantic model is preserved as `model_before.malloy`; its project notes are in `previous/README.md`. The data is the same six-column [Washington Department of Licensing transaction extract](https://github.com/Ochirtbilguun/wa-ev-data). The complete dataset snapshot from November 2026 contains 1,926,507 transactions. Restricting the data to Washington addresses in 2022–2025 gives 1,119,129 transactions.

`prepare.sql` counts the rows labeled **Registration Renewal** for each county and complete calendar year. It constructs the county/year grid before taking lags, so a year with no renewals counts as zero. The extract has 39 named counties in each of the four years and no missing county values within that scope. The test years are 2024 and 2025. For each, A uses the prior year's count. B uses the prior year's count plus the preceding annual change, floored at zero. Every forecast uses only information available through the preceding year. The 2024 actual is available when forecasting 2025. All scores are computed by the public `renewals` source in `renewals.malloy`.

## Questions the semantic model answers

| Planning question | Malloy measures | Definition and edge cases |
| --- | --- | --- |
| How many forecasts are being scored? | `sample_n` | One row per county and target year with two years of history. A and B are paired. |
| How much work did those offices see? | `observed_renewals` | Sum of observed EV registration-renewal transactions for the selected rows. |
| How many renewals did the two rules predict? | `forecast_a`, `forecast_b` | Sums of the county-year forecasts under the selected filters. |
| How large was a typical county-year miss? | `mae_a`, `mae_b` | Mean of the absolute forecast-minus-actual residual, weighting county-years equally. Lower is better. |
| How large was the miss relative to workload? | `wape_a`, `wape_b` | Sum of the absolute residuals divided by total actual renewals. A zero denominator gives a null. |
| Did either rule run high or low? | `bias_a`, `bias_b` | Mean of forecast minus actual. Negative means low. Opposite signs can cancel. |
| How much did the trend reduce the miss? | `mae_saved`, `wape_gap` | A's error minus B's over the same selections. Positive favors B. The dashboard displays WAPE gaps in percentage points. |

The main page opens with all counties and both years. Filtering the county or forecast year recalculates every displayed measure. The chart shows the eight largest baseline misses within the selected counties. Its displayed limit does not affect the KPI calculations. The three layer versions use identical query files. Each supports compact hover details and an expanded version that adds the benchmark difference, observed workload and sample size. The expanded version is the default.

## Plain-English checks and the actual Malloy queries

**How many renewals does this dashboard cover?** Last week's answer was 534,373 transactions in all four historical years. The improved model returns 350,263 renewals in 78 scored county-years. The two-year forecast-history requirement explains that difference.

```malloy
// Using model_before.malloy
run: ev -> { aggregate: renewal_count }

// Using index.malloy
run: renewals -> { aggregate: observed_renewals, sample_n }
```

**Which forecast usually missed by less?** The old model exposes counts and shares without a forecast or an error score. The improved model returns A at 1,161.60 and B at 333.91 renewals of mean absolute error. Weighted absolute error is 25.87% for A and 7.44% for B. Signed miss is −1,161.60 for A and −193.04 for B.

```malloy
run: renewals -> {
  aggregate: mae_a, mae_b, wape_a, wape_b, bias_a, bias_b, mae_saved
}
```

**How far off were the forecasts in Spokane?** The original model can count Spokane renewals (13,859 across four years). It has no forecast measures. The improved model evaluates the two test years. It returns 9,318 actuals, an average absolute miss of 1,327.50 for A and 266.50 for B, and volume-relative errors of 28.49% and 5.72%.

```malloy
run: renewals -> {
  where: county = 'Spokane'
  aggregate: observed_renewals, sample_n, mae_a, mae_b, wape_a, wape_b, bias_a, bias_b
}
```

All three improved answers used the named measures. A separate access check confirmed that a query grouping on the hidden raw forecast column is rejected as internal.

## Rebuild and submission

With Node.js 22 or newer and `malloyyo` installed (tested with 0.2.87), run `npm install` and `npm run build`. The build regenerates the forecast table, lints the four dashboard files, creates the static site in `docs/` and normalizes Windows asset paths. Plotly 3.3.0 is bundled in the browser site. Model A and Model B are the forecasting rules; React, Vega-Lite and Plotly are three ways to present the same results.

The Canvas model uploads are `model_before.malloy` and `renewals.malloy`. The decision brief and reflection are in `REFLECTION.md`. The two participant sessions and the revision based on their feedback are pending.

[Open the decision dashboard](https://ochirtbilguun.github.io/wa-ev-renewal-dashboard/overview.html) · [Browse the project](https://github.com/Ochirtbilguun/wa-ev-renewal-dashboard)
