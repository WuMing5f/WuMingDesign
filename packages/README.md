# Local candidate packaging

Requires Node.js 18+; no npm dependencies, network requests or credentials. From repo root:

```sh
node scripts/wuming.mjs validate
node scripts/wuming.mjs pack ./wuming-alpha-internal
```

Pack creates a new directory containing eight independent skill folders and a SHA-256 manifest. It fails if the output already exists; it does not publish or create a platform-specific package. Load one complete skill folder using host documentation. Keep candidate files private until license and release approval. A local structural check is not the official Agent Skills validator; see https://agentskills.io/specification .
