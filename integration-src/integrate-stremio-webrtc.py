from pathlib import Path
import json
base=Path('work/phase3/stremio-video')
p=base/'vendor.js';s=p.read_text();a='e.exports = function(e2, t2, r2, n2) {\n      return new Promise';b='e.exports = function(e2, t2, r2, n2) {\n      if (window.__STREMIO_WEBRTC_MSE__ && window.__STREMIO_WEBRTC_MSE__.isTorrent(t2)) return window.__STREMIO_WEBRTC_MSE__.prepare(t2);\n      return new Promise';assert s.count(a)==1;s=s.replace(a,b);p.write_text(s)
p=base/'withStreamingServer.js';s=p.read_text();a='return h().then((function(n2) {';b='if (window.__STREMIO_WEBRTC_MSE__ && window.__STREMIO_WEBRTC_MSE__.isToken(t3.url)) return Promise.resolve(true);\n        '+a;assert s.count(a)==1;s=s.replace(a,b)
a='return c(n2.streamingServerURL, t3.mediaURL, t3.infoHash, t3.fileIdx, n2.stream.behaviorHints);';b='if (window.__STREMIO_WEBRTC_MSE__ && window.__STREMIO_WEBRTC_MSE__.isToken(t3.mediaURL)) return window.__STREMIO_WEBRTC_MSE__.params(t3.mediaURL);\n                  '+a;assert s.count(a)==1;s=s.replace(a,b);p.write_text(s)
p=base/'VidaaVideo.js';s=p.read_text();a='r2.src = c.url)';b='(window.__STREMIO_WEBRTC_MSE__ && window.__STREMIO_WEBRTC_MSE__.isToken(c.url) ? window.__STREMIO_WEBRTC_MSE__.attach(c.url, r2) : r2.src = c.url))';assert s.count(a)==1;s=s.replace(a,b)
a='case "unload":\n            r2.textTracks.onaddtrack = null';b='case "unload":\n            if (c && window.__STREMIO_WEBRTC_MSE__ && window.__STREMIO_WEBRTC_MSE__.isToken(c.url)) window.__STREMIO_WEBRTC_MSE__.release(c.url);\n            r2.textTracks.onaddtrack = null';assert s.count(a)==1;s=s.replace(a,b);p.write_text(s)
m=json.loads((base/'manifest.json').read_text());entries=[]
for name in m['files']:
 s=(base/name).read_text();start=s.index('module.exports = {')+len('module.exports = {');end=s.rfind('};');entries.append(s[start:end].strip().rstrip(','))
p=Path('outputs/vidaa-phase3/webtorrent-experimental/stremio-webrtc/video.chunk.js');p.write_text(m['header']+'\n'+',\n'.join(entries)+'\n'+m['footer'])
