"use strict";(self.webpackChunkstremio_theater=self.webpackChunkstremio_theater||[]).push([[8842],{1768:(k,m,e)=>{e.r(m),e.d(m,{default:()=>U});var c=e(7781),t=e(2555),p=(e(4999),e(6399),e(1012),e(7100),e(1200)),d=e(6066),v=e(8688),w=e(9238),a=e(330),D=(e(7621),e(3497));const P=({selectable:u})=>{const{t:i}=(0,D.B)(),f=(0,v.ze)();return{types:()=>u().types.map((({deepLinks:s,type:r,selected:l})=>({value:s.discover,label:i(`TYPE_${r}`,r),selected:l}))),catalogs:()=>u().catalogs.map((({deepLinks:s,selected:r,...l})=>({value:s.discover,label:f.name(l),selected:r}))),extra:()=>u().extra.map((({options:s})=>s.map((({value:r,deepLinks:l,selected:_})=>({value:l.discover,label:r?i(r,r):i("NONE"),selected:_})))))}};var V=e(2434),z=e.n(V),E=e(5235),L=e.n(E),Y=e(6049),T=e.n(Y),j=e(8938),G=e.n(j),I=e(502),O=e.n(I),S=e(3611),B=e.n(S),h=e(7900),g={};g.styleTagTransform=B(),g.setAttributes=G(),g.insert=T().bind(null,"head"),g.domAPI=L(),g.insertStyleElement=O(),z()(h.A,g);const y=h.A&&h.A.locals?h.A.locals:void 0;var H=(0,c.vs)("<div>");const K="discover",U=()=>{const u=(0,p.W6)(),i=(0,p.g)(),[f]=(0,p.ok)(),{discover:s}=(0,d.gK)(),r=P(s),{pages:l}=(0,d.Pj)(),{getCache:_,setCache:$}=l,[F,R]=(0,t.n5)(i().type&&(C=(b=_(K))===null||b===void 0?void 0:b.item)!==null&&C!==void 0?C:0);var C,b;const[W,q]=(0,t.n5)(null),[J,M,Q]=(0,v.zD)(),x=n=>{u.navigate(n)},X=(n,o)=>{(0,t.vA)((()=>{q(n),R(o)}))},Z=()=>{s.loadNextPage()};return(0,t.EH)((()=>{const{transportUrl:n,type:o,id:N}=i(),{...ee}=f();if(n&&o&&N)return s.loadCatalog(n,o,N,Object.entries(ee));if(o&&!n&&!N){const A=s.selectable().types.find((te=>te.type===o));if(A)return u.navigate(A.deepLinks.discover)}s.load()})),(0,v.k9)([i,f],(()=>{R(0)})),(0,v.k9)(F,(n=>{$(K,{item:n})})),(0,t.Ki)((()=>{s.unload()})),(0,t.a0)(a.YW,{get class(){return y.discover},get children(){return[(0,t.a0)(a.Gn,{get item(){return W()}}),(0,t.a0)(a.bp,{get item(){return W()},open:J,onClose:Q}),(n=H(),(0,c.Yr)(n,(0,t.a0)(w.Gk,{get class(){return y.filters},leave:["left","down"],get children(){return[(0,t.a0)(a.l6,{get options(){return r.types()},onChange:x}),(0,t.a0)(a.l6,{get options(){return r.catalogs()},onChange:x}),(0,t.a0)(t.a,{get each(){return r.extra()},children:o=>(0,t.a0)(a.l6,{options:o,onChange:x})})]}}),null),(0,c.Yr)(n,(0,t.a0)(t.wv,{get when(){return s.catalog()},children:o=>(0,t.a0)(a.WC,{get catalog(){return o()},index:0,get itemIndex(){return F()},autoFocus:!0,onChange:X,onNextPage:Z,onSelect:M})}),null),(0,t.gb)((()=>(0,c.s7)(n,y.content))),n)];var n}})}},7900:(k,m,e)=>{e.d(m,{A:()=>v});var c=e(4474),t=e.n(c),p=e(2670),d=e.n(p)()(t());d.push([k.id,`.discover-sKRNy .content-sFo_t {
  z-index: 1;
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow: visible;
}
.discover-sKRNy .content-sFo_t > * {
  margin: 1rem 0 1rem 0;
}
.discover-sKRNy .content-sFo_t > :first-child {
  margin-top: 0;
}
.discover-sKRNy .content-sFo_t > :last-child {
  margin-bottom: 0;
}
.discover-sKRNy .content-sFo_t .filters-C_DVW {
  z-index: 1;
  display: flex;
  flex-direction: row;
  padding: 0 4rem;
}
.discover-sKRNy .content-sFo_t .filters-C_DVW > * {
  margin: 0 0.75rem 0 0.75rem;
}
.discover-sKRNy .content-sFo_t .filters-C_DVW > :first-child {
  margin-left: 0;
}
.discover-sKRNy .content-sFo_t .filters-C_DVW > :last-child {
  margin-right: 0;
}
`,""]),d.locals={discover:"discover-sKRNy",content:"content-sFo_t",filters:"filters-C_DVW"};const v=d}}]);
