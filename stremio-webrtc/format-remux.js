/* Experimental bounded remux, no decoders/encoders or external media service. */
(function(){'use strict';
window.__VIDAA_REMUX__=function(file,video,onError){
 const B=window.Mediabunny;let stopped=false,generation=0,input=null,conversion=null,objectURL=null,ms=null,sb=null,desired=0,resetting=false;const reads=new Set();
 function cancelReads(){for(const r of reads)r.destroy();reads.clear()}
 const source=new B.CustomSource({getSize:()=>file.length,maxCacheSize:1024*1024,prefetchProfile:'none',read:async(start,end)=>{if(end-start>4*1024*1024)throw Error('Requested metadata range exceeds 4 MiB safety limit');const chunks=[];let size=0;const r=file.createReadStream({start,end:end-1});reads.add(r);try{for await(const chunk of r){if(stopped)throw Error('Cancelled');chunks.push(chunk);size+=chunk.length}const result=new Uint8Array(size);let at=0;for(const c of chunks){result.set(c,at);at+=c.length}return result}finally{reads.delete(r);r.destroy()}},dispose:cancelReads});
 input=new B.Input({source,formats:[B.MP4,B.MATROSKA,B.WEBM,B.QTFF,B.MPEG_TS,B.OGG]});
 const wait=ms=>new Promise(r=>setTimeout(r,ms));
 async function append(bytes,g){if(stopped||generation!==g)return;if(sb.updating)await new Promise((resolve,reject)=>{sb.addEventListener('updateend',resolve,{once:true});sb.addEventListener('error',reject,{once:true})});if(stopped||generation!==g)return;await new Promise((resolve,reject)=>{sb.addEventListener('updateend',resolve,{once:true});sb.addEventListener('error',reject,{once:true});try{sb.appendBuffer(bytes)}catch(e){reject(e)}})}
 async function start(target){const g=++generation;resetting=true;if(conversion){await conversion.cancel().catch(()=>{});conversion=null}if(stopped)return;if(objectURL)URL.revokeObjectURL(objectURL);ms=new MediaSource();objectURL=URL.createObjectURL(ms);video.src=objectURL;
 await new Promise(r=>ms.addEventListener('sourceopen',r,{once:true}));if(stopped||generation!==g)return;
 const tracks=await Promise.all([input.getPrimaryVideoTrack(),input.getPrimaryAudioTrack()]);if(!tracks[0])throw Error('No supported video track');const codecs=await Promise.all(tracks.filter(Boolean).map(t=>t.getCodecParameterString()));const mime='video/mp4; codecs="'+codecs.join(', ')+'"';if(!MediaSource.isTypeSupported(mime))throw Error('TV does not support these codecs: '+codecs.join(', '));
 const duration=await input.getDurationFromMetadata();let begin=0;if(target>0){const key=await new B.EncodedPacketSink(tracks[0]).getKeyPacket(target);begin=key?Math.max(0,key.timestamp):0}
 sb=ms.addSourceBuffer(mime);sb.timestampOffset=begin;if(Number.isFinite(duration)&&duration>0)ms.duration=duration;
 const output=new B.Output({format:new B.Mp4OutputFormat({fastStart:'fragmented',minimumFragmentDuration:1}),target:new B.StreamTarget(new WritableStream({write:chunk=>append(chunk.data,g)}))});
 conversion=await B.Conversion.init({input,output,tracks:'primary',copy:{mode:'forced',shiftTolerance:Infinity},trim:{start:begin},showWarnings:false});if(!conversion.isValid||conversion.discardedTracks.length)throw Error('Cannot remux all selected audio/video tracks without transcoding');
 let until=3;await conversion.execute({until});if(stopped||generation!==g)return;desired=target;video.currentTime=target;resetting=false;if(video.autoplay)video.play().catch(()=>{});
 while(!stopped&&generation===g&&conversion.state!=='done'){if(video.buffered.length&&video.buffered.end(video.buffered.length-1)-video.currentTime>15){await wait(200);continue}if(video.currentTime>25&&!sb.updating&&sb.buffered.length&&sb.buffered.start(0)<video.currentTime-20)await new Promise(resolve=>{sb.addEventListener('updateend',resolve,{once:true});sb.remove(0,video.currentTime-20)});until+=2;await conversion.execute({until})}if(!stopped&&generation===g&&ms.readyState==='open')ms.endOfStream();
 }
 function seeking(){if(resetting||stopped)return;let buffered=false;for(let i=0;i<video.buffered.length;i++)if(video.currentTime>=video.buffered.start(i)&&video.currentTime<video.buffered.end(i))buffered=true;if(!buffered){desired=video.currentTime;start(desired).catch(fail)}}
 function fail(e){if(stopped)return;resetting=false;onError(e)}video.addEventListener('seeking',seeking);start(0).catch(fail);
 return{destroy(){stopped=true;generation++;cancelReads();if(conversion)conversion.cancel().catch(()=>{});if(input)input.dispose();video.removeEventListener('seeking',seeking);if(objectURL)URL.revokeObjectURL(objectURL)}};
};})();
