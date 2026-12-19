# @anthropic-ai/sdk

The [pack](../pack.json) pins the official Anthropic TypeScript SDK, [@anthropic-ai/sdk](https://registry.npmjs.org/@anthropic-ai/sdk/1.23.0), at 1.23.0. The published package declares no `engines` field, so the pack carries no `manifest` block and no Node engines rule; the documented runtime baseline lives in a best practice.

It blocks four things: two first-party credential options passed to `new Anthropic()`, a non-integer or negative `maxRetries`, the removed legacy `completions.create` resource, and the `unrestrictedPaths` context field that the agent toolset now rejects. It reports `messages.create` argument contracts (`model`, `max_tokens`, `messages`) and the missing-await case as advisory, and requires no inline `apiKey` — the constructor reads `ANTHROPIC_API_KEY`.

The pack also carries 27 `bestPractices` across five topics: core, messages and streaming, tools and structured output, caching and batches, retries timeouts and errors.

The [evidence](evidence.md) records the pinned upstream lines, the paired rejection tests, the synthetic examples and every deliberate zero-FP omission. The [SDK contracts](sdk-contracts.md) inventory 50 runtime contracts of the 1.23.0 API.
