# Existing Render marketing bridge
Production shop repo PR #74: https://github.com/darkotosic/cvecararuma.rs/pull/74
No new Render resource. Lotosbot stays inactive; no existing chatbot settings changed.
The support repository calls a fixed authenticated GET endpoint. No OpenAI or Meta keys belong here. Only the dedicated bridge token is required, stored as GitHub Actions secret and matching Render ENV. Never put secrets into git, workflow parameters or logs.
1. Rotate exposed shop credentials before enabling bridge; preserve database and verify checkout/mail.
2. Run shop Django tests, merge PR #74 only after review, keep MARKETING_BRIDGE_ENABLED=false initially.
3. Add independent random MARKETING_BRIDGE_TOKEN to Render and this repo's Actions secrets. Set MARKETING_BRIDGE_ENABLED=true only after review.
4. Merge support bridge PR after tests, manually run Marketing bridge readiness. No automatic schedule in this version.
5. Local offline test: node marketing-agent/bridge.mjs --test.
Bridge returns fixed 90-day cohort aggregate, not incremental revenue or profit. Logs do not contain counts or money. No automated publishing, paid campaigns or AI execution. Future AI integration uses MARKETING_OPENAI_API_KEY in existing Render backend, separate from inactive chatbot. Actual financial data, pricing and attribution must be validated before optimization.
