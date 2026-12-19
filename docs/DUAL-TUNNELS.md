# Optional primary and backup tunnels

This feature is off by default. It supports the Windows package's Cloudflare
Quick Tunnel mode. Fixed/named tunnels, unsupported providers, private-only
connections and other operating systems do not acquire an automatic backup.
The computer console exposes the opt-in. Source configuration uses
`"tunnelBackup": { "enabled": true }` alongside a supported Quick Tunnel policy.

## If the phone cannot connect

Keep the existing key. A network failure does not require a new pairing.
If the backup has passed its public check and the phone is already paired
there, open its saved address. If both links are unavailable, use a configured
local HTTPS link on the same Wi-Fi or wait for service to return. Both
public links share the computer, its network and the same provider.

- **Waiting for DNS** means the address is still being checked. The managed
  connection keeps trying the same hostname before it considers a replacement.
- **Rate limited** means the provider refused a new Quick Tunnel. The bridge
  waits about an hour before allowing another attempt. This delay is a local
  retry policy. The provider may take longer to recover.
- **Check connection** means the public check failed or ownership could not
  be confirmed. Check the computer's internet connection and the desktop
  status. Keep unrelated tunnel processes running.

With a single Quick Tunnel, the desktop checks a pending hostname again
about once a minute. This check cannot start or stop a tunnel. When a
launch ends with HTTP 429 before issuing a hostname, Windows can retry
after the cooldown. This requires the original gateway, a matching local
diagnostic and confirmation that no tunnel from the installation is running.
On other platforms, run the launcher again after the cooldown. Managed
dual connections retry automatically when ownership checks pass.

If an instruction was interrupted, check the conversation before sending
it again. Refreshing the status does not resend it.

## What it provides

Two separately owned `cloudflared` processes connect to the same existing
loopback gateway port. Each has its own temporary hostname, generated config,
logs, process-creation identity, health checks and repair state. No second DSH
or second gateway is launched. Repairing one slot does not stop its sibling.

The gateway checks the slots about once a minute. A new hostname is offered
only after an HTTPS request through that public hostname returns the gateway's
204 probe and current boot marker. A process merely being alive is insufficient.
Readiness expires after three minutes and is invalidated by a gateway boot or
target-port change. This checks the computer-to-public-hostname route, not the
phone's current network or DSH's ability to execute an instruction.

A confirmed process exit permits repair. A live process normally needs three
spaced failed checks, and a new process has a startup grace period, before its
slot is rebuilt. Failed starts use bounded retry delays. Unknown ownership,
uncertain process termination or an interrupted spawn blocks replacement
instead of creating an untracked third endpoint.

An old single-tunnel process has no per-installation generation marker. When
enabling this feature in an already running older session, the existing tunnel
is left alive. Stop and then start the bridge from its desktop controls once to
establish the managed pair. No process is adopted solely because its name,
executable or apparent target matches.

## Saving and using the backup

Choose an automatic reminder after every 1, 3 or 5 qualifying entries, a custom
interval from 1 to 9,999, or never. The default is every entry. A fresh
mobile-page navigation or full reload counts once only after the current
login and end-to-end encryption are verified. Preferences and counts are
local to this browser origin. Internal conversation changes, SPA navigation,
reconnection, foreground restoration and controller remounts do not count.

Choosing **Never** suppresses all automatic popups, including a newly observed
other-entry origin or generation. With another interval, an address change
does not bypass the chosen frequency or open a second reminder during the
same entry. The Settings entry remains available for a manual check in every
mode. A disabled installation is identified as disabled with setup guidance,
and an unavailable route is not presented as ready. If browser storage cannot
retain the preference or count, the panel explains that the interval may
reset after a reload; a chosen **Never** remains quiet for the current page.

The authenticated visible page continues checking after the reminder is
closed. An already open panel updates in place; another active dialog is not
replaced, and deferred changes are coalesced/rechecked before showing the
latest value. Copy requires your tap.

Checks reuse the visible page's existing ten-second heartbeat: normally at least
20 seconds after a successful check, 60 seconds while disabled, and 20/40/80/120
seconds after consecutive failures. These are scheduling targets, not a delivery
SLA. Background/offline pages cannot receive real-time changes; returning to the
foreground requires a fresh authenticated check. Each read has a ten-second
deadline. Explicit browser preparation temporarily pauses automatic checks and
has its own bounded deadline. No new background service, automatic navigation,
credential preparation or daemon-role promotion is performed.

The current page origin must exactly match one of the gateway's fresh,
verified primary/backup entries. On the primary, the other entry is the backup;
on the backup, it is the primary. The page labels the address you opened as the
current entry, without swapping the daemon's slots or affecting other devices.
An old or unknown origin is not guessed. The current address is never offered
as its own fallback. When the other slot is unavailable, the page says there
is no other reachable address. When that slot returns or rebuilds, the next
successful check shows its current address. A new origin/generation still
requires explicit preparation, but cannot bypass the reminder frequency.
A newly observed identity or unavailable state clears any
previous preparation claim; returning to an old identity cannot restore it.
Uncertain/failed status reads clear address candidates rather than presenting a
cached address as current. Copy rechecks metadata; a changed or closed intent
cannot display stale copy success or select an obsolete candidate. Browser
clipboard acknowledgement is bounded separately and cannot block monitoring.
An OS/browser clipboard write already started cannot be undone, and an address
copied earlier may of course become obsolete after a later rebuild.

