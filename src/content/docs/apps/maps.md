---
title: Kevin Maps
description: Set up the map server, the Android app and the website.
sidebar:
  order: 8
---

Kevin Maps has a map, search and directions, on Android and in the browser. Your own server works out every search and every route, so no company learns where you go. On Android it also guides you turn by turn.

The map covers Iowa, Illinois, Minnesota, Missouri, Nebraska, South Dakota and Wisconsin. It knows traffic jams only on Iowa's freeways and a few other Iowa highways. Everywhere else, the times are for a free road.

## Turn it on

Kevin Maps needs LibreChat as the chat server, 100 GiB of disk, and 24 GiB of memory for about half an hour a month.

```yaml
maps:
  enabled: true
  host: maps.example.com
  users: [jane.doe@example.com, sam.doe@example.com]
```

`host` is both the website and the address that the app uses. Only the people in `users` can sign in, or everyone with a Kevin login when you set `maps.everyLogin: true`. The pictures of the map need no login, so keep the host at home or behind your [VPN](/configure/away-from-home/).

The app is empty until the first map is built. Start it yourself, or wait for the 22nd of the month:

```sh
kubectl -n kevin create job first-map --from=cronjob/kevin-maps-build
```

It downloads several gigabytes of public data and takes about half an hour. A new map is made each month after that. The server tries known searches and trips on it first, and keeps the old map if one fails.

Install the app from the [F-Droid repo](/apps/fdroid/) or [Releases](https://github.com/kevin-the-llm/kevin-maps/releases), then sign in with your Kevin login. The sign-in screen also has a demo that needs no server.

Set `maps.ingressNetwork` to your cluster's pod network if that is not in `10.0.0.0/8`. Otherwise the whole household shares one limit of sign-in tries.

## Saved places

People can save places like home and work, and see their recent searches. The server encrypts them. Make the key with the image version in the chart's `maps.version`, put it in the [Secret](/start/install/#make-the-secret) as `KEVINMAPS_STORE_KEY`, and keep a copy offline:

```sh
docker run --rm ghcr.io/kevin-the-llm/kevin-maps:<version> python -m kevinmaps.store.crypto
```

Then restart the `kevin-maps` deployment. Everything else works without the key.

## Photos from above

A button over the map shows photos of Iowa from above, with the names on top. They are from the U.S. Geological Survey, and the newest are from 2023. Your server downloads all of them before anybody looks, so nobody learns which places you look at.

The button appears when the download is done. That takes more than a day and 14 GB of the maps volume. It starts on its own on Sunday at 3 AM, or when you start it yourself:

```sh
kubectl -n kevin create job first-photos --from=cronjob/kevin-maps-satellite
```

For no photos, set `maps.satelliteSchedule` to `""`.

## Look around

- **Tap a place** on the map to see what it is. Hold any other spot for its address and the way there.
- **Search** shows all results on the map, not only in the list.

## Plan a trip

- **Stops.** Add up to eight stops, and drag them into another order.
- **Tolls and highways.** Avoid either of them. The app remembers it.
- **Time.** Say when you want to leave or arrive. The app tells you when to go, and can set an alarm for it. It counts no traffic for later.
- **All turns.** The list shows every turn before you leave, and a tap on the next turn opens it during the trip.

## On the way

- **Turn by turn.** The app shows and says each turn, also while the screen is off. When you leave the route, it asks your server for a new one.
- **Speed limit.** The app shows the limit and your speed on a drive. The number turns red from more than 5 mph over. In Iowa it knows the limit on nearly every road, and in the other states mostly on highways.
- **Lanes.** At most freeway exits it shows which lanes to take.
- **Without a connection.** The route and the map along it are on your phone until the trip ends. You can follow it to the end, but the app can't find a new route until your phone reaches the server again.
- **Stops.** Search for gas, food, a restroom or anything else along the route. Each result says how many minutes it adds, and a tap adds the stop.
- **Closed roads and traffic jams.** In Iowa and Minnesota, routes go around closed roads, and show crashes and roadwork. Snow and ice also show in Nebraska, South Dakota, Wisconsin and Illinois. Slow traffic shows on Iowa's freeways, where the state has sensors. The server downloads all of this from the Iowa DOT every five minutes, for whole states. It never tells them about a trip.

## Where you parked

When a drive ends, the app remembers where the car is, and shows a P on the map. "I parked here" in the menu does the same. A tap on "Walk there" shows the way back. The place stays on your phone, and the app forgets it with the next drive or after two days.

## Share a trip

During a trip on Android, tap the button with the two people and pick who can see it. They see on their map where you are and when you arrive, on Android or in the browser. It stops by itself when the trip ends, and you can stop it earlier with the same button.

- You can pick everyone who may sign in to Kevin Maps, once they have opened it. Someone who stays away for 30 days drops off the list until they open it again. There are no links for others.
- It needs the key for [saved places](#saved-places), because the server keeps the names encrypted.
- Without a connection, the others keep seeing your last position and how old it is, for up to 30 minutes.

## Share where you are

Open "People" in the menu to share your place without a trip: for an hour, for today, or until you stop. The same page shows who shares with you, also in the browser. Sharing itself needs the Android app.

- Your phone tells where it is when you open the app and about every 15 minutes, and less often while it lies still. So the place can be some minutes old, and the page says how old.
- To go on while the app is closed, Android needs "Allow all the time". The app explains it when you share for the first time.
- Away from home, the phone needs your [VPN](/configure/away-from-home/) to reach the server.

## Ask Kevin

Type a sentence like "coffee on the way home", or say it on the phone. Kevin reads only the sentence. The app finds the places and the way, and a trip starts only after your tap.

For this the service needs a LibreChat account of its own. [Make one](/start/first-sign-in/#make-the-accounts), and put its login in the Secret as `KEVINMAPS_LIBRECHAT_EMAIL` and `KEVINMAPS_LIBRECHAT_PASSWORD`. Kevin Calendar can use the same account.

| Say | What happens | Needs |
| --- | --- | --- |
| "Coffee on the way home" | Places along the route | |
| "Take me to the dentist" | The address of that event in your calendar | [Kevin Calendar](/apps/calendar/) |
| "When do I have to leave?" | The time to leave for your next event, and an alarm if you want one | [Kevin Calendar](/apps/calendar/) |
| "Is the library open?" | The place's usual hours | |
| "Mute", "Stop" | Works during a trip, without asking Kevin | |

Speaking needs `homeAssistant.enabled`, because the sound goes to the same speech program as in the Kevin app. Nobody keeps it.

Many places have no hours on the map. With `webSearch.enabled`, a tap looks them up on the web. Only the name and town of the business go to the search engines.

## Directions from other apps

On a phone with Kevin Maps, "take me to the library" in the Kevin app opens it. Other apps can open addresses in it too, when you pick Kevin Maps.
