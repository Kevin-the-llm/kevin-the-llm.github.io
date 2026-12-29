---
title: Upgrading
description: Move to a newer chart version.
sidebar:
  order: 9
---

Each chart version runs one kevin-server release, listed as `appVersion` in the chart. To try another kevin-server release without a new chart, set `kevinServer.version`.

[Make a backup](/configure/backup/) first. An upgrade can change a database so that the older version can't read it.

To upgrade:

```sh
helm upgrade kevin oci://ghcr.io/kevin-the-llm/charts/kevin \
  --version <new version> --namespace kevin --values my-values.yaml
```

The [kevin-deploy README](https://github.com/kevin-the-llm/kevin-deploy#upgrading) has notes for each version. Read the ones between yours and the new one before you upgrade, because some versions need a change in your values.
