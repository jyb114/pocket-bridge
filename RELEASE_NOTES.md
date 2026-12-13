# Pocket Bridge 1.0.0-preview.22

This DSH preview makes the phone connection easier to find and reduces the amount of data needed to show your conversation list.

## Getting started

1. Install the Windows preview or add the verified plugin archive to your supported DSH installation. Keep DSH running on your computer.
2. In the plugin, open DSH Settings and copy the private phone link once the gateway is ready. Open **Show connection** to use the QR code. The Windows app also provides a connection console.
3. Open the link in your phone browser and follow the pairing instructions. Keep the link and pairing code private.

## Changes

- The conversation list sends titles, model choices and the status fields the sidebar needs. Open a conversation for its history.
- Repeated chat connection failures now back off even when the project list reloads successfully. Reconnecting does not resend messages.
- The optional backup link reminder leaves the composer available. Tap the reminder to check the alternate link.
- The phone loads the legacy adapter on demand. Verified code updates fetch up to three resources concurrently and retain the trusted version if verification fails.
- Concurrent requests for the same thumbnail can share a conversion. Existing project file permissions remain in force.
- Ordinary gateway diagnostics omit pairing codes, private link paths and query values.

## Scope and limitations

The public build uses the existing tunnel and local connection options. Quick Tunnel addresses can change. The separate free fixed-address test is limited to enrolled computers and is not included in this distribution. This release does not certify all DSH versions, mobile browsers or network conditions. See [DSH compatibility](docs/DSH-COMPATIBILITY.md) before updating.

The Windows preview is unsigned. Verify the downloaded file against SHA256SUMS.txt. The plugin archive and its verification report accompany the release. No npm login is needed for the GitHub archive.
