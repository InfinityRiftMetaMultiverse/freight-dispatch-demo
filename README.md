# Freight dispatch

**Infinity Rift**  ·  Serverless freight dispatch automation

[Interactive demo](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app/projects/freight-dispatch) &nbsp; · &nbsp; [Walkthrough](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app/projects/freight-dispatch#v) &nbsp; · &nbsp; [Portfolio](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app)

![Pickup locations at the default setting](docs/preview.png)

Reduce the search radius to see which loads lose a driver.

## Try a decision

Set **Longest empty drive to pickup** to **20 miles**, then **200 miles**. Follow **L-302** in the results.

| Setting | Decision | Reason |
|---|---|---|
| 20 miles | Suggest Driver B, 56 miles away | Farther than the 20 mile limit |
| 200 miles | Driver B assigned, 56 miles away | Right trailer, enough hours, within 200 miles |

## Publication history

Published as a public recreation during the week of December 14, 2026. The commit history starts with this portfolio release. Recreated from a delivered client workflow. To respect client NDAs, original repositories, identities, operational records and credentials stay private.

This edition runs JavaScript rules on synthetic records. Model scores and third-party responses are fixtures. No client account or live integration is required.

## Run locally

Open [index.html](index.html) in a browser. Use Node.js 20 or later for the tests. No dependencies or API keys are required.

```sh
npm test
node -e "console.table(require('./rules.js').run())"
```

## Engineering guide

- [Architecture, workflow and integration boundaries](docs/architecture.md)
- [Input samples, outputs and parameter contract](docs/contract.md)
- [Verification matrix and release checklist](docs/verification.md)
- [Confidentiality and security](SECURITY.md) · [Contributing](CONTRIBUTING.md) · [Release history](CHANGELOG.md)

Built by [Ethan Paulson, MBA](https://www.linkedin.com/in/ethan-paulson-mba/) · [Infinity Rift](https://ethan-paulson-portfolio-infinityriftmetamultiverses-projects.vercel.app)
