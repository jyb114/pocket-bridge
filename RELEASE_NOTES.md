# Pocket Bridge 1.0.0-preview.25

## Phone conversations and images

- Returning to a suspended page restores the conversation without resending messages. If the connection stays down for over a minute, an open conversation keeps checking every 20 seconds while the page is visible and online.
- Open **Files**, choose a PNG, JPEG, GIF or WebP image up to 8 MB, then use **Save** below the preview. The same workspace permissions apply.
- After updating the computer, refresh the phone page and approve the update once if prompted. Keep your existing pairing data.

## Connection recovery

- Pocket Bridge checks that a new public link leads back to the current gateway before offering it or sending a notification. A delayed DNS answer can recover on the same address.
- If Cloudflare refuses a new Quick Tunnel with HTTP 429, the bridge waits about an hour. Windows retries when it can confirm the original gateway and establish that the previous launch left no conflicting process. Other systems may require starting the launcher again.
- The desktop console distinguishes DNS delays, rate limits and uncertain process ownership. If the backup passes its public check, the console offers a shortcut to it. The phone still needs its own authorization there.

Keep the bridge running and keep your existing key. If both public links fail, use configured local HTTPS on the same Wi-Fi or wait for service to return. Both Quick Tunnels share one provider. Check the conversation before resending any interrupted instruction.

## Starting from DSH

The launcher checks the port the gateway actually opened, including custom ports and fallback ports. Pairing through the local test browser now lands on the phone interface. Keep using the private phone link on your phone.

## Getting started

1. Install the Windows preview or add the verified plugin archive to your supported DSH installation. Keep DSH running on your computer.
2. In the plugin, open DSH Settings and copy the private phone link once the gateway is ready. Open **Show connection** to use the QR code. The Windows app also provides a connection console.
3. Open the link in your phone browser and follow the pairing instructions. Keep the link and pairing code private.

## Scope and limitations

The public build uses the existing tunnel and local connection options. Quick Tunnel addresses can change. The separate free fixed-address test is limited to enrolled computers and is not included in this distribution. This release does not certify all DSH versions, mobile browsers or network conditions. See [DSH compatibility](docs/DSH-COMPATIBILITY.md) before updating.

The Windows preview is unsigned. Verify the downloaded file against SHA256SUMS.txt. The plugin archive and its verification report accompany the release. No npm login is needed for the GitHub archive.