Reachability alone does not verify the phone browser's login or stored key.
The reminder claims preparation only after this page's explicit preparation
flow completes. After a refresh, it cannot inspect another origin's browser
storage, so it asks you to verify rather than claiming that saved credentials
still work. No page visit, refresh or health check automatically prepares an
entry or sends credentials to it.

The copied address contains no access key, encryption fragment or recovery
token. A different hostname has separate browser login cookies, encryption-key
storage, service worker and PWA state. The six-digit pairing code registers a
device but does not itself deliver the encryption key. The alternate origin
must have both login and encryption-key setup, and be tested before relying
on its saved bare address. Copying this address alone does not perform that
setup.

Choose **Prepare backup** and confirm the disclosure to open a new window.
Popup blocking stops the operation with an instruction to allow that popup;
there is no credential-link fallback. The original window opens only a bare
receiver URL, immediately severs its opener, and matches the exact destination,
window and per-attempt nonces. It first transfers a one-use, 60-second ticket.
The destination must redeem that ticket and return a fresh server receipt,
which the original window verifies through its authenticated encrypted channel,
before any encryption key is sent. The credential phase uses a MessagePort
owned by that receiver document, so a replacement document cannot inherit it.
Neither the ticket, receipt nor key goes into a navigation URL or the clipboard.

Preparation is bound to the current installation, gateway boot, port, both
source and destination slot roles/origins/generations, active device and current
access/encryption key versions. Only the two current configured Quick Tunnel
origins can prepare each other; local, old and unknown origins cannot guess an
alternate. Both slots must remain fresh and reachable while preparation completes.
Expiry, reuse, device revocation, disabling the backup or replacing that tuple
invalidates outstanding capabilities. The destination has to use its own
issued cookie and protected encrypted completion, then write and read back its
browser storage. Only then does it report that this browser origin is verified
and saved now. A failed attempt leaves untouched keys alone and attempts to roll back only
its own writes. Browser storage failures can prevent restoration; the page
does not claim successful saving unless readback succeeds. If a pinned old encryption component is present,
complete the page's normal update before retrying; preparation does not bypass
code pins. It never runs automatically on a refresh or background event.

This is not a guarantee that future browser storage, connectivity or DSH tasks
will remain available. Use the same browser context in which preparation
succeeded. The code-pinning trust-on-first-use and trusted-endpoint boundaries
in SECURITY.md still apply. Saving the key trusts that browser origin; the
receipt verifies the current gateway, not perpetual ownership of a temporary
hostname.

When a hostname is replaced, prepare the new origin again and save its current
bare address. A previously saved address can stop working; storage clearing,
private browsing, credential rotation, device revocation and expiry can also
require setup again. If the primary becomes unreachable, manually open the
saved backup. No automatic failover navigation or message resubmission occurs.

Disabling the backup retires only its verified owned process. That disable
request never revives a missing primary; a later explicit desktop Start or
primary refresh can restore the ordinary single primary without recreating
the backup. While the verified managed primary remains alive, periodic checks
continue to refresh its reachability. With backup disabled, a failed or exited
primary is reported unavailable and is not automatically rebuilt. The public
`tunnelProvider: "none"` policy does not discover, probe or recreate either
public slot. As with the existing policy, `none` alone does not prove that a
previous external process was stopped or revoke previously issued credentials.
Use the verified desktop Stop control before relying on local-only operation.

## Uncertain sends when changing pages

Do not blindly resend after losing a receipt. An accepted task may still run
without yet appearing in history or the queue. The current adapter retains an
uncertain request ID only inside the same live page. A reload, a newly opened
backup page or a rebuilt hostname starts fresh; manually sending again can
create a new request ID and execute the task twice. No automatic resend occurs.

Before a new page's first send to an existing conversation, a manual review
panel shows recent loaded history and a fresh, bounded queue read. Missing or
failed reads are not proof of non-execution. Return to the conversation to
inspect older history, or verify the task on the computer. Cancel preserves
text and attachments. Confirmation only returns to the composer; pressing Send
again submits a new message which can still duplicate an earlier task.
Changes to the draft, attachments, session or connection invalidate that review.
A positively created empty conversation in this page and subsequent same-page
sends do not require the extra step. This is a blind-retry warning, not reliable
cross-origin deduplication or an exactly-once execution guarantee.

## Limits and verification

Both addresses depend on the same PC, internet connection, gateway and
Cloudflare service. PC shutdown, network loss or a provider-wide outage can
make both unavailable. Quick Tunnels have no uptime guarantee and change
hostnames on creation. Cloudflare documents a 200 in-flight-request limit and
no SSE support. The bundled 2026.9.1 Quick Tunnel implementation uses one edge
connection per process; the four-connection description for regular named
tunnels does not apply to Quick Tunnels.

Sources: [Quick Tunnel documentation](https://developers.cloudflare.com/tunnel/get-started/quick-tunnels/)
and [bundled-version Quick Tunnel implementation](https://github.com/cloudflare/cloudflared/blob/2026.9.1/cmd/cloudflared/tunnel/quick_tunnel.go).

Isolated tests use synthetic process queries, children, clocks and public-probe
responses, plus owned local HTTP fixtures for the probe contract. These tests
do not establish Windows native process behavior, a live provider endpoint,
real-phone recovery or browser-to-browser preparation acceptance. The preparation
protocol, storage failure and document-replacement tests use synthetic data. Those remain separate
acceptance steps requiring the appropriate environment and authorization.
