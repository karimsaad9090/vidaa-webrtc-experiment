"use strict";(self.webpackChunkstremio_theater=self.webpackChunkstremio_theater||[]).push([[1088],{1546:(W,j,r)=>{var i=r(2439),e=r(2086),w=r(2619),m=r(1395),I=r(3228),ce=r(9464),ie=r(1782),ge=r(3756)("some",TypeError);i({target:"Iterator",proto:!0,real:!0,forced:ge},{some:function(re){I(this);try{m(re)}catch(p){ie(this,"throw",p)}if(ge)return e(ge,this,re);var pe=ce(this),G=0;return w(pe,(function(p,Y){if(re(p,G++))return Y()}),{IS_RECORD:!0,INTERRUPTED:!0}).stopped}})},2286:(W,j,r)=>{r.d(j,{A:()=>I});var i=r(4474),e=r.n(i),w=r(2670),m=r.n(w)()(e());m.push([W.id,`.control-HLtoF {
  position: relative;
  height: 4.5rem;
  width: 4.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.5rem;
  border-radius: 1rem;
  transition: background-color 0.1s ease-in;
}
.control-HLtoF .icon-CHgvN {
  height: 3rem;
  color: hsla(0, 0%, 100%, 0.9);
  transition: color 0.1s ease-in;
}
.control-HLtoF.disabled-FnEVm {
  opacity: 0.5;
}
.control-HLtoF:hover,
.control-HLtoF[focused] {
  background-color: hsla(0, 0%, 100%, 0.9);
}
.control-HLtoF:hover .icon-CHgvN,
.control-HLtoF[focused] .icon-CHgvN {
  color: #0c0c10;
}
`,""]),m.locals={control:"control-HLtoF",icon:"icon-CHgvN",disabled:"disabled-FnEVm"};const I=m},2491:(W,j,r)=>{r(1546)},2886:(W,j,r)=>{var i=r(2439),e=r(2086),w=r(1395),m=r(5994),I=r(2536),ce=r(2619);i({target:"Promise",stat:!0,forced:r(574)},{allSettled:function(ie){var ge=this,re=m.f(ge),pe=re.resolve,G=re.reject,p=I((function(){var Y=w(ge.resolve),ke=[],xe=0,ye=1;ce(ie,(function(He){var Le=xe++,Ee=!1;ye++,e(Y,ge,He).then((function(Pe){Ee||(Ee=!0,ke[Le]={status:"fulfilled",value:Pe},--ye||pe(ke))}),(function(Pe){Ee||(Ee=!0,ke[Le]={status:"rejected",reason:Pe},--ye||pe(ke))}))})),--ye||pe(ke)}));return p.error&&G(p.value),re.promise}})},4303:(W,j,r)=>{r.d(j,{Mj:()=>q});var i={grad:.9,turn:360,rad:360/(2*Math.PI)},e=function(t){return typeof t=="string"?t.length>0:typeof t=="number"},w=function(t,n,l){return n===void 0&&(n=0),l===void 0&&(l=Math.pow(10,n)),Math.round(l*t)/l+0},m=function(t,n,l){return n===void 0&&(n=0),l===void 0&&(l=1),t>l?l:t>n?t:n},I=function(t){return(t=isFinite(t)?t%360:0)>0?t:t+360},ce=function(t){return{r:m(t.r,0,255),g:m(t.g,0,255),b:m(t.b,0,255),a:m(t.a)}},ie=function(t){return{r:w(t.r),g:w(t.g),b:w(t.b),a:w(t.a,3)}},ge=/^#([0-9a-f]{3,8})$/i,re=function(t){var n=t.toString(16);return n.length<2?"0"+n:n},pe=function(t){var n=t.r,l=t.g,u=t.b,C=t.a,P=Math.max(n,l,u),D=P-Math.min(n,l,u),B=D?P===n?(l-u)/D:P===l?2+(u-n)/D:4+(n-l)/D:0;return{h:60*(B<0?B+6:B),s:P?D/P*100:0,v:P/255*100,a:C}},G=function(t){var n=t.h,l=t.s,u=t.v,C=t.a;n=n/360*6,l/=100,u/=100;var P=Math.floor(n),D=u*(1-l),B=u*(1-(n-P)*l),Ge=u*(1-(1-n+P)*l),be=P%6;return{r:255*[u,B,D,D,Ge,u][be],g:255*[Ge,u,u,B,D,D][be],b:255*[D,D,Ge,u,u,B][be],a:C}},p=function(t){return{h:I(t.h),s:m(t.s,0,100),l:m(t.l,0,100),a:m(t.a)}},Y=function(t){return{h:w(t.h),s:w(t.s),l:w(t.l),a:w(t.a,3)}},ke=function(t){return G((l=(n=t).s,{h:n.h,s:(l*=((u=n.l)<50?u:100-u)/100)>0?2*l/(u+l)*100:0,v:u+l,a:n.a}));var n,l,u},xe=function(t){return{h:(n=pe(t)).h,s:(C=(200-(l=n.s))*(u=n.v)/100)>0&&C<200?l*u/100/(C<=100?C:200-C)*100:0,l:C/2,a:n.a};var n,l,u,C},ye=/^hsla?\(\s*([+-]?\d*\.?\d+)(deg|rad|grad|turn)?\s*,\s*([+-]?\d*\.?\d+)%\s*,\s*([+-]?\d*\.?\d+)%\s*(?:,\s*([+-]?\d*\.?\d+)(%)?\s*)?\)$/i,He=/^hsla?\(\s*([+-]?\d*\.?\d+)(deg|rad|grad|turn)?\s+([+-]?\d*\.?\d+)%\s+([+-]?\d*\.?\d+)%\s*(?:\/\s*([+-]?\d*\.?\d+)(%)?\s*)?\)$/i,Le=/^rgba?\(\s*([+-]?\d*\.?\d+)(%)?\s*,\s*([+-]?\d*\.?\d+)(%)?\s*,\s*([+-]?\d*\.?\d+)(%)?\s*(?:,\s*([+-]?\d*\.?\d+)(%)?\s*)?\)$/i,Ee=/^rgba?\(\s*([+-]?\d*\.?\d+)(%)?\s+([+-]?\d*\.?\d+)(%)?\s+([+-]?\d*\.?\d+)(%)?\s*(?:\/\s*([+-]?\d*\.?\d+)(%)?\s*)?\)$/i,Pe={string:[[function(t){var n=ge.exec(t);return n?(t=n[1]).length<=4?{r:parseInt(t[0]+t[0],16),g:parseInt(t[1]+t[1],16),b:parseInt(t[2]+t[2],16),a:t.length===4?w(parseInt(t[3]+t[3],16)/255,2):1}:t.length===6||t.length===8?{r:parseInt(t.substr(0,2),16),g:parseInt(t.substr(2,2),16),b:parseInt(t.substr(4,2),16),a:t.length===8?w(parseInt(t.substr(6,2),16)/255,2):1}:null:null},"hex"],[function(t){var n=Le.exec(t)||Ee.exec(t);return n?n[2]!==n[4]||n[4]!==n[6]?null:ce({r:Number(n[1])/(n[2]?100/255:1),g:Number(n[3])/(n[4]?100/255:1),b:Number(n[5])/(n[6]?100/255:1),a:n[7]===void 0?1:Number(n[7])/(n[8]?100:1)}):null},"rgb"],[function(t){var n=ye.exec(t)||He.exec(t);if(!n)return null;var l,u,C=p({h:(l=n[1],u=n[2],u===void 0&&(u="deg"),Number(l)*(i[u]||1)),s:Number(n[3]),l:Number(n[4]),a:n[5]===void 0?1:Number(n[5])/(n[6]?100:1)});return ke(C)},"hsl"]],object:[[function(t){var n=t.r,l=t.g,u=t.b,C=t.a,P=C===void 0?1:C;return e(n)&&e(l)&&e(u)?ce({r:Number(n),g:Number(l),b:Number(u),a:Number(P)}):null},"rgb"],[function(t){var n=t.h,l=t.s,u=t.l,C=t.a,P=C===void 0?1:C;if(!e(n)||!e(l)||!e(u))return null;var D=p({h:Number(n),s:Number(l),l:Number(u),a:Number(P)});return ke(D)},"hsl"],[function(t){var n=t.h,l=t.s,u=t.v,C=t.a,P=C===void 0?1:C;if(!e(n)||!e(l)||!e(u))return null;var D=(function(B){return{h:I(B.h),s:m(B.s,0,100),v:m(B.v,0,100),a:m(B.a)}})({h:Number(n),s:Number(l),v:Number(u),a:Number(P)});return G(D)},"hsv"]]},we=function(t,n){for(var l=0;l<n.length;l++){var u=n[l][0](t);if(u)return[u,n[l][1]]}return[null,void 0]},mn=function(t){return typeof t=="string"?we(t.trim(),Pe.string):typeof t=="object"&&t!==null?we(t,Pe.object):[null,void 0]},Se=function(t,n){var l=xe(t);return{h:l.h,s:m(l.s+100*n,0,100),l:l.l,a:l.a}},je=function(t){return(299*t.r+587*t.g+114*t.b)/1e3/255},Te=function(t,n){var l=xe(t);return{h:l.h,s:l.s,l:m(l.l+100*n,0,100),a:l.a}},Qe=(function(){function t(n){this.parsed=mn(n)[0],this.rgba=this.parsed||{r:0,g:0,b:0,a:1}}return t.prototype.isValid=function(){return this.parsed!==null},t.prototype.brightness=function(){return w(je(this.rgba),2)},t.prototype.isDark=function(){return je(this.rgba)<.5},t.prototype.isLight=function(){return je(this.rgba)>=.5},t.prototype.toHex=function(){return l=(n=ie(this.rgba)).r,u=n.g,C=n.b,D=(P=n.a)<1?re(w(255*P)):"","#"+re(l)+re(u)+re(C)+D;var n,l,u,C,P,D},t.prototype.toRgb=function(){return ie(this.rgba)},t.prototype.toRgbString=function(){return l=(n=ie(this.rgba)).r,u=n.g,C=n.b,(P=n.a)<1?"rgba("+l+", "+u+", "+C+", "+P+")":"rgb("+l+", "+u+", "+C+")";var n,l,u,C,P},t.prototype.toHsl=function(){return Y(xe(this.rgba))},t.prototype.toHslString=function(){return l=(n=Y(xe(this.rgba))).h,u=n.s,C=n.l,(P=n.a)<1?"hsla("+l+", "+u+"%, "+C+"%, "+P+")":"hsl("+l+", "+u+"%, "+C+"%)";var n,l,u,C,P},t.prototype.toHsv=function(){return n=pe(this.rgba),{h:w(n.h),s:w(n.s),v:w(n.v),a:w(n.a,3)};var n},t.prototype.invert=function(){return q({r:255-(n=this.rgba).r,g:255-n.g,b:255-n.b,a:n.a});var n},t.prototype.saturate=function(n){return n===void 0&&(n=.1),q(Se(this.rgba,n))},t.prototype.desaturate=function(n){return n===void 0&&(n=.1),q(Se(this.rgba,-n))},t.prototype.grayscale=function(){return q(Se(this.rgba,-1))},t.prototype.lighten=function(n){return n===void 0&&(n=.1),q(Te(this.rgba,n))},t.prototype.darken=function(n){return n===void 0&&(n=.1),q(Te(this.rgba,-n))},t.prototype.rotate=function(n){return n===void 0&&(n=15),this.hue(this.hue()+n)},t.prototype.alpha=function(n){return typeof n=="number"?q({r:(l=this.rgba).r,g:l.g,b:l.b,a:n}):w(this.rgba.a,3);var l},t.prototype.hue=function(n){var l=xe(this.rgba);return typeof n=="number"?q({h:n,s:l.s,l:l.l,a:l.a}):w(l.h)},t.prototype.isEqual=function(n){return this.toHex()===q(n).toHex()},t})(),q=function(t){return t instanceof Qe?t:new Qe(t)}},4508:(W,j,r)=>{r.d(j,{A:()=>I});var i=r(4474),e=r.n(i),w=r(2670),m=r.n(w)()(e());m.push([W.id,`.player-SmYw4 .video-QdC89 {
  z-index: 0;
  width: 100%;
  height: 100%;
}
.player-SmYw4 .video-QdC89 * {
  font-size: inherit;
}
.player-SmYw4 .loading-l3QUM,
.player-SmYw4 .error-QTZdj {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}
.player-SmYw4 .loading-l3QUM,
.player-SmYw4 .error-QTZdj {
  background: transparent;
}
.player-SmYw4 .background-image-jHLNn {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  width: 100vw;
  height: 100vh;
  object-fit: cover;
  opacity: 0;
  will-change: opacity;
}
.player-SmYw4 .background-image-jHLNn.active-mN_KO {
  opacity: 0.6;
}
.player-SmYw4 .background-image-jHLNn.background-image-720p-bH4Gd {
  width: 153.8vw;
  height: 153.8vh;
}
.player-SmYw4 .loading-l3QUM .image-xXXbk {
  height: 6rem;
  animation: fadeInOut-U1eV3 2s ease-in-out infinite;
}
.player-SmYw4 .error-QTZdj {
  flex-direction: column;
  font-size: 1.2rem;
  font-weight: 700;
  color: hsla(0, 0%, 100%, 0.9);
}
.player-SmYw4 .error-QTZdj .icon-SQtWN {
  height: 2rem;
  margin-bottom: 0.5rem;
}
.player-SmYw4 .overlay-A6U6H {
  z-index: 2;
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  padding: 1.5rem 2rem;
  background: linear-gradient(0deg, #0c0c10 0%, transparent 100%);
}
.player-SmYw4 .overlay-A6U6H > * {
  margin: 0.5rem 0 0.5rem 0;
}
.player-SmYw4 .overlay-A6U6H > :first-child {
  margin-top: 0;
}
.player-SmYw4 .overlay-A6U6H > :last-child {
  margin-bottom: 0;
}
.player-SmYw4 .overlay-A6U6H .info-zWSOJ {
  font-size: 2rem;
  font-weight: 600;
  color: hsla(0, 0%, 100%, 0.9);
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
}
.player-SmYw4 .overlay-A6U6H .controls-Vovp4 {
  display: flex;
  flex-direction: row;
}
.player-SmYw4 .overlay-A6U6H .controls-Vovp4 > * {
  margin: 0 0.5rem 0 0.5rem;
}
.player-SmYw4 .overlay-A6U6H .controls-Vovp4 > :first-child {
  margin-left: 0;
}
.player-SmYw4 .overlay-A6U6H .controls-Vovp4 > :last-child {
  margin-right: 0;
}
.player-SmYw4 .overlay-A6U6H .footer-dgflJ {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
}
.player-SmYw4 .overlay-A6U6H .footer-dgflJ .time-G7GFb {
  font-size: 1.3rem;
  font-weight: 500;
  color: hsla(0, 0%, 100%, 0.9);
}
.player-SmYw4 .menu-back-button-THFSD {
  z-index: 100;
}
.player-SmYw4 .menu-KhHHT {
  z-index: 2;
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  color: #0c0c10 !important;
  background-color: #0c0c10;
}
@keyframes fadeInOut-U1eV3 {
  0% {
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
  100% {
    opacity: 0;
  }
}
`,""]),m.locals={player:"player-SmYw4",video:"video-QdC89",loading:"loading-l3QUM",error:"error-QTZdj","background-image":"background-image-jHLNn",active:"active-mN_KO","background-image-720p":"background-image-720p-bH4Gd",image:"image-xXXbk",fadeInOut:"fadeInOut-U1eV3",icon:"icon-SQtWN",overlay:"overlay-A6U6H",info:"info-zWSOJ",controls:"controls-Vovp4",footer:"footer-dgflJ",time:"time-G7GFb","menu-back-button":"menu-back-button-THFSD",menu:"menu-KhHHT"};const I=m},5438:(W,j,r)=>{r.d(j,{A:()=>I});var i=r(4474),e=r.n(i),w=r(2670),m=r.n(w)()(e());m.push([W.id,`.intro-outro-popup-U6iEs {
  position: absolute;
  z-index: 3;
  bottom: 8rem;
  right: 0;
  margin: 2rem;
  display: flex;
  flex-direction: row;
}
.intro-outro-popup-U6iEs > * {
  margin: 0 1rem 0 1rem;
}
.intro-outro-popup-U6iEs > :first-child {
  margin-left: 0;
}
.intro-outro-popup-U6iEs > :last-child {
  margin-right: 0;
}
.intro-outro-popup-U6iEs .button-FRNRT {
  background-color: #0c0c10;
  border: 0.2rem solid transparent;
}
.intro-outro-popup-U6iEs .button-FRNRT[focused],
.intro-outro-popup-U6iEs .button-FRNRT:hover {
  background-color: #2a2a2d;
  border: 0.2rem solid rgba(255, 255, 255, 0.5);
}
.intro-outro-popup-U6iEs .button-FRNRT.confirm-laDC1[focused],
.intro-outro-popup-U6iEs .button-FRNRT.confirm-laDC1:hover {
  background-color: #2a2a2d;
  border: 0.2rem solid rgba(255, 255, 255, 0.5);
}
`,""]),m.locals={"intro-outro-popup":"intro-outro-popup-U6iEs",button:"button-FRNRT",confirm:"confirm-laDC1"};const I=m},6298:(W,j,r)=>{r.d(j,{A:()=>I});var i=r(4474),e=r.n(i),w=r(2670),m=r.n(w)()(e());m.push([W.id,`.seekbar-oerpP {
  position: relative;
  height: 2rem;
  width: 100%;
}
.seekbar-oerpP .track-Xfs0A {
  position: relative;
  top: calc((2rem / 2) - (0.6rem / 2));
  height: 0.6rem;
  border-radius: 1em;
  background-color: hsla(0, 0%, 100%, 0.1);
  overflow: hidden;
}
.seekbar-oerpP .track-Xfs0A .inner-vZhnL {
  position: absolute;
  height: 100%;
  width: 0;
}
.seekbar-oerpP .track-Xfs0A .inner-vZhnL.before-LMEzS {
  z-index: 0;
  background-color: hsla(0, 0%, 100%, 0.1);
}
.seekbar-oerpP .track-Xfs0A .inner-vZhnL.after-gTKS0 {
  z-index: 1;
  background-color: #7b5bf5;
}
.seekbar-oerpP .thumb-PyYAw {
  z-index: 4;
  position: absolute;
  top: calc((2rem / 2) - (1.5rem / 2));
  height: 1.5rem;
  width: 1.5rem;
  border-radius: 100%;
  transform: translateX(-50%);
  transition: background-color 0.1s ease-in-out;
}
.seekbar-oerpP .thumb-PyYAw:after {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  height: 100%;
  width: 100%;
  border-radius: 100%;
  box-shadow: 0 0 0 0.25rem #7b5bf5 inset;
  filter: brightness(130%);
  opacity: 0;
  transition: opacity 0.1s ease-in-out;
}
.seekbar-oerpP .intro-v8yfi,
.seekbar-oerpP .outro-H7T8A {
  position: absolute;
  z-index: 3;
  top: calc((2rem / 2) - (0.6rem / 2));
  height: 0.6rem;
  background-color: #f6c700;
  opacity: 0.3;
  overflow: visible;
  width: 100%;
}
.seekbar-oerpP .intro-v8yfi.rounded-eaQ4s {
  border-radius: 0.5rem 0 0 0.5rem;
}
.seekbar-oerpP .outro-H7T8A {
  border-radius: 0 0.5rem 0.5rem 0;
}
.seekbar-oerpP .marker-cWsF7 {
  position: absolute;
  z-index: 3;
  width: 0.5rem;
  height: 0.5rem;
  top: 35%;
  transform: translate(-50%, -50%) rotate(45deg);
  background-color: #f6c700;
  pointer-events: none;
}
.seekbar-oerpP[focused] .thumb-PyYAw,
.seekbar-oerpP:hover .thumb-PyYAw {
  background-color: #7b5bf5;
}
.seekbar-oerpP[focused] .thumb-PyYAw:after,
.seekbar-oerpP:hover .thumb-PyYAw:after {
  opacity: 1;
}
`,""]),m.locals={seekbar:"seekbar-oerpP",track:"track-Xfs0A",inner:"inner-vZhnL",before:"before-LMEzS",after:"after-gTKS0",thumb:"thumb-PyYAw",intro:"intro-v8yfi",outro:"outro-H7T8A",rounded:"rounded-eaQ4s",marker:"marker-cWsF7"};const I=m},6716:(W,j,r)=>{r.d(j,{A:()=>I});var i=r(4474),e=r.n(i),w=r(2670),m=r.n(w)()(e());m.push([W.id,`.overlay-setting-nlIkp {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 8.5rem;
}
.overlay-setting-nlIkp .container-kOFqc {
  flex: 0 0 auto;
  position: relative;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  height: 100%;
  padding: 0 2rem;
  border-radius: 0 0 1rem 1rem;
  background-color: #0c0c10;
  box-shadow: 0 0 45px rgba(0, 0, 0, 0.4);
}
.overlay-setting-nlIkp .container-kOFqc > * {
  margin: 0 1rem 0 1rem;
}
.overlay-setting-nlIkp .container-kOFqc > :first-child {
  margin-left: 0;
}
.overlay-setting-nlIkp .container-kOFqc > :last-child {
  margin-right: 0;
}
.overlay-setting-nlIkp .container-kOFqc .value-ST3NR {
  position: relative;
  display: flex;
  justify-content: center;
  min-width: 5.5rem;
  font-size: 1.5rem;
  font-weight: 500;
  color: hsla(0, 0%, 100%, 0.9);
}
`,""]),m.locals={"overlay-setting":"overlay-setting-nlIkp",container:"container-kOFqc",value:"value-ST3NR"};const I=m},6740:(W,j,r)=>{r.d(j,{A:()=>I});var i=r(4474),e=r.n(i),w=r(2670),m=r.n(w)()(e());m.push([W.id,`.next-video-popup-grGJH {
  position: absolute;
  z-index: 3;
  bottom: 0;
  right: 0;
  margin: 2rem;
  width: 50rem;
  height: 18.5rem;
  display: flex;
  flex-direction: row;
}
.next-video-popup-grGJH .poster-container-uuOe3 {
  flex: 1 1 45%;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #141418;
  border-radius: 0.75rem 0 0 0.75rem;
}
.next-video-popup-grGJH .poster-container-uuOe3 .thumbnail-u5ygm {
  flex: none;
  width: 100%;
  height: 100%;
  object-position: center;
  object-fit: cover;
  border-radius: 0.75rem 0 0 0.75rem;
}
.next-video-popup-grGJH .poster-container-uuOe3 .thumbnail-u5ygm.blurred-O1BYX {
  filter: blur(1rem);
  -webkit-filter: blur(1rem);
}
.next-video-popup-grGJH .poster-container-uuOe3 .placeholder-icon-SAq3k {
  flex: none;
  width: 80%;
  height: 50%;
  color: hsla(0, 0%, 100%, 0.9);
}
.next-video-popup-grGJH .info-container-AImXM {
  flex: 1 1 55%;
  display: flex;
  flex-direction: column;
  max-width: 60%;
  background: #0c0c10;
  border-radius: 0 0.75rem 0.75rem 0;
}
.next-video-popup-grGJH .info-container-AImXM .content-container-E0qCr {
  flex: auto;
  padding: 2rem;
}
.next-video-popup-grGJH .info-container-AImXM .content-container-E0qCr .name-wXABQ {
  flex: none;
  margin-bottom: 1rem;
  font-size: 2rem;
  font-weight: 600;
  color: hsla(0, 0%, 100%, 0.9);
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
}
.next-video-popup-grGJH .info-container-AImXM .content-container-E0qCr .name-wXABQ .label-xfZYs {
  color: hsla(0, 0%, 100%, 0.5);
}
.next-video-popup-grGJH .info-container-AImXM .content-container-E0qCr .title-HHbHx {
  flex: none;
  margin-bottom: 0.75rem;
  font-size: 1.5rem;
  font-weight: 600;
  color: hsla(0, 0%, 100%, 0.9);
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  line-clamp: 2;
}
.next-video-popup-grGJH .info-container-AImXM .buttons-container-gbiwj {
  display: flex;
  flex-direction: row;
  padding: 0 2rem 2rem;
}
.next-video-popup-grGJH .info-container-AImXM .buttons-container-gbiwj > * {
  margin: 0 0.5rem 0 0.5rem;
}
.next-video-popup-grGJH .info-container-AImXM .buttons-container-gbiwj > :first-child {
  margin-left: 0;
}
.next-video-popup-grGJH .info-container-AImXM .buttons-container-gbiwj > :last-child {
  margin-right: 0;
}
`,""]),m.locals={"next-video-popup":"next-video-popup-grGJH","poster-container":"poster-container-uuOe3",thumbnail:"thumbnail-u5ygm",blurred:"blurred-O1BYX","placeholder-icon":"placeholder-icon-SAq3k","info-container":"info-container-AImXM","content-container":"content-container-E0qCr",name:"name-wXABQ",label:"label-xfZYs",title:"title-HHbHx","buttons-container":"buttons-container-gbiwj"};const I=m},7488:(W,j,r)=>{r.r(j),r.d(j,{default:()=>Qn});var i=r(7781),e=r(2555),w=(r(4999),r(6471),r(6399),r(1012),r(7621),r(7100),r(2408)),m=r(9170),I=r(365),ce=r(1200),ie=r(3497),ge=r(1517),re=r(2497),pe=r(6066),G=r(9238),p=r(8688),Y=r(330);r(7716),r(2886);const ke=()=>{let o;const[g,f]=(0,e.n5)(null),[z,T]=(0,e.n5)(!1),[H,_]=(0,e.n5)(!1),[O,v]=(0,e.n5)(null),[h,R]=(0,e.n5)(!1),[d,Q]=(0,e.n5)({manifest:null,stream:null,videoParams:null,loaded:null,paused:null,time:null,duration:null,buffering:null,buffered:null,playbackSpeed:null,selectedSubtitlesTrackId:null,subtitlesTracks:[],subtitlesSize:null,subtitlesTextColor:null,subtitlesOutlineColor:null,subtitlesBackgroundColor:null,subtitlesOffset:null,subtitlesOpacity:null,selectedExtraSubtitlesTrackId:null,extraSubtitlesTracks:[],extraSubtitlesDelay:null,extraSubtitlesSize:null,extraSubtitlesTextColor:null,extraSubtitlesOutlineColor:null,extraSubtitlesBackgroundColor:null,extraSubtitlesOffset:null,extraSubtitlesOpacity:null,selectedAudioTrackId:null,audioTracks:[]}),X=(b,L)=>{if(o)try{var ue;(ue=g())===null||ue===void 0||ue.dispatch(b,{containerElement:o,...L})}catch(Ae){console.error("Video:",Ae)}},c=()=>{X({type:"command",commandName:"unload"}),_(!1)},N=(b,L)=>{X({type:"setProp",propName:b,propValue:L})},Z=b=>{console.error("Video:",b),v(b)},ee=()=>{R(!0)},se=(b,L)=>{Q((ue=>({...ue,[b]:L})))},ve=b=>{b.props.forEach((L=>X({type:"observeProp",propName:L}))),Q((L=>({...L,manifest:b})))};return(0,e.Rc)((()=>{r.e(6180).then(r.t.bind(r,9794,23)).then((({default:b})=>{const L=new b;f(L),L.on("error",Z),L.on("ended",ee),L.on("propChanged",se),L.on("propValue",se),L.on("implementationChanged",ve)}))})),(0,e.Ki)((()=>{var b;c(),(b=g())===null||b===void 0||b.destroy(),f(null)})),{ref:b=>{o=b,T(!0)},state:d,ready:()=>g()!==null&&z(),loaded:H,error:O,ended:h,dispatch:X,load:(b,L)=>{X({type:"command",commandName:"load",commandArgs:b},L),_(!0)},unload:c,addExtraSubtitlesTracks:b=>{X({type:"command",commandName:"addExtraSubtitlesTracks",commandArgs:{tracks:b}})},selectSubtitlesTrack:b=>{N("selectedSubtitlesTrackId",typeof b=="string"?b:b.id),N("selectedExtraSubtitlesTrackId",null)},selectExtraSubtitlesTrack:b=>{N("selectedExtraSubtitlesTrackId",typeof b=="string"?b:b.id),N("selectedSubtitlesTrackId",null)},selectAudioTrack:b=>{N("selectedAudioTrackId",typeof b=="string"?b:b.id)},disableSubtitlesTracks:()=>{N("selectedSubtitlesTrackId",null),N("selectedExtraSubtitlesTrackId",null)},setProp:N}};r(2517),r(8267),r(4965),r(9024),r(5381),r(774),r(8109),r(6705),r(1273),r(2491);var xe=r(4303);const ye=o=>(0,xe.Mj)(o).toRgbString(),He=o=>o.map((({id:g,lang:f,label:z,embedded:T,origin:H})=>{var _,O;const v=(_=(O=p.eo.label(f))!==null&&O!==void 0?O:f)!==null&&_!==void 0?_:"UNKNOWN";return{id:g,label:T&&z?p.eo.label(z):v,group:v,tag:T?"EMBEDDED":H??null}})),Le=o=>[...new Set(o.map((({group:g})=>g)).filter((g=>g!=null)))].map((g=>{const f=o.filter((z=>z.group===g));return{label:g,selected:()=>f.some((({selected:z})=>z&&z())),options:f}})).sort(((g,f)=>g.label==="UNKNOWN"?0:g.label.toLowerCase().localeCompare(f.label.toLowerCase()))),Ee=(o,g,f,z,T,H,_)=>{const{t:O}=(0,ie.B)(),v=(0,ce.W6)(),{settings:h,updateSettings:R}=o,d=Array.from(Array(8).keys(),($=>.25*$+.25)).reverse().map(($=>({label:`x ${$}`,selected:()=>$===f.state().playbackSpeed,onClick:()=>f.setProp("playbackSpeed",$)}))),{audioTracks:Q,subtitlesTracks:X,extraSubtitlesTracks:c,extraSubtitlesDelay:N,selectedSubtitlesTrackId:Z,selectedExtraSubtitlesTrackId:ee,subtitlesSize:se,subtitlesTextColor:ve,subtitlesOutlineColor:b,subtitlesBackgroundColor:L,subtitlesOpacity:ue,subtitlesOffset:Ae,extraSubtitlesSize:de,extraSubtitlesTextColor:Ie,extraSubtitlesOutlineColor:Ne,extraSubtitlesBackgroundColor:Oe,extraSubtitlesOpacity:ne,extraSubtitlesOffset:fe}=(0,w.J)(f.state);return{speed:d,subtitles:()=>{var $;return[{label:"LANGUAGE",options:[{label:"NONE",selected:()=>Z()===null&&ee()===null,onClick:()=>{f.setProp("selectedSubtitlesTrackId",null),f.setProp("selectedExtraSubtitlesTrackId",null)}},...Le([...He(X()).map((({id:E,label:oe,group:a,tag:k})=>({label:oe,group:a,tag:k,selected:()=>E===Z(),onClick:()=>{f.setProp("selectedSubtitlesTrackId",E),f.setProp("selectedExtraSubtitlesTrackId",null),g.updateStream({subtitleTrack:{id:E,embedded:!0}})}}))),...He(c()).map((({id:E,label:oe,group:a,tag:k})=>({label:oe,group:a,tag:k,selected:()=>E===ee(),onClick:()=>{f.setProp("selectedExtraSubtitlesTrackId",E),f.setProp("selectedSubtitlesTrackId",null),g.updateStream({subtitleTrack:{id:E,embedded:!1}})}})))])]},{disabled:()=>ee()===null,label:"DELAY",options:[{icon:"more-vertical",label:(($=N())!==null&&$!==void 0?$:0)/1e3+"s",onClick:z}]},{disabled:()=>de()===null&&se()===null,label:"SIZE",options:[{icon:"more-vertical",label:`${h().subtitlesSize} %`,onClick:T}]},{disabled:()=>fe()===null&&Ae()===null,label:"SUBSPICKER_VERTICAL_OFFSET",options:[{icon:"more-vertical",label:`${h().subtitlesOffset} %`,onClick:_}]},{disabled:()=>ne()===null&&ue()===null,label:O("OPACITY"),options:[{icon:"more-vertical",label:`${h().subtitlesOpacity} %`,onClick:H}]},{disabled:()=>Ie()===null&&ve()===null,label:"TEXT_COLOR",options:p.aH.R1.filter((E=>E!=="rgba(0, 0, 0, 0)")).map((E=>({color:E,selected:()=>ye(h().subtitlesTextColor)===E,onClick:()=>R({subtitlesTextColor:E})})))},{disabled:()=>Ne()===null&&b()===null,label:"OUTLINE_COLOR",options:p.aH.R1.map((E=>({color:E,selected:()=>ye(h().subtitlesOutlineColor)===E,onClick:()=>R({subtitlesOutlineColor:E})})))},{disabled:()=>Oe()===null&&L()===null,label:"BACKGROUND_COLOR",options:p.aH.R1.map((E=>({color:E,selected:()=>ye(h().subtitlesBackgroundColor)===E,onClick:()=>R({subtitlesBackgroundColor:E})})))}]},audio:()=>He(Q()).map((({id:$,label:E})=>({label:E,selected:()=>f.state().selectedAudioTrackId===$,onClick:()=>{f.setProp("selectedAudioTrackId",$),g.updateStream({audioTrack:{id:$}})}}))),videos:()=>{var $,E;return($=(E=g.state().metaItem)===null||E===void 0||(E=E.ready)===null||E===void 0?void 0:E.videos.filter((({season:oe})=>{var a,k;return(a=g.state().seriesInfo)===null||a===void 0||!a.season||oe===((k=g.state().seriesInfo)===null||k===void 0?void 0:k.season)})).map((({id:oe,title:a,episode:k,deepLinks:y})=>({label:`${k?`${O("EPISODE").slice(0,2)} ${k} - `:""}${a}`,selected:()=>{var F;return((F=g.state().selected)===null||F===void 0?void 0:F.streamRequest.path.id)===oe},onClick:()=>v.navigate(y.metaDetailsStreams,!0)}))))!==null&&$!==void 0?$:[]}}};var Pe=r(2434),we=r.n(Pe),mn=r(5235),Se=r.n(mn),je=r(6049),Te=r.n(je),Qe=r(8938),q=r.n(Qe),t=r(502),n=r.n(t),l=r(3611),u=r.n(l),C=r(2286),P={};P.styleTagTransform=u(),P.setAttributes=q(),P.insert=Te().bind(null,"head"),P.domAPI=Se(),P.insertStyleElement=n(),we()(C.A,P);const D=C.A&&C.A.locals?C.A.locals:void 0,B=o=>{const g=()=>{!o.disabled&&o.onClick()};return(0,e.a0)(G.zo,{get class(){return D.control},get classList(){return{[D.disabled]:o.disabled}},get autoFocus(){return o.autoFocus},onPress:g,onClick:g,get children(){return(0,e.a0)(e.wv,{get when(){return o.icon},keyed:!0,children:f=>(0,e.a0)(m.A,{get class(){return D.icon},name:f})})}})};var Ge=r(7500),be=r.n(Ge),We=r(6298),$e={};$e.styleTagTransform=u(),$e.setAttributes=q(),$e.insert=Te().bind(null,"head"),$e.domAPI=Se(),$e.insertStyleElement=n(),we()(We.A,$e);const ae=We.A&&We.A.locals?We.A.locals:void 0;var Ze=(0,i.vs)("<div>"),Vn=(0,i.vs)("<div><div><div></div><div></div></div><div>");const On=(o,g,f)=>Math.min(Math.max(o,g),f),Be=(o,g,f)=>o!==null&&g!==null&&f!==null?On(parseFloat((o/f*100).toFixed(2)),g,f):0,jn=o=>{let g;const{ref:f,focus:z}=(0,G.Wc)(),T=(0,G.cq)(),H=(0,p.SR)(500),_=(0,p.v3)(100),[O,v]=(0,e.n5)(null),[h,R]=(0,e.n5)(o.step),d=(0,e.To)((()=>{var a;const k=(a=O())!==null&&a!==void 0?a:o.value;return Be(k,0,o.duration)})),Q=(0,e.To)((()=>Be(o.buffered,0,o.duration))),X=(0,e.To)((()=>{var a;const k=(a=o.introOutro)===null||a===void 0?void 0:a.intro;return!!(k&&Number.isFinite(k.from)&&Number.isFinite(k.to))})),c=(0,e.To)((()=>{var a;const k=(a=o.introOutro)===null||a===void 0?void 0:a.outro;return Number.isFinite(k)})),N=(0,e.To)((()=>X()&&o.duration?Be(o.introOutro.intro.from,0,o.duration):null)),Z=(0,e.To)((()=>X()&&o.duration?Be(o.introOutro.intro.to,0,o.duration):null)),ee=(0,e.To)((()=>c()&&o.duration?Be(o.introOutro.outro,0,o.duration):null)),se=a=>{g=a,f(a)},ve=a=>{(0,e.vA)((()=>{o.onChange(a),o.onSeek(null),v(null),R(o.step)}))},b=({clientX:a,clientY:k})=>{if(g&&o.duration&&!o.disabled&&a!==0&&k!==0){const{offsetLeft:y,offsetWidth:F}=g,K=window.screen720p?1.538:1,le=Math.floor((a-y)*K),Ye=o.duration/F*le;o.onChange(Math.round(Ye))}},L=()=>{(0,e.vA)((()=>{o.onPress(),H();const a=O();a!==null&&ve(a)}))},ue=a=>{const k=v((y=>Math.round(o.value!=null&&o.duration!=null?On((y??o.value)+a,0,o.duration):0)));o.onSeek(k),H((()=>ve(k)))},Ae=()=>{_((()=>R((a=>a<5e4?1.1*a:a))))},de=()=>{Ae(),ue(-h())},Ie=()=>{Ae(),ue(h())},Ne=()=>{o.disabled||(T.on("left",de),T.on("right",Ie))},Oe=()=>{T.off("left",de),T.off("right",Ie)};return(0,p.k9)((()=>o.autoFocus),(a=>{a&&z()})),(0,e.Rc)((()=>{o.autoFocus&&z(),T.on("seekPrev",de),T.on("seekNext",Ie)})),(0,e.Ki)((()=>{T.off("seekPrev",de),T.off("seekNext",Ie)})),ne=Vn(),fe=ne.firstChild,$=fe.firstChild,E=$.nextSibling,oe=fe.nextSibling,ne.addEventListener("blur",Oe),ne.addEventListener("focus",Ne),ne.addEventListener("press",L),ne.$$click=b,(0,i.Yx)(se,ne),(0,i.Yr)(ne,(0,e.a0)(e.wv,{get when(){return(0,i.ph)((()=>!(!X()||N()===null)))()&&Z()!==null},get children(){return[(k=Ze(),(0,e.gb)((y=>{var F=be()(ae.intro,{[ae.rounded]:N()===0}),K=`${N()}%`,le=Z()-N()+"%";return F!==y.e&&(0,i.s7)(k,y.e=F),K!==y.t&&(0,i.$h)(k,"margin-left",y.t=K),le!==y.a&&(0,i.$h)(k,"width",y.a=le),y}),{e:void 0,t:void 0,a:void 0}),k),(a=Ze(),(0,e.gb)((y=>{var F=ae.marker,K=`${N()}%`;return F!==y.e&&(0,i.s7)(a,y.e=F),K!==y.t&&(0,i.$h)(a,"left",y.t=K),y}),{e:void 0,t:void 0}),a)];var a,k}}),null),(0,i.Yr)(ne,(0,e.a0)(e.wv,{get when(){return(0,i.ph)((()=>!!c()))()&&ee()!==null},get children(){return[(k=Ze(),(0,e.gb)((y=>{var F=ae.outro,K=`${ee()}%`,le=100-ee()+"%";return F!==y.e&&(0,i.s7)(k,y.e=F),K!==y.t&&(0,i.$h)(k,"margin-left",y.t=K),le!==y.a&&(0,i.$h)(k,"width",y.a=le),y}),{e:void 0,t:void 0,a:void 0}),k),(a=Ze(),(0,e.gb)((y=>{var F=ae.marker,K=`${ee()}%`;return F!==y.e&&(0,i.s7)(a,y.e=F),K!==y.t&&(0,i.$h)(a,"left",y.t=K),y}),{e:void 0,t:void 0}),a)];var a,k}}),null),(0,e.gb)((a=>{var k=be()(o.class,ae.seekbar),y=ae.track,F=be()(ae.inner,ae.before),K=`${Q()}%`,le=be()(ae.inner,ae.after),Ye=`${d()}%`,an=ae.thumb,sn=`${d()}%`;return k!==a.e&&(0,i.s7)(ne,a.e=k),y!==a.t&&(0,i.s7)(fe,a.t=y),F!==a.a&&(0,i.s7)($,a.a=F),K!==a.o&&(0,i.$h)($,"width",a.o=K),le!==a.i&&(0,i.s7)(E,a.i=le),Ye!==a.n&&(0,i.$h)(E,"width",a.n=Ye),an!==a.s&&(0,i.s7)(oe,a.s=an),sn!==a.h&&(0,i.$h)(oe,"left",a.h=sn),a}),{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0,s:void 0,h:void 0}),ne;var ne,fe,$,E,oe};(0,i.z_)(["click"]);var en=r(6716),De={};De.styleTagTransform=u(),De.setAttributes=q(),De.insert=Te().bind(null,"head"),De.domAPI=Se(),De.insertStyleElement=n(),we()(en.A,De);const vn=en.A&&en.A.locals?en.A.locals:void 0;var Gn=(0,i.vs)("<div><div>");const nn=o=>{const{t:g}=(0,ie.B)(),{onBack:f}=(0,G.cq)(),z=(0,ce.W6)(),T=()=>{var v;return(v=o.value)!==null&&v!==void 0?v:0},H=v=>o.min!==void 0&&o.max!==void 0?Math.min(Math.max(v,o.min),o.max):v,_=()=>{o.onChange(H(T()+o.step))},O=()=>{o.onChange(H(T()-o.step))};return f((()=>{o.onClose&&o.onClose()})),(0,e.Rc)((()=>{z.setBackDisabled(!0)})),(0,e.Ki)((()=>{z.setBackDisabled(!1)})),(0,e.a0)(G.Gk,{get class(){return vn["overlay-setting"]},get children(){var v=Gn(),h=v.firstChild;return(0,i.Yr)(v,(0,e.a0)(Y.$n,{get icon(){return o.paused?"play":"pause"},autoFocus:!0,get onPress(){return o.onPlayPause}}),h),(0,i.Yr)(v,(0,e.a0)(Y.$n,{icon:"remove",onPress:O}),h),(0,i.Yr)(h,(()=>(R=>o.float?(R/o.float).toFixed(2):R)(T())),null),(0,i.Yr)(h,(()=>o.unit),null),(0,i.Yr)(v,(0,e.a0)(Y.$n,{icon:"add",onPress:_}),null),(0,i.Yr)(v,(0,e.a0)(Y.$n,{get label(){return g("DONE")},get onPress(){return o.onClose}}),null),(0,e.gb)((R=>{var d=vn.container,Q=vn.value;return d!==R.e&&(0,i.s7)(v,R.e=d),Q!==R.t&&(0,i.s7)(h,R.t=Q),R}),{e:void 0,t:void 0}),v}})},fn=o=>("0"+o).slice(-1*Math.max(o.toString().length,2)),Hn=o=>{if(o===null||isNaN(o))return"--:--:--";const g=Math.floor(o/36e5),f=Math.floor(o/6e4%60),z=Math.floor(o/1e3%60);return`${fn(g)}:${fn(f)}:${fn(z)}`};var tn=r(4508),ze={};ze.styleTagTransform=u(),ze.setAttributes=q(),ze.insert=Te().bind(null,"head"),ze.domAPI=Se(),ze.insertStyleElement=n(),we()(tn.A,ze);const V=tn.A&&tn.A.locals?tn.A.locals:void 0;var Bn=r(8185),rn=r(6740),_e={};_e.styleTagTransform=u(),_e.setAttributes=q(),_e.insert=Te().bind(null,"head"),_e.domAPI=Se(),_e.insertStyleElement=n(),we()(rn.A,_e);const me=rn.A&&rn.A.locals?rn.A.locals:void 0;var Xn=(0,i.vs)("<div>"),Jn=(0,i.vs)("<div><div><div><span> </span></div><div>: </div></div><div>");const Kn=o=>{const{t:g}=(0,ie.B)(),{ctx:f}=(0,pe.gK)(),z=()=>{var H,_,O;const v=(H=(_=o.nextVideo)===null||_===void 0?void 0:_.title)!==null&&H!==void 0?H:(O=o.metaItem)===null||O===void 0||(O=O.ready)===null||O===void 0?void 0:O.name;return o.nextVideo!==null&&v},T=()=>o.nextVideo!==null&&typeof o.nextVideo.season=="number"&&typeof o.nextVideo.episode=="number"?`S${o.nextVideo.season}E${o.nextVideo.episode}`:"";return(0,e.a0)(G.Gk,{get class(){return me["next-video-popup"]},get children(){return[(X=Xn(),(0,i.Yr)(X,(0,e.a0)(Y._V,{get src(){var c;return(c=o.nextVideo)===null||c===void 0?void 0:c.thumbnail},get class(){return be()(me.thumbnail,{[me.blurred]:f.settings().hideSpoilers&&((c=o.nextVideo)===null||c===void 0?void 0:c.season)&&((N=o.nextVideo)===null||N===void 0?void 0:N.episode)&&!((Z=o.nextVideo)!==null&&Z!==void 0&&Z.watched)});var c,N,Z},get children(){return(0,e.a0)(e.wv,{get when(){return(c=o.metaItem)===null||c===void 0||(c=c.ready)===null||c===void 0?void 0:c.type;var c},children:c=>(0,e.a0)(m.A,{get class(){return me["placeholder-icon"]},get name(){return(0,i.ph)((()=>!!Bn.lI.includes(c())))()?c():"movies"}})})}})),(0,e.gb)((()=>(0,i.s7)(X,me["poster-container"]))),X),(H=Jn(),_=H.firstChild,O=_.firstChild,v=O.firstChild,h=v.firstChild,R=O.nextSibling,d=R.firstChild,Q=_.nextSibling,(0,i.Yr)(v,(()=>g("PLAYER_NEXT_VIDEO_TITLE_SHORT")),h),(0,i.Yr)(O,(()=>{var c;return(c=o.metaItem)===null||c===void 0||(c=c.ready)===null||c===void 0?void 0:c.name}),null),(0,i.Yr)(R,T,d),(0,i.Yr)(R,z,null),(0,i.Yr)(Q,(0,e.a0)(Y.$n,{icon:"close",get label(){return g("PLAYER_NEXT_VIDEO_BUTTON_DISMISS")},get onPress(){return o.onDismiss}}),null),(0,i.Yr)(Q,(0,e.a0)(Y.$n,{icon:"play",get label(){return g("PLAYER_PLAY")},get onPress(){return o.onEnded},autoFocus:!0}),null),(0,e.gb)((c=>{var N=me["info-container"],Z=me["content-container"],ee=me.name,se=me.label,ve=me.title,b=me["buttons-container"];return N!==c.e&&(0,i.s7)(H,c.e=N),Z!==c.t&&(0,i.s7)(_,c.t=Z),ee!==c.a&&(0,i.s7)(O,c.a=ee),se!==c.o&&(0,i.s7)(v,c.o=se),ve!==c.i&&(0,i.s7)(R,c.i=ve),b!==c.n&&(0,i.s7)(Q,c.n=b),c}),{e:void 0,t:void 0,a:void 0,o:void 0,i:void 0,n:void 0}),H)];var H,_,O,v,h,R,d,Q,X}})};var on=r(5438),Fe={};Fe.styleTagTransform=u(),Fe.setAttributes=q(),Fe.insert=Te().bind(null,"head"),Fe.domAPI=Se(),Fe.insertStyleElement=n(),we()(on.A,Fe);const ln=on.A&&on.A.locals?on.A.locals:void 0,qn=o=>{const{t:g}=(0,ie.B)();return(0,e.a0)(G.Gk,{get class(){return ln["intro-outro-popup"]},get children(){return[(0,e.a0)(e.wv,{get when(){return o.skipIntroOutroType==="outro"},get children(){return(0,e.a0)(Y.$n,{get onPress(){return o.onDismiss},get class(){return ln.button},get label(){return g("PLAYER_NEXT_VIDEO_BUTTON_DISMISS")}})}}),(0,e.a0)(Y.$n,{get onPress(){return o.onSkip},get class(){return be()(ln.button,ln.confirm)},get label(){return g(o.skipIntroOutroType==="intro"?"PLAYER_SKIP_INTRO":"PLAYER_SKIP_OUTRO")},autoFocus:!0})]}})};var Ue=(0,i.vs)("<div>");const Qn=()=>{const{t:o}=(0,ie.B)(),g=(0,ge.Y)(),f=(0,re.Vj)(),z=(0,ce.g)(),T=(0,G.cq)(),H=(0,ce.W6)(),_=(0,p.SR)(3e3),O=(0,p.v3)(1e3),{ctx:v,player:h,streamingServer:R}=(0,pe.gK)(),d=ke(),[Q,X,c]=(0,p.zD)(),[N,Z,ee]=(0,p.zD)(),[se,ve,b]=(0,p.zD)(),[L,ue,Ae]=(0,p.zD)(),[de,Ie,Ne]=(0,p.zD)(),[Oe,ne,fe]=(0,p.zD)(),[$,E,oe]=(0,p.zD)(),[a,k,y]=(0,p.zD)(),[F,K,le]=(0,p.zD)(),[Ye,an,sn]=(0,p.zD)(),[Wn,Zn]=(0,e.n5)(!1),[et,un]=(0,e.n5)(!1),[nt,Nn]=(0,e.n5)(!1),[tt,hn]=(0,e.n5)(!1),[Yn,rt]=(0,e.n5)(null),[Rn,kn,ot]=(0,p.zD)(!1),[it,Ln]=(0,e.n5)(!1),[dn,yn]=(0,e.n5)(!1),[Sn,$n]=(0,e.n5)("intro"),{stream:xn,videoParams:lt,paused:Ce,time:cn,duration:Me,buffering:Dn,buffered:at,loaded:zn,selectedSubtitlesTrackId:wt,selectedExtraSubtitlesTrackId:Tt,selectedAudioTrackId:st,subtitlesTracks:wn,extraSubtitlesTracks:Tn,extraSubtitlesDelay:ut,audioTracks:_n}=(0,w.J)(d.state),{title:dt,nextVideo:Xe,metaItem:An,streamState:At}=(0,w.J)(h.state),{bingeWatching:Cn,seekTimeDuration:ct,nextVideoNotificationDuration:gt}=(0,w.J)(v.settings),Ve=Ee(v,h,d,(()=>{c(),E()}),(()=>{c(),k()}),(()=>{c(),K()}),(()=>{c(),an()})),gn=()=>{const s=d.error();return s!=null&&s.critical?s:null},En=()=>gn()||Ce()||Dn()||!it(),Je=()=>Q()||N()||se()||L()||$()||a()||F()||Ye(),Fn=()=>Cn()&&Xe(),pt=()=>{var s;return`${Hn((s=Yn())!==null&&s!==void 0?s:cn())} / ${Hn(Me())}`},Pn=()=>{d.setProp("paused",!1)},pn=()=>{d.setProp("paused",!0)},Re=()=>{d.setProp("paused",!Ce())},In=s=>{d.setProp("time",s)},bt=s=>{d.setProp("extraSubtitlesDelay",s)},mt=s=>{v.updateSettings({subtitlesSize:s})},vt=s=>{v.updateSettings({subtitlesOffset:s})},ft=s=>{v.updateSettings({subtitlesOpacity:s})},ht=s=>{rt(s)},Ke=async()=>{if(h.ended(),Fn()){var s;const A=(s=Xe())===null||s===void 0?void 0:s.deepLinks;H.size()>2&&await H.back(),H.navigate(A?.metaDetailsStreams,!0),H.navigate(A?.player)}else H.back()},kt=()=>{const s=h.state().introOutro;if(s!==null&&Me()!==null){var A;const x=(A=s?.intro.to)!==null&&A!==void 0?A:null;var S;Sn()==="intro"?(In(x),kn()):In((S=Me())!==null&&S!==void 0?S:0)}Sn()==="outro"&&yn(!0),fe()},yt=()=>{fe(),yn(!0)},qe=()=>{Ln(!1),_((()=>{ot(),Ln(!0)}))},Un=()=>{!En()&&!Je()&&!de()&&!Oe()&&pn()},bn=()=>{!En()&&!Je()&&!de()&&!Oe()&&kn()},St=()=>{c(),ee(),b(),Ae(),oe(),y(),le()},xt=()=>{yn(!0),Ne(),kn()};return(0,e.EH)((()=>{if(h.loaded()&&d.ready()&&!d.loaded()){const{selected:s,libraryItem:A,seriesInfo:S}=h.state(),{transportUrl:x}=R.state();s&&x&&d.load({platform:f.name,stream:s.stream,autoplay:!0,time:A&&s.streamRequest.path.id===A.state.video_id?A.state.timeOffset:0,forceTranscoding:!1,maxAudioChannels:null,streamingServerURL:x,seriesInfo:S})}})),(0,e.EH)((()=>{Je()&&pn()})),(0,e.EH)((()=>{if(d.ready()&&xn()!==null){const{subtitlesOffset:s,subtitlesSize:A,subtitlesTextColor:S,subtitlesOutlineColor:x,subtitlesBackgroundColor:M,subtitlesOpacity:J}=v.settings();d.setProp("subtitlesOffset",s),d.setProp("subtitlesSize",A),d.setProp("subtitlesTextColor",S),d.setProp("subtitlesOutlineColor",x),d.setProp("subtitlesBackgroundColor",M),d.setProp("subtitlesOpacity",J),d.setProp("extraSubtitlesOffset",s),d.setProp("extraSubtitlesSize",A),d.setProp("extraSubtitlesTextColor",S),d.setProp("extraSubtitlesOutlineColor",x),d.setProp("extraSubtitlesBackgroundColor",M),d.setProp("extraSubtitlesOpacity",J)}})),(0,e.EH)((()=>{if(h.loaded()&&d.ready()&&xn()!==null){const{subtitles:s}=h.state();s.length>0&&d.addExtraSubtitlesTracks(s.map((A=>({...A,label:`${A.lang} (${A.origin})`}))))}})),(0,e.EH)((()=>{if(d.ready()&&xn()!==null){const{subtitlesLanguage:s,secondarySubtitlesLanguage:A,audioLanguage:S,secondaryAudioLanguage:x}=v.settings(),{streamState:M}=h.state(),J=(U,te)=>U.find((({lang:he})=>p.eo.matches(he,te)));if(!et()&&!nt()){if(M!=null&&M.subtitleTrack){const{id:U,embedded:te}=M.subtitleTrack,he=te&&U?U:null,Mn=!te&&U?U:null;he&&wn().length?(d.selectSubtitlesTrack(he),un(!0)):Mn&&Tn().length&&(d.selectExtraSubtitlesTrack(Mn),un(!0))}else if(s){const U=J(wn(),s),te=J(Tn(),s);U?(d.selectSubtitlesTrack(U),un(!0)):te&&(d.selectExtraSubtitlesTrack(te),un(!0))}else if(A){const U=J(wn(),A),te=J(Tn(),A);U?(d.selectSubtitlesTrack(U),Nn(!0)):te&&(d.selectExtraSubtitlesTrack(te),Nn(!0))}}if(!tt()){if(M!=null&&M.audioTrack){const{id:U}=M.audioTrack;U&&(d.selectAudioTrack(U),hn(!0))}else if(st()===null){const U=S&&J(_n(),S),te=x&&J(_n(),x);U?(d.selectAudioTrack(U),hn(!0)):te&&(d.selectAudioTrack(te),hn(!0))}}Wn()||s!==null||A!==null||(d.disableSubtitlesTracks(),Zn(!0))}})),(0,e.EH)((()=>{var s,A,S;const x=cn(),M=Me(),J=((s=h.state())===null||s===void 0?void 0:s.seriesInfo)!==null&&h.state().introOutro,U=J?J==null||(A=J.intro)===null||A===void 0?void 0:A.from:null,te=J?J==null||(S=J.intro)===null||S===void 0?void 0:S.to:null,he=J?J?.outro:null;Xe()===null||dn()||x===null?Ne():Cn()&&(he!==null&&x>=he||M!==null&&x<M&&M-x<=gt()?Ie():Ne()),U!==null&&te!==null&&x!==null&&(x>=U&&x<te&&x<U+p.aH.ks?($n("intro"),ne()):he!==null&&x>U+p.aH.ks&&x<he?fe():he!==null&&x>=he?Cn()&&Xe()!==null||dn()||($n("outro"),ne()):fe())})),(0,e.EH)((()=>{const s=d.error();s&&!s.critical&&g.show({title:o("ERROR"),message:s.message})})),(0,p.k9)(lt,(s=>{s&&h.updateVideoParams(s)})),(0,p.k9)(Yn,(s=>{const{duration:A,manifest:S}=d.state();s&&A&&S&&h.updateSeek(s,A,S.name)})),(0,p.k9)(cn,(s=>{const{duration:A,manifest:S}=d.state();s&&A&&S&&O((()=>{h.updateTime(s,A,S.name)}))})),(0,p.k9)(Ce,(s=>{s!==null&&h.updatePaused(s)})),(0,p.k9)(d.ended,(()=>{Ke()})),(0,e.EH)((()=>{d.unload(),h.unload(),h.load(z())})),(0,e.Rc)((()=>{T.on("play",Pn),T.on("pause",pn),T.on("playPause",Re),T.on("stop",Ke),T.on("left",bn),T.on("right",bn),T.on("ok",Un),T.on("any",qe),window.addEventListener("mousemove",qe),qe()})),(0,e.Ki)((()=>{d.unload(),h.unload(),T.off("play",Pn),T.off("pause",pn),T.off("playPause",Re),T.off("stop",Ke),T.off("left",bn),T.off("right",bn),T.off("ok",Un),T.off("any",qe),window.removeEventListener("mousemove",qe)})),(0,e.a0)(Y.YW,{get class(){return V.player},nested:!0,get children(){return[(s=Ue(),A=d.ref,typeof A=="function"?(0,i.Yx)(A,s):d.ref=s,(0,e.gb)((()=>(0,i.s7)(s,V.video))),s),(0,e.a0)(Y._V,{get class(){return be()(V["background-image"],{[V.active]:!zn()||gn()},{[V["background-image-720p"]]:window.screen720p})},get src(){return(S=An())===null||S===void 0||(S=S.ready)===null||S===void 0?void 0:S.background;var S}}),(0,e.a0)(I.e,{name:"fade",get children(){return(0,e.a0)(e.wv,{get when(){return(0,i.ph)((()=>!(d.loaded()&&!Dn()&&zn())))()&&!gn()},get children(){var S=Ue();return(0,i.Yr)(S,(0,e.a0)(Y._V,{get class(){return V.image},get src(){return(x=An())===null||x===void 0||(x=x.ready)===null||x===void 0?void 0:x.logo;var x},get fallback(){return(0,e.a0)(Y.Rh,{})}})),(0,e.gb)((()=>(0,i.s7)(S,V.loading))),S}})}}),(0,e.a0)(I.e,{name:"fade",get children(){return(0,e.a0)(e.wv,{get when(){return gn()},children:S=>{return x=Ue(),(0,i.Yr)(x,(0,e.a0)(m.A,{get class(){return V.icon},name:"warning"}),null),(0,i.Yr)(x,(()=>window.__STREMIO_ERROR_ENHANCER__?window.__STREMIO_ERROR_ENHANCER__(S()):S().message),null),(0,e.gb)((()=>(0,i.s7)(x,V.error))),x;var x}})}}),(0,e.a0)(I.e,{name:"fade",get children(){return(0,e.a0)(e.wv,{get when(){return(0,i.ph)((()=>!(!En()||Je())))()&&!de()},get children(){return(0,e.a0)(G.Gk,{get class(){return V.overlay},get children(){return[(S=Ue(),(0,i.Yr)(S,dt),(0,e.gb)((()=>(0,i.s7)(S,V.info))),S),(0,e.a0)(G.Gk,{get class(){return V.controls},get children(){return[(0,e.a0)(B,{get icon(){return Ce()?"play":"pause"},get disabled(){return Ce()===null},get autoFocus(){return(0,i.ph)((()=>!Rn()))()&&!Oe()},onClick:Re}),(0,e.a0)(e.wv,{get when(){return Fn()},get children(){return(0,e.a0)(B,{icon:"next",onClick:Ke})}})]}}),(0,e.a0)(G.Gk,{get children(){return(0,e.a0)(jn,{get value(){return cn()},get buffered(){return at()},get duration(){return Me()},get step(){return ct()},get disabled(){return!Me()},get autoFocus(){return Rn()},get introOutro(){return h.state().introOutro},onSeek:ht,onChange:In,onPress:Pn})}}),(0,e.a0)(G.Gk,{get class(){return V.footer},get children(){return[(M=Ue(),(0,i.Yr)(M,(0,e.a0)(B,{icon:"subtitles",onClick:X}),null),(0,i.Yr)(M,(0,e.a0)(e.wv,{get when(){return Ve.audio().length},get children(){return(0,e.a0)(B,{icon:"audio",onClick:Z})}}),null),(0,i.Yr)(M,(0,e.a0)(B,{icon:"speed",onClick:ve}),null),(0,i.Yr)(M,(0,e.a0)(e.wv,{get when(){return Ve.videos().length},get children(){return(0,e.a0)(B,{icon:"episodes",onClick:ue})}}),null),(0,e.gb)((()=>(0,i.s7)(M,V.controls))),M),(x=Ue(),(0,i.Yr)(x,pt),(0,e.gb)((()=>(0,i.s7)(x,V.time))),x)];var x,M}})];var S}})}})}}),(0,e.a0)(e.wv,{get when(){return(0,i.ph)((()=>!!de()))()&&!dn()},get children(){return(0,e.a0)(Kn,{onEnded:Ke,onDismiss:xt,get metaItem(){return An()},get nextVideo(){return Xe()}})}}),(0,e.a0)(e.wv,{get when(){return(0,i.ph)((()=>!(!Oe()||dn())))()&&!de()},get children(){return(0,e.a0)(qn,{onSkip:kt,onDismiss:yt,get skipIntroOutroType(){return Sn()}})}}),(0,e.a0)(e.wv,{get when(){return Je()},get children(){return(0,e.a0)(Y.ru,{get class(){return V["menu-back-button"]},onClick:St})}}),(0,e.a0)(I.e,{name:"fade",get children(){return(0,e.a0)(e.wv,{get when(){return Q()},get children(){return(0,e.a0)(Y.W1,{get class(){return V.menu},get title(){return o("SUBTITLES")},get options(){return Ve.subtitles()},onClose:c})}})}}),(0,e.a0)(I.e,{name:"fade",get children(){return(0,e.a0)(e.wv,{get when(){return N()},get children(){return(0,e.a0)(Y.W1,{get class(){return V.menu},get title(){return o("AUDIO_TRACKS")},get options(){return Ve.audio()},onClose:ee})}})}}),(0,e.a0)(I.e,{name:"fade",get children(){return(0,e.a0)(e.wv,{get when(){return se()},get children(){return(0,e.a0)(Y.W1,{get class(){return V.menu},get title(){return o("PLAYBACK_SPEED")},get options(){return Ve.speed},onClose:b})}})}}),(0,e.a0)(I.e,{name:"fade",get children(){return(0,e.a0)(e.wv,{get when(){return L()},get children(){return(0,e.a0)(Y.W1,{get class(){return V.menu},get title(){return o("VIDEOS")},get options(){return Ve.videos()},onClose:Ae})}})}}),(0,e.a0)(I.e,{name:"fade",get children(){return(0,e.a0)(e.wv,{get when(){return $()},get children(){return(0,e.a0)(nn,{get paused(){return Ce()},get value(){return ut()},unit:"s",float:1e3,step:250,onPlayPause:Re,onChange:bt,onClose:oe})}})}}),(0,e.a0)(I.e,{name:"fade",get children(){return(0,e.a0)(e.wv,{get when(){return a()},get children(){return(0,e.a0)(nn,{get paused(){return Ce()},get value(){return v.settings().subtitlesSize},unit:"%",get step(){return p.aH.O$},get min(){return p.aH.aK},get max(){return p.aH.I2},onPlayPause:Re,onChange:mt,onClose:y})}})}}),(0,e.a0)(I.e,{name:"fade",get children(){return(0,e.a0)(e.wv,{get when(){return Ye()},get children(){return(0,e.a0)(nn,{get paused(){return Ce()},get value(){return v.settings().subtitlesOffset},unit:"%",get step(){return p.aH.JZ},get min(){return p.aH.vm},get max(){return p.aH.nP},onPlayPause:Re,onChange:vt,onClose:sn})}})}}),(0,e.a0)(I.e,{name:"fade",get children(){return(0,e.a0)(e.wv,{get when(){return F()},get children(){return(0,e.a0)(nn,{get paused(){return Ce()},get value(){return v.settings().subtitlesOpacity},unit:"%",step:10,min:20,max:100,onPlayPause:Re,onChange:ft,onClose:le})}})}})];var s,A}})}}}]);
