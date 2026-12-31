# Daily pack renewal

A UTC run surveys fresh npm version lists once per dependency. Compare stable exact versions against each supported major's base and explicit release files. Report every unpinned version from the earliest explicit pin, including gaps below a later pin, and every higher unsupported major. Never change installed dependencies or infer support from a range, latest tag or successful download.

## Evidence and authority

Only complete proof for an immutable upstream commit, explicit companion versions, successful candidate mapping and reproducible failure and working controls for every blocking rule on the exact published package can qualify a release. Run untrusted packages only in isolated disposable jobs without credentials, write permissions, signing material or shared caches. Never execute their output in privileged jobs.

At packs main 49a92086688478e9635dd79ac46ffbe02bc78bdd, upstream.mjs survey follows latest, candidate maps source links and may exit 2 for partial coverage. The 97 JSON fixture files exercise analyzer behavior. No per-version published-package runtime runner exists here. The catalog-check action compiles the pinned released parsers and checks identity. None of these proves runtime behavior. Thus every new version currently needs review. No automatic new support claims or bot PRs until that gate exists.

## Publication

Use the existing release workflow and signed catalog-v2 branch. Record a dated Markdown changelog there with verified exact versions and revisions, unsupported or pending items with reasons, and explicit no-change status. A successful daily snapshot advances catalog-YYYY.MM.DD.0 even with no new evidence. Keep historical source commits and packVersion intact. Require successful main validation at the exact source SHA. Stop on payload drift, stale heads, conflicting tags or unavailable permissions. Preserve prerelease isolation and legacy Latest. Retry only identical snapshots. Never write main.

Future verified changes need protected PRs and required checks on the exact expected head. GITHUB_TOKEN-created PRs cannot be assumed to run checks. Queue for maintainer action if creation, checks or merge authority are missing. No new credentials, engine work or owner policy.
