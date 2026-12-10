"use strict";(self.webpackChunkstremio_theater=self.webpackChunkstremio_theater||[]).push([[6472],{4303:(F,D,i)=>{i.d(D,{Mj:()=>b});var u={grad:.9,turn:360,rad:360/(2*Math.PI)},y=function(e){return typeof e=="string"?e.length>0:typeof e=="number"},s=function(e,t,o){return t===void 0&&(t=0),o===void 0&&(o=Math.pow(10,t)),Math.round(o*e)/o+0},m=function(e,t,o){return t===void 0&&(t=0),o===void 0&&(o=1),e>o?o:e>t?e:t},T=function(e){return(e=isFinite(e)?e%360:0)>0?e:e+360},g=function(e){return{r:m(e.r,0,255),g:m(e.g,0,255),b:m(e.b,0,255),a:m(e.a)}},k=function(e){return{r:s(e.r),g:s(e.g),b:s(e.b),a:s(e.a,3)}},Y=/^#([0-9a-f]{3,8})$/i,P=function(e){var t=e.toString(16);return t.length<2?"0"+t:t},A=function(e){var t=e.r,o=e.g,r=e.b,n=e.a,l=Math.max(t,o,r),h=l-Math.min(t,o,r),f=h?l===t?(o-r)/h:l===o?2+(r-t)/h:4+(t-o)/h:0;return{h:60*(f<0?f+6:f),s:l?h/l*100:0,v:l/255*100,a:n}},G=function(e){var t=e.h,o=e.s,r=e.v,n=e.a;t=t/360*6,o/=100,r/=100;var l=Math.floor(t),h=r*(1-o),f=r*(1-(t-l)*o),S=r*(1-(1-t+l)*o),v=l%6;return{r:255*[r,f,h,h,S,r][v],g:255*[S,r,r,f,h,h][v],b:255*[h,h,S,r,r,f][v],a:n}},L=function(e){return{h:T(e.h),s:m(e.s,0,100),l:m(e.l,0,100),a:m(e.a)}},N=function(e){return{h:s(e.h),s:s(e.s),l:s(e.l),a:s(e.a,3)}},O=function(e){return G((o=(t=e).s,{h:t.h,s:(o*=((r=t.l)<50?r:100-r)/100)>0?2*o/(r+o)*100:0,v:r+o,a:t.a}));var t,o,r},I=function(e){return{h:(t=A(e)).h,s:(n=(200-(o=t.s))*(r=t.v)/100)>0&&n<200?o*r/100/(n<=100?n:200-n)*100:0,l:n/2,a:t.a};var t,o,r,n},q=/^hsla?\(\s*([+-]?\d*\.?\d+)(deg|rad|grad|turn)?\s*,\s*([+-]?\d*\.?\d+)%\s*,\s*([+-]?\d*\.?\d+)%\s*(?:,\s*([+-]?\d*\.?\d+)(%)?\s*)?\)$/i,B=/^hsla?\(\s*([+-]?\d*\.?\d+)(deg|rad|grad|turn)?\s+([+-]?\d*\.?\d+)%\s+([+-]?\d*\.?\d+)%\s*(?:\/\s*([+-]?\d*\.?\d+)(%)?\s*)?\)$/i,H=/^rgba?\(\s*([+-]?\d*\.?\d+)(%)?\s*,\s*([+-]?\d*\.?\d+)(%)?\s*,\s*([+-]?\d*\.?\d+)(%)?\s*(?:,\s*([+-]?\d*\.?\d+)(%)?\s*)?\)$/i,j=/^rgba?\(\s*([+-]?\d*\.?\d+)(%)?\s+([+-]?\d*\.?\d+)(%)?\s+([+-]?\d*\.?\d+)(%)?\s*(?:\/\s*([+-]?\d*\.?\d+)(%)?\s*)?\)$/i,R={string:[[function(e){var t=Y.exec(e);return t?(e=t[1]).length<=4?{r:parseInt(e[0]+e[0],16),g:parseInt(e[1]+e[1],16),b:parseInt(e[2]+e[2],16),a:e.length===4?s(parseInt(e[3]+e[3],16)/255,2):1}:e.length===6||e.length===8?{r:parseInt(e.substr(0,2),16),g:parseInt(e.substr(2,2),16),b:parseInt(e.substr(4,2),16),a:e.length===8?s(parseInt(e.substr(6,2),16)/255,2):1}:null:null},"hex"],[function(e){var t=H.exec(e)||j.exec(e);return t?t[2]!==t[4]||t[4]!==t[6]?null:g({r:Number(t[1])/(t[2]?100/255:1),g:Number(t[3])/(t[4]?100/255:1),b:Number(t[5])/(t[6]?100/255:1),a:t[7]===void 0?1:Number(t[7])/(t[8]?100:1)}):null},"rgb"],[function(e){var t=q.exec(e)||B.exec(e);if(!t)return null;var o,r,n=L({h:(o=t[1],r=t[2],r===void 0&&(r="deg"),Number(o)*(u[r]||1)),s:Number(t[3]),l:Number(t[4]),a:t[5]===void 0?1:Number(t[5])/(t[6]?100:1)});return O(n)},"hsl"]],object:[[function(e){var t=e.r,o=e.g,r=e.b,n=e.a,l=n===void 0?1:n;return y(t)&&y(o)&&y(r)?g({r:Number(t),g:Number(o),b:Number(r),a:Number(l)}):null},"rgb"],[function(e){var t=e.h,o=e.s,r=e.l,n=e.a,l=n===void 0?1:n;if(!y(t)||!y(o)||!y(r))return null;var h=L({h:Number(t),s:Number(o),l:Number(r),a:Number(l)});return O(h)},"hsl"],[function(e){var t=e.h,o=e.s,r=e.v,n=e.a,l=n===void 0?1:n;if(!y(t)||!y(o)||!y(r))return null;var h=(function(f){return{h:T(f.h),s:m(f.s,0,100),v:m(f.v,0,100),a:m(f.a)}})({h:Number(t),s:Number(o),v:Number(r),a:Number(l)});return G(h)},"hsv"]]},_=function(e,t){for(var o=0;o<t.length;o++){var r=t[o][0](e);if(r)return[r,t[o][1]]}return[null,void 0]},z=function(e){return typeof e=="string"?_(e.trim(),R.string):typeof e=="object"&&e!==null?_(e,R.object):[null,void 0]},E=function(e,t){var o=I(e);return{h:o.h,s:m(o.s+100*t,0,100),l:o.l,a:o.a}},U=function(e){return(299*e.r+587*e.g+114*e.b)/1e3/255},w=function(e,t){var o=I(e);return{h:o.h,s:o.s,l:m(o.l+100*t,0,100),a:o.a}},x=(function(){function e(t){this.parsed=z(t)[0],this.rgba=this.parsed||{r:0,g:0,b:0,a:1}}return e.prototype.isValid=function(){return this.parsed!==null},e.prototype.brightness=function(){return s(U(this.rgba),2)},e.prototype.isDark=function(){return U(this.rgba)<.5},e.prototype.isLight=function(){return U(this.rgba)>=.5},e.prototype.toHex=function(){return o=(t=k(this.rgba)).r,r=t.g,n=t.b,h=(l=t.a)<1?P(s(255*l)):"","#"+P(o)+P(r)+P(n)+h;var t,o,r,n,l,h},e.prototype.toRgb=function(){return k(this.rgba)},e.prototype.toRgbString=function(){return o=(t=k(this.rgba)).r,r=t.g,n=t.b,(l=t.a)<1?"rgba("+o+", "+r+", "+n+", "+l+")":"rgb("+o+", "+r+", "+n+")";var t,o,r,n,l},e.prototype.toHsl=function(){return N(I(this.rgba))},e.prototype.toHslString=function(){return o=(t=N(I(this.rgba))).h,r=t.s,n=t.l,(l=t.a)<1?"hsla("+o+", "+r+"%, "+n+"%, "+l+")":"hsl("+o+", "+r+"%, "+n+"%)";var t,o,r,n,l},e.prototype.toHsv=function(){return t=A(this.rgba),{h:s(t.h),s:s(t.s),v:s(t.v),a:s(t.a,3)};var t},e.prototype.invert=function(){return b({r:255-(t=this.rgba).r,g:255-t.g,b:255-t.b,a:t.a});var t},e.prototype.saturate=function(t){return t===void 0&&(t=.1),b(E(this.rgba,t))},e.prototype.desaturate=function(t){return t===void 0&&(t=.1),b(E(this.rgba,-t))},e.prototype.grayscale=function(){return b(E(this.rgba,-1))},e.prototype.lighten=function(t){return t===void 0&&(t=.1),b(w(this.rgba,t))},e.prototype.darken=function(t){return t===void 0&&(t=.1),b(w(this.rgba,-t))},e.prototype.rotate=function(t){return t===void 0&&(t=15),this.hue(this.hue()+t)},e.prototype.alpha=function(t){return typeof t=="number"?b({r:(o=this.rgba).r,g:o.g,b:o.b,a:t}):s(this.rgba.a,3);var o},e.prototype.hue=function(t){var o=I(this.rgba);return typeof t=="number"?b({h:t,s:o.s,l:o.l,a:o.a}):s(o.h)},e.prototype.isEqual=function(t){return this.toHex()===b(t).toHex()},e})(),b=function(e){return e instanceof x?e:new x(e)}},5819:(F,D,i)=>{i.r(D),i.d(D,{default:()=>b});var u=i(2555),y=(i(4999),i(7100),i(3497)),s=i(330),m=i(1200),T=i(6066),g=i(8688),k=(i(2517),i(6471),i(6399),i(1273),i(7621),i(4303)),Y=i(2497);const P=e=>(0,k.Mj)(e).toRgbString(),A=g.eo.all.sort(((e,t)=>e.label<t.label?-1:e.label>t.label?1:0)),G=(e,t,o)=>{var r,n,l;const{t:h}=(0,y.B)(),f=(0,Y.Vj)(),{ctx:S,streamingServer:v}=(0,T.gK)(),{theme:C}=(0,T.Pj)(),{user:W,settings:d,updateSettings:p}=S;return[{label:(r=(n=W())===null||n===void 0?void 0:n.email)!==null&&r!==void 0?r:h("ACCOUNT"),icon:"person",options:[{label:"LOGOUT",onClick:()=>S.logout()}]},{label:"INTERFACE",icon:"grid",options:[{label:"LANGUAGE",icon:"language",options:g.aH.C_.map((({locale:a,ietf:c,alpha3:V})=>({label:a,selected:()=>d().interfaceLanguage===c||V.includes(d().interfaceLanguage),onClick:()=>p({interfaceLanguage:c})})))},{label:"ANIMATIONS",options:[{checked:()=>C.animations(),onClick:()=>C.setAnimations(!C.animations())}]},{label:"BACKGROUND_BLUR",options:[{checked:()=>C.backgroundBlur(),onClick:()=>C.setBackgroundBlur(!C.backgroundBlur())}]},{label:"SETTINGS_BLUR_UNWATCHED_IMAGE",options:[{checked:()=>d().hideSpoilers,onClick:()=>p({hideSpoilers:!d().hideSpoilers})}]}]},{label:"PLAYBACK",icon:"play",options:[{label:"SUBTITLES",icon:"subtitles",options:[{label:"DEFAULT_LANGUAGE",options:[{label:"NONE",selected:()=>d().subtitlesLanguage===null,onClick:()=>p({subtitlesLanguage:null})},...A.map((({label:a,code:c})=>({label:a,selected:()=>d().subtitlesLanguage===c,onClick:()=>p({subtitlesLanguage:c})})))]},{label:"DEFAULT_SECONDARY_LANGUAGE",options:[{label:"NONE",selected:()=>d().secondarySubtitlesLanguage===null,onClick:()=>p({secondarySubtitlesLanguage:null})},...A.map((({label:a,code:c})=>({label:a,selected:()=>d().secondarySubtitlesLanguage===c,onClick:()=>p({secondarySubtitlesLanguage:c})})))]},{label:"SIZE",options:g.aH.BT.map((a=>({label:`${a} %`,selected:()=>d().subtitlesSize===a,onClick:()=>p({subtitlesSize:a})})))},{label:"SUBSPICKER_VERTICAL_OFFSET",options:g.aH.a4.map((a=>({label:`${a} %`,selected:()=>d().subtitlesOffset===a,onClick:()=>p({subtitlesOffset:a})})))},{label:"OPACITY",options:g.aH.iq.map((a=>({label:`${a} %`,selected:()=>d().subtitlesOpacity===a,onClick:()=>p({subtitlesOpacity:a})})))},{label:"TEXT_COLOR",options:g.aH.R1.filter((a=>a!=="rgba(0, 0, 0, 0)")).map((a=>({color:a,selected:()=>P(d().subtitlesTextColor)===a,onClick:()=>p({subtitlesTextColor:a})})))},{label:"OUTLINE_COLOR",options:g.aH.R1.map((a=>({color:a,selected:()=>P(d().subtitlesOutlineColor)===a,onClick:()=>p({subtitlesOutlineColor:a})})))},{label:"BACKGROUND_COLOR",options:g.aH.R1.map((a=>({color:a,selected:()=>P(d().subtitlesBackgroundColor)===a,onClick:()=>p({subtitlesBackgroundColor:a})})))}]},{label:"AUDIO",icon:"audio",options:[{label:"DEFAULT_LANGUAGE",options:[{label:"NONE",selected:()=>d().audioLanguage===null,onClick:()=>p({audioLanguage:null})},...A.map((({label:a,code:c})=>({label:a,selected:()=>d().audioLanguage===c,onClick:()=>p({audioLanguage:c})})))]},{label:"DEFAULT_SECONDARY_LANGUAGE",options:[{label:"NONE",selected:()=>d().secondaryAudioLanguage===null,onClick:()=>p({secondaryAudioLanguage:null})},...A.map((({label:a,code:c})=>({label:a,selected:()=>d().secondaryAudioLanguage===c,onClick:()=>p({secondaryAudioLanguage:c})})))]}]},{label:"SEEK_TIME_DURATION",icon:"skip-forward",options:g.aH.lg.map((a=>({label:`${a/1e3} ${h("SECONDS")}`,selected:()=>d().seekTimeDuration===a,onClick:()=>p({seekTimeDuration:a})})))},{label:"AUTO_PLAY",icon:"episodes",options:[{label:"AUTO_PLAY_NEXT_EPISODE",checked:()=>d().bingeWatching,onClick:()=>p({bingeWatching:!d().bingeWatching})}]},{label:"SETTINGS_NEXT_VIDEO_POPUP_DURATION",icon:"episodes",disabled:()=>!d().bingeWatching,options:g.aH.fy.map((a=>({label:a>0?`${a/1e3} ${h("SECONDS")}`:h("SETTINGS_DISABLED"),selected:()=>d().nextVideoNotificationDuration===a,onClick:()=>p({nextVideoNotificationDuration:a})})))}]},{label:"SERVER",icon:"network",options:[{label:()=>v.online()||window.__SERVER_HEALTH__&&window.__SERVER_HEALTH__.status==="online"?h("MOBILE_SERVER_ONLINE"):h("MOBILE_SERVER_OFFLINE"),options:[{label:"RELOAD",onClick:()=>v.reload()}]},{label:()=>S.settings().streamingServerUrl,options:[{label:"EDIT_URL",onClick:o}]},{label:()=>`v${v.version()}`,disabled:()=>!v.version()}]},{label:"SETTINGS_ABOUT",icon:"about",options:[{label:"SETTINGS_VERSION",options:[{label:"Theater v1.10.0 "}]},{label:"SETTINGS_PLATFORM",options:[{label:`${f.name} ${(l=f.version)!==null&&l!==void 0?l:""}`}]},{disabled:()=>!0,label:"CLEAR_DATA",onClick:async()=>{await localStorage.clear(),location.reload()}},{label:"TOS",onClick:e},{label:"PRIVACY_POLICY",onClick:t},{disabled:()=>f.name==="Web",label:"QUIT",onClick:()=>window.dispatchEvent(new Event("quit"))}]},{label:"Vidaa TV",icon:"about",options:typeof window.__vidaaSettingsRows=="function"?window.__vidaaSettingsRows(C,f):[]}]};var L=i(2434),N=i.n(L),O=i(5235),I=i.n(O),q=i(6049),B=i.n(q),H=i(8938),j=i.n(H),R=i(502),_=i.n(R),z=i(3611),E=i.n(z),U=i(6120),w={};w.styleTagTransform=E(),w.setAttributes=j(),w.insert=B().bind(null,"head"),w.domAPI=I(),w.insertStyleElement=_(),N()(U.A,w);const x=U.A&&U.A.locals?U.A.locals:void 0,b=()=>{const{t:e}=(0,y.B)(),{ctx:t}=(0,T.gK)(),o=(0,m.W6)(),[r,n,l]=(0,g.zD)(),[h,f,S]=(0,g.zD)(),[v,C,W]=(0,g.zD)(),d=G(n,f,C),p=a=>{t.updateSettings({streamingServerUrl:a})};return(0,u.EH)((()=>{t.isAuthenticated()||o.navigate("/login",!0)})),(0,u.a0)(s.YW,{get class(){return x.settings},get children(){return[(0,u.a0)(s.W1,{get title(){return e("SETTINGS")},options:d}),(0,u.a0)(u.wv,{get when(){return r()},get children(){return(0,u.a0)(s.aF,{get title(){return e("TOS")},expand:!0,onClose:l,get children(){return(0,u.a0)(s.fs,{value:`The present General Terms and Conditions are effective from 30 August 2020.

    These General Terms and Conditions cover the Stremio owned and operated websites located at www.strem.io and www.stremio.com and our platform provided by Stremio (the \u201CPlatform\u201D), including our mobile applications (\u201CApps\u201D or \u201CApp\u201D), and any services offered by Stremio (collectively, the \u201CServices\u201D).
    1. Basic concepts

    For the purposes of these General Terms and Conditions (\u201CGTC\u201D) the terms below shall have the following meaning:

    1.1. "Provider" - is the operator of the Services, the Stremio organization.

    1.2. "Stremio" is the Provider's software product, which Users may access through the websites www.strem.io and www.stremio.com or might be downloaded directly including but not limited to from the app-stores for iOS and Android and the use of which requires installation. Stremio is a metadata catalogue and platform for streaming of official audio and video content, available to the public.

    1.3. "Addon" is a software product, which allows content to be uploaded, stored on and/or accessed through Stremio. The Addons add to Stremio metadata and grant access to Streamable Content, subtitles and other data. The \u201COfficial Addons\u201D are developed by the Provider and are automatically accessible for the Users of Stremio, whereas \u201CCommunity Addons\u201D are developed by independent third-party developers through the use of an open-source SDK / protocol (https://github.com/Stremio/stremio-addon-sdk) and Users must manually install them. The Community Addons are accessible for manual installation once the independent developer publishes the Community Addon.

    1.4. "Library" is a functionality of Stremio, allowing Users to store and keep Content Information selected by them. For the avoidance of any doubt, the Library maintained by Registered Users in their profile represents their User Content and is a personal catalogue of Content Information of their choice.

    1.5. "User Content" is the Content Information which is selected, arranged and/or organized in the Library by each Registered User. The User Content does not include Streamable Content but only Content Information, arranged according to the preferences of the Registered User.

    1.6. "Streamable Content" is audio and visual content, available for streaming by using Stremio.

    1.7. "Information about the streamable content" or "Content Information" is information relating to certain audio-visual content, representing film, TV series, TV shows and other content, in the form of metadata relating to such audio-visual content, available through Stremio. For the avoidance of any doubt, the Content Information relating to the Streamable Content does not represent the content itself.

    1.8. "Database" is the compilation and arrangement of metadata relating to the Content Information, which is compiled by the Provider and it is the sole owner of all intellectual property rights that subsist in the Database.

    1.9. "User" means any natural person who acts in full legal capacity, who accesses the Services. Users can access in Guest mode or as Registered User.

    1.10. "Registered User" or \u201CYou\u201D means any User who has successfully completed the registration procedure for the use of Stremio, thereby having created a profile with a unique username and password.
    2. General Provisions

    2.1. These GTC are binding for each User who accesses, uses or downloads Stremio in whatever means possible regardless of whether he/she becomes a Registered User or not. Any use of the Services by a User is carried out in strict compliance with and under the implementation of the GTC and the applicable law. If the User disagrees with any of the conditions mentioned here, he/she shall not use Stremio nor any of the Services offered.

    2.2. The Provider reserves its right to amend these GTC at any time. The new version of the GTC becomes effective from the day it is announced publicly on our Services unless stated otherwise. If Users do not agree to the changes in the GTC, they can contact the Provider at the following address legal@stremio.com for further assistance. Each time you use our Services, the current version of these GTC will apply. These GTC are accessible within our Sites and App at https://www.stremio.com/tos. Accordingly, when you use any of our Services, you should check the date of these GTC (which appears at the top) and review any changes since you last reviewed the GTC.
    3. Registration

    3.1. The scope of Services available to Registered Users and Users in Guest mode varies and is dependent only upon the Provider's sole discretion. Through your profile You can, among other things, use various Services that are not available to Users in Guest mode, for example storing, arranging, selecting, deselecting and removing User Content from Your Library, updating and modifying personal data in your Profile or choosing to cancel your registration for Stremio.

    3.2. In order to complete a registration and create a profile, the User has to access the Websites and/or to download and install Stremio on his/her device and then fill in the electronic registration form thereof.

    3.2.1. In the electronic form the User has to fill in the appropriate fields relating to username, password and press the button "I understand and agree with the terms and conditions of Stremio".

    3.3. You assure that the data provided in the registration process is true, complete, accurate and not misleading and any content imported and/or shared from your Device is not infringing any intellectual property rights.

    3.4. You agree neither to disclose your username and password to any third parties, nor to use the username or password of another Registered User. You are solely responsible to protect the confidentiality of your password and username. The Provider and its employees assume no responsibility if your username or password is used by another User/s.

    3.5. You may use the \u201CLocal files\u201D addon, by means of which, You can watch Your own local Streamable Content within Stremio. Your files, accessed by this function, will not be available to any other Users and will be stored solely on Your own Device
    4. Rights and Obligations of the Community Addon Developers (\u201CCAD\u201D)

    The Provider is not liable for hosting, storing, developing, maintaining or monitoring the content available for the Users through the Community Addons.

    4.1. Without the respective right holder's prior explicit written consent, Community Addon Developers (\u201CCAD\u201D) (also falling within the definition of Users) may not stream, copy, reproduce, distribute, transmit, broadcast, display, sell, license or otherwise commercially use Streamable Content, however excluding the content the rights pertaining to which they own. For the avoidance of any doubt, CAD are also Users within the meaning of the present Terms and Conditions are subject to the Users' obligations, prescribed herein.

    4.2. CAD may make Streamable Content and Content Information that is stored on their Devices, online or cloud hosting servers, etc. available through Stremio for other Users by development and provision of Community Addons. CAD are solely responsible for such content, for its legality and the consequences of its publication and its use on and through Stremio. CAD shall further comply with Section 7 of the present GTC - \u201CIntellectual Property\u201D.
    5. Rights and Obligations of Users

    Users on Stremio can be registered (including CAD) or not. Please bear in mind that the Provider cannot technically suspend access to guest mode accounts due to the fact they are not registered. However, all Users are requested to execute the below-mentioned rights and obligations in good faith.

    5.1. Users may access the Streamable Content and the Content Information available through Stremio provided they comply with the rights and obligations that arise for them in Section 7 of the present GTC - \u201CIntellectual Property\u201D.

    5.2. Users agree that the Provider reserves its right to update and/or delete the Content Information in its sole discretion according to the provisions of the present GTC.

    5.3. Users may access all Streamable Content and Content Information through Stremio, which access is allowed only for the purpose of using the Services on Stremio.

    5.4. Users undertake not to use Stremio for:

    5.4.1. monitoring, copying or extracting any information from Stremio, including its contents, graphic user interface or Database whether done mechanically or by automated means which is considered intellectual property of the Provider according to section 7 of the present GTC - \u201CIntellectual Property\u201D.

    5.4.2. any other purpose or in ways that are non-compliant with the relevant local legislation.

    5.5. Users may, at any time and in their sole discretion, terminate the use of the Services by canceling the use of Stremio, including by canceling their registration. Their contract with the Provider is deemed terminated as of the date of the registration cancellation and the Provider will terminate the access to the User's profile. Further, Users agree that the Provider has the right, but not the obligation to terminate their access to any and all Content Information and/or Streamable Content.
    6. Rights and obligations of the Provider

    6.1. The Provider shall take due care to enable normal use of the Services.

    6.2. The Provider does not guarantee that:

    6.2.1. the access to the Services will always be uninterrupted, unlimited and/or seamless.

    6.2.2. any data or content, including Content Information and User Content, is complete, accurate, true and without error. In this regard, the Provider shall not be liable in the event that the information contained in Stremio is not correct or accurate at any given time, and where as a result of such incorrect or inaccurate information third parties have suffered damages and/or lost profits.

    6.3. Users agree to take care of any technical equipment and Internet connectivity that may be necessary for access to the Services. The Provider shall not be responsible for any technical problems and malfunction, depriving the Users from the use of the granted Services, caused by the operation of their equipment (hardware or software problem, a problem with the Internet connection, etc.).

    6.4. The Provider may in its sole discretion and without sending a warning or notice, to suspend the Users access to the Services, to certain functionalities or to the User Content, where the latter is or might be in conflict with these GTC and/or any applicable law, and/or any rules of morality and decency or any other peremptory standards.

    6.5. The Provider is under no obligation to keep or restore User Content, Content Information or other information relating to Streamable Content, which either the User, another User or any third party (including the Provider), no matter why, have deleted.

    6.6. The Provider has the right to make certain non-personalized publications on Stremio and the Website, including in the Registered Users' profiles, such as hyperlinks, banners and other forms of advertising for products and services offered either by the Provider or by third parties, as well as hyperlinks and banner ads linking to websites outside the Provider's control. Users agree and acknowledge that the Provider is not responsible for the content, accuracy and legality of such websites, services or resources that are made available to Users in this way, and the content, accuracy and legality of the information contained in any Commercial Communications sent to and received by the Users.

    6.7. The Provider is not responsible for the Content Information which Registered Users have added to the Library. The content in the Library represents their personal choice.
    7. Intellectual Property
    Intellectual Property Rights and Obligations of CAD

    7.1. For the avoidance of any doubt, CAD represent and warrant to the Provider that they own all intellectual property rights or the rights to use the Streamable Content and to add Content Information to Stremio, and that they have obtained all necessary licenses, consents, permits and approvals for their reproduction and use in Stremio for the purpose of these GTC, including to make it available to any third parties on Stremio in a manner allowing them access to the content from a place and at a time individually chosen by them. In addition, they guarantee that they have obtained the consent of the copyright holders, if any, of Content Information and Streamable Content made available by them with respect to its use, distribution and reproduction through Stremio. CAD undertake neither to add to, nor to make available to Users Content Information or Streamable Content on Stremio in a way that is contrary to any applicable laws and legislations, these GTC, the Internet ethics and to any rules of morality.

    7.2. By adding Content Information and making accessible Streamable Audio-visual Content on Stremio, CAD agree and grant to all other Users, a non-exclusive right to use and access the content for non-commercial use by using the Services of Stremio, free of charge within the scope of their own license. CAD could impose territorial restrictions in the license at their own discretion. The right granted in the preceding paragraph shall last for the time period during which the said Content Information and/or Streamable Content remains available through Stremio for a reasonable time after its removal or deletion. In case CAD are no longer entitled to use the content as specified in this section 7.1, they undertake to cease the access of the Users to the Content Information and to the Streamable Content immediately after receiving a notice that they have been deprived from the rights in question.

    7.3. CAD retain their rights (intellectual property rights or rights to use) to their content upon making it available in Stremio.

    7.4. CAD agree that once they delete the Content Information or the Streamable Content previously made available on Stremio, Registered Users who have acquired access to it before the deletion may still have such access.
    Intellectual Property Rights and Obligations of the Users

    7.5. By using the Services hereunder Users have access to information about various contents which are subject to the copyright of third parties. Users acknowledge that their access to this information serves the sole purpose to use the granted Services in accordance with these GTC for personal, non-commercial use only and are granted no right to copy, store, reproduce, modify, adapt, and to attempt any of those acts to the content accessed and used, except when they share their activities on Stremio relating to a particular content or on social networks (such as Facebook, Google+, Twitter, e-mail, etc.).

    7.6. Users may, by means of the sharing function relating to the Internet or to social media networks (such as Facebook, Google+, Pinterest, Twitter, e-mail, etc.), share Content Information of their choice. When using this function, Users may not distribute Content Information or any content otherwise explored through the Services for any commercial purposes.

    7.7. Users agree that the Provider has no objective means and hence, no obligation to control the way in which they use the Content Information and/or the Streamable Content and bears no responsibility whatsoever for such use.
    Intellectual Property Rights and Obligations of the Provider

    7.8. The Provider is not responsible for the Content Information, nor for the Streamable Content, and their compliance with the applicable law and whether their availability and distribution in Stremio affects or may affect the rights of any third parties (including intellectual property rights, personal rights, other property rights, etc.). The Provider assumes no obligation to review, monitor, control or examine the Content Information, and/or the Streamable Content, for compliance with the applicable law and these GTC. The Provider is not responsible for any content or information that is stored, streamed, conveyed or published through Stremio. The Provider has no obligation to actively seek facts or circumstances, indicating illegal activity carried out by any of the Users or CAD through the use of the Services and resulting in any violations of the applicable laws or these GTC.

    7.9. However, if the Provider obtains knowledge of the unlawful nature of those data or of that User's activities, the Provider shall act expeditiously to remove or to disable access to the data concerned and/or to disable the access to a profile, terminate the User's registration and to delete their Library and User Content without prior notice. The Provider has the right to remove or restrict access to any Addons in its own discretion in case it has reason to believe that the said Addon infringes any intellectual property right without examining the circumstances in question. The Provider is not liable for any damages and/or lost profits resulting from the removal or the restriction of the access to any content or profile available through Stremio. Should the Provider consider that any data is contrary to the applicable legislation, these GTC or the rights and legitimate interests of third parties, the Provider will suspend, restrict or amend the Services provided to Users, and will notify the right holders and the competent authorities in case the User's behavior and/or use of the Services is likely to constitute a criminal or administrative offence, if the Provider reasonably believes that the behavior of the User violates any provisions of the applicable legislation, these GTC or the rights and legitimate interests of third parties.

    7.10. The websites and applications belong to and are operated by the Provider. Each component of the websites and applications and the layout itself, including but not limited to Database, logos, trademarks, domain names, etc. which appear in any way on the websites or applications, are protected by the current laws with subject intellectual property. Therefore, they belong strictly and solely to the Provider and the use of any component is subject to prior authorisation. None of the above-mentioned components included on the Website and Platform can be reproduced, copied, edited, transmitted, downloaded or distributed in any way without the prior written consent of the Provider.

    7.11. Section 7.10. above does not in any way exclude or interfere with the rights granted according to the present section. Stremio is released under the open-source free software GPL. Under this license other developers have the right to use, copy, modify and distribute the source code of Stremio for any purpose under the GNU General Public License as published by the Free Software Foundation. The license requires preservation of the copyright and license notice of the software. The Provider is not liable in any way for the diffusion and public access to the amended/modified by other developers source code files.
    8. Limitation of Provider's Liability

    8.1. The Provider is not responsible for the Content Information, the Streamable Audio-visual Content, as well as for the activities of the Users and/or the CAD in connection with the Services. Furthermore, the Provider is not responsible for any damages and/or lost profits caused to the Users, including but not limited to CAD upon access to or use of such content available through Stremio.

    8.2. The Provider is not liable for its failure to provide the Services due to circumstances beyond the Provider's control, including but not limited to cases of force majeure, fortuitous events, problems in the network, or circumstances arising out of problems with the Users' equipment and in case of unauthorized third party access or intervention to the functioning of Stremio.

    8.3. The Provider is not liable to Users, including but not limited to CAD or to any third party for damages and/or lost profits incurred due to the use, availability, termination, suspension, modification or limitation of the Services, deletion, modification, loss, inaccuracies or incompleteness of the information used or made available through Stremio.
    9. Indemnification

    9.1. The Provider shall not be liable for any direct or indirect damages and/or lost profits sustained by Users or any third parties as a consequence of the suspension, modification or limitation of the Services, the termination of the contract or the provision of information to or the execution of orders of the competent authorities when such are result of the compliance with the provisions of the applicable laws and/or the present GTC.

    9.2. Users, including but not limited to CAD, agree to fully indemnify the Provider and any third parties for any direct or indirect damage and/or lost profit sustained as a result of claims by and/or compensations paid to third parties in connection with content that Users, including but not limited to CAD have made available to third parties or made available through use of the Services in violation of the applicable laws, these GTC or rules of morality and decency, as well as in connection with any other violations of their obligations hereunder.

    9.3.The obligations of all parties under this section 9 will survive the validity of any registration and will continue to have effect after termination of each and every contract (i.e. the use of the Services) with the Provider and after potential future termination of the Services for the maximum time allowed under the applicable legislation.
    10. Other conditions

    10.1. If any provision of the GTC is declared void, invalid or unenforceable, the other provisions of the GTC and the rights and obligations of Users, Registered Users, CAD and the Provider arising therefrom, shall remain in full force and effect. Any provisions, declared void, contestable or unenforceable will be deemed not to have been part of these GTC and will be replaced by mandatory rules of law, practice and customs.

    10.2. Any disputes not addressed in these GTC, shall be resolved under the provisions of the applicable legislation.

    10.3. In case of disputes arising under the GTC, including disputes regarding their existence or non-existence, implementation, validity or termination, the parties will make all reasonable efforts to resolve them amicably through negotiations and mutual concessions. In case the parties fail to reach an agreement within one month of the occurrence of a dispute, the dispute should be referred for resolution to the competent courts.

    10.4. The YouTube official addon is subject to external Terms and Conditions, see YouTube Terms of Services for more information.
`,autoFocus:!0})}})}}),(0,u.a0)(u.wv,{get when(){return h()},get children(){return(0,u.a0)(s.aF,{get title(){return e("PRIVACY_POLICY")},expand:!0,onClose:S,get children(){return(0,u.a0)(s.fs,{value:`The present Privacy Policy is effective as of 30 August 2020
1. Introduction

At Stremio (\u201CStremio\u201D, \u201Cwe\u201D, \u201Cus\u201D or \u201Cour\u201D) we take your privacy and the security of your information very seriously.

This Privacy Policy (\u201CPolicy\u201D) covers the Stremio owned and operated sites located at www.strem.io and www.stremio.com (the \u201CSites\u201D) and our platform provided by Stremio (the \u201CPlatform\u201D), including our mobile applications (\u201CApps\u201D or \u201CApp\u201D), and any services offered by Stremio (collectively, the \u201CServices\u201D). This Privacy Policy is available at www.stremio.com and governs your access to the Services. Unless otherwise defined herein, capitalized terms shall have the meaning assigned to such terms in the General Terms and Conditions.

If you have any questions regarding this Policy please contact us at office@stremio.com. You can also contact our Data Protection Officer at dpo@stremio.com.

The Policy describes the types of information we gather from Service Users, including people using our Services and from individual users (\u201Cyou\u201D or \u201Cusers\u201D) interacting with the Services, and how we use, transfer, and secure such information. By using any of the Services, you agree to be bound by this Policy. This Policy does not govern information we receive from third parties who are not Service Users. If you do not agree to the terms of this Policy, please do not use any of our Services. The new version of the Privacy Policy becomes effective from the day it is announced publicly on our Services unless stated otherwise. Each time you use our Services, the current version of this Policy will apply. This Policy is accessible within our Sites and App at Privacy Policy and available at www.stremio.com/privacy. Accordingly, when you use any of our Services, you should check the date of this Policy (which appears at the top) and review any changes since you last reviewed the Policy.
2. Terms

For the purposes of this Privacy Policy, the terms related to personal data used within the present document have the meanings arranged in the General Data Protection Regulation (EC) 2016/679. Any other relevant definition is coordinated with the Terms of Use, applicable for our Services.
3. Types of Data We Collect, methods of collection

IMPORTANT: We do not collect any history or logs of what addons/sources you use for streaming! Furthermore, if you login as a Guest User, no personal data is collected whatsoever.

Users directly provide Us with most of the data that We collect and process.

Data provided by you:

Stremio collects data in order to create an account and provide access to our Services, including our Site, Platform and App. You provide us with your email address and password to create an account. These are all stored in order to create your account and provide you with the necessary access. Your email is used for account recovery purposes as well as for contacting support. Your username is your email address. Your password is stored in a secure, cryptographically hashed state.

Log information:

When you use our Services, some data is automatically collected. Such data could include your computer's Internet Protocol (\u201CIP\u201D) address, operating system, type and language, device identifier numbers, and the time and date of your use. The log information is collected to provide a stable, secure and pleasant experience for users on the Services and to ensure the performance, correctness, security and reliability of our Services.

Customer support Data:

Users may contact us with the purpose of providing technical support. Users may provide name, email address, further contact details and any other additional information which the user decides to disclose to us for customer support.

Analytics data:

Analytical data is collected in an anonymized manner and aggregated in order to improve the performance, marketing efforts and quality of our services.

We may obtain information from other sources:

Data collected by Third Parties:

We may obtain information from other sources. For example, when you use your account through a social network such as Facebook and their Facebook Login feature, we will obtain access to certain information including your name, profile picture and email in accordance with the authorization procedures determined by said source.

Other similar sources may include Google and iTunes Store in accordance with their authorization procedures. From Google and iTunes Store we collect indirect identificators such as type and version of the operational system used, time of installation of the Services, country, etc. A single indirect identificator cannot be used to identify a User but combined with other indirect identificators it may be possible to identify a User.

All of the third party solutions we use adhere to the latest data protection laws and best practices.

We use the personal data only for the purposes mentioned above. In case We intend to use Your personal data for a purpose other than the initial one, We shall provide the data subjects with information prior to the actions regarding the new purpose, the legal basis and the retention period.
4. Storage and deletion of personal data

We collect and store your personal data on the territory of the European Economic Area (EEA). We enforce any and all necessary measures to protect and guarantee the safety of the personal data if the latter is transferred in a country outside the EEA.

Once the retention period lapses, We delete all personal data, together with any existing copies, unless the Union or Member State laws require storage of the personal data. We may hold your data for extended periods of time for the purpose of complying with legal requirements, legal requests, conducted investigations, or investigations of possible violations of our terms and policies or otherwise to prevent harm.

We take all necessary technical and organizational measures for the proper deletion of your personal data. The personal data is deleted according to our retention schedule and technical mechanisms available from all production information systems and all backup systems.
5. Cookies

Cookies are small pieces of data under the form of text files, which are stored on your device. They allow recognition of the browser and storage of certain information.

The only cookies we use are Google Analytics and Facebook Pixel which collect statistical information such as country of access and time spent on the Services. They are collected for statistical purposes, to improve the performance, marketing efforts and quality of our services.
6. Your rights and how you can exercise them

You have the right to:

    Request from us access to the personal data that we hold about you in a portable format.
    Withdraw your consent when it is the legal basis for collection of data.
    Request from us correction of any collected personal data. The information may include only the subject of your personal data collection.
    Receive a copy of your personal data in electronic format.
    \u201CThe right to be forgotten\u201D- you have the right to request the deletion of your personal data at any time (the right is not absolute).
    Receive information from Us about Our activities in connection to your personal data, including the purposes of collection and storage, the period of time for storage, the methods of collecting, the presence of automated processing, etc.
    Delete your account at any time.
    Receive your data and transfer them to another controller.
    You have the right to lodge a complaint with a supervisory authority, in particular in the Member State of your habitual residence, place of work or place of the alleged infringement if you consider that there is personal data breach.

To exercise your rights you can always contact us by sending mail at dpo@stremio.com to our Data Protection Officer (DPO), or contact us at office@stremio.com.

For managing your account information, you can use the profile settings feature in our services. You may delete your account from the User Panel hosted at www.stremio.com.
7. Sharing of Personal Information with Third Parties

IMPORTANT: We do not collect any history or logs of what addons/sources you use for streaming! Furthermore, if you login as a Guest User, no personal data will be collected whatsoever.

We do not sell, trade or otherwise share Personal Information with third parties for the marketing purposes of the third party.

    We may transfer Personal Information to third party service providers (see list below) for providing the Services. These third party service providers are not authorized to retain, share, store or use the Personal Information for any purposes other than to provide the services they have been hired to provide.
    Analytical personal data is shared with partnering third-party service providers for the purposes of improving the performance, marketing efforts and quality of our services, conducting error-monitoring to help discover and prioritize errors in real-time:
    Google Analytics
    BigQuery
    Sentry
    YouTube
    Due to the use of these third-party services, users should also be aware of the Google Privacy Policy and Sentry Privacy Policy.
    We may elect to transfer your Personal Information to third parties under special circumstances to: (i) to comply with a legal requirement, judicial proceeding, court order, or legal process served on Stremio or its affiliates solely when required under the applicable law, (ii) to investigate a possible crime, such as fraud or identity theft; (iii) in connection with the sale, purchase, merger, reorganization, liquidation or dissolution of Stremio; (iv) when we believe it is necessary to protect the rights, property, or safety of Stremio or other persons, or (v) as otherwise required or permitted by law, including any contractual obligations of Stremio.

8. Children and Privacy

Our services are not directed towards children and you may not use them if you have not reached full legal capacity in accordance with the legislation applicable for the corresponding country.

We do not knowingly collect, target or allow the use of our services to persons under the age of full legal capacity.

If you are under the age of full legal capacity, please do not use our services and do not send us any personal data. If you believe that we might have any data from or about a person under the age of full legal capacity, please contact us.

We will delete all personal data of the above-mentioned persons for which we become aware that they do not have the necessary legal capacity.

We shall not be held liable in case a person provides incorrect and false data for the completed years.
9. Security and breach measures

We undertake all necessary technological, organizational and technical measures to protect your personal data.

We implement measures such as pseudonymisation and encryption of personal data in order to ensure a level of security which is appropriate to the risk. Some information is stored in such a form that could not be used to identify you directly. Your password is stored in a secure, cryptographically hashed state. Your personal data is stored on protected servers. Our Services have SSL certificates which represent Internet security protocols - they provide additional guarantee for the safe use of our Services.The servers and the access to your personal data is strictly controlled and limited solely to a limited number of people.

In case of personal data breach, We will undertake every possible action in an appropriate and timely manner, to avoid any material or non-material damage to the data subjects. Breaches in the security may include identity theft, identity fraud, limitation of rights, unauthorised access to your account, loss of confidentiality of personal data, etc. We have undertaken measures to ensure the ability to restore the availability and access to personal data in a timely manner in the event of physical or technical incident. As soon as the controller becomes aware of the breach, Users and the competent authorities will be notified immediately. You may be asked to follow certain instructions for prevention of breaches including but not limited to password or username change.

Stremio uses Google services (Google Analytics, BigQuery, YouTube), as such, the Google Security Settings should also be taken into consideration.
10. Account Deletion

In order to delete your Stremio account you must:

    Log in to the User Dashboard
    Scroll down to the "Delete Account" section
    Press the "DELETE ACCOUNT" button (this action cannot be undone)

11. Supervisory authority

If you have any questions regarding the present Policy, please connect to us through the following email addresses: office@stremio.com or dpo@stremio.com
`,autoFocus:!0})}})}}),(0,u.a0)(u.wv,{get when(){return v()},get children(){return(0,u.a0)(s.aF,{get title(){return e("SETTINGS_SERVER_CONFIGURE_INPUT")},onClose:W,get children(){var a=t.settings().streamingServerUrl;return[(0,u.a0)(s.ks,{value:a,autoFocus:!0,onChange:c=>{a=c}}),(0,u.a0)(s.$n,{label:"Auto-Detect",onPress:()=>{window.__serverDialogAutoDetect&&window.__serverDialogAutoDetect()}}),(0,u.a0)(s.$n,{get label(){return e("BUTTON_CONFIRM")},onPress:()=>{for(var c=(a||"").trim();c.charAt(c.length-1)==="/";)c=c.slice(0,-1);c&&c.indexOf("://")===-1&&(c="http://"+c),a=c,c&&(p(c),window.__serverDialogTest&&window.__serverDialogTest(c)),W()}})]}})}})]}})}},6120:(F,D,i)=>{i.d(D,{A:()=>T});var u=i(4474),y=i.n(u),s=i(2670),m=i.n(s)()(y());m.push([F.id,`.settings-jvCLz {
  position: relative;
}
`,""]),m.locals={settings:"settings-jvCLz"};const T=m}}]);
