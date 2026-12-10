"use strict";(self.webpackChunkstremio_theater=self.webpackChunkstremio_theater||[]).push([[7920],{7228:(w,m,e)=>{e.d(m,{A:()=>f});var l=e(4474),n=e.n(l),h=e(2670),c=e.n(h)()(n());c.push([w.id,`.library-J0Lti .placeholder-zN3fb {
  z-index: 1;
  position: absolute;
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.library-J0Lti .placeholder-zN3fb > * {
  margin: 0.75rem 0 0.75rem 0;
}
.library-J0Lti .placeholder-zN3fb > :first-child {
  margin-top: 0;
}
.library-J0Lti .placeholder-zN3fb > :last-child {
  margin-bottom: 0;
}
.library-J0Lti .placeholder-zN3fb .image-uUIaS {
  height: calc(18rem - 1.5rem);
  width: calc(18rem - 1.5rem);
}
.library-J0Lti .placeholder-zN3fb .text-uY5su {
  font-size: 1.75rem;
  font-weight: 600;
  color: hsla(0, 0%, 100%, 0.9);
}
.library-J0Lti .content-haNlB {
  z-index: 1;
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: visible;
}
.library-J0Lti .content-haNlB > * {
  margin: 1rem 0 1rem 0;
}
.library-J0Lti .content-haNlB > :first-child {
  margin-top: 0;
}
.library-J0Lti .content-haNlB > :last-child {
  margin-bottom: 0;
}
.library-J0Lti .content-haNlB .filters-R1HS3 {
  z-index: 1;
  display: flex;
  flex-direction: row;
  padding: 0 4rem;
}
.library-J0Lti .content-haNlB .filters-R1HS3 > * {
  margin: 0 0.75rem 0 0.75rem;
}
.library-J0Lti .content-haNlB .filters-R1HS3 > :first-child {
  margin-left: 0;
}
.library-J0Lti .content-haNlB .filters-R1HS3 > :last-child {
  margin-right: 0;
}
`,""]),c.locals={library:"library-J0Lti",placeholder:"placeholder-zN3fb",image:"image-uUIaS",text:"text-uY5su",content:"content-haNlB",filters:"filters-R1HS3"};const f=c},9493:(w,m,e)=>{e.r(m),e.d(m,{default:()=>V});var l=e(7781),n=e(2555),h=(e(4999),e(2517),e(7100),e(1200)),c=e(3497),f=e(9238),o=e(330),y=e(8688),B=e(6066);e(6399),e(7621);const _=({selectable:v})=>{const{t:g}=(0,c.B)();return{types:()=>v().types.map((({deepLinks:s,type:i,selected:t})=>({value:s.library,label:g(`TYPE_${i??"ALL"}`,i??void 0),selected:t}))),sorts:()=>v().sorts.map((({deepLinks:s,sort:i,selected:t})=>({value:s.library,label:g(`SORT_${i.toUpperCase()}`,i),selected:t})))}};var H=e(2434),I=e.n(H),E=e(5235),G=e.n(E),T=e(6049),F=e.n(T),O=e(8938),U=e.n(O),W=e(502),$=e.n(W),j=e(3611),D=e.n(j),p=e(7228),d={};d.styleTagTransform=D(),d.setAttributes=U(),d.insert=F().bind(null,"head"),d.domAPI=G(),d.insertStyleElement=$(),I()(p.A,d);const u=p.A&&p.A.locals?p.A.locals:void 0;var K=(0,l.vs)("<div><div>"),M=(0,l.vs)("<div>");const Y="library",V=()=>{const{t:v}=(0,c.B)(),{navigate:g}=(0,h.W6)(),s=(0,h.g)(),[i]=(0,h.ok)(),{library:t}=(0,B.gK)(),{pages:z}=(0,B.Pj)(),[A,L]=(0,n.n5)(((N=s().type)!==null&&N!==void 0?N:i().sort)&&(x=(J=z.getCache(Y))===null||J===void 0?void 0:J.item)!==null&&x!==void 0?x:0);var N,x,J;const[C,q]=(0,n.n5)(null),[Q,X,Z]=(0,y.zD)(),k=_(t),S=r=>{g(r)},ee=(r,a)=>{(0,n.vA)((()=>{q(r),L(a)}))},ne=()=>{g("/discover")},re=()=>{t.loadNextPage()};return(0,n.EH)((()=>{const{type:r}=s(),{sort:a}=i();t.load(r,a)})),(0,y.k9)([s,i],(()=>{L(null),L(0)})),(0,y.k9)(A,(r=>{r&&z.setCache(Y,{item:r})})),(0,n.Ki)((()=>{t.unload()})),(0,n.a0)(o.YW,{get class(){return u.library},get children(){return[(0,n.a0)(n.wv,{get when(){return!t.catalog().length},get children(){return(0,n.a0)(n.dO,{get children(){return[(0,n.a0)(n.YG,{get when(){return t.loading()},get children(){return(0,n.a0)(o.Rh,{autoFocus:!0})}}),(0,n.a0)(n.YG,{get when(){return!t.loading()},get children(){var r=K(),a=r.firstChild;return(0,l.Yr)(r,(0,n.a0)(o._V,{get class(){return u.image},get src(){return e(7162)}}),a),(0,l.Yr)(a,(()=>v("MOBILE_EMPTY_LIBRARY"))),(0,l.Yr)(r,(0,n.a0)(o.$n,{icon:"discover",label:"Go to Discover",autoFocus:!0,onPress:ne}),null),(0,n.gb)((b=>{var R=u.placeholder,P=u.text;return R!==b.e&&(0,l.s7)(r,b.e=R),P!==b.t&&(0,l.s7)(a,b.t=P),b}),{e:void 0,t:void 0}),r}})]}})}}),(0,n.a0)(n.wv,{get when(){return t.catalog().length},get children(){return[(0,n.a0)(o.Gn,{get item(){return C()}}),(0,n.a0)(o.bp,{get item(){return C()},open:Q,onClose:Z}),(r=M(),(0,l.Yr)(r,(0,n.a0)(f.Gk,{get class(){return u.filters},leave:["left","down"],get children(){return[(0,n.a0)(o.l6,{get options(){return k.types()},onChange:S}),(0,n.a0)(o.l6,{get options(){return k.sorts()},onChange:S})]}}),null),(0,l.Yr)(r,(0,n.a0)(o.WC,{get catalog(){return{content:t.catalog()}},index:0,get itemIndex(){var a;return(a=A())!==null&&a!==void 0?a:0},autoFocus:!0,onNextPage:re,onChange:ee,onSelect:X}),null),(0,n.gb)((()=>(0,l.s7)(r,u.content))),r)];var r}})]}})}}}]);
