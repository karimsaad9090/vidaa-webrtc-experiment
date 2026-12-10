// Narrow compatibility shims for the pinned WebTorrent bundle on Chromium 111.
(function(){'use strict';
if(!Uint8Array.prototype.toHex)Object.defineProperty(Uint8Array.prototype,'toHex',{value:function(){var out='';for(var i=0;i<this.length;i++)out+=this[i].toString(16).padStart(2,'0');return out},configurable:true,writable:true});
if(!Uint8Array.fromHex)Object.defineProperty(Uint8Array,'fromHex',{value:function(s){if(typeof s!=='string')throw new TypeError('Expected hex string');if(s.length%2||/[^0-9a-f]/i.test(s))throw new SyntaxError('Invalid hex');var a=new Uint8Array(s.length/2);for(var i=0;i<a.length;i++)a[i]=parseInt(s.slice(i*2,i*2+2),16);return a},configurable:true,writable:true});
if(!Uint8Array.prototype.toBase64)Object.defineProperty(Uint8Array.prototype,'toBase64',{value:function(options){var out='';for(var i=0;i<this.length;i+=8192)out+=String.fromCharCode.apply(null,this.subarray(i,i+8192));out=btoa(out);if(options&&options.alphabet==='base64url')out=out.replace(/\+/g,'-').replace(/\//g,'_');if(options&&options.omitPadding)out=out.replace(/=+$/,'');return out},configurable:true,writable:true});
})();
