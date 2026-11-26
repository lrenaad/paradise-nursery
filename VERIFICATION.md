# Local verification

Verified in the local Windows environment on 2026-11-27 (Asia/Riyadh).

## Completed

- Node.js: `24.17.0`; npm: `11.13.0`.
- Dependency versions are pinned in `package.json` and `package-lock.json`.
- `npm test`: 10 tests passed across two test files; JSON report saved separately
  in the certificate workspace's `output/paradise-nursery/test-results.json`.
- `npm run build`: exited successfully and produced `dist/`.
- Browser preview of the production build at `http://localhost:4173/`.
- Get Started opens the product collection with local SVG illustrations.
- Adding Monstera and Snake Plant disables their Add to Cart buttons and updates
  the header count to 2. The cart total is `$46.00`.
- Increasing Monstera to quantity 2 changes the header count to 3, its subtotal
  to `$56.00`, and the order total to `$74.00`.
- Checkout displays its coming-soon message without processing an order.

## Pending

- Verification inside the actual IBM Skills Network Labs runtime.
- Comparison against the complete course rubric; the seven live URL prompts
  have been inspected, but the full lab rubric has not been independently checked.
- Public GitHub publication after the owner's approval.
- Verification of the seven real GitHub file URLs after publication.
- Assessment submission and any actual grade from Skills Network / Coursera.

The local check does not establish a course grade or completion of the certificate.
