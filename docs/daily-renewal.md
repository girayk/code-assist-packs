# Daily pack renewal

A UTC run surveys fresh npm version lists once per dependency. Compare stable exact versions against each supported major's base and explicit release files. Report every unpinned version from the earliest explicit pin, including gaps below a later pin, and every higher unsupported major. Never change installed dependencies or infer support from a range, latest tag or successful download.

## Evidence and authority

Only complete proof for an immutable upstream commit, explicit companion versions, successful candidate mapping and reproducible failure and working controls for every blocking rule on the exact published package can qualify a release. Run untrusted packages only in isolated disposable jobs without credentials, write permissions, signing material or shared caches. Never execute their output in privileged jobs.

At packs main 49a92086688478e9635dd79ac46ffbe02bc78bdd, upstream.mjs survey follows latest, candidate maps source links and may exit 2 for partial coverage. The 97 JSON fixture files exercise analyzer behavior. That base had no published-package runner. The catalog-check action compiles the pinned released parsers and checks identity. None of these proves runtime behavior. Only the reviewed Resend v6 fingerprint now has runtime coverage. Treat all other lines as review items.

Attempt the newest Resend v6 gap first. If it fails, rotate one older gap by UTC day across the ascending queue. Stop after one success or two attempts. For each candidate, bind the exact npm version, SHA-512 integrity and locked dependencies to an isolated installation with scripts disabled. Resolve the upstream tag to a commit, check the package name and version and require both unchanged proof anchors. Run RESEND-006 against the published SDK without network or credentials. Require a valid timestamped HMAC before and after negative cases. Any failure leaves the candidate unsupported.

## Publication

Use the existing release workflow and signed catalog-v2 branch. Record a dated Markdown changelog there with verified exact versions and revisions, unsupported or pending items with reasons, and explicit no-change status. A successful daily snapshot advances catalog-YYYY.MM.DD.0 even with no new evidence. Keep historical source commits and packVersion intact. Require successful main validation at the exact source SHA. Stop on unapproved payload drift, stale heads, conflicting tags or unavailable permissions. Preserve prerelease isolation and legacy Latest. Retry only identical snapshots. Never write main.

Verified changes need protected PRs and required checks on the exact expected head. GITHUB_TOKEN-created PRs cannot be assumed to run checks. Queue for maintainer action if creation, checks or merge authority are missing. No new credentials, engine work or owner policy.


The proposal job reconstructs one release from validated scalars and explicitly dispatches validation. After the current daily catalog cycle, a protected squash merge is attempted only on a clean same-repository Actions bot PR with one exact additive commit. Require the active PR and status-check rules, all named checks and an independent offline evidence replay on the exact head. Check main immediately before requesting the merge with its expected head SHA. GitHub enforces the live rules. Missing permissions, stale heads and inconclusive results require human review. Explicitly dispatch main validation after a token merge. On the next daily run the survey independently replays runtime tests and hashes the expected file. The publisher checks the merged PR file and successful head and main validations. The only permissible addition is the matching Resend release, its empty companion set and the next revision. All other content must match signed history.

A same-day manual snapshot still receives one durable report. The report cursor hashes the corresponding prefix of signed entries for consistency only. It confers no authority. Main is sampled immediately before the fast-forward. A race after sampling cannot retarget the immutable snapshot. A changed channel rejects a divergent push. Stop for manual recovery if an existing draft lacks a matching immutable tag, target, prerelease flag or both exact assets.
