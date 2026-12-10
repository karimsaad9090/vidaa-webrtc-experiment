# Stremio WebRTC integration source

This directory contains the corresponding deconstructed video module source used by the isolated `stremio-webrtc/` experiment. It is based on NoobyGains/stremio-vidaa-tv snapshot c28e33d214338db49317ae5c64a77c9cd42d7c0d and the earlier local diagnostic modifications. The original full build/source workflow is available at https://github.com/NoobyGains/stremio-vidaa-tv/tree/c28e33d214338db49317ae5c64a77c9cd42d7c0d . Stremio core source: https://github.com/Stremio/stremio-core . See `stremio-webrtc/STREMIO-LICENSE.txt`.

Only the media-adapter module group is reassembled; the existing UI, navigation, catalogs and authentication code are copied unchanged. Modified contracts:

- vendor module 7037 resolves torrent selections through the experimental WebRTC engine before trying a conventional streaming service.
- withStreamingServer accepts an internal media token and skips HTTP probing/hash endpoints for that token.
- VidaaVideo attaches the MSE remuxer to its existing video element, and releases the corresponding torrent session on unload.
- The legacy browser-torrent and ServiceWorker registration scripts are disabled only in this experiment. No phone endpoint is embedded or enabled.

`stremio-webrtc/webrtc-engine.js` implements a 45-second metadata readiness timeout, strict MP4/file-index selection, bounded piece store, on-TV MSE delivery and cleanup. It cannot connect to standard TCP/UDP BitTorrent peers.

The small static test addon supplies one CC BY Sintel source. It must be installed through the app's test button; it may appear in the signed-in account's addon list and can be removed there. It is not a catalog of commercial content.

## Multi-container experiment, 10 December follow-up

`format-remux.js` uses pinned Mediabunny 1.66.6 (MPL-2.0, bundled unmodified with its license) to remux MKV/WebM/MOV/TS to fragmented MP4 on-device, with `copy.mode=forced`: no encoding/decoding or external conversion service. The selected video and audio codecs must both be supported by MediaSource; unsupported tracks cause an explicit error. One primary audio track is selected. Embedded MKV subtitle extraction/audio track switching are not implemented. Stremio external subtitles and its existing controls are preserved.

The demuxer cache is 1 MiB, individual source ranges are capped at 4 MiB, output generation pauses at about 15 seconds ahead, and old SourceBuffer data is evicted. These are buffer limits, not a whole-process RAM guarantee. Unbuffered seeks restart a keyframe-aligned remux session. Torrent piece storage remains separately capped at 8 MiB.

The test addon now uses verified Sintel IMDb ID tt1727587 to allow installed subtitle providers to recognize the title. Its clearly labeled Arabic display-test SRT is authored diagnostic text, not a translation of Sintel. A second HTTP-only generated MKV source tests the container path separately from peer connectivity. It must not be described as conventional torrent support.
