# PayPoint Global Experience V5

Big UI update for the PayPoint dashboard source.

## Design direction

- International fintech command center
- Fresh editorial SaaS interface
- Color-rich but controlled design language for both dark and light mode
- Collapsible sidebar + expandable menu tree
- Dark / light mode persisted with localStorage
- Hidden filter panels that open on demand
- Responsive cards, tables, and navigation
- Command palette via `⌘K` / `Ctrl K`

## Source structure

```text
index.html
pages/
  balances.html
  payin.html
  payin-dispute.html
  payout.html
  payout-bulk.html
  payout-receiver.html
  settlements.html
  statistic.html
  account-team.html
  account-role.html
  account-info.html
  integration-basic.html
  integration-advanced.html
assets/
  css/styles.css
  js/app.js
```

## Notes

Core page content and data are preserved from the previous source. This version changes the visual language, navigation feel, color system, responsive behavior, and interaction polish.
