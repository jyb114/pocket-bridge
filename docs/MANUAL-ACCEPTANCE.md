# Manual acceptance

## Preview 25

- Delay DNS in an isolated test. Check that no unverified link is copied or announced. Restore DNS and confirm that the original process becomes reachable.
- Simulate an early HTTP 429 with a controlled fixture. Check that a matching Windows launch waits for the cooldown. A different boot, another process or disabled public access must prevent automatic retry.
- Open a paired test conversation in WebKit and Chromium. Type a draft, take the browser offline and reconnect. Verify the draft, history, encryption indicator and absence of a duplicate message.
- Check the backup shortcut with both a verified and an unavailable backup. Confirm that no key rotation occurs during recovery.

## Preview 24

On the same origin, pair a phone with an older build and open a test conversation. Upgrade the computer while keeping the browser data. Repeat with a second profile that has reloaded the older build once. Test both WebKit and Chromium.

1. Refresh. Check that the saved script fingerprint stays unchanged until approval. The old UI or a blocked component may appear with the update prompt.
2. Approve the expected update once. Check that the new fingerprint is stored, the project list returns and the model shortcut works without another pairing.
3. Reopen the same link, switch to activity and return to the conversation. Confirm that no message was sent by the refresh.

## Preview 23

Two isolated mobile browser profiles opened a signed-in desktop DSH test project through a local forwarding proxy. Each profile resumed a background tab four times, recovered from one dropped socket and reconnected after going offline. Both retained the draft and restored the test messages and attachment on all six attempts.

With simulated activity, a long goal and queued messages, confirm that Send and Stop can both be tapped at 390 by 345 pixels. Test the first-send review, then confirm that one intentional submission produces one request. Close the keyboard to return to the queue. Check the activity empty state with older history available.

These checks use desktop WebKit and Chromium with touch emulation. They do not establish physical device compatibility, public relay latency or support for every DSH version.

## Preview 22

The public DSH-only archive was installed in an isolated DSH Web 0.2.1-rc.2 profile on Windows. The Pocket Bridge panel appeared in DSH Settings. A separate run used the packaged gateway with an existing desktop DSH and dedicated test conversations. Mobile browser checks covered explicit pairing, project creation, new chats, text and attachment prompts, workspace download, reconnect, and transcript recovery. WebKit and Chromium both reopened the same two conversations with two user messages, two corresponding assistant replies and the sample attachment in each. The sample download matched the original bytes.

These tests used desktop browser emulation and loopback networking, including a simulated forwarding route. They do not establish physical phone, carrier, public Quick Tunnel uptime or older-host compatibility. Private fixed-relay tests are separate from this public release.

## Earlier previews

Preview.20's compact model/reasoning card, separate goal/plan controls, dialog cleanup and backup-reminder preferences are tracked in [Preview.20 acceptance](PREVIEW20-ACCEPTANCE.md). Actual DSH 0.2.1-rc.2 model and reasoning selection, draft retention, goal creation/pause/clear and plan entry/exit readbacks were observed. Compaction failed to produce a useful summary and a model attempt reported insufficient provider balance; neither is a successful output result. The final isolated run passed 136 suites with 0 skips and 0 failures, excluding six live-only segments; the strict public secret scan was clean. The 38-check controls suite, 203-check actions suite and three backup suites passed. Preview.20 compiled-install and post-installation production checks are still unperformed. This round makes no physical iPhone/Android or additional old-version claim.

A separate real public-route send and backup-preparation flow used the installed Preview.19 gateway. The message reached history and its draft cleared, but the provider reported insufficient balance, so no successful answer is claimed. The backup reached same-boot ready state and its new-window login, encrypted connection and stored browser state were verified. A Preview.20 candidate-loopback send without device proof was safely rejected. These results do not establish that Preview.20 has been installed.

Preview.19's npm installation, private-state retention and unchanged-runtime HTTPS phone-view recheck are recorded in [Preview.19 acceptance](PREVIEW19-ACCEPTANCE.md). Public Discover availability and compiled-installer verification are separate from local registry installation.

See the [current plugin installation instructions](DSH-PLUGIN.md) for distribution details.

Preview.18's compact phone layout and loading checks are recorded in [Preview.18 acceptance](PREVIEW18-ACCEPTANCE.md). Preview.17's focused desktop-console startup and cold-start HTTPS-browser verification remain in [Preview.17 acceptance](PREVIEW17-ACCEPTANCE.md). The broader [Preview.16 acceptance](PREVIEW16-ACCEPTANCE.md) remains its separate historical original-desktop and live HTTPS-browser record. Historical records do not imply those old hosts were all rerun with Flash-1017 or the current release.

Previous combined releases and installers remain in GitHub Releases, with their original source history. Historical Codex/Dot native experiments are not current installer features and are not updated in the DSH-only line. The presence of retained source or local journals does not establish a supported current endpoint.

A test result must identify the operated version, source/install identity, transport, runtime, action and observed outcome. A fixture, schema review, service startup, displayed card or send acknowledgement is not a substitute for a completed real operation. Physical-phone, public-tunnel, old-version model and compiled-install results remain separate boundaries.
