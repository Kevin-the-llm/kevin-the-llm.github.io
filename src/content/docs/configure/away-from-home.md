---
title: Away from home
description: Reach Kevin through a VPN, and what still works without one.
sidebar:
  order: 10
---

Kevin is made for your home network. To reach him from elsewhere, connect the phone to your home with a VPN, such as WireGuard. Don't open Kevin to the internet.

## Set up the VPN

The chart doesn't include a VPN. Run one on your router or a server at home. Then check three things:

- **The route.** The VPN has to lead phones to your ingress controller's address.
- **The names.** A phone on the VPN has to find `kevin.example.com` and Kevin's other host names. Let the VPN use your home's DNS server.
- **The certificates.** The apps only use `https`, on the VPN too. With Let's Encrypt, use the DNS challenge, because the usual check has to reach your server from the internet.

Give each phone its own preshared key if your VPN can. It protects traffic that someone records today from the computers of the future.

To test it, turn off Wi-Fi on the phone, turn on the VPN and open `https://kevin.example.com/.well-known/kevin` in its browser. You should see a short list of addresses.

## Tell the apps about the VPN

Kevin Email, Kevin Calendar and Kevin Tasks can show whether a phone is connected at home or over the VPN. Give them the addresses that your VPN hands out to phones:

```yaml
mail:
  vpnNets: "10.13.13.0/24"
calendar:
  vpnNets: "10.13.13.0/24"
tasks:
  vpnNets: "10.13.13.0/24"
```

That is the default. Separate several networks with commas. The setting only changes what the apps show. It doesn't let anyone in or keep anyone out.

## Without the VPN

| App | What still works |
| --- | --- |
| Kevin Calendar | You see your events and can change them. The changes are sent when the phone reaches home again. |
| Kevin Tasks | The same for your tasks. Reminders still ring. |
| Kevin Texts | Normal texts. Secure chat and Kevin's help need the server. |
| Kevin | Reminders that are already on the phone still ring. Chats and errands need the server. |

Push messages from ntfy wait until the phone reaches home too.

If an app asks "Are you at home or on the VPN?", see [Troubleshooting](/configure/troubleshooting/#the-app-cant-find-the-server).
