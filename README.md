# kevin-the-llm.github.io

The public docs for [Kevin](https://github.com/kevin-the-llm), served at
https://kevin-the-llm.github.io. Built with [Starlight](https://starlight.astro.build).

The pages are Markdown files in `src/content/docs/`. Kevin's colours and fonts
are in `src/styles/kevin.css`.

```sh
npm ci
npm run dev      # http://localhost:4321
npm run build    # writes dist/
```

The Pages workflow builds every pull request and publishes `main`. Every
published file has signed SLSA build provenance. To check a page:

```sh
curl -sO https://kevin-the-llm.github.io/index.html
gh attestation verify index.html --repo kevin-the-llm/kevin-the-llm.github.io \
  --signer-workflow kevin-the-llm/.github/.github/workflows/attest-files.yml \
  --source-ref refs/heads/main --deny-self-hosted-runners
```

`/fdroid/` belongs to the [F-Droid repo](https://github.com/kevin-the-llm/fdroid),
so no page here may use that path.
