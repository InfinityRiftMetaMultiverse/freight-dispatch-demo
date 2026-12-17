# Freight dispatch architecture

[Overview](../README.md) · [Parameter contract](contract.md) · [Verification](verification.md)

## Workflow represented

Dispatchers matched loads by hand and retyped delivery paperwork. This flow matches each load to the closest legal driver, reads the paperwork and prepares the invoice.

```mermaid
flowchart LR
  S0["Load request"] --> S1
  S1["Validate"] --> S2
  S2["Match a driver"] --> S3
  S3["Read paperwork"] --> S4
  S4["Invoice"] --> S5
  S5["Track"]
```

## Executable boundary

[The rules module](../rules.js) defines the example records, the adjustable policy and the decision function. The browser reads the selected limit, constructs fresh per-run state, processes records in order and renders **pickup locations** alongside the decision queue. Node uses the same decision function. Review buttons update only the browser session. Reset or reload to return to the starting state.

## Design constraints

- A driver without enough legal hours is never assigned
- No signature, no invoice
- Failed calls retry from a queue, so nothing is lost

## Integration boundary

The broader architecture involves AWS Lambda, Step Functions, SQS, Textract, RDS, EventBridge. Those names describe the system context. They are not runtime dependencies of this example. The diagram shows business steps, including simulated stages. The repository contains no production adapters, secrets, model weights or customer records.

Before connecting a similar policy to live systems, validate incoming records against an explicit schema, authorize each action on the server, deduplicate retries and retain an audit trail with the policy version. Test failures in a staging account. Stop writes and restore the last verified policy if decisions diverge from reviewed examples.
