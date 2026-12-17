# Freight dispatch contract

[Overview](../README.md) · [Rules](../rules.js)

## Longest empty drive to pickup

| Minimum | Default | Maximum | Step |
|---|---|---|---|
| 20 miles | 100 miles | 200 miles | 10 |

`run(limit)` evaluates the fixed batch in order and returns one result per record. Omitting the limit selects the default. `decide(item, limit, seen)` evaluates one fixture. Share one fresh object across an ordered batch for rules that track duplicates. Values outside the listed settings and arbitrary untrusted input are outside the contract.

## Input example

```json
{
  "id": "L-302",
  "in": "Reefer, Shreveport pickup, 5 hours of driving",
  "at": [
    32.52,
    -93.75
  ],
  "h": 5,
  "q": "reefer"
}
```

The stable ID joins the result to its source. The display text appears in the queue. The other fields are scenario-specific inputs used by the policy. See [all fixtures](../rules.js).

## Default result

```json
{
  "id": "L-302",
  "result": "done",
  "out": "Driver B assigned, 56 miles away",
  "why": "Right trailer, enough hours, within 100 miles"
}
```

The status is `done` for a simulated action, `review` for human attention or `stop` when processing must halt for that record. The output describes the decision and the reason explains the rule.
