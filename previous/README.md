# Washington EV registration activity

**Ochirtbilguun Caldwell · MSBA 604**

I wanted to see how much of Washington's EV paperwork comes from registration renewals, whether Spokane follows the statewide pattern, and which vehicle types and makes account for the most work.

## Data and scope

I used the Washington Department of Licensing's [Electric Vehicle Title and Registration Activity](https://data.wa.gov/Transportation/Electric-Vehicle-Title-and-Registration-Activity/rpr4-cgyd/about_data) dataset. One row is a title or registration transaction. The same vehicle can appear when it is titled, registered and renewed. A count on this dashboard measures transactions.

I chose **Option A** and included the Parquet file in `docs/`. The [six-column extract from my previous assignment](https://github.com/Ochirtbilguun/wa-ev-data/blob/main/semantic_model.malloynb) is about 150 KB and retains all 1,926,507 rows in the November 2026 snapshot. Loading this small file once keeps filtering local. The model includes Washington addresses and the four complete calendar years from 2022 through 2025. That leaves 1,119,129 transactions across 39 counties.

## How to explore

| Menu | What I use it to answer |
| --- | --- |
| County dropdown | How does Spokane's renewal share compare with the statewide share? Start with all counties, then pick Spokane. |
| Powertrain multi-select | Which makes lead for battery electrics, plug-in hybrids, or both together? Select a powertrain chip and compare the make rankings. |
| Transaction years slider | How did renewal share change over time? Move either handle to focus on particular years. Years refer to the transaction date. |

The controls work together. For example, Spokane offers battery electric and plug-in hybrid. The statewide powertrain menu also offers hydrogen. A county suggestion depends on the powertrains and years already selected. Each control has a named suggestion query in `ev_activity.malloy`.

The three numbers at the top are transaction count, renewal share and battery-electric share. Both percentages use **all transactions under the active filters** as their denominator. The charts reuse my model's four saved views for renewal share by year, activity by powertrain, leading counties and leading makes. The rankings display up to five entries.

## Number check

| Selection | Transactions | Renewal share | Battery-electric share |
| --- | ---: | ---: | ---: |
| All Washington counties, 2022–2025 | 1,119,129 | 47.75% | 79.26% |
| Spokane County, 2022–2025 | 31,158 | 44.48% | 70.40% |
| All Washington counties, 2025 only | 380,065 | 51.72% | 80.01% |

Spokane's renewal share was about 3.27 percentage points below the statewide share over the four years. For 2025 alone, 196,587 renewals divided by 380,065 transactions gives 51.72%, matching my earlier notebook. Separate DuckDB counts from the Parquet file confirmed the totals and category shares.

## What went wrong during the build

The AI initially assumed that a successful bundle meant the browser could locate the data. Inspecting the generated Windows bundle showed an empty table-to-file mapping. The model referenced `docs/ev_activity.parquet`, while the exported web page needed `./ev_activity.parquet`. The rebuild script now normalizes the dashboard path and records that mapping after bundling.

## Opening the dashboard

To preview the **finished browser site**, unzip the project, open a terminal in the folder containing this README, and run:

```sh
python -m http.server 4173 --bind 127.0.0.1 --directory docs
```

Open [the dashboard on this computer](http://127.0.0.1:4173/overview.html). The local server supplies static files. Malloy compiles the queries and DuckDB-WASM executes them in the browser.

For development, use Node.js 22 or newer and `@malloydata/malloyyo` (built with version 0.2.87). In the same project folder:

```sh
malloyyo dashboard dev
```

To check the project and rebuild the static site, run:

```sh
node build.mjs
```

That script runs `malloyyo lint` and `malloyyo dashboard bundle`, includes the DuckDB browser binaries and applies the Windows path correction. The original semantic-model source declarations from my [assignment notebook](https://github.com/Ochirtbilguun/wa-ev-data/blob/main/semantic_model.malloynb) are preserved in `original/ev_original.malloy`.
