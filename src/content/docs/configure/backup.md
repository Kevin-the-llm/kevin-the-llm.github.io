---
title: Back up, restore and uninstall
description: Copy Kevin's data to a safe place, bring it back, and remove Kevin without losing it by accident.
sidebar:
  order: 11
---

:::danger[Uninstalling deletes the data]
`helm uninstall` deletes Kevin's volume claims. On most clusters, the data goes with them: every chat, memory, event, email and task. Turning a part off, such as `tasks.enabled: false`, deletes that part's volume too. Make a backup first.
:::

## What to back up

You need the `my-values.yaml` you installed with, the Secret, and the volumes in the table below. Kevin Email, Kevin Calendar, Kevin Maps and Kevin Tasks encrypt what they store with keys from the Secret, so their volumes are useless without it.

| Volume | What is on it |
| --- | --- |
| `kevin-mongodb` | LibreChat's accounts and chats |
| `kevin-librechat` | Files and pictures from the chats |
| `kevin-openwebui` | Accounts and chats, if you chose Open WebUI |
| `kevin-memory-mcp` | Memories |
| `kevin-errand-runner` | Errands |
| `kevin-inbox` | What the inbox keeps for [Kevin's memory](/apps/memory/) |
| `kevin-calendar`, `kevin-mail`, `kevin-tasks` | Events, mail and tasks |
| `kevin-maps-store` | Saved places of Kevin Maps |
| `kevin-secure-relay` | The relay of Kevin Texts' secure chat |
| `kevin-ntfy` | Push messages |

You only have the volumes of the parts you turned on. The names start with the release name, which is `kevin` in this guide.

`kevin-ollama`, `kevin-comfyui` and `kevin-kiwix` hold big downloads that you can get again. `kevin-maps` holds the map, which a build makes again. `kevin-group-text-mcp` is built again from your phones' text backups.

## Make a backup

Kevin is off while you do this, because a copy of a running database can be broken.

Make an empty folder for the backup, and save this in it as `open-volume.sh`. It starts a small pod that can read one volume.

```sh
#!/bin/sh
# Starts a pod named volume-helper with one of Kevin's volumes at /data.
set -e
kubectl -n kevin apply -f - <<EOF
apiVersion: v1
kind: Pod
metadata:
  name: volume-helper
spec:
  containers:
    - name: helper
      image: busybox:1.37
      command: [sleep, "86400"]
      volumeMounts:
        - {name: data, mountPath: /data}
  volumes:
    - name: data
      persistentVolumeClaim: {claimName: "kevin-$1"}
  terminationGracePeriodSeconds: 0
EOF
kubectl -n kevin wait --for=condition=Ready pod/volume-helper --timeout=5m
```

Save this next to it as `backup-kevin.sh`:

```sh
#!/bin/sh
# Copies each of Kevin's volumes into a .tar.gz file in this folder.
set -e
for volume in librechat mongodb openwebui memory-mcp errand-runner inbox \
              calendar mail maps-store tasks secure-relay ntfy; do
  if ! kubectl -n kevin get pvc "kevin-$volume" > /dev/null 2>&1; then
    continue   # this part is off
  fi
  ./open-volume.sh "$volume"
  kubectl -n kevin exec volume-helper -- tar -czf - -C /data . > "$volume.tar.gz"
  gzip -t "$volume.tar.gz"
  kubectl -n kevin delete pod volume-helper
done
```

Then, in that folder:

1. Copy your values and the Secret.

   ```sh
   helm -n kevin get values kevin -o yaml > my-values.yaml
   kubectl -n kevin get secret kevin-secrets -o yaml > kevin-secrets.yaml
   helm -n kevin list
   ```

   Write down the chart version that the last command shows.

2. Stop Kevin.

   ```sh
   kubectl -n kevin scale deployment -l app.kubernetes.io/instance=kevin --replicas=0
   ```

   Wait until `kubectl -n kevin get pods` shows none of them running.

3. Copy the volumes.

   ```sh
   chmod +x open-volume.sh backup-kevin.sh
   ./backup-kevin.sh
   ```

   If it stops halfway, run `kubectl -n kevin delete pod volume-helper` before you try again.

4. Start Kevin again.

   ```sh
   kubectl -n kevin scale deployment -l app.kubernetes.io/instance=kevin --replicas=1
   ```

Keep the folder off the cluster, somewhere only you can open, because the chats and memories in it are not encrypted. Move `kevin-secrets.yaml` to another safe place, such as a password manager. Anyone who has both can read everything.

## Restore

Restoring replaces what is in the volumes now. If you still have Kevin running, make a fresh backup in another folder first.

1. On a new cluster, bring back the Secret and install the chart version you wrote down. Skip this if Kevin is still installed.

   ```sh
   kubectl create namespace kevin
   kubectl -n kevin apply -f kevin-secrets.yaml
   helm install kevin oci://ghcr.io/kevin-the-llm/charts/kevin \
     --version <chart version> --namespace kevin --values my-values.yaml
   ```

   Use `kubectl apply` for the Secret, not `kubectl replace`. The file still holds ids from the old cluster, and `apply` ignores them when it makes a new Secret.

   Wait until `kubectl -n kevin get pvc` shows every volume as `Bound`.

2. Stop Kevin, as in step 2 of the backup.

3. In the backup folder, save this as `restore-kevin.sh`:

   ```sh
   #!/bin/sh
   # Replaces what is in Kevin's volumes with the .tar.gz files in this folder.
   set -e
   for backup_file in *.tar.gz; do
     volume="${backup_file%.tar.gz}"
     ./open-volume.sh "$volume"
     kubectl -n kevin exec volume-helper -- find /data -mindepth 1 -delete
     kubectl -n kevin exec -i volume-helper -- tar -xzf - -C /data < "$backup_file"
     kubectl -n kevin delete pod volume-helper
   done
   ```

   Then run it:

   ```sh
   chmod +x open-volume.sh restore-kevin.sh
   ./restore-kevin.sh
   ```

4. Start Kevin again, as in step 4 of the backup. On a new cluster, [pull the chat model](/start/first-sign-in/#pull-the-chat-model) again too.

Try a restore once before you need it, on a test cluster if you have one.

## Uninstall

Make a backup first. You can also tell the cluster to keep the disks behind the volumes:

```sh
for volume in $(kubectl -n kevin get pvc -o jsonpath='{.items[*].spec.volumeName}'); do
  kubectl patch pv "$volume" -p '{"spec":{"persistentVolumeReclaimPolicy":"Retain"}}'
done
```

Now remove Kevin:

```sh
helm uninstall kevin --namespace kevin
```

The Secret stays, because the chart didn't make it. Disks that you kept show as `Released` in `kubectl get pv`. A new install doesn't use them. It starts empty, and you restore your backup into it. Delete the kept disks yourself when you no longer need them.

To remove the Secret as well, delete the namespace with `kubectl delete namespace kevin`. Kevin Email, Kevin Calendar, Kevin Maps and Kevin Tasks can't read their backups without it, so check that you have your copy.
