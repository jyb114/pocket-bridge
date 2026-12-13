# Pocket Bridge 1.0.0-preview.23

The phone view keeps Send and Stop within reach when the keyboard opens. You can switch models, check permissions and open activity without leaving the conversation.

## Getting started

1. Install the Windows preview or add the verified plugin archive to your supported DSH installation. Keep DSH running on your computer.
2. In the plugin, open DSH Settings and copy the private phone link once the gateway is ready. Open **Show connection** to use the QR code. The Windows app also provides a connection console.
3. Open the link in your phone browser and follow the pairing instructions. Keep the link and pairing code private.

## Changes

- The phone reconnects when the network returns and checks stalled connections. Your draft stays in the composer. Reconnecting never resends a command.
- A long queue or active goal can no longer push the send controls off a small screen. Dismiss the keyboard to see the queue and goal again.
- Use the model and activity shortcuts in chat. On very narrow screens, open conversation settings for permissions.
- Local DSH discovery overlaps independent checks. Large messages arriving in small pieces use fewer memory copies.
- The first send to an existing conversation still requires review. The duplicate warning appears once.

## Scope and limitations

The public build uses the existing tunnel and local connection options. Quick Tunnel addresses can change. The separate free fixed-address test is limited to enrolled computers and is not included in this distribution. This release does not certify all DSH versions, mobile browsers or network conditions. See [DSH compatibility](docs/DSH-COMPATIBILITY.md) before updating.

The Windows preview is unsigned. Verify the downloaded file against SHA256SUMS.txt. The plugin archive and its verification report accompany the release. No npm login is needed for the GitHub archive.
