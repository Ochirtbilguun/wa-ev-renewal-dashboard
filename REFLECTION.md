# Part 1: Executive Decision Brief

I would use the local trend rule as the starting point for planning EV renewal workload in Washington’s county licensing offices. My decision is how many renewal transactions an office should expect when it prepares next year’s capacity plan. The state records a separate row each time a vehicle registration is renewed. That gives me a count of work coming through the system. I would still need handling times, the share processed online and the timing of demand during the year to turn that count into a staffing schedule.

I compared two forecasts an office could have made before each year began. Model A repeats the county’s last annual renewal count. Model B takes that count and adds the change between the two preceding years. If the result falls below zero, it uses zero. I tested both rules on the same 39 counties in 2024 and 2025. Together those 78 county-years accounted for 350,263 renewals.

I chose mean absolute error because it answers an operational question in familiar units. How many renewals did the forecast miss by in a typical county-year? Model A missed by 1,161.6 and Model B by 333.9, an improvement of 827.7. I also divided the sum of absolute misses by total actual renewals to see the error relative to workload. That figure fell from 25.87% to 7.44%. Finally, I checked mean signed error. Both rules ran low overall, by 1,161.6 and 193.0 renewals respectively. I rejected signed error as the only score because a high estimate in one county could cancel a low estimate in another.

Spokane gives me a practical reason to try Model B. Across its two test years and 9,318 renewals, the average miss dropped from 1,327.5 to 266.5. There’s also a reason to keep reviewing it. Across Washington, the trend rule forecast 133,836 renewals for 2024 and offices recorded 153,676. The following year it forecast 201,370 and offices recorded 196,587. A rule that underestimates a surge can overshoot when growth slows.

I would pilot Model B in the next annual planning cycle, keep Model A alongside it and flag large county-level differences for review. After the year closes, I would check absolute error and signed error by county before renewing the policy. Two test years support a pilot. They give me limited evidence about performance through a sustained decline.

# Part 2: Technical & Design Reflection

Last week my dashboard answered how many transactions came through and what share were renewals. For this assignment I needed a different unit. One observation is now a county in a year for which both forecasts were available. I kept the original file, generated both forecasts from earlier years and moved the definitions of average miss, volume-relative error and signed miss into Malloy. The county and year controls filter those scored rows. Someone looking at Spokane gets measures computed for Spokane’s cases.

I asked the AI how many renewals the dashboard covered. The original model’s renewal count returned 534,373 for 2022 through 2025. The improved model returned 350,263 for 2024 and 2025. The earlier years supply history for forecasting. Reporting all four years as tested workload would exaggerate the evidence. Two more questions asked which rule missed by less and how far off the forecasts were for Spokane. The improved model answered both with its named measures. The README records the queries and outputs.

| Comparison | Vega-Lite | React | Plotly |
| --- | --- | --- | --- |
| What took work?* | Specifying the order of the paired bars and matching the hover fields. | Building the shared scale, focus behavior and readout by hand. | Resolving the package and updating or clearing the chart as filters change. |
| How does it look? | Paired bars on a labeled numeric axis. | Two compact bars per county with a detail line below. | Grouped bars on a numeric axis. |
| What does hover add? | County, both errors, change and sample size. | The same figures stay in one place and also appear on keyboard focus. | A floating label puts the figures by the selected bar. |
| When would I choose it? | For a standard chart with an explicit axis. | For a staff dashboard with one consistent reading order. | When a floating comparison label is important. |

*Individual coding times were not recorded. The table identifies the work each version required.*

I chose React for the main dashboard so the county comparison can be read with a mouse or keyboard. I put the baseline, the change and the number of scored county-years beside each headline number. I also added actuals and both forecasts by year after seeing the direction of the trend error reverse. That gives a planner a reason to inspect an individual year before relying on the two-year average.

**Field-test paragraph pending.** After both sessions, record each participant’s role, five-second impression, decision and supporting number, preferred version and reason. Describe the dashboard change made in response and how it was checked.
