# VIDAA WebRTC playback experiment

Experimental, openly licensed Sintel torrent test. **WebRTC-compatible peers only. Not arbitrary BitTorrent TCP/UDP, DHT, or a native daemon.** No account, credentials, external streaming engine, phone server or Mac media URL is embedded.

The page uses HTTPS ServiceWorkers for media Range delivery and caches application assets. Piece storage is a bounded 8 MiB in-memory LRU adapter for the pinned WebTorrent 3.0.21 library. It revokes evicted verified-piece state using the pinned private `_markUnverified` method, so it requires ongoing compatibility testing. The cap excludes JS/runtime/decoder/peer/inflight overhead. This is a test app, not a validated production player.

Reports stay in browser localStorage; no telemetry is transmitted. Start, pause/resume, seek, stop and report controls support remote arrows/OK. Back stops the test. Stop closes the client and releases its piece cache. Cold start still needs the HTTPS hosting service unless the browser retains its cached app and ServiceWorker.

Sintel copyright Blender Foundation, licensed CC BY 3.0: https://durian.blender.org/about/ . The included MIT-licensed WebTorrent bundle is reused from our reviewed Stremio project; see WEBTORRENT-LICENSE.txt. Project experiment code: MIT, copyright 2026.
