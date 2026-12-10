// WebTorrent 3.0.21 pinned adapter. Eviction must revoke verified piece state.
(function(root){'use strict';function later(cb,err,value){queueMicrotask(function(){if(cb)cb(err,value)})}
class RollingStore{
 constructor(pieceLength,opts){this.pieceLength=pieceLength;this.length=opts.length;this.torrent=opts.torrent;this.limit=8*1024*1024;this.chunks=new Map();this.bytes=0;this.peak=0;this.evictions=0;this.closed=false;root.__pieceStore=this;}
 put(index,buf,cb){if(this.closed)return later(cb,new Error('Store closed'));if(buf.byteLength>this.limit)return later(cb,new Error('Piece exceeds cache limit'));let old=this.chunks.get(index);if(old){this.bytes-=old.byteLength;this.chunks.delete(index)}while(this.bytes+buf.byteLength>this.limit){let candidate;for(const [k] of this.chunks){if(k!==index&&this.torrent.bitfield&&this.torrent.bitfield.get(k)){candidate=k;break}}if(candidate===undefined)return later(cb,new Error('No verified cache piece available for eviction'));let b=this.chunks.get(candidate);this.chunks.delete(candidate);this.bytes-=b.byteLength;this.evictions++;this.torrent._markUnverified(candidate);}
 this.chunks.set(index,buf);this.bytes+=buf.byteLength;this.peak=Math.max(this.peak,this.bytes);later(cb,null);}
 get(index,opts,cb){if(typeof opts==='function'){cb=opts;opts={}}opts=opts||{};if(this.closed)return later(cb,new Error('Store closed'));let b=this.chunks.get(index);if(!b)return later(cb,new Error('Piece not cached'));this.chunks.delete(index);this.chunks.set(index,b);let start=opts.offset||0,end=opts.length===undefined?b.byteLength:start+opts.length;later(cb,null,b.subarray(start,end));}
 close(cb){this.closed=true;this.chunks.clear();this.bytes=0;later(cb,null)}
 destroy(cb){this.close(cb)}
}
root.RollingStore=RollingStore;
})(typeof window!=='undefined'?window:globalThis);
