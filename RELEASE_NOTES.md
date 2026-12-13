# Pocket Bridge 1.0.0-preview.24

On some phones, approving an update could leave the conversation stuck on a component error. The phone now gives the main script high priority without preloading the previous warning.

Refresh the existing phone page. If you just updated your own computer and the phone asks you to verify the change, approve the update once. Keep your pairing data. If the change was unexpected, check the computer first.

## Getting started

1. Install the Windows preview or add the verified plugin archive to your supported DSH installation. Keep DSH running on your computer.
2. In the plugin, open DSH Settings and copy the private phone link once the gateway is ready. Open **Show connection** to use the QR code. The Windows app also provides a connection console.
3. Open the link in your phone browser and follow the pairing instructions. Keep the link and pairing code private.

## Phone updates

- The browser loads the UI through a single deferred script. The update still requires code verification.
- The gateway, pairing flow and encryption settings are unchanged.

## Included from Preview 23

- The phone reconnects when the network returns and checks stalled connections. Your draft stays in the composer. Reconnecting never resends a command.
- A long queue or active goal can no longer push the send controls off a small screen. Dismiss the keyboard to see the queue and goal again.
- Use the model and activity shortcuts in chat. On very narrow screens, open conversation settings for permissions.
- Local DSH discovery overlaps independent checks. Large messages arriving in small pieces use fewer memory copies.
- The first send to an existing conversation still requires review. The duplicate warning appears once.

## Scope and limitations

The public build uses the existing tunnel and local connection options. Quick Tunnel addresses can change. The separate free fixed-address test is limited to enrolled computers and is not included in this distribution. This release does not certify all DSH versions, mobile browsers or network conditions. See [DSH compatibility](docs/DSH-COMPATIBILITY.md) before updating.

The Windows preview is unsigned. Verify the downloaded file against SHA256SUMS.txt. The plugin archive and its verification report accompany the release. No npm login is needed for the GitHub archive.
