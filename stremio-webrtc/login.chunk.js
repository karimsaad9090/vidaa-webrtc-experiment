"use strict";(self.webpackChunkstremio_theater=self.webpackChunkstremio_theater||[]).push([[6966],{2111:(C,h,n)=>{n.r(h),n.d(h,{default:()=>F});var e=n(7781),t=n(2555),b=(n(4999),n(7100),n(3497)),a=n(1200),_=n(6066),T=n(9238),O=n(2497),w=n(8688),d=n(330),S=n(2434),z=n.n(S),N=n(5235),q=n.n(N),Y=n(6049),L=n.n(Y),M=n(8938),V=n.n(M),G=n(502),J=n.n(G),P=n(3611),U=n.n(P),m=n(9368),s={};s.styleTagTransform=U(),s.setAttributes=V(),s.insert=L().bind(null,"head"),s.domAPI=q(),s.insertStyleElement=J(),z()(m.A,s);const r=m.A&&m.A.locals?m.A.locals:void 0;var $=(0,e.vs)("<div>"),D=(0,e.vs)("<div> "),H=(0,e.vs)("<div><div>1</div><div>"),B=(0,e.vs)("<div><div>2</div><div>");const F=()=>{const{t:g}=(0,b.B)(),X=(0,a.W6)(),{on:Q,off:nn}=(0,T.cq)(),en=(0,O.Vj)(),{ctx:E,authLink:tn}=(0,_.gK)(),{load:ln,unload:rn,readData:on,info:K,authKey:sn}=tn,[I,an]=(0,t.n5)(3e5),W=()=>{var i;return(i=K())===null||i===void 0?void 0:i.qrcode},dn=()=>{const i=Math.floor(I()/6e4%60),o=Math.floor(I()/1e3%60);return`${i}:${o<10?"0":""}${o}`},j=()=>window.location.reload(),y=()=>{en.quit()};return(0,t.EH)((()=>{const i=sn();i&&E.authenticate(i)})),(0,t.EH)((()=>{E.isAuthenticated()&&X.navigate("/home",!0)})),(0,t.EH)((()=>{I()<=0&&j()})),(0,w.WW)(on,3e3),(0,w.WW)((()=>{an((i=>i-1e3))}),1e3),(0,t.Rc)((()=>{ln(),Q("back",y)})),(0,t.Ki)((()=>{rn(),nn("back",y)})),(0,t.a0)(d.YW,{get class(){return r.login},get children(){return[(i=$(),(0,e.Yr)(i,(()=>g("STREMIO_TV_LOGIN_TITLE"))),(0,t.gb)((()=>(0,e.s7)(i,r.title))),i),(0,t.a0)(t.wv,{get when(){return W()},get fallback(){return(0,t.a0)(d.Rh,{get class(){return r.loading}})},get children(){return[(0,t.a0)(d._V,{get class(){return r.qrcode},get src(){return W()}}),(o=D(),A=o.firstChild,(0,e.Yr)(o,(()=>g("STREMIO_TV_LOGIN_EXPIRES_IN")),A),(0,e.Yr)(o,dn,null),(0,t.gb)((()=>(0,e.s7)(o,r.timer))),o),(0,t.a0)(T.Gk,{get class(){return r.steps},get children(){return[(v=H(),x=v.firstChild,p=x.nextSibling,(0,e.Yr)(p,(()=>g("STREMIO_TV_LOGIN_STEP_ONE")),null),(0,e.Yr)(p,(0,t.a0)(d.N_,{get href(){return(l=K())===null||l===void 0?void 0:l.link;var l}}),null),(0,t.gb)((l=>{var c=r.step,u=r.count,k=r.label;return c!==l.e&&(0,e.s7)(v,l.e=c),u!==l.t&&(0,e.s7)(x,l.t=u),k!==l.a&&(0,e.s7)(p,l.a=k),l}),{e:void 0,t:void 0,a:void 0}),v),(f=B(),Z=f.firstChild,R=Z.nextSibling,(0,e.Yr)(R,(()=>g("STREMIO_TV_LOGIN_STEP_TWO"))),(0,t.gb)((l=>{var c=r.step,u=r.count,k=r.label;return c!==l.e&&(0,e.s7)(f,l.e=c),u!==l.t&&(0,e.s7)(Z,l.t=u),k!==l.a&&(0,e.s7)(R,l.a=k),l}),{e:void 0,t:void 0,a:void 0}),f)];var f,Z,R,v,x,p}}),(0,t.a0)(d.$n,{get class(){return r.button},icon:"add",get label(){return g("STREMIO_TV_LOGIN_NEW_LINK")},autoFocus:!0,onPress:j})];var o,A}})];var i}})}},9368:(C,h,n)=>{n.d(h,{A:()=>_});var e=n(4474),t=n.n(e),b=n(2670),a=n.n(b)()(t());a.push([C.id,`.login-Zkkl4 {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}
.login-Zkkl4 > * {
  margin: 0.75em 0 0.75em 0;
}
.login-Zkkl4 > :first-child {
  margin-top: 0;
}
.login-Zkkl4 > :last-child {
  margin-bottom: 0;
}
.login-Zkkl4 .title-aZ_Ai {
  font-size: 2rem;
  font-weight: bold;
  color: hsla(0, 0%, 100%, 0.9);
}
.login-Zkkl4 .loading-zx8Ye {
  height: 10rem;
  width: 10rem;
}
.login-Zkkl4 .qrcode-Wd5Jx {
  height: 18rem;
  width: 18rem;
  border-radius: 1em;
  background-color: rgba(255, 255, 255, 0.03);
}
.login-Zkkl4 .timer-UaDJy {
  font-size: 1.8rem;
  font-weight: 500;
  color: hsla(0, 0%, 100%, 0.5);
}
.login-Zkkl4 .steps-Cj23R {
  display: flex;
  flex-direction: column;
}
.login-Zkkl4 .steps-Cj23R > * {
  margin: 0.75rem 0 0.75rem 0;
}
.login-Zkkl4 .steps-Cj23R > :first-child {
  margin-top: 0;
}
.login-Zkkl4 .steps-Cj23R > :last-child {
  margin-bottom: 0;
}
.login-Zkkl4 .steps-Cj23R .step-I8K2n {
  flex: auto;
  display: flex;
  flex-direction: row;
  align-items: center;
}
.login-Zkkl4 .steps-Cj23R .step-I8K2n > * {
  margin: 0 0.5rem 0 0.5rem;
}
.login-Zkkl4 .steps-Cj23R .step-I8K2n > :first-child {
  margin-left: 0;
}
.login-Zkkl4 .steps-Cj23R .step-I8K2n > :last-child {
  margin-right: 0;
}
.login-Zkkl4 .steps-Cj23R .step-I8K2n .count-zrUJz {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  height: calc(4rem - 1rem);
  width: calc(4rem - 1rem);
  font-size: 1.6rem;
  font-weight: 600;
  line-height: 1rem;
  border-radius: 100%;
  color: hsla(0, 0%, 100%, 0.9);
  background-color: rgba(255, 255, 255, 0.03);
}
.login-Zkkl4 .steps-Cj23R .step-I8K2n .label-qWAC9 {
  flex: auto;
  display: flex;
  flex-direction: row;
  align-items: center;
  font-size: 1.8rem;
  font-weight: 500;
  color: hsla(0, 0%, 100%, 0.9);
}
.login-Zkkl4 .button-RfKWK {
  width: auto;
  margin-top: 2rem;
}
`,""]),a.locals={login:"login-Zkkl4",title:"title-aZ_Ai",loading:"loading-zx8Ye",qrcode:"qrcode-Wd5Jx",timer:"timer-UaDJy",steps:"steps-Cj23R",step:"step-I8K2n",count:"count-zrUJz",label:"label-qWAC9",button:"button-RfKWK"};const _=a}}]);
