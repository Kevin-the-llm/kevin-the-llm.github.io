---
title: Troubleshooting
description: What to check when pods don't start, a sign-in fails or an app can't find the server.
sidebar:
  order: 12
---

## Find out what is wrong

```sh
kubectl -n kevin get pods
kubectl -n kevin describe pod <pod name>
kubectl -n kevin logs deploy/kevin-librechat -c librechat
```

The first command shows which pod has a problem. The end of the second says why it doesn't start. The third shows the messages of a running one, here the chat server.

## Helm stops with an error

The chart checks your values before it changes anything.

| Message | What to do |
| --- | --- |
| `… need chat.type librechat` | Kevin Email, Calendar, Tasks and Texts work with LibreChat only. Set `chat.type: librechat`, or turn them off. |
| `ollama.externalUrl is needed when ollama.enabled is false` | Give the address of your own Ollama, or let the chart run one. |
| `… must hold whole email addresses` | A name like `jane` is in that list. Write `jane.doe@example.com`. |

## A pod doesn't start

| Status | What it means |
| --- | --- |
| `CreateContainerConfigError` | A key is missing from the Secret. `describe pod` names it. See [Make the secret](/start/install/#make-the-secret). |
| `ImagePullBackOff` | The cluster can't download the image. It needs to reach `ghcr.io` and `pkg-containers.githubusercontent.com`. |
| `Pending`, for Ollama or ComfyUI | No free NVIDIA card. Check the device plugin, or see [What you need](/start/requirements/#a-graphics-card). |
| `Pending`, for any other pod | Often the volume. Check `kubectl -n kevin get pvc`: the cluster needs a default storage class. |

## Kevin doesn't answer in the chat

The model may not be there yet. Check with `kubectl -n kevin exec deploy/kevin-ollama -- ollama list`, and [pull it](/start/first-sign-in/#pull-the-chat-model) if it's missing.

## The app can't find the server

The app says "Kevin can't be reached. Are you at home or on the VPN?" or "The app cannot reach that address."

1. Open `https://kevin.example.com/.well-known/kevin` in the phone's browser, with your own host name.
2. If the page doesn't open, the phone can't reach your ingress controller. Check the Wi-Fi or [the VPN](/configure/away-from-home/), then the DNS name.
3. If the browser warns about the certificate, see [below](#the-app-doesnt-trust-the-certificate).
4. If the page opens, compare its addresses with your values. [The well-known address](/reference/well-known/) explains each one.

"This Kevin server has no service for" an app means that the app is missing from that page. Turn the part on in your values.

If you wrote [your own ingresses](/configure/addresses/#your-own-ingresses), also set `ingress.ownIngresses: true`. Without it, the page leaves out the errand runner.

## The app doesn't trust the certificate

The certificate has to cover [every host name](/configure/addresses/#certificates) you use. If you made it with your own certificate authority, each phone needs [a few steps](/configure/addresses/#your-own-certificate-authority) first.

## Sign-in fails

People sign in with the whole email address of their [chat account](/start/first-sign-in/#make-the-accounts). If they forgot the password, [reset it](/configure/people/#a-forgotten-password-or-a-lost-phone).

"This account can't use" an app means that the person's address is missing from that part's `users`, such as `mail.users`. Add it and upgrade.

If one person's wrong tries lock out everyone, set `ingressNetwork` of that part, such as `tasks.ingressNetwork`, to your cluster's pod network. The household shares one limit until you do.

A login [ends after 90 days](/configure/people/#the-90-day-sign-out), so everyone has to sign in again now and then.

## Mail, link previews or web search don't work

The outbound rules may not fit your cluster, or your mail server is at home. Set `networkPolicies.egress: false`. See [Network rules](/configure/network-rules/#outbound).

## Reminders come late

Allow alarms for the app in the phone's settings: Apps, Special app access, Alarms & reminders.

## Report a bug

Open an issue in the repository of the part that has the problem, on [GitHub](https://github.com/kevin-the-llm). Leave passwords, addresses and private messages out of the logs you paste.
