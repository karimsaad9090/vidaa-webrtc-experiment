"use strict";(self.webpackChunkstremio_theater=self.webpackChunkstremio_theater||[]).push([[187],{1475:(g,l,e)=>{e.d(l,{A:()=>i});var t=e(4474),n=e.n(t),o=e(2670),a=e.n(o)()(n());a.push([g.id,`.history-naEKv {
  flex: auto;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  width: 100%;
  padding: 1rem 4rem 2rem 4rem;
  margin-top: 8rem;
}
.history-naEKv > * {
  margin: 1rem 0 1rem 0;
}
.history-naEKv > :first-child {
  margin-top: 0;
}
.history-naEKv > :last-child {
  margin-bottom: 0;
}
.history-naEKv .items-K8a2A {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  width: 100%;
}
.history-naEKv .button-zjUJY {
  align-self: flex-end;
}
`,""]),a.locals={history:"history-naEKv",items:"items-K8a2A",button:"button-zjUJY"};const i=a},4100:(g,l,e)=>{e.r(l),e.d(l,{default:()=>re});var t=e(7781),n=e(2555),o=(e(4999),e(7402),e(7100),e(1200)),a=e(3497),i=e(330),S=e(8688),j=e(6066),W=e(2434),E=e.n(W),X=e(5235),C=e.n(X),B=e(6049),K=e.n(B),D=e(8938),Y=e.n(D),Q=e(502),k=e.n(Q),Z=e(3611),T=e.n(Z),b=e(7852),m={};m.styleTagTransform=T(),m.setAttributes=Y(),m.insert=K().bind(null,"head"),m.domAPI=C(),m.insertStyleElement=k(),E()(b.A,m);const $=b.A&&b.A.locals?b.A.locals:void 0,V=s=>{const d=(0,o.W6)();return(0,n.a0)(i.$n,{get class(){return $.item},get label(){return s.label},onPress:()=>{d.navigate(s.deepLink)}})};var f=e(1475),v={};v.styleTagTransform=T(),v.setAttributes=Y(),v.insert=K().bind(null,"head"),v.domAPI=C(),v.insertStyleElement=k(),E()(f.A,v);const _=f.A&&f.A.locals?f.A.locals:void 0;var G=(0,t.vs)("<div>");const N=s=>{const{t:d}=(0,a.B)();return u=G(),(0,t.Yr)(u,(0,n.a0)(n.wv,{get when(){return s.items.length},get children(){return[(c=G(),(0,t.Yr)(c,(0,n.a0)(n.a,{get each(){return s.items},children:({query:H,deepLinks:w})=>(0,n.a0)(V,{label:H,get deepLink(){return w.search}})})),(0,n.gb)((()=>(0,t.s7)(c,_.items))),c),(0,n.a0)(i.$n,{get class(){return _.button},icon:"close",get label(){return d("CTX_CLEAR")},get onPress(){return s.onClear}})];var c}})),(0,n.gb)((()=>(0,t.s7)(u,_.history))),u;var u};var x=e(8942),y={};y.styleTagTransform=T(),y.setAttributes=Y(),y.insert=K().bind(null,"head"),y.domAPI=C(),y.insertStyleElement=k(),E()(x.A,y);const p=x.A&&x.A.locals?x.A.locals:void 0;var ee=e(9238),ne=(0,t.vs)("<div>");const L="search",re=()=>{var s,d,u,c;const{t:H}=(0,a.B)(),[w,te]=(0,o.ok)(),{ctx:U,search:A}=(0,j.gK)(),{pages:z}=(0,j.Pj)(),F=()=>z.getCache(L),[P,ae]=(0,n.n5)((s=(d=F())===null||d===void 0?void 0:d.row)!==null&&s!==void 0?s:0),[I,ie]=(0,n.n5)((u=(c=F())===null||c===void 0?void 0:c.item)!==null&&u!==void 0?u:0),[q,se]=(0,n.n5)(null),[le,oe,ue]=(0,S.zD)(),J=()=>{var r;return(r=w().query)!==null&&r!==void 0?r:""},R=()=>{var r;return!((r=J())===null||r===void 0||!r.length)},M=(r,h)=>{te({query:r},!!h)},ce=r=>{ae(r)},de=(r,h)=>{(0,n.vA)((()=>{se(r),ie(h)}))},he=()=>{U.clearSearchHistory()};return(0,S.k9)([P,I],(([r,h])=>{z.setCache(L,{row:r,item:h})})),(0,n.EH)((()=>{A.loadCatalogs(P())})),(0,n.EH)((()=>{const{query:r}=w();r&&(A.load(r),A.loadCatalogs(0))})),(0,n.Ki)((()=>{A.unload()})),(0,n.a0)(i.YW,{get class(){return p.search},get nested(){return R()},get children(){return[(0,n.a0)(ee.Gk,{get class(){return p.heading},leave:["left","down"],get children(){return(0,n.a0)(i.ks,{get placeholder(){return H("STREMIO_TV_SEARCH_PLACEHOLDER")},get value(){return J()},autoFocus:!0,onChange:M,onSubmit:M})}}),(0,n.a0)(n.dO,{get children(){return[(0,n.a0)(n.YG,{get when(){return R()},get children(){var r=ne();return(0,t.Yr)(r,(0,n.a0)(i.Gn,{get class(){return p["item-preview"]},get item(){return q()},compact:!0}),null),(0,t.Yr)(r,(0,n.a0)(i.bp,{get item(){return q()},open:le,onClose:ue}),null),(0,t.Yr)(r,(0,n.a0)(i.OY,{get class(){return p.content},axis:"vertical",get children(){return(0,n.a0)(n.jK,{get each(){return A.state().catalogs},children:(h,O)=>(0,n.a0)(i.WC,{get catalog(){return h()},index:O,get itemIndex(){return I()},get autoFocus(){return P()===O&&!(window.__vidaaKeepTypingFocus&&window.__vidaaKeepTypingFocus())},onFocus:ce,onChange:de,onSelect:oe})})}}),null),(0,n.gb)((()=>(0,t.s7)(r,p.container))),r}}),(0,n.a0)(n.YG,{get when(){return!R()},get children(){return(0,n.a0)(N,{get items(){return U.searchHistory().slice(0,7)},onClear:he})}})]}})]}})}},7852:(g,l,e)=>{e.d(l,{A:()=>i});var t=e(4474),n=e.n(t),o=e(2670),a=e.n(o)()(n());a.push([g.id,`.item-yZUQn {
  justify-content: flex-start;
  width: 100%;
  overflow: hidden;
}
`,""]),a.locals={item:"item-yZUQn"};const i=a},8942:(g,l,e)=>{e.d(l,{A:()=>i});var t=e(4474),n=e.n(t),o=e(2670),a=e.n(o)()(n());a.push([g.id,`.search-guyhx {
  display: flex;
  flex-direction: column;
}
.search-guyhx .heading-AvPuR {
  z-index: 1;
  position: absolute;
  width: 100%;
  padding: 2rem 4rem 1rem 4rem;
}
.search-guyhx .container-RxHME .item-preview-AGbhU {
  padding-top: 6rem;
}
.search-guyhx .container-RxHME .content-XYvEJ {
  z-index: 1;
  position: relative;
  overflow: hidden;
}
`,""]),a.locals={search:"search-guyhx",heading:"heading-AvPuR",container:"container-RxHME","item-preview":"item-preview-AGbhU",content:"content-XYvEJ"};const i=a}}]);
