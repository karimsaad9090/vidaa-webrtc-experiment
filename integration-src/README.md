# Stremio WebRTC integration source

This directory contains the corresponding deconstructed video module source used by the isolated `stremio-webrtc/` experiment. It is based on NoobyGains/stremio-vidaa-tv snapshot c28e33d214338db49317ae5c64a77c9cd42d7c0d and the earlier local diagnostic modifications. The original full build/source workflow is available at https://github.com/NoobyGains/stremio-vidaa-tv/tree/c28e33d214338db49317ae5c64a77c9cd42d7c0d . Stremio core source: https://github.com/Stremio/stremio-core . See `stremio-webrtc/STREMIO-LICENSE.txt`.

Only the media-adapter module group is reassembled; the existing UI, navigation, catalogs and authentication code are copied unchanged. Modified contracts:

- vendor module 7037 resolves torrent selections through the experimental WebRTC engine before trying a conventional streaming service.
- withStreamingServer accepts an internal media token and skips HTTP probing/hash endpoints for that token.
- VidaaVideo attaches the MSE remuxer to its existing video element, and releases the corresponding torrent session on unload.
- The legacy browser-torrent and ServiceWorker registration scripts are disabled only in this experiment. No phone endpoint is embedded or enabled.

`stremio-webrtc/webrtc-engine.js` implements a 45-second metadata readiness timeout, strict MP4/file-index selection, bounded piece store, on-TV MSE delivery and cleanup. It cannot connect to standard TCP/UDP BitTorrent peers.

The small static test addon supplies one CC BY Sintel source. It must be installed through the app's test button; it may appear in the signed-in account's addon list and can be removed there. It is not a catalog of commercial content.
