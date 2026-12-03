# LOTOS AI Marketing Command Center — V0 bootstrap
This branch does not deploy an AI agent. It contains an offline readiness check, default-deny publication policy, profit calculation and a financial-data header. Never paste secrets in chat, commit them or log them. No changes to the production shop or portals.
## Run
node marketing-agent/preflight.mjs --test
node marketing-agent/preflight.mjs
The second command checks variable presence only, not credentials or permissions. Set secrets only in the future dedicated Render service; .env.example lists names, not values. For local tests use synthetic values only.
## Before implementation
1. Create dedicated OpenAI API project and scoped key, set API budget and server-side cost reservation. Separate from Lotosbot.
2. Meta Business Portfolio: verify ownership of actual Page and professional Instagram; create Meta app, verify permissions and app roles, test with owned assets before public automation.
3. Google Cloud: Search Console and Analytics Data read-only; reuse existing read-only service account only if authorized. Business Profile API access application; Google Ads API project access and OAuth. No unrestricted Indexing API.
4. Dedicated Render service, PostgreSQL and scheduler/worker queue. Do not reuse production database credentials. Add a narrowly scoped, authenticated aggregate data export after source review.
5. Export 90 days of historical actual collected revenue, refunds, product/packaging/delivery variable costs, advertising and incremental labor. Keep personal data out of exports. Use baseline.csv header; no sample results.
## Financial contract
Currency RSD, integer minor units in code, historical comparison adjusted for weekday, holiday, season and capacity; matched holdout when feasible. Net revenue excludes refunds and applicable VAT; avoid double-counting. Variable costs and all incremental marketing expenses included. Channel attribution does not establish incremental causality. Negative profit is valid. Missing costs or unvalidated baseline prevents profit claims.
## Deployment phases
D1–7 read-only and baseline; D8–21 shadow content generation, human review and real photos; D22–45 controlled organic publication, approved pilot ads only after provider and spending gate; D46–70 optimize using confirmed orders and margin; D71–90 report incremental profit, uncertainty and go/no-go. No autonomous budget increases, false reviews, spam or mass doorway websites. Paid execution intentionally absent from bootstrap; production requires transaction-safe cost reservation, reconciliation, duplicate protection, audit, retry and kill switch.
## Existing source evidence
Shop frontend/lib/analytics.ts emits order-submitted conversion using order number and total, not confirmed payment. backend/shop/models.py Order has payment_status, order_status, source; no full UTM/cost fields found in that file. Do not send addresses, phone numbers or buyer notes to model. Future export must separate order submitted / paid / delivered and account for refunds. Existing portal GitHub deployments remain independent.
## Official references
https://help.openai.com/en/articles/9186755-managing-projects-in-the-api-platform
https://developers.facebook.com/docs/graph-api/reference/page/
https://developers.facebook.com/docs/instagram/platform/instagram-api/changelog/
https://developers.google.com/my-business/content/prereqs
https://developers.google.com/google-ads/api/docs/api-policy/access-levels
https://developers.google.com/webmaster-tools/
https://developers.google.com/analytics/devguides/reporting/data/v1
