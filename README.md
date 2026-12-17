# Serverless freight dispatch automation

Dispatchers matched loads by hand and retyped delivery paperwork. This flow matches each load to the closest legal driver, reads the paperwork and prepares the invoice.

**What it changes:** Dispatchers spend less time matching loads and chasing paperwork.

**[Run it or watch the walkthrough](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app/projects/freight-dispatch)** · [All projects](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app)

## What this repo is

A recreation of a project I delivered to a client. The code and data here were written for this demo. The client is not named, and none of their code or data is included.

- **Real here:** the decision rules in `rules.js`, the tests, and the page that runs them.
- **Simulated here:** the cloud services, the AI model scores and all the data. Nothing is sent anywhere.

## How it works

```mermaid
flowchart LR
  S0["Load request"] --> S1
  S1["Validate"] --> S2
  S2["Match a driver"] --> S3
  S3["Read paperwork"] --> S4
  S4["Invoice"] --> S5
  S5["Track"]
  S5 --> D{Decision}
  D --> Done
  D --> Person["Needs a person"]
  D --> Stopped
```

Every item ends in one of three ways: done, needs a person, or stopped. Each decision comes with a reason.

## Sample results

With "Longest empty drive to pickup" set to 100 miles:

| Item | Input | Result | What happens | Why |
|---|---|---|---|---|
| L-301 | Dry van, Dallas pickup, 6 hours of driving | Done | Driver A assigned, 14 miles away | Right trailer, enough hours, within 100 miles |
| L-302 | Reefer, Shreveport pickup, 5 hours of driving | Done | Driver B assigned, 56 miles away | Right trailer, enough hours, within 100 miles |
| L-303 | Dry van, Tulsa pickup, 10 hours of driving | Stopped | Not assigned | No driver has 10 legal hours left |
| L-304 | Delivery proof with no signature | Needs a person | Invoice held | No signature, so a person checks before billing |
| L-305 | Carrier system timed out twice, then answered | Done | Status updated on try 3 | Waited 2s, then 4s; the queue kept the message |

Move the slider on the page and the results change.

## Rules it never breaks

- A driver without enough legal hours is never assigned
- No signature, no invoice
- Failed calls retry from a queue, so nothing is lost

## Run it

```bash
npm test      # checks every decision, needs Node 20 or newer, nothing to install
npm start     # opens the page on a local server
```

You can also open `index.html` directly.

## Files

| File | What it holds |
|---|---|
| `rules.js` | Sample data and the `decide` function |
| `rules.test.js` | One test per decision, plus one for the slider |
| `index.html` | The interactive page |

## In production

The full version used AWS Lambda, Step Functions, SQS, Textract, RDS, EventBridge. The rules sit between the AI step and any action, so the model suggests and plain code decides.

---

Ethan Paulson · [Portfolio](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app) · [LinkedIn](https://www.linkedin.com/in/ethan-paulson-mba/) · ethan@infinityrift.com
