-- Expand the 39 observed counties to all four full years before taking lags.
-- A county with transactions but no renewals in a year receives a zero count.
COPY (
  WITH scope AS (
    SELECT county, _year AS yr, transaction_type
    FROM read_parquet('docs/ev_activity.parquet')
    WHERE state = 'WA' AND _year BETWEEN 2022 AND 2025
      AND county IS NOT NULL AND trim(county) <> ''
  ), calendar AS (
    SELECT c.county, y.yr
    FROM (SELECT DISTINCT county FROM scope) c
    CROSS JOIN range(2022, 2026) y(yr)
  ), counts AS (
    SELECT c.county, c.yr,
      count(s.transaction_type) FILTER (WHERE s.transaction_type = 'Registration Renewal') AS observed
    FROM calendar c
    LEFT JOIN scope s ON c.county = s.county AND c.yr = s.yr
    GROUP BY c.county, c.yr
  ), history AS (
    SELECT *, lag(observed) OVER w AS last_year, lag(observed, 2) OVER w AS two_years_ago
    FROM counts WINDOW w AS (PARTITION BY county ORDER BY yr)
  )
  SELECT county AS raw_county, yr AS raw_year, observed AS raw_actual,
    last_year AS raw_a, greatest(0, 2 * last_year - two_years_ago) AS raw_b
  FROM history WHERE last_year IS NOT NULL AND two_years_ago IS NOT NULL
  ORDER BY raw_county, raw_year
) TO 'docs/county_forecasts.parquet' (FORMAT PARQUET);
