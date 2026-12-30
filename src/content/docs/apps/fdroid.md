---
title: F-Droid repo
description: Install and update the Kevin apps with F-Droid.
sidebar:
  order: 10
---

The Kevin F-Droid repo has Kevin, Kevin Calendar, Kevin Email, Kevin Maps, Kevin Tasks and Kevin Texts. Once it's added, F-Droid installs and updates them like any other app.

## Add it

In the F-Droid app, open Settings, then Repositories, tap +, and add:

```text
https://kevin-the-llm.github.io/fdroid/repo
```

## Where the apps come from

Each app in the repo is the same signed APK as on its repository's Releases page. Before an APK goes into the repo, the publish workflow checks its `.sha256` file and its build provenance. It only accepts an APK that the app's own release workflow built on `main` on a GitHub-hosted runner, and that is signed with the same key as the other Kevin apps.

The repo is rebuilt after each app release and every six hours. The newest version of each app is offered, and the one before it stays downloadable.

The build is in [kevin-the-llm/fdroid](https://github.com/kevin-the-llm/fdroid).
