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

The Pages workflow builds every pull request and publishes `main`.
`/fdroid/` belongs to the [F-Droid repo](https://github.com/kevin-the-llm/fdroid),
so no page here may use that path.
