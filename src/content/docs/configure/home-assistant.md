---
title: Home Assistant
description: Connect Kevin to Home Assistant for to-dos, a calendar, house commands and voice.
sidebar:
  order: 3
---

With Home Assistant connected, Kevin can:

- add to and read Home Assistant to-do lists
- keep his own calendar
- run quick house commands
- use Home Assistant's own tools in the chat
- listen and speak in the app's voice mode

If you turn on [Kevin Tasks](/apps/tasks/), Kevin's to-dos go to each person's own list there and no longer to Home Assistant.

Without Home Assistant, those parts are off and the rest of Kevin works as normal. The house's weather then needs a ZIP code set in the app.

## Turn it on

Make a long-lived access token in Home Assistant (your profile, then Security) and add it to the Secret as `HA_TOKEN`. Then set:

```yaml
homeAssistant:
  enabled: true
  url: http://homeassistant.local:8123
  todoEntity: todo.assistant
  calendarEntity: calendar.assistant
  sttEntity: stt.faster_whisper
  ttsEntity: tts.piper
```

`todoEntity` and `calendarEntity` are Kevin's own to-do list and calendar. Make them in Home Assistant first. Voice mode needs a speech-to-text entity and a text-to-speech entity, such as Faster Whisper and Piper.
