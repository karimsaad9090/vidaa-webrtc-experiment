# VIDAA WebRTC media playback experiment

Working test route: https://karimsaad9090.github.io/vidaa-webrtc-experiment/mse-20261210/?autoplay=1&v=3

On 10 December 2026 the owner of the Toshiba 43V35N_0003 / MTK9602 / VIDAA U09.09 / V0000.09.09K.P1015 confirmed video and audio playback on this route. The owner then reported that playback continued after disconnecting the phone and Mac from Wi-Fi for the requested minute, and that pause/resume and +10 second seek worked using the TV remote. This is user-reported physical evidence; no packet-capture or native-process evidence is claimed.

**WebRTC-compatible torrent peers only. This is not conventional TCP/UDP BitTorrent, DHT support or an arbitrary-magnet player.** The current UI intentionally offers one openly licensed Sintel test torrent. It is an isolated experimental player, not a completed Stremio replacement or native torrent daemon.

## Architecture

The TV downloads torrent metadata and pieces from compatible public WebRTC peers. MP4 is remuxed in JavaScript into on-TV MediaSource audio/video buffers. The TV decodes and plays the result. No phone/Mac endpoint, external torrent-streaming engine, Debrid service, account or credentials are configured. Reports stay in TV localStorage; there is no remote telemetry.

GitHub Pages supplies static application assets over HTTPS. The Mac is not required as an asset or media server. Internet connectivity to the static host, public signaling trackers and peers remains necessary. Cold-start offline operation is not claimed.

The earlier ServiceWorker route is retained in source for research; the actual TV exposed the API but registration timed out. The working MSE route does not register a ServiceWorker.

## Bounds and controls

- Piece store: at most 8 MiB. Evictions revoke corresponding verified-piece state in the pinned client. This excludes browser, decoder, parser, connection and in-flight overhead.
- Each torrent stream iterator selects a moving <=1 MiB window rather than the rest of the file. WebTorrent is pinned to 3.0.21 because these adapters use private client methods.
- Per-track MP4 remux input high-water mark: 1 MiB. MSE target: 15 seconds ahead, with older media periodically removed behind the playhead. These are buffering policies, not a hard total-process memory cap.
- Pause/resume, seek +10 s, stop/release and report buttons support remote navigation. Report opens above the video; Up/Down scroll, Back closes it. Outside the report, Back stops playback.
- Stop destroys the client, piece store, remux streams and object URL. Removing a bookmark removes the launcher entry; the experiment does not install a native service or modify system configuration. Any test report can be removed by clearing this site's browser data.

## Evidence and limits

Desktop regression ran about 80 seconds with pause/resume and seek, no media error, piece-store peak 8,388,608 bytes and final JS heap around 23 MB. These desktop figures are not TV memory measurements. The owner confirmed the short on-TV disconnect/control test; longer TV stability and TV heap measurements remain separately recorded in the investigation evidence.

Initial attempts failed due to ServiceWorker registration, a single-destination stream incompatibility and stale cached library assets. The working path uses a readable-stream PassThrough bridge for MP4 audio/video fan-out and versions changed assets. The SHA-1 shim from the earlier HTTP metadata probe is not used by this HTTPS media player.

## Source and licenses

Sintel: Blender Foundation, CC BY 3.0, https://durian.blender.org/about/ . WebTorrent 3.0.21 and videostream 3.2.2 retain their MIT licenses in their respective folders. videostream is patched to pass buffering options, prune old MSE data and expose a readable-stream bridge. WebTorrent's pinned iterator has a bounded selection-window patch. Project experiment code: MIT, copyright 2026.

### Stremio multi-container experiment
The `stremio-webrtc/` branch now has an experimental local remux path for compatible MKV/WebM/MOV/TS files, retaining Stremio external subtitles. MP4/M4V use the established path. Codec support is checked on the actual browser; there is no transcoding or general TCP/UDP torrent transport. See `integration-src/README.md` for exact limits and test-source distinctions.
