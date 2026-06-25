# Replyloop

Replyloop is a connector-first email outreach and customer-reply control panel. It turns inbound replies into reviewed, ready-to-send drafts, while keeping the final approval with a human.

This version intentionally runs without an OpenAI API key or external service credentials. It uses seeded fixtures and deterministic local agents so the demo path is reliable, then keeps clear adapter seams for Gmail, CRM, enrichment, browser automation, and plugin/connector-assisted workflows.

## Run It

```bash
npm start
```

Open the URL printed in the terminal, then click `Run morning batch`.

## Scripts

```bash
npm run:batch
npm reset
npm test
```

## Modes

- `Fixtures`: fully local seeded replies, safest for demos.
- `Connector assist`: same local run surface, with connector-oriented labels and trace metadata.
- `Browser assist`: same local run surface, prepared for a Codex/browser automation operator to create drafts in a webmail UI after human approval.

## Production Path

The current MVP stops at a review queue. For a company rollout, swap the fixture adapters for real Gmail/Outlook, CRM, and enrichment connectors, then keep the same human-review commit gate.
