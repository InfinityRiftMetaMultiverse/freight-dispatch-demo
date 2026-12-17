# Freight dispatch verification

[Overview](../README.md) · [Example assertions](../rules.test.js) · [Range checks](../contract.test.js)

Run `npm test` using Node.js 20 or newer. The examples assert the expected decisions. The contract suite sweeps the supported range and verifies ordering, valid statuses, explanations and repeatability.

## Expected decisions

| Record | Input | 20 miles | 100 miles | 200 miles |
|---|---|---|---|---|
| L-301 | Dry van, Dallas pickup, 6 hours of driving | done | done | done |
| L-302 | Reefer, Shreveport pickup, 5 hours of driving | review | done | done |
| L-303 | Dry van, Tulsa pickup, 10 hours of driving | stop | stop | stop |
| L-304 | Delivery proof with no signature | review | review | review |
| L-305 | Carrier system timed out twice, then answered | done | done | done |

## Manual release check

1. Open the page at a phone width and a desktop width. Confirm the **pickup locations** panel fits.
2. Set **Longest empty drive to pickup** to **200 miles**. Confirm **L-302** shows “Driver B assigned, 56 miles away”.
3. Run again. Verify the same records appear in the same order. Review a flagged record if present and confirm the activity log updates.
4. Reset to **100 miles**. Compare the default decisions above. Check the page with keyboard controls and reduced motion.

If the graph is missing, confirm the JS and CSS files were copied alongside the HTML. If outcomes differ, check the limit and input order before changing an assertion. No test here certifies a live service or model.

## Featured comparison

Keep the Shreveport pickup within a 50-mile empty drive. Apply each setting, then compare the highlighted L-302 record with its corresponding card. Reset the batch before performing the next check.
