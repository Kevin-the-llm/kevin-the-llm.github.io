---
title: Upgrading
description: Move to a newer chart version.
sidebar:
  order: 6
---

Each chart version runs one kevin-server release, listed as `appVersion` in the chart. To try another kevin-server release without a new chart, set `kevinServer.version`.

[Make a backup](/configure/backup/) first. An upgrade can change a database so that the older version can't read it.

To upgrade:

```sh
helm upgrade kevin oci://ghcr.io/kevin-the-llm/charts/kevin \
  --version <new version> --namespace kevin --values my-values.yaml
```

Before you upgrade, read the notes for each version between yours and the new one in the [kevin-deploy README](https://github.com/kevin-the-llm/kevin-deploy#upgrading). Most versions need no changes. The ones that do say exactly what to change.
