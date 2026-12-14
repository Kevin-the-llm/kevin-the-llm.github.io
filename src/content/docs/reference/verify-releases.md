---
title: Verify releases
description: Check that an image, chart or APK was built by Kevin's own release workflows.
sidebar:
  order: 4
---

Kevin's images, Helm chart and APKs are built by GitHub Actions in public repositories, with signed SLSA build provenance.

## Images and the chart

With the GitHub CLI:

```sh
gh attestation verify oci://ghcr.io/kevin-the-llm/IMAGE:VERSION \
  --bundle-from-oci \
  --repo kevin-the-llm/REPO \
  --signer-workflow kevin-the-llm/.github/.github/workflows/attest-oci.yml
```

For example, `IMAGE` is `errand-runner` and `REPO` is `kevin-server`.

## APKs

Each APK on a Releases page has a `.sha256` file beside it:

```sh
sha256sum -c kevin-app-<version>.apk.sha256
```

The [F-Droid repo](/apps/fdroid/) checks the checksum and the build provenance of every APK before it offers it.

Pin versions in your deployments. No `latest` tag is published.
