import{ev as Kn,r as i,j as o,ec as qn,ed as _t,ee as Z,ef as re,eg as me,eh as ne,at as _e,ei as Ft,ej as Bt,ek as Gn,el as Yn,em as Ne,en as _r,eo as Qn,ep as Zn,eq as Xn,er as jt,es as Fr,et as Br,eu as Wr,ey as Hr,ez as Oe,eA as Jn,ex as eo,ew as Rn,f as p,eC as D,eD as Ur,eE as Kr,gT as De,eF as qr,eG as Gr,eH as ie,eI as Yr,eJ as to,eK as no,eL as Qr,eM as oo,eN as Zr,eO as Xr,eP as ro,gU as ao,gV as Jr,eQ as ea,eR as io,eS as ta,eT as na,eU as oa,eV as ra,gW as Wt,eW as aa,gX as ia,eX as sa,eY as la,gY as so,eZ as ca,e_ as da,e$ as ua,f0 as fa,gZ as Fe,f1 as ha,f2 as pa,f3 as ma,f4 as ga,f5 as ba,f6 as xa,f7 as $a,f8 as wa,h as ya,f9 as It,fa as Ht,g_ as Ca,fb as Rt,fc as Tt,fd as va,fe as Sa,ff as ja,fg as Ia,fh as Ra,fi as Ta,fj as lo,fk as ka,fl as co,fm as Ea,fn as Da,fo as Aa,g$ as Pa,fp as Va,fq as Na,fr as uo,fs as fo,ft as Oa,fu as Ma,fv as La,fw as za,fx as _a,fy as Fa,fz as Ba,fA as Wa,fB as Ha,fC as Ua,fD as Ka,fE as qa,fF as Ga,fG as Ya,fH as Qa,fI as Za,fJ as Xa,fK as Ja,fL as ei,fM as ti,h0 as ni,fN as oi,fO as ri,fP as ai,fQ as ii,fR as si,fS as li,fT as ho,eB as ci,fZ as di,fU as ui,fV as fi,fW as hi,fX as pi,f_ as mi,db as gi,h1 as bi}from"./strapi-mja3ecgk.js";function xi(e){const t=`${e}CollectionProvider`,[n,r]=Qn(t),[a,s]=n(t,{collectionRef:{current:null},itemMap:new Map,listeners:new Set}),c=g=>{const{scope:b,children:x}=g,y=i.useRef(null),w=i.useRef(new Map).current,$=i.useRef(new Set).current;return o.jsx(a,{scope:b,itemMap:w,collectionRef:y,listeners:$,children:x})};c.displayName=t;const l=`${e}CollectionSlot`,d=i.forwardRef((g,b)=>{const{scope:x,children:y}=g,w=s(l,x),$=re(b,w.collectionRef);return o.jsx(jt,{ref:$,children:y})});d.displayName=l;const h=`${e}CollectionItemSlot`,u="data-radix-collection-item",m=i.forwardRef((g,b)=>{const{scope:x,children:y,...w}=g,$=i.useRef(null),C=re(b,$),v=s(h,x);return i.useEffect(()=>{const S=Array.from(v.itemMap.values());return v.itemMap.set($,{ref:$,...w}),v.listeners.forEach(I=>I(Array.from(v.itemMap.values()),S)),()=>{const I=Array.from(v.itemMap.values());v.itemMap.delete($),v.listeners.forEach(j=>j(Array.from(v.itemMap.values()),I))}}),o.jsx(jt,{[u]:"",ref:C,children:y})});m.displayName=h;function f(g){const b=s(`${e}CollectionConsumer`,g),x=i.useCallback(()=>{const w=b.collectionRef.current;if(!w)return[];const $=Array.from(w.querySelectorAll(`[${u}]`));return Array.from(b.itemMap.values()).sort((S,I)=>$.indexOf(S.ref.current)-$.indexOf(I.ref.current))},[b.collectionRef,b.itemMap]),y=i.useCallback(w=>(b.listeners.add(w),()=>b.listeners.delete(w)),[b.listeners]);return{getItems:x,subscribe:y}}return[{Provider:c,Slot:d,ItemSlot:m},f,r]}const Ct=new Map;function $i(e,t){const n=e+Object.entries(t).sort((a,s)=>a[0]<s[0]?-1:1).join();if(Ct.has(n))return Ct.get(n);const r=new Intl.Collator(e,t);return Ct.set(n,r),r}function Ut(e,t){const n=$i(e,{usage:"search",...t});return{startsWith(r,a){return a.length===0?!0:(r=r.normalize("NFC"),a=a.normalize("NFC"),n.compare(r.slice(0,a.length),a)===0)},endsWith(r,a){return a.length===0?!0:(r=r.normalize("NFC"),a=a.normalize("NFC"),n.compare(r.slice(-a.length),a)===0)},contains(r,a){if(a.length===0)return!0;r=r.normalize("NFC"),a=a.normalize("NFC");let s=0;const c=a.length;for(;s+c<=r.length;s++){const l=r.slice(s,s+c);if(n.compare(a,l)===0)return!0}return!1}}}const wi=e=>{const t=i.useRef();return i.useEffect(()=>{t.current=e}),t.current},yi=[" ","Enter","ArrowUp","ArrowDown"],Ci=["Enter"],vi=e=>!!(e.length===1&&e.match(/\S| /)),po="Combobox",[Me,Ze]=xi(po),[Si,Ce]=Kn(po),ji=({children:e})=>o.jsx(Jn,{children:o.jsx(Me.Provider,{scope:void 0,children:e})}),Ii=e=>typeof e=="string"?e==="none"?{type:e,filter:void 0}:{type:e,filter:"startsWith"}:e,Ri=e=>{const{allowCustomValue:t=!1,autocomplete:n="none",children:r,open:a,defaultOpen:s,onOpenChange:c,value:l,defaultValue:d,onValueChange:h,disabled:u,required:m=!1,locale:f="en-EN",onTextValueChange:g,textValue:b,defaultTextValue:x,filterValue:y,defaultFilterValue:w,onFilterValueChange:$,isPrintableCharacter:C=vi,visible:v=!1}=e,[S,I]=i.useState(null),[j,L]=i.useState(null),[P,O]=i.useState(null),[F,A]=i.useState(null),[E=!1,V]=Oe({prop:a,defaultProp:s,onChange:c}),[W,K]=Oe({prop:l,defaultProp:d,onChange:h}),[U,q]=Oe({prop:b,defaultProp:t&&!x?l:x,onChange:g}),[G,ee]=Oe({prop:y,defaultProp:w,onChange:$}),Y=Ne(),ae=i.useCallback((oe,J)=>{const ue=J.map(N=>N.ref.current),[k,...B]=ue,[Q]=B.slice(-1),_=F??J.find(N=>N.value===W)?.ref.current;for(const N of oe){if(N===_)return;if(N?.scrollIntoView({block:"nearest"}),N===k&&j&&(j.scrollTop=0),N===Q&&j&&(j.scrollTop=j.scrollHeight),A(N),n==="both"){const H=J.find(le=>le.ref.current===N);H&&q(H.textValue)}if(N!==_)return}},[n,q,j,F,W]),z=Ii(n);return i.useEffect(()=>{n!=="both"&&A(null)},[U,n]),i.useEffect(()=>{if(P&&S)return Xn([P,S])},[P,S]),o.jsx(ji,{children:o.jsx(Si,{allowCustomValue:t,autocomplete:z,required:m,trigger:S,onTriggerChange:I,contentId:Y,value:W,onValueChange:K,open:E,onOpenChange:V,disabled:u,locale:f,focusFirst:ae,textValue:U,onTextValueChange:q,onViewportChange:L,onContentChange:O,visuallyFocussedItem:F,filterValue:G,onFilterValueChange:ee,onVisuallyFocussedItemChange:A,isPrintableCharacter:C,visible:v,children:r})})},mo="ComboboxTrigger",go=i.forwardRef((e,t)=>{const{...n}=e,r=Ce(mo),a=()=>{r.disabled||r.onOpenChange(!0)};return o.jsx(qn,{asChild:!0,children:o.jsx(_t,{asChild:!0,trapped:r.open,onMountAutoFocus:s=>{s.preventDefault()},onUnmountAutoFocus:s=>{r.trigger?.focus({preventScroll:!0}),document.getSelection()?.empty(),s.preventDefault()},children:o.jsx("div",{ref:t,"data-disabled":r.disabled?"":void 0,...n,onClick:Z(n.onClick,s=>{if(r.disabled){s.preventDefault();return}r.trigger?.focus()}),onPointerDown:Z(n.onPointerDown,s=>{if(r.disabled){s.preventDefault();return}const c=s.target;c.hasPointerCapture(s.pointerId)&&c.releasePointerCapture(s.pointerId),(c.closest("button")??c.closest("div"))===s.currentTarget&&s.button===0&&s.ctrlKey===!1&&(a(),r.trigger?.focus())})})})})});go.displayName=mo;const bo="ComboboxInput",xo=i.forwardRef((e,t)=>{const n=Ce(bo),r=i.useRef(null),{getItems:a}=Ze(void 0),{startsWith:s}=Ut(n.locale,{sensitivity:"base"}),c=n.disabled,l=re(r,t,n.onTriggerChange),d=()=>{c||n.onOpenChange(!0)},h=wi(n.filterValue);return me(()=>{const u=setTimeout(()=>{if(n.textValue===""||n.textValue===void 0||n.filterValue===""||n.filterValue===void 0)return;const m=a().find(g=>g.type==="option"&&s(g.textValue,n.textValue)),f=Bi(h??"",n.filterValue);m&&!n.visuallyFocussedItem&&f===n.filterValue.length&&r.current?.setSelectionRange(n.filterValue.length,n.textValue.length)});return()=>clearTimeout(u)},[n.textValue,n.filterValue,s,n.visuallyFocussedItem,a,h]),o.jsx("input",{type:"text",role:"combobox","aria-controls":n.contentId,"aria-expanded":n.open,"aria-required":n.required,"aria-autocomplete":n.autocomplete.type,"data-state":n.open?"open":"closed","aria-disabled":c,"aria-activedescendant":n.visuallyFocussedItem?.id,disabled:c,"data-disabled":c?"":void 0,"data-placeholder":n.textValue===void 0?"":void 0,value:n.textValue??"",...e,ref:l,onKeyDown:Z(e.onKeyDown,u=>{if(["ArrowUp","ArrowDown","Home","End"].includes(u.key))n.open||d(),setTimeout(()=>{let f=a().filter(g=>!g.disabled&&g.isVisible).map(g=>g.ref.current);if(["ArrowUp","End"].includes(u.key)&&(f=f.slice().reverse()),["ArrowUp","ArrowDown"].includes(u.key)){const g=n.visuallyFocussedItem??a().find(b=>b.value===n.value)?.ref.current;if(g){let b=f.indexOf(g);b===f.length-1&&(b=-1),f=f.slice(b+1)}}if(["ArrowDown"].includes(u.key)&&n.autocomplete.type==="both"&&f.length>1){const[g,...b]=f,x=a().find(y=>y.ref.current===g).textValue;n.textValue===x&&(f=b)}n.focusFirst(f,a())}),u.preventDefault();else if(["Tab"].includes(u.key)&&n.open)u.preventDefault();else if(["Escape"].includes(u.key))n.open?n.onOpenChange(!1):(n.onValueChange(void 0),n.onTextValueChange("")),u.preventDefault();else if(Ci.includes(u.key)){if(n.visuallyFocussedItem){const m=a().find(f=>f.ref.current===n.visuallyFocussedItem);m&&(n.onValueChange(m.value),n.onTextValueChange(m.textValue),n.autocomplete.type==="both"&&n.onFilterValueChange(m.textValue),m.ref.current?.click())}else{const m=a().find(f=>f.type==="option"&&!f.disabled&&f.textValue===n.textValue);m&&(n.onValueChange(m.value),n.onTextValueChange(m.textValue),n.autocomplete.type==="both"&&n.onFilterValueChange(m.textValue),m.ref.current?.click())}n.onOpenChange(!1),u.preventDefault()}else n.onVisuallyFocussedItemChange(null)}),onChange:Z(e.onChange,u=>{n.onTextValueChange(u.currentTarget.value),n.autocomplete.type==="both"&&n.onFilterValueChange(u.currentTarget.value)}),onKeyUp:Z(e.onKeyUp,u=>{if(!n.open&&(n.isPrintableCharacter(u.key)||["Backspace"].includes(u.key))&&d(),setTimeout(()=>{if(n.autocomplete.type==="both"&&n.isPrintableCharacter(u.key)&&n.filterValue!==void 0){const m=n.filterValue,f=a().find(g=>s(g.textValue,m));f&&n.onTextValueChange(f.textValue)}}),n.autocomplete.type==="none"&&n.isPrintableCharacter(u.key)){const m=n.textValue??"",f=a().find(g=>s(g.textValue,m));f&&(n.onVisuallyFocussedItemChange(f.ref.current),f.ref.current?.scrollIntoView())}}),onBlur:Z(e.onBlur,()=>{if(n.open)return;n.onVisuallyFocussedItemChange(null);const[u]=a().filter(f=>f.textValue===n.textValue&&f.type==="option");if(u){n.onValueChange(u.value),n.autocomplete.type==="both"&&n.onFilterValueChange(u.textValue);return}if(n.allowCustomValue){n.onValueChange(n.textValue),n.autocomplete.type==="both"&&n.onFilterValueChange(n.textValue);return}const[m]=a().filter(f=>f.value===n.value&&f.type==="option");m&&n.textValue!==""?(n.onTextValueChange(m.textValue),n.autocomplete.type==="both"&&n.onFilterValueChange(m.textValue)):(n.onValueChange(void 0),n.onTextValueChange(""))})})});xo.displayName="ComboboxTextInput";const $o=i.forwardRef((e,t)=>{const{children:n,...r}=e,a=Ce(bo),s=a.disabled,c=()=>{s||(a.onOpenChange(!0),a.trigger?.focus())};return o.jsx(ne.button,{"aria-hidden":!0,type:"button","aria-disabled":s,"aria-controls":a.contentId,"aria-expanded":a.open,disabled:s,"data-disabled":s?"":void 0,...r,tabIndex:-1,ref:t,onClick:Z(r.onClick,()=>{a.trigger?.focus()}),onPointerDown:Z(r.onPointerDown,l=>{l.button===0&&l.ctrlKey===!1&&(c(),l.preventDefault())}),onKeyDown:Z(r.onKeyDown,l=>{yi.includes(l.key)&&(c(),l.preventDefault())}),children:n||"▼"})});$o.displayName="ComboboxIcon";const Ti="ComboboxPortal",wo=e=>o.jsx(eo,{asChild:!0,...e});wo.displayName=Ti;const Kt="ComboboxContent",yo=i.forwardRef((e,t)=>{const n=Ce(Kt),{getItems:r}=Ze(void 0),[a,s]=i.useState();if(me(()=>{s(new DocumentFragment)},[]),me(()=>{n.open&&n.autocomplete.type==="none"&&setTimeout(()=>{r().find(l=>l.value===n.value)?.ref.current?.scrollIntoView({block:"nearest"})})},[r,n.autocomplete,n.value,n.open]),!n.open){const c=a;return c?_e.createPortal(o.jsx(Me.Slot,{scope:void 0,children:o.jsx("div",{children:e.children})}),c):null}return o.jsx(Co,{...e,ref:t})});yo.displayName=Kt;const ki=10,Co=i.forwardRef((e,t)=>{const{onEscapeKeyDown:n,onPointerDownOutside:r,...a}=e,s=Ce(Kt),c=re(t,d=>s.onContentChange(d)),{onOpenChange:l}=s;return Ft(),i.useEffect(()=>{const d=()=>{l(!1)};return window.addEventListener("blur",d),window.addEventListener("resize",d),()=>{window.removeEventListener("blur",d),window.removeEventListener("resize",d)}},[l]),o.jsx(Bt,{allowPinchZoom:!0,children:o.jsx(Gn,{asChild:!0,onEscapeKeyDown:n,onPointerDownOutside:r,onFocusOutside:d=>{d.preventDefault()},onDismiss:()=>{s.onOpenChange(!1),s.trigger?.focus({preventScroll:!0})},children:o.jsx(vo,{role:"listbox",id:s.contentId,"data-state":s.open?"open":"closed",onContextMenu:d=>d.preventDefault(),...a,ref:c,style:{display:"flex",flexDirection:"column",outline:"none",...a.style}})})})});Co.displayName="ComboboxContentImpl";const vo=i.forwardRef((e,t)=>{const{align:n="start",collisionPadding:r=ki,...a}=e;return o.jsx(Yn,{...a,ref:t,align:n,collisionPadding:r,style:{boxSizing:"border-box",...a.style,"--radix-combobox-content-transform-origin":"var(--radix-popper-transform-origin)","--radix-combobox-content-available-width":"var(--radix-popper-available-width)","--radix-combobox-content-available-height":"var(--radix-popper-available-height)","--radix-combobox-trigger-width":"var(--radix-popper-anchor-width)","--radix-combobox-trigger-height":"var(--radix-popper-anchor-height)"}})});vo.displayName="ComboboxPopperPosition";const So="ComboboxViewport",jo=i.forwardRef((e,t)=>{const n=Ce(So),r=re(t,n.onViewportChange);return o.jsxs(o.Fragment,{children:[o.jsx("style",{dangerouslySetInnerHTML:{__html:"[data-radix-combobox-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-combobox-viewport]::-webkit-scrollbar{display:none}"}}),o.jsx(Me.Slot,{scope:void 0,children:o.jsx(ne.div,{"data-radix-combobox-viewport":"",role:"presentation",...e,ref:r,style:{position:"relative",flex:1,overflow:"auto",...e.style}})})]})});jo.displayName=So;const ct="ComboboxItem",[Tn,qt]=Kn(ct),Gt=i.forwardRef((e,t)=>{const{value:n,disabled:r=!1,textValue:a,...s}=e,[c,l]=i.useState();me(()=>{l(new DocumentFragment)},[]);const{onTextValueChange:d,textValue:h,...u}=Ce(ct),m=Ne(),[f,g]=i.useState(a??""),b=u.value===n,{startsWith:x,contains:y}=Ut(u.locale,{sensitivity:"base"}),w=i.useCallback($=>{g(C=>C||($?.textContent??"").trim())},[]);return i.useEffect(()=>{b&&h===void 0&&f!==""&&d(f)},[f,b,h,d]),u.autocomplete.type==="both"&&f&&u.filterValue&&!x(f,u.filterValue)||u.autocomplete.type==="list"&&u.autocomplete.filter==="startsWith"&&f&&h&&!x(f,h)||u.autocomplete.type==="list"&&u.autocomplete.filter==="contains"&&f&&h&&!y(f,h)?c?_e.createPortal(o.jsx(Tn,{textId:m,onTextValueChange:w,isSelected:b,textValue:f,children:o.jsx(Me.ItemSlot,{scope:void 0,value:n,textValue:f,disabled:r,type:"option",isVisible:!1,children:o.jsx(kt,{ref:t,value:n,disabled:r,...s})})}),c):null:o.jsx(Tn,{textId:m,onTextValueChange:w,isSelected:b,textValue:f,children:o.jsx(Me.ItemSlot,{scope:void 0,value:n,textValue:f,disabled:r,type:"option",isVisible:!0,children:o.jsx(kt,{ref:t,value:n,disabled:r,...s})})})});Gt.displayName=ct;const Io="ComboboxItemImpl",kt=i.forwardRef((e,t)=>{const{value:n,disabled:r=!1,...a}=e,s=i.useRef(null),c=re(t,s),{getItems:l}=Ze(void 0),{onTextValueChange:d,visuallyFocussedItem:h,...u}=Ce(ct),{isSelected:m,textValue:f,textId:g}=qt(Io),b=()=>{r||(u.onValueChange(n),d(f),u.onOpenChange(!1),u.autocomplete.type==="both"&&u.onFilterValueChange(f),u.trigger?.focus({preventScroll:!0}))},x=i.useMemo(()=>h===l().find(w=>w.ref.current===s.current)?.ref.current,[l,h]),y=Ne();return o.jsx(ne.div,{role:"option","aria-labelledby":g,"data-highlighted":x?"":void 0,"aria-selected":m&&x,"data-state":m?"checked":"unchecked","aria-disabled":r||void 0,"data-disabled":r?"":void 0,tabIndex:r?void 0:-1,...a,id:y,ref:c,onPointerUp:Z(a.onPointerUp,b)})});kt.displayName=Io;const Ro="ComboboxItemText",To=i.forwardRef((e,t)=>{const{className:n,style:r,...a}=e,s=qt(Ro),c=re(t,s.onTextValueChange);return o.jsx(ne.span,{id:s.textId,...a,ref:c})});To.displayName=Ro;const ko="ComboboxItemIndicator",Eo=i.forwardRef((e,t)=>{const{isSelected:n}=qt(ko);return n?o.jsx(ne.span,{"aria-hidden":!0,...e,ref:t}):null});Eo.displayName=ko;const Yt="ComboboxNoValueFound",Do=i.forwardRef((e,t)=>{const{textValue:n="",filterValue:r="",visible:a=!1,locale:s,autocomplete:c}=Ce(Yt),[l,d]=i.useState([]),{subscribe:h}=Ze(void 0),{startsWith:u,contains:m}=Ut(s,{sensitivity:"base"});return i.useEffect(()=>{const f=h(g=>{if(a){const b=g.filter(x=>x.type!=="create");d(b)}else d(g)});return()=>{f()}},[a,h]),c.type==="none"&&l.length>0||c.type==="list"&&c.filter==="startsWith"&&l.some(f=>u(f.textValue,n))||c.type==="both"&&l.some(f=>u(f.textValue,r))||c.type==="list"&&c.filter==="contains"&&l.some(f=>m(f.textValue,n))?null:o.jsx(ne.div,{...e,ref:t})});Do.displayName=Yt;const Ao=i.forwardRef((e,t)=>{const{disabled:n=!1,...r}=e,a=Ce(Yt),{textValue:s,visuallyFocussedItem:c}=a,{getItems:l,subscribe:d}=Ze(void 0),h=i.useRef(null),[u,m]=i.useState(!1),f=re(t,h),g=i.useMemo(()=>c===l().find(y=>y.ref.current===h.current)?.ref.current,[l,c]),b=Ne(),x=()=>{!n&&s&&(a.onValueChange(s),a.onTextValueChange(s),a.onOpenChange(!1),a.autocomplete.type==="both"&&a.onFilterValueChange(s),a.trigger?.focus({preventScroll:!0}))};return me(()=>{const y=d(w=>{m(!w.some($=>$.textValue===s&&$.type!=="create"))});return l().length===0&&m(!0),()=>{y()}},[s,d,l]),(!s||!u)&&!a.visible?null:o.jsx(Me.ItemSlot,{scope:void 0,value:s??"",textValue:s??"",disabled:n,isVisible:!0,type:"create",children:o.jsx(ne.div,{role:"option",tabIndex:n?void 0:-1,"aria-disabled":n||void 0,"data-disabled":n?"":void 0,"data-highlighted":g?"":void 0,...r,id:b,ref:f,onPointerUp:Z(r.onPointerUp,x)})})});Ao.displayName="ComboboxCreateItem";const Ei=Ri,Di=go,Ai=xo,Pi=$o,Vi=wo,Ni=yo,Oi=jo,Mi=Gt,Li=To,zi=Eo,_i=Do,Fi=Ao;function Bi(e,t){const n=Math.min(e.length,t.length);for(let r=0;r<n;r++)if(e[r]!==t[r])return r;return n}const be=Object.freeze(Object.defineProperty({__proto__:null,ComboboxItem:Gt,Content:Ni,CreateItem:Fi,Icon:Pi,Item:Mi,ItemIndicator:zi,ItemText:Li,NoValueFound:_i,Portal:Vi,Root:Ei,TextInput:Ai,Trigger:Di,Viewport:Oi},Symbol.toStringTag,{value:"Module"}));function Qt(e){const t=i.useRef(e);return i.useEffect(()=>{t.current=e}),i.useMemo(()=>(...n)=>t.current?.(...n),[])}const Wi=[" ","Enter","ArrowUp","ArrowDown"],Hi=[" ","Enter"],Xe="Select",[dt,Je,Ui]=_r(Xe),[Be,Ki]=Qn(Xe,[Ui,Zn]),ut=Zn(),[qi,Ie]=Be(Xe),[Gi,Yi]=Be(Xe),Zt=e=>{const{__scopeSelect:t,children:n,open:r,defaultOpen:a,onOpenChange:s,value:c,defaultValue:l,onValueChange:d,dir:h,disabled:u,required:m,multi:f=!1}=e,g=ut(t),[b,x]=i.useState(null),[y,w]=i.useState(null),[$,C]=i.useState(!1),v=Hr(h),[S=!1,I]=Oe({prop:r,defaultProp:a,onChange:s}),[j,L]=Oe({prop:c,defaultProp:l,onChange(A){d&&(Array.isArray(A),d(A))}}),P=i.useRef(null),[O,F]=i.useState(new Set);return o.jsx(Jn,{...g,children:o.jsx(qi,{required:m,scope:t,trigger:b,onTriggerChange:x,valueNode:y,onValueNodeChange:w,valueNodeHasChildren:$,onValueNodeHasChildrenChange:C,contentId:Ne(),value:j,onValueChange:L,open:S,onOpenChange:I,dir:v,triggerPointerDownPosRef:P,disabled:u,multi:f,children:o.jsx(dt.Provider,{scope:t,children:o.jsx(Gi,{scope:e.__scopeSelect,onNativeOptionAdd:i.useCallback(A=>{F(E=>new Set(E).add(A))},[]),onNativeOptionRemove:i.useCallback(A=>{F(E=>{const V=new Set(E);return V.delete(A),V})},[]),children:n})})})})};Zt.displayName=Xe;const Po="SelectTrigger",Xt=i.forwardRef((e,t)=>{const{__scopeSelect:n,...r}=e,a=ut(n),s=Ie(Po,n),c=s.disabled,l=re(t,s.onTriggerChange),d=Je(n),[h,u,m]=Bo(g=>{const b=d().filter(w=>!w.disabled),x=b.find(w=>w.value===s.value),y=Wo(b,g,x);if(y!==void 0&&!Array.isArray(y.value)){const w=s.multi?[y.value]:y.value;s.onValueChange(w)}}),f=()=>{c||(s.onOpenChange(!0),m())};return o.jsx(qn,{asChild:!0,...a,children:o.jsx(ne.div,{role:"combobox","aria-controls":s.contentId,"aria-expanded":s.open,"aria-required":s.required,"aria-autocomplete":"none",dir:s.dir,"data-state":s.open?"open":"closed","data-disabled":c?"":void 0,"data-placeholder":s.value===void 0?"":void 0,tabIndex:c?void 0:0,...r,ref:l,onClick:Z(r.onClick,g=>{g.currentTarget.focus()}),onPointerDown:Z(r.onPointerDown,g=>{const b=g.target;b.hasPointerCapture(g.pointerId)&&b.releasePointerCapture(g.pointerId),(b.closest("button")??b.closest("div"))===g.currentTarget&&g.button===0&&g.ctrlKey===!1&&(f(),s.triggerPointerDownPosRef.current={x:Math.round(g.pageX),y:Math.round(g.pageY)},g.preventDefault())}),onKeyDown:Z(r.onKeyDown,g=>{const b=h.current!=="",x=g.ctrlKey||g.altKey||g.metaKey,y=g.target;(y.closest("button")??y.closest("div"))===g.currentTarget&&(!x&&g.key.length===1&&u(g.key),!(b&&g.key===" ")&&Wi.includes(g.key)&&(f(),g.preventDefault()))})})})});Xt.displayName=Po;const Vo="SelectValue",Jt=i.forwardRef((e,t)=>{const{__scopeSelect:n,children:r,placeholder:a,...s}=e,c=Ie(Vo,n),{onValueNodeHasChildrenChange:l}=c,d=r!==void 0,h=re(t,c.onValueNodeChange),[u,m]=i.useState([]),f=Je(n);me(()=>{l(d)},[l,d]),i.useLayoutEffect(()=>{if(Array.isArray(c.value)&&u.length!==c.value.length){const b=setTimeout(()=>{const x=f().filter(y=>Array.isArray(y.value)?!1:c.value?.includes(y.value));m(x)});return()=>{clearTimeout(b)}}},[c.value,f,u]);let g;if((c.value===void 0||c.value.length===0)&&a!==void 0)g=o.jsx("span",{children:a});else if(typeof r=="function")if(Array.isArray(c.value)){const b=c.value.map(x=>{const y=u.find(w=>w.value===x);return y?r({value:x,textValue:y?.textValue}):null});g=b.every(x=>x===null)?a:b}else g=r(c.value);else g=r;return o.jsx(ne.span,{...s,ref:h,children:g||null})});Jt.displayName=Vo;const Qi="SelectIcon",en=i.forwardRef((e,t)=>{const{__scopeSelect:n,children:r,...a}=e;return o.jsx(ne.span,{"aria-hidden":!0,...a,ref:t,children:r||"▼"})});en.displayName=Qi;const Zi="SelectPortal",tn=e=>o.jsx(eo,{asChild:!0,...e});tn.displayName=Zi;const Ae="SelectContent",nn=i.forwardRef((e,t)=>{const n=Ie(Ae,e.__scopeSelect),[r,a]=i.useState();if(me(()=>{a(new DocumentFragment)},[]),!n.open){const s=r;return s?_e.createPortal(o.jsx(No,{scope:e.__scopeSelect,children:o.jsx(dt.Slot,{scope:e.__scopeSelect,children:o.jsx("div",{children:e.children})})}),s):null}return o.jsx(Oo,{...e,ref:t})});nn.displayName=Ae;const Se=10,[No,Re]=Be(Ae),Xi="SelectContentImpl",Oo=i.forwardRef((e,t)=>{const{__scopeSelect:n,position:r="item-aligned",onCloseAutoFocus:a,onEscapeKeyDown:s,onPointerDownOutside:c,side:l,sideOffset:d,align:h,alignOffset:u,arrowPadding:m,collisionBoundary:f,collisionPadding:g,sticky:b,hideWhenDetached:x,avoidCollisions:y,...w}=e,$=Ie(Ae,n),[C,v]=i.useState(null),[S,I]=i.useState(null),j=re(t,k=>v(k)),[L,P]=i.useState(null),[O,F]=i.useState(null),A=Je(n),[E,V]=i.useState(!1),W=i.useRef(!1);i.useEffect(()=>{if(C)return Xn(C)},[C]),Ft();const K=i.useCallback(k=>{const[B,...Q]=A().map(H=>H.ref.current),[_]=Q.slice(-1),N=document.activeElement;for(const H of k)if(H===N||(H?.scrollIntoView({block:"nearest"}),H===B&&S&&(S.scrollTop=0),H===_&&S&&(S.scrollTop=S.scrollHeight),H?.focus(),document.activeElement!==N))return},[A,S]),U=i.useCallback(()=>K([L,C]),[K,L,C]);i.useEffect(()=>{E&&U()},[E,U]);const{onOpenChange:q,triggerPointerDownPosRef:G}=$;i.useEffect(()=>{if(C){let k={x:0,y:0};const B=_=>{k={x:Math.abs(Math.round(_.pageX)-(G.current?.x??0)),y:Math.abs(Math.round(_.pageY)-(G.current?.y??0))}},Q=_=>{k.x<=10&&k.y<=10?_.preventDefault():C.contains(_.target)||q(!1),document.removeEventListener("pointermove",B),G.current=null};return G.current!==null&&(document.addEventListener("pointermove",B),document.addEventListener("pointerup",Q,{capture:!0,once:!0})),()=>{document.removeEventListener("pointermove",B),document.removeEventListener("pointerup",Q,{capture:!0})}}},[C,q,G]),i.useEffect(()=>{const k=()=>q(!1);return window.addEventListener("blur",k),window.addEventListener("resize",k),()=>{window.removeEventListener("blur",k),window.removeEventListener("resize",k)}},[q]);const[ee,Y]=Bo(k=>{const B=A().filter(N=>!N.disabled),Q=B.find(N=>N.ref.current===document.activeElement),_=Wo(B,k,Q);_&&setTimeout(()=>_.ref.current.focus())}),ae=i.useCallback((k,B,Q)=>{const _=!W.current&&!Q;($.value!==void 0&&$.value===B||_)&&(P(k),_&&(W.current=!0))},[$.value]),z=i.useCallback(()=>C?.focus(),[C]),oe=i.useCallback((k,B,Q)=>{const _=!W.current&&!Q;($.value!==void 0&&(Array.isArray(B)?B.every(H=>$.value?.includes(H)):$.value===B)||_)&&F(k)},[$.value]),J=r==="popper"?Et:Mo,ue=J===Et?{side:l,sideOffset:d,align:h,alignOffset:u,arrowPadding:m,collisionBoundary:f,collisionPadding:g,sticky:b,hideWhenDetached:x,avoidCollisions:y}:{};return o.jsx(No,{scope:n,content:C,viewport:S,onViewportChange:I,itemRefCallback:ae,selectedItem:L,onItemLeave:z,itemTextRefCallback:oe,focusSelectedItem:U,selectedItemText:O,position:r,isPositioned:E,searchRef:ee,children:o.jsx(Bt,{as:jt,allowPinchZoom:!0,children:o.jsx(_t,{asChild:!0,trapped:$.open,onMountAutoFocus:k=>{k.preventDefault()},onUnmountAutoFocus:Z(a,k=>{$.trigger?.focus({preventScroll:!0}),document.getSelection()?.empty(),k.preventDefault()}),children:o.jsx(Gn,{asChild:!0,disableOutsidePointerEvents:!0,onEscapeKeyDown:s,onPointerDownOutside:c,onFocusOutside:k=>k.preventDefault(),onDismiss:()=>$.onOpenChange(!1),children:o.jsx(J,{role:"listbox",id:$.contentId,"data-state":$.open?"open":"closed","aria-multiselectable":$.multi?"true":void 0,dir:$.dir,onContextMenu:k=>k.preventDefault(),...w,...ue,onPlaced:()=>V(!0),ref:j,style:{display:"flex",flexDirection:"column",outline:"none",...w.style},onKeyDown:Z(w.onKeyDown,k=>{const B=k.ctrlKey||k.altKey||k.metaKey;if(k.key==="Tab"&&k.preventDefault(),!B&&k.key.length===1&&Y(k.key),["ArrowUp","ArrowDown","Home","End"].includes(k.key)){let _=A().filter(N=>!N.disabled).map(N=>N.ref.current);if(["ArrowUp","End"].includes(k.key)&&(_=_.slice().reverse()),["ArrowUp","ArrowDown"].includes(k.key)){const N=k.target,H=_.indexOf(N);_=_.slice(H+1)}setTimeout(()=>K(_)),k.preventDefault()}})})})})})})});Oo.displayName=Xi;const Ji="SelectItemAlignedPosition",Mo=i.forwardRef((e,t)=>{const{__scopeSelect:n,onPlaced:r,...a}=e,s=Ie(Ae,n),c=Re(Ae,n),[l,d]=i.useState(null),[h,u]=i.useState(null),m=re(t,j=>u(j)),f=Je(n),g=i.useRef(!1),b=i.useRef(!0),{viewport:x,selectedItem:y,selectedItemText:w,focusSelectedItem:$}=c,C=i.useCallback(()=>{if(s.trigger&&s.valueNode&&l&&h&&x&&y&&w){const j=s.trigger.getBoundingClientRect(),L=h.getBoundingClientRect(),P=s.valueNode.getBoundingClientRect(),O=w.getBoundingClientRect();if(s.dir!=="rtl"){const N=O.left-L.left,H=P.left-N,le=j.left-H,ce=j.width+le,X=Math.max(ce,L.width),we=window.innerWidth-Se,ve=Rn(H,[Se,we-X]);l.style.minWidth=`${ce}px`,l.style.left=`${ve}px`}else{const N=L.right-O.right,H=window.innerWidth-P.right-N,le=window.innerWidth-j.right-H,ce=j.width+le,X=Math.max(ce,L.width),we=window.innerWidth-Se,ve=Rn(H,[Se,we-X]);l.style.minWidth=`${ce}px`,l.style.right=`${ve}px`}const F=f(),A=window.innerHeight-Se*2,E=x.scrollHeight,V=window.getComputedStyle(h),W=parseInt(V.borderTopWidth,10),K=parseInt(V.paddingTop,10),U=parseInt(V.borderBottomWidth,10),q=parseInt(V.paddingBottom,10),G=W+K+E+q+U,ee=Math.min(y.offsetHeight*5,G),Y=window.getComputedStyle(x),ae=parseInt(Y.paddingTop,10),z=parseInt(Y.paddingBottom,10),oe=j.top+j.height/2-Se,J=A-oe,ue=y.offsetHeight/2,k=y.offsetTop+ue,B=W+K+k,Q=G-B;if(B<=oe){const N=y===F[F.length-1].ref.current;l.style.bottom="0px";const H=h.clientHeight-x.offsetTop-x.offsetHeight,le=Math.max(J,ue+(N?z:0)+H+U),ce=B+le;l.style.height=`${ce}px`}else{const N=y===F[0].ref.current;l.style.top="0px";const le=Math.max(oe,W+x.offsetTop+(N?ae:0)+ue)+Q;l.style.height=`${le}px`,x.scrollTop=B-oe+x.offsetTop}l.style.margin=`${Se}px 0`,l.style.minHeight=`${ee}px`,l.style.maxHeight=`${A}px`,r?.(),requestAnimationFrame(()=>g.current=!0)}},[f,s.trigger,s.valueNode,l,h,x,y,w,s.dir,r]);me(()=>C(),[C]);const[v,S]=i.useState();me(()=>{h&&S(window.getComputedStyle(h).zIndex)},[h]);const I=i.useCallback(j=>{j&&b.current===!0&&(C(),$?.(),b.current=!1)},[C,$]);return o.jsx(ts,{scope:n,contentWrapper:l,shouldExpandOnScrollRef:g,onScrollButtonChange:I,children:o.jsx("div",{ref:d,style:{display:"flex",flexDirection:"column",position:"fixed",zIndex:v},children:o.jsx(ne.div,{...a,ref:m,style:{boxSizing:"border-box",maxHeight:"100%",...a.style}})})})});Mo.displayName=Ji;const es="SelectPopperPosition",Et=i.forwardRef((e,t)=>{const{__scopeSelect:n,align:r="start",collisionPadding:a=Se,...s}=e,c=ut(n);return o.jsx(Yn,{...c,...s,ref:t,align:r,collisionPadding:a,style:{boxSizing:"border-box",...s.style,"--radix-select-content-transform-origin":"var(--radix-popper-transform-origin)","--radix-select-content-available-width":"var(--radix-popper-available-width)","--radix-select-content-available-height":"var(--radix-popper-available-height)","--radix-select-trigger-width":"var(--radix-popper-anchor-width)","--radix-select-trigger-height":"var(--radix-popper-anchor-height)"}})});Et.displayName=es;const[ts,on]=Be(Ae,{}),Dt="SelectViewport",rn=i.forwardRef((e,t)=>{const{__scopeSelect:n,...r}=e,a=Re(Dt,n),s=on(Dt,n),c=re(t,a.onViewportChange),l=i.useRef(0);return o.jsxs(o.Fragment,{children:[o.jsx("style",{dangerouslySetInnerHTML:{__html:"[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}"}}),o.jsx(dt.Slot,{scope:n,children:o.jsx(ne.div,{"data-radix-select-viewport":"",role:"presentation",...r,ref:c,style:{position:"relative",flex:1,overflow:"auto",...r.style},onScroll:Z(r.onScroll,d=>{const h=d.currentTarget,{contentWrapper:u,shouldExpandOnScrollRef:m}=s;if(m?.current&&u){const f=Math.abs(l.current-h.scrollTop);if(f>0){const g=window.innerHeight-Se*2,b=parseFloat(u.style.minHeight),x=parseFloat(u.style.height),y=Math.max(b,x);if(y<g){const w=y+f,$=Math.min(g,w),C=w-$;u.style.height=`${$}px`,u.style.bottom==="0px"&&(h.scrollTop=C>0?C:0,u.style.justifyContent="flex-end")}}}l.current=h.scrollTop})})})]})});rn.displayName=Dt;const Lo="SelectGroup",[ns,os]=Be(Lo),an=i.forwardRef((e,t)=>{const{__scopeSelect:n,...r}=e,a=Ne();return o.jsx(ns,{scope:n,id:a,children:o.jsx(ne.div,{role:"group","aria-labelledby":a,...r,ref:t})})});an.displayName=Lo;const zo="SelectLabel",sn=i.forwardRef((e,t)=>{const{__scopeSelect:n,...r}=e,a=os(zo,n);return o.jsx(ne.div,{id:a.id,...r,ref:t})});sn.displayName=zo;const st="SelectItem",[rs,_o]=Be(st),ln=i.forwardRef((e,t)=>{const{__scopeSelect:n,value:r,disabled:a=!1,textValue:s,...c}=e,l=Ie(st,n),d=Re(st,n),h=typeof r=="string"?Array.isArray(l.value)?l.value.includes(r):l.value===r:r.every($=>l.value?.includes($)),u=Array.isArray(l.value)&&Array.isArray(r)&&r.some($=>l.value?.includes($)),[m,f]=i.useState(s??""),[g,b]=i.useState(!1),x=re(t,$=>d.itemRefCallback?.($,r,a)),y=Ne(),w=()=>{if(!a){let $=l.multi&&typeof r=="string"?[r]:r;u&&!h?l.onValueChange($):Array.isArray(l.value)&&($=Ho(r,l.value)),l.onValueChange($),l.multi||l.onOpenChange(!1)}};if(!l.multi&&Array.isArray(r))throw new Error("You can only pass an array of values in multi selects");return o.jsx(rs,{scope:n,value:r,disabled:a,textId:y,isSelected:h,isIntermediate:u,onItemTextChange:i.useCallback($=>{f(C=>C||($?.textContent??"").trim())},[]),children:o.jsx(dt.ItemSlot,{scope:n,value:r,disabled:a,textValue:m,children:o.jsx(ne.div,{role:"option","aria-labelledby":y,"data-highlighted":g?"":void 0,"aria-selected":l.multi?void 0:h&&g,"aria-checked":l.multi?h:void 0,"data-state":h?"checked":"unchecked","aria-disabled":a||void 0,"data-disabled":a?"":void 0,tabIndex:a?void 0:-1,...c,ref:x,onFocus:Z(c.onFocus,()=>b(!0)),onBlur:Z(c.onBlur,()=>b(!1)),onPointerUp:Z(c.onPointerUp,w),onPointerMove:Z(c.onPointerMove,$=>{a?d.onItemLeave?.():$.currentTarget.focus({preventScroll:!0})}),onPointerLeave:Z(c.onPointerLeave,$=>{$.currentTarget===document.activeElement&&d.onItemLeave?.()}),onKeyDown:Z(c.onKeyDown,$=>{d.searchRef?.current!==""&&$.key===" "||(Hi.includes($.key)&&w(),$.key===" "&&$.preventDefault())})})})})});ln.displayName=st;const qe="SelectItemText",cn=i.forwardRef((e,t)=>{const{__scopeSelect:n,className:r,style:a,...s}=e,c=Ie(qe,n),l=Re(qe,n),d=_o(qe,n),h=Yi(qe,n),[u,m]=i.useState(null),f=re(t,w=>m(w),d.onItemTextChange,w=>l.itemTextRefCallback?.(w,d.value,d.disabled)),g=u?.textContent,b=i.useMemo(()=>o.jsx("option",{value:d.value,disabled:d.disabled,children:g},Array.isArray(d.value)?d.value.join(";"):d.value),[d.disabled,d.value,g]),{onNativeOptionAdd:x,onNativeOptionRemove:y}=h;return me(()=>(x(b),()=>y(b)),[x,y,b]),o.jsxs(o.Fragment,{children:[o.jsx(ne.span,{id:d.textId,...s,ref:f}),d.isSelected&&c.valueNode&&!c.valueNodeHasChildren?_e.createPortal(s.children,c.valueNode):null]})});cn.displayName=qe;const Fo="SelectItemIndicator",dn=i.forwardRef((e,t)=>{const{__scopeSelect:n,children:r,...a}=e,s=_o(Fo,n);return typeof r=="function"?o.jsx(ne.span,{"aria-hidden":!0,...a,ref:t,children:r({isSelected:s.isSelected,isIntermediate:s.isIntermediate})}):s.isSelected?o.jsx(ne.span,{"aria-hidden":!0,...a,ref:t,children:r}):null});dn.displayName=Fo;const At="SelectScrollUpButton",un=i.forwardRef((e,t)=>{const n=Re(At,e.__scopeSelect),r=on(At,e.__scopeSelect),[a,s]=i.useState(!1),c=re(t,r.onScrollButtonChange);return me(()=>{if(n.viewport&&n.isPositioned){const l=n.viewport,d=()=>{const h=l.scrollTop>0;s(h)};return d(),l.addEventListener("scroll",d),()=>l.removeEventListener("scroll",d)}},[n.viewport,n.isPositioned]),a?o.jsx(hn,{...e,ref:c,onAutoScroll:()=>{const{viewport:l,selectedItem:d}=n;l&&d&&(l.scrollTop-=d.offsetHeight)}}):null});un.displayName=At;const Pt="SelectScrollDownButton",fn=i.forwardRef((e,t)=>{const n=Re(Pt,e.__scopeSelect),r=on(Pt,e.__scopeSelect),[a,s]=i.useState(!1),c=re(t,r.onScrollButtonChange);return me(()=>{if(n.viewport&&n.isPositioned){const l=n.viewport,d=()=>{const h=l.scrollHeight-l.clientHeight,u=Math.ceil(l.scrollTop)<h;s(u)};return d(),l.addEventListener("scroll",d),()=>l.removeEventListener("scroll",d)}},[n.viewport,n.isPositioned]),a?o.jsx(hn,{...e,ref:c,onAutoScroll:()=>{const{viewport:l,selectedItem:d}=n;l&&d&&(l.scrollTop+=d.offsetHeight)}}):null});fn.displayName=Pt;const hn=i.forwardRef((e,t)=>{const{__scopeSelect:n,onAutoScroll:r,...a}=e,s=Re("SelectScrollButton",n),c=i.useRef(null),l=Je(n),d=i.useCallback(()=>{c.current!==null&&(window.clearInterval(c.current),c.current=null)},[]);return i.useEffect(()=>()=>d(),[d]),me(()=>{l().find(u=>u.ref.current===document.activeElement)?.ref.current?.scrollIntoView({block:"nearest"})},[l]),o.jsx(ne.div,{"aria-hidden":!0,...a,ref:t,style:{flexShrink:0,...a.style},onPointerMove:Z(a.onPointerMove,()=>{s.onItemLeave?.(),c.current===null&&(c.current=window.setInterval(r,50))}),onPointerLeave:Z(a.onPointerLeave,()=>{d()})})});hn.displayName="SelectScrollButtonImpl";const as="SelectSeparator",pn=i.forwardRef((e,t)=>{const{__scopeSelect:n,...r}=e;return o.jsx(ne.div,{"aria-hidden":!0,...r,ref:t})});pn.displayName=as;const Vt="SelectArrow",mn=i.forwardRef((e,t)=>{const{__scopeSelect:n,...r}=e,a=ut(n),s=Ie(Vt,n),c=Re(Vt,n);return s.open&&c.position==="popper"?o.jsx(Fr,{...a,...r,ref:t}):null});mn.displayName=Vt;const is="BubbleSelect",ss=i.forwardRef((e,t)=>{const{value:n,...r}=e,a=i.useRef(null),s=re(t,a),c=Br(n),l=Ie(is,void 0);i.useEffect(()=>{const h=a.current,u=window.HTMLSelectElement.prototype,f=Object.getOwnPropertyDescriptor(u,"value").set;if(c!==n&&f){const g=new Event("change",{bubbles:!0});f.call(h,n),h.dispatchEvent(g)}},[c,n]);let d=n;return l.multi&&!Array.isArray(n)&&(d=[]),o.jsx(Wr,{asChild:!0,children:o.jsx("select",{...r,multiple:l.multi?!0:void 0,ref:s,defaultValue:d})})});ss.displayName="BubbleSelect";function Bo(e){const t=Qt(e),n=i.useRef(""),r=i.useRef(0),a=i.useCallback(c=>{const l=n.current+c;t(l),function d(h){n.current=h,window.clearTimeout(r.current),h!==""&&(r.current=window.setTimeout(()=>d(""),1e3))}(l)},[t]),s=i.useCallback(()=>{n.current="",window.clearTimeout(r.current)},[]);return i.useEffect(()=>()=>window.clearTimeout(r.current),[]),[n,a,s]}function Wo(e,t,n){const a=t.length>1&&Array.from(t).every(h=>h===t[0])?t[0]:t,s=n?e.indexOf(n):-1;let c=ls(e,Math.max(s,0));a.length===1&&(c=c.filter(h=>h!==n));const d=c.find(h=>h.textValue.toLowerCase().startsWith(a.toLowerCase()));return d!==n?d:void 0}function ls(e,t){return e.map((n,r)=>e[(t+r)%e.length])}const Ho=(e,t=[])=>{if(Array.isArray(e))return e.reduce((r,a)=>Ho(a,r),t);const n=t.indexOf(e);return n===-1?[...t,e]:[...t.slice(0,n),...t.slice(n+1)]},cs=Zt,ds=Xt,us=Jt,fs=en,hs=tn,ps=nn,ms=rn,gs=an,bs=sn,xs=ln,$s=cn,ws=dn,ys=un,Cs=fn,vs=pn,Ss=mn,xe=Object.freeze(Object.defineProperty({__proto__:null,Arrow:Ss,Content:ps,Group:gs,Icon:fs,Item:xs,ItemIndicator:ws,ItemText:$s,Label:bs,Portal:hs,Root:cs,ScrollDownButton:Cs,ScrollUpButton:ys,Select:Zt,SelectArrow:mn,SelectContent:nn,SelectGroup:an,SelectIcon:en,SelectItem:ln,SelectItemIndicator:dn,SelectItemText:cn,SelectLabel:sn,SelectPortal:tn,SelectScrollDownButton:fn,SelectScrollUpButton:un,SelectSeparator:pn,SelectTrigger:Xt,SelectValue:Jt,SelectViewport:rn,Separator:vs,Trigger:ds,Value:us,Viewport:ms,createSelectScope:Ki},Symbol.toStringTag,{value:"Module"}));function Ee(e,t,{checkForDefaultPrevented:n=!0}={}){return function(a){if(e?.(a),n===!1||!a.defaultPrevented)return t?.(a)}}const et=(e,t)=>{const n=i.createContext(t),r=s=>{const{children:c,...l}=s,d=i.useMemo(()=>l,Object.values(l));return o.jsx(n.Provider,{value:d,children:c})};function a(s){const c=i.useContext(n);if(c)return c;if(t!==void 0)return t;throw new Error(`\`${s}\` must be used within \`${e}\``)}return r.displayName=`${e}Provider`,[r,a]};function js(e,t){return typeof e=="string"?!1:t in e}function it(e,t,n){return e&&t&&js(e,t)?e[t]:n}const kn={padding:["padding-block-start","padding-inline-end","padding-block-end","padding-inline-start"],paddingTop:"padding-block-start",paddingRight:"padding-inline-end",paddingBottom:"padding-block-end",paddingLeft:"padding-inline-start",margin:["margin-block-start","margin-inline-end","margin-block-end","margin-inline-start"],marginLeft:"margin-inline-start",marginRight:"margin-inline-end",marginTop:"margin-block-start",marginBottom:"margin-block-end",borderRadius:"border-radius",borderStyle:"border-style",borderWidth:"border-width",borderColor:"border-color",fontSize:"font-size",fontWeight:"font-weight",lineHeight:"line-height",zIndex:"z-index",boxShadow:"box-shadow",pointerEvents:"pointer-events",textAlign:"text-align",textTransform:"text-transform",textDecoration:"text-decoration",flexGrow:"flex-grow",flexShrink:"flex-shrink",flexBasis:"flex-basis",minWidth:"min-width",maxWidth:"max-width",minHeight:"min-height",maxHeight:"max-height",flexDirection:"flex-direction",flexWrap:"flex-wrap",justifyContent:"justify-content",alignItems:"align-items"},Is=e=>{const[t,n,r,a]=e,s=n??t;return[t,s,r??t,a??s]};function Rs(e,t){switch(e){case"gap":case"padding":case"margin":case"paddingTop":case"paddingLeft":case"paddingRight":case"paddingBottom":case"marginTop":case"marginLeft":case"marginRight":case"marginBottom":case"left":case"right":case"top":case"bottom":case"width":case"maxWidth":case"minWidth":case"height":case"maxHeight":case"minHeight":case"borderRadius":case"borderWidth":return t.spaces;case"color":case"background":case"borderColor":return t.colors;case"fontSize":return t.fontSizes;case"fontWeight":return t.fontWeights;case"lineHeight":return t.lineHeights;case"zIndex":return t.zIndices;case"boxShadow":return t.shadows;default:return null}}const ft=(e,t)=>{const n=Object.entries(e).reduce((r,a)=>{const[s,c]=a,l=Rs(s,t),d=Object.prototype.hasOwnProperty.call(kn,s)?kn[s]:s;return d&&(c||c===0)&&(typeof c=="object"&&!Array.isArray(c)?Object.entries(c).forEach(([h,u])=>{r[h]={...r[h],...En(d,u,l)}}):r.initial={...r.initial,...En(d,c,l)}),r},{initial:{},small:{},medium:{},large:{}});return Object.entries(n).reduce((r,[a,s])=>{if(s&&Object.keys(s).length>0){const c=Object.entries(s).reduce((l,[d,h])=>(l.push(`${d}: ${h};`),l),[]).join(`
`);a==="initial"?r.push(c):r.push(`${t.breakpoints[a]}{ ${c} }`)}return r},[]).join(`
`)},En=(e,t,n)=>{if(Array.isArray(e)&&Array.isArray(t)){const r=Is(t);return e.reduce((a,s,c)=>(a[s]=it(n,r[c],r[c]),a),{})}else return Array.isArray(e)&&!Array.isArray(t)?e.reduce((r,a)=>(r[a]=it(n,t,t),r),{}):!Array.isArray(e)&&!Array.isArray(t)?{[e]:it(n,t,t)}:(console.warn("You've passed an array of values to a property that does not support it. Please check the property and value you're passing."),{})},de=i.forwardRef,T=de((e,t)=>{const{background:n,basis:r,borderColor:a,color:s,flex:c,fontSize:l,grow:d,hasRadius:h,padding:u,paddingBottom:m,paddingLeft:f,paddingRight:g,paddingTop:b,margin:x,marginLeft:y,marginBottom:w,marginRight:$,marginTop:C,shadow:v,shrink:S,lineHeight:I,fontWeight:j,width:L,minWidth:P,maxWidth:O,height:F,minHeight:A,maxHeight:E,top:V,left:W,bottom:K,right:U,borderRadius:q,borderStyle:G,borderWidth:ee,tag:Y,pointerEvents:ae,display:z,position:oe,zIndex:J,overflow:ue,cursor:k,transition:B,transform:Q,animation:_,textAlign:N,textTransform:H,...le}=e,ce=Y||"div",X={$background:n,$basis:r,$borderColor:a,$color:s,$flex:c,$fontSize:l,$grow:d,$hasRadius:h,$padding:u,$paddingBottom:m,$paddingLeft:f,$paddingRight:g,$paddingTop:b,$margin:x,$marginLeft:y,$marginBottom:w,$marginRight:$,$marginTop:C,$shadow:v,$shrink:S,$lineHeight:I,$fontWeight:j,$width:L,$minWidth:P,$maxWidth:O,$height:F,$minHeight:A,$maxHeight:E,$top:V,$left:W,$bottom:K,$right:U,$borderRadius:q,$borderStyle:G,$borderWidth:ee,$pointerEvents:ae,$display:z,$position:oe,$zIndex:J,$overflow:ue,$cursor:k,$transition:B,$transform:Q,$animation:_,$textAlign:N,$textTransform:H};return o.jsx(Ts,{as:ce,ref:t,...X,...le})}),Ts=p.div`
  ${({theme:e,...t})=>ft({padding:t.$padding,paddingTop:t.$paddingTop,paddingBottom:t.$paddingBottom,paddingLeft:t.$paddingLeft,paddingRight:t.$paddingRight,margin:t.$margin,marginTop:t.$marginTop,marginBottom:t.$marginBottom,marginLeft:t.$marginLeft,marginRight:t.$marginRight,top:t.$top,left:t.$left,bottom:t.$bottom,right:t.$right,width:t.$width,minWidth:t.$minWidth,maxWidth:t.$maxWidth,height:t.$height,minHeight:t.$minHeight,maxHeight:t.$maxHeight,color:t.$color,background:t.$background,fontSize:t.$fontSize,fontWeight:t.$fontWeight,lineHeight:t.$lineHeight,borderRadius:t.$hasRadius?e.borderRadius:t.$borderRadius,borderStyle:t.$borderColor&&!t.$borderStyle?"solid":t.$borderStyle,borderWidth:t.$borderColor&&!t.$borderWidth?"1px":t.$borderWidth,borderColor:t.$borderColor,zIndex:t.$zIndex,boxShadow:t.$shadow,display:t.$display,pointerEvents:t.$pointerEvents,cursor:t.$cursor,textAlign:t.$textAlign,textTransform:t.$textTransform,transition:t.$transition,transform:t.$transform,animation:t.$animation,position:t.$position,overflow:t.$overflow,flex:t.$flex,flexShrink:t.$shrink,flexGrow:t.$grow,flexBasis:t.$basis},e)};
`,R=de((e,t)=>{const{className:n,alignItems:r,direction:a,inline:s,gap:c,justifyContent:l,wrap:d,...h}=e,u={$alignItems:r,$direction:a,$gap:c,$justifyContent:l,$wrap:d,$inline:s};return o.jsx(ks,{className:n,ref:t,...u,...h})}),ks=p(T)`
  ${({theme:e,$display:t="flex",$alignItems:n="center",$direction:r="row",...a})=>ft({gap:a.$gap,alignItems:n,justifyContent:a.$justifyContent,flexWrap:a.$wrap,flexDirection:r,display:a.$inline?"inline-flex":t},e)};
`,Es="alpha",Ds="beta",As="delta",Ps="epsilon",Dn="omega",Vs="pi",Ns="sigma",Uo=D`
  display: block;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,Os=({$variant:e=Dn,theme:t})=>{switch(e){case Es:return`
        font-weight: ${t.fontWeights.bold};
        font-size: ${t.fontSizes[5]};
        line-height: ${t.lineHeights[2]};
      `;case Ds:return`
        font-weight: ${t.fontWeights.bold};
        font-size: ${t.fontSizes[4]};
        line-height: ${t.lineHeights[1]};
      `;case As:return`
        font-weight: ${t.fontWeights.semiBold};
        font-size: ${t.fontSizes[3]};
        line-height: ${t.lineHeights[2]};
      `;case Ps:return`
        font-size: ${t.fontSizes[3]};
        line-height: ${t.lineHeights[6]};
      `;case Dn:return`
        font-size: ${t.fontSizes[2]};
        line-height: ${t.lineHeights[4]};
      `;case Vs:return`
        font-size: ${t.fontSizes[1]};
        line-height: ${t.lineHeights[3]};
      `;case Ns:return`
        font-weight: ${t.fontWeights.bold};
        font-size: ${t.fontSizes[0]};
        line-height: ${t.lineHeights[5]};
        text-transform: uppercase;
      `;default:return`
        font-size: ${t.fontSizes[2]};
      `}},M=de((e,t)=>{const{ellipsis:n,textColor:r="currentcolor",textDecoration:a,textTransform:s,variant:c,lineHeight:l,fontWeight:d,fontSize:h,...u}=e,m={$ellipsis:n,$textColor:r,$textDecoration:a,$textTransform:s,$variant:c,$lineHeight:l,$fontWeight:d,$fontSize:h};return o.jsx(Ms,{ref:t,tag:"span",...m,...u})}),Ms=p(T)`
  ${Os}
  ${({$ellipsis:e})=>e?Uo:""}

  ${({theme:e,...t})=>ft({color:t.$textColor,textDecoration:t.$textDecoration,textTransform:t.$textTransform,lineHeight:t.$lineHeight,fontWeight:t.$fontWeight,fontSize:t.$fontSize},e)}
`,[Ls,gn]=et("Accordion");i.forwardRef(({children:e,size:t="S",...n},r)=>o.jsx(zs,{ref:r,$size:t,collapsible:!0,...n,type:"single",children:o.jsx(Ls,{size:t,children:e})}));const zs=p(Ur)`
  background-color: ${e=>e.theme.colors.neutral0};

  ${e=>e.$size==="S"?D`
        border-radius: ${t=>t.theme.borderRadius};
        border: solid 1px ${t=>t.theme.colors.neutral200};
      `:D``}
`;i.forwardRef((e,t)=>{const{size:n}=gn("Item");return o.jsx(_s,{$size:n,"data-size":n,ref:t,...e})});const _s=p(Kr)`
  overflow: hidden;
  margin: 1px 0;

  &:first-child {
    border-top-left-radius: 0.3rem;
    border-top-right-radius: 0.3rem;
    margin-top: 0;
  }

  &:last-child {
    border-bottom-left-radius: 0.3rem;
    border-bottom-right-radius: 0.3rem;
    margin-bottom: 0;
  }

  &[data-size='S'] {
    & + & {
      border-top: solid 1px ${e=>e.theme.colors.neutral200};
    }
  }

  &[data-state='open'] {
    box-shadow: 0 0 0 1px ${e=>e.theme.colors.primary600};
  }

  &:not([data-disabled]):hover {
    box-shadow: 0 0 0 1px ${e=>e.theme.colors.primary600};
  }

  /* This applies our desired focus effect correctly. */
  &:focus-within {
    position: relative;
    z-index: 1;
    box-shadow: 0 0 0 1px ${e=>e.theme.colors.primary600};
  }

  @media (prefers-reduced-motion: no-preference) {
    transition: box-shadow ${e=>e.theme.motion.timings[120]}
      ${e=>e.theme.motion.easings.easeOutQuad};
  }
`;i.forwardRef(({caretPosition:e="left",description:t,icon:n,iconProps:r,children:a,...s},c)=>{const{size:l}=gn("Trigger");return o.jsxs(qo,{$caretPosition:e,$size:l,ref:c,...s,children:[e==="left"?o.jsx(lt,{$size:l,children:o.jsx(De,{width:l==="S"?"1.2rem":"1.6rem",height:l==="S"?"1.2rem":"1.6rem"})}):null,o.jsxs(R,{tag:"span",gap:2,overflow:"hidden",children:[n&&l==="S"?o.jsx(Ko,{children:o.jsx(n,{...r})}):null,o.jsxs(R,{alignItems:"flex-start",direction:"column",tag:"span",ref:c,overflow:"hidden",children:[o.jsx(M,{fontWeight:l==="S"?"bold":void 0,ellipsis:!0,variant:l==="M"?"delta":void 0,textAlign:"left",width:"100%",children:a}),t&&l==="M"?o.jsx(M,{textAlign:"left",children:t}):null]})]}),e==="right"?o.jsx(lt,{$size:l,children:o.jsx(De,{width:l==="S"?"1.2rem":"1.6rem",height:l==="S"?"1.2rem":"1.6rem"})}):null]})});const Ko=p(T)`
  color: ${e=>e.theme.colors.neutral500};
  display: flex;

  @media (prefers-reduced-motion: no-preference) {
    transition: ${e=>e.theme.transitions.color};
  }
`,lt=p(R).attrs(e=>({...e,tag:"span"}))`
  background-color: ${e=>e.theme.colors.neutral200};
  width: ${e=>e.$size==="S"?"2.4rem":"3.2rem"};
  height: ${e=>e.$size==="S"?"2.4rem":"3.2rem"};
  flex: ${e=>e.$size==="S"?"0 0 2.4rem":"0 0 3.2rem"};
  border-radius: 50%;
  justify-content: center;

  @media (prefers-reduced-motion: no-preference) {
    transition:
      transform ${e=>e.theme.motion.timings[200]} ${e=>e.theme.motion.easings.authenticMotion},
      ${e=>e.theme.transitions.backgroundColor};
  }
`,qo=p(qr)`
  display: flex;
  align-items: center;
  justify-content: ${e=>e.$caretPosition==="left"?"flex-start":"space-between"};
  width: 100%;
  gap: ${e=>e.theme.spaces[4]};
  padding-inline: ${e=>e.$size==="S"?e.theme.spaces[4]:e.theme.spaces[6]};
  padding-block: ${e=>e.$size==="S"?e.theme.spaces[3]:e.theme.spaces[6]};
  cursor: pointer;
  color: ${e=>e.theme.colors.neutral800};
  overflow: hidden;

  &[data-disabled] {
    cursor: default;
    color: ${e=>e.theme.colors.neutral600};
  }

  &[data-state='open'] > ${lt} {
    transform: rotate(180deg);
  }

  /* we remove the default focus because the entire item should have the focus style and the default would be hidden. */
  &:focus-visible {
    outline: none;
  }

  @media (prefers-reduced-motion: no-preference) {
    transition: ${e=>e.theme.transitions.color};
  }
`;i.forwardRef((e,t)=>{const{size:n}=gn("Trigger");return o.jsx(Go,{$size:n,...e,ref:t})});const Go=p(R).attrs(e=>({...e,tag:"span"}))`
  padding-inline: ${e=>e.$size==="S"?e.theme.spaces[2]:e.theme.spaces[6]};
  padding-block: ${e=>e.$size==="S"?e.theme.spaces[2]:e.theme.spaces[6]};

  // Remove default IconButton styles so there are no backgrounds or borders.
  & > button {
    border: none;
    background: none;
    color: ${e=>e.theme.colors.neutral600};

    @media (prefers-reduced-motion: no-preference) {
      transition: ${e=>e.theme.transitions.color};
    }
  }
`;i.forwardRef(({variant:e="primary",...t},n)=>o.jsx(Fs,{$variant:e,ref:n,...t}));const Fs=p(Gr)`
  display: flex;
  align-items: center;
  background-color: ${e=>e.$variant==="primary"?e.theme.colors.neutral0:e.theme.colors.neutral100};

  &[data-disabled] {
    background-color: ${e=>e.theme.colors.neutral150};
  }

  &:not([data-disabled]) {
    &:hover,
    &[data-state='open'] {
      background-color: ${e=>e.theme.colors.primary100};

      & > ${qo} {
        color: ${e=>e.theme.colors.primary600};

        & ${Ko} {
          color: ${e=>e.theme.colors.primary600};
        }

        & ${lt} {
          background-color: ${e=>e.theme.colors.primary200};
        }
      }

      & > ${Go} > button {
        color: ${e=>e.theme.colors.primary600};
      }
    }
  }

  @media (prefers-reduced-motion: no-preference) {
    transition: ${e=>e.theme.transitions.backgroundColor};
  }
`;i.forwardRef((e,t)=>o.jsx(Hs,{ref:t,...e}));const Bs=ie`
  from {
    height: 0;
  }
  to {
    height: var(--radix-accordion-content-height);
  }
`,Ws=ie`
  from {
    height: var(--radix-accordion-content-height);
  }
  to {
    height: 0;
  }
`,Hs=p(Yr)`
  overflow: hidden;

  @media (prefers-reduced-motion: no-preference) {
    &[data-state='open'] {
      animation: ${Bs} ${e=>e.theme.motion.timings[320]}
        ${e=>e.theme.motion.easings.authenticMotion};
    }

    &[data-state='closed'] {
      animation: ${Ws} ${e=>e.theme.motion.timings[320]}
        ${e=>e.theme.motion.easings.authenticMotion};
    }
  }
`,ht=D`
  position: relative;
  outline: none;

  &:after {
    transition-property: all;
    transition-duration: 0.2s;
    border-radius: 8px;
    content: '';
    position: absolute;
    top: -4px;
    bottom: -4px;
    left: -4px;
    right: -4px;
    border: 2px solid transparent;
  }

  &:focus-visible {
    outline: none;

    &:after {
      border-radius: 8px;
      content: '';
      position: absolute;
      top: -5px;
      bottom: -5px;
      left: -5px;
      right: -5px;
      border: 2px solid ${e=>e.theme.colors.primary600};
    }
  }
`,We=({tag:e,...t})=>{const n=e||"span";return o.jsx(Us,{...t,as:n})},Us=p.span`
  border: 0;
  clip: rect(0 0 0 0);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  width: 1px;
`,Ye=({children:e,label:t})=>{const n=i.Children.only(e);return o.jsxs(o.Fragment,{children:[i.cloneElement(n,{"aria-hidden":"true",focusable:"false"}),o.jsx(We,{children:t})]})};Ye.displayName="AccessibleIcon";const Nt=({theme:e,$variant:t})=>t==="danger"?e.colors.danger700:t==="success"?e.colors.success700:t==="warning"?e.colors.warning700:e.colors.primary700;p(T)`
  ${ht};
`;p(R)`
  svg {
    height: 100%;
    width: 100%;

    path {
      fill: ${Nt};
    }
  }
`;p(T)`
  & a > span {
    color: ${Nt};
  }

  svg path {
    fill: ${Nt};
  }
`;function ye({prop:e,defaultProp:t,onChange:n=()=>{}}){const[r,a]=Yo({defaultProp:t,onChange:n}),s=e!==void 0,c=s?e:r,l=ho(n),d=i.useCallback(h=>{if(s){const m=typeof h=="function"?h(e):h;m!==e&&l(m)}else a(h)},[s,e,a,l]);return[c,d]}function Yo({defaultProp:e,onChange:t}){const n=i.useState(e),[r]=n,a=i.useRef(r),s=ho(t);return i.useEffect(()=>{a.current!==r&&(s(r),a.current=r)},[r,a,s]),n}const An={easeInSine:"cubic-bezier(0.47, 0, 0.745, 0.715)",easeOutSine:"cubic-bezier(0.39, 0.575, 0.565, 1)",easeInOutSine:"cubic-bezier(0.39, 0.575, 0.565, 1)",easeInQuad:"cubic-bezier(0.55, 0.085, 0.68, 0.53)",easeOutQuad:"cubic-bezier(0.25, 0.46, 0.45, 0.94)",easeInOutQuad:"cubic-bezier(0.25, 0.46, 0.45, 0.94)",easeInCubic:"cubic-bezier(0.55, 0.055, 0.675, 0.19)",easeOutCubic:"cubic-bezier(0.215, 0.61, 0.355, 1)",easeInOutCubic:"cubic-bezier(0.215, 0.61, 0.355, 1)",easeInQuart:"cubic-bezier(0.895, 0.03, 0.685, 0.22)",easeOutQuart:"cubic-bezier(0.165, 0.84, 0.44, 1)",easeInOutQuart:"cubic-bezier(0.165, 0.84, 0.44, 1)",easeInQuint:"cubic-bezier(0.755, 0.05, 0.855, 0.06)",easeOutQuint:"cubic-bezier(0.23, 1, 0.32, 1)",easeInOutQuint:"cubic-bezier(0.23, 1, 0.32, 1)",easeInExpo:"cubic-bezier(0.95, 0.05, 0.795, 0.035)",easeOutExpo:"cubic-bezier(0.19, 1, 0.22, 1)",easeInOutExpo:"cubic-bezier(0.19, 1, 0.22, 1)",easeInCirc:"cubic-bezier(0.6, 0.04, 0.98, 0.335)",easeOutCirc:"cubic-bezier(0.075, 0.82, 0.165, 1)",easeInOutCirc:"cubic-bezier(0.075, 0.82, 0.165, 1)",easeInBack:"cubic-bezier(0.6, -0.28, 0.735, 0.045)",easeOutBack:"cubic-bezier(0.175, 0.885, 0.32, 1.275)",easeInOutBack:"cubic-bezier(0.68, -0.55, 0.265, 1.55)",easeInOutFast:"cubic-bezier(1,0,0,1)",authenticMotion:"cubic-bezier(.4,0,.2,1)"},Pn={320:"320ms",200:"200ms",120:"120ms"};`${Pn[120]}${An.easeOutQuad}`,`${Pn[120]}${An.easeOutQuad}`;const te={overlayFadeIn:ie`
    from {
      opacity: 0;
    }
    to {
      opacity: 0.2;
    }
  `,modalPopIn:ie`
    from {
      transform:translate(-50%, -50%)  scale(0.8);
      opacity: 0;
    }
    to {
      transform: translate(-50%, -50%) scale(1);
      opacity: 1;
    }
  `,modalPopOut:ie`
    from {
      transform: translate(-50%, -50%) scale(1);
      opacity: 1;
    }
    to {
      transform:translate(-50%, -50%)  scale(0.8);
      opacity: 0;
    }
  `,popIn:ie`
    from {
      transform: scale(0.8);
      opacity: 0;
    }
    to {
      transform: scale(1);
      opacity: 1;
    }
  `,popOut:ie`
    from {
      transform: scale(1);
      opacity: 1;
    }
    to {
      transform: scale(0.8);
      opacity: 0;
    }
  `,slideDownIn:ie`
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  `,slideDownOut:ie`
    from {
      opacity: 1;
      transform: translateY(0);
    }
    to {
      opacity: 0;
      transform: translateY(-10px);
    }
  `,slideUpIn:ie`
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  `,slideUpOut:ie`
    from {
      opacity: 1;
      transform: translateY(0);
    }
    to {
      opacity: 0;
      transform: translateY(10px);
    }
  `,fadeIn:ie`
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  `,fadeOut:ie`
    from {
      opacity: 1;
    }
    to {
      opacity: 0;
    }
  `},Qe=32,Vn=2;i.forwardRef(({onLoadingStatusChange:e,delayMs:t=600,src:n,alt:r,fallback:a,preview:s=!1,...c},l)=>{const[d,h]=ye({onChange:e}),[u,m]=i.useState(!1),f=s&&d==="loaded",g=b=>{f&&m(b)};return o.jsxs(to,{onOpenChange:g,children:[o.jsx(no,{asChild:!0,children:o.jsxs(Ot,{ref:l,...c,children:[f?o.jsx(Ks,{width:"100%",height:"100%",position:"absolute",background:"neutral0",zIndex:"overlay",style:{opacity:u?.4:0}}):null,o.jsx(qs,{src:n,alt:r,onLoadingStatusChange:h}),o.jsx(Qr,{delayMs:t,children:o.jsx(M,{fontWeight:"bold",textTransform:"uppercase",children:a})})]})}),f?o.jsx(oo,{children:o.jsx(Gs,{side:"top",sideOffset:4,children:o.jsx(Ys,{src:n,alt:r})})}):null]})});const Qo=D`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  vertical-align: middle;
  overflow: hidden;
  user-select: none;
  overflow: hidden;
  border-radius: 50%;
`,Zo=D`
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: inherit;
`,Ot=p(Zr)`
  position: relative;
  z-index: 0;
  ${Qo}
  width: ${Qe/10}rem;
  height: ${Qe/10}rem;
  /* TODO: we should get the user email & hash it to turn it into a hex-value so different emails can consistently get a different background */
  background-color: ${e=>e.theme.colors.primary600};
  color: ${e=>e.theme.colors.neutral0};
`,Ks=p(T)`
  @media (prefers-reduced-motion: no-preference) {
    transition: opacity ${e=>e.theme.motion.timings[200]}
      ${e=>e.theme.motion.easings.authenticMotion};
  }
`,qs=p(Xr)`
  ${Zo}
`,Gs=p(ro)`
  ${Qo}
  width: ${Qe*Vn/10}rem;
  height: ${Qe*Vn/10}rem;

  @media (prefers-reduced-motion: no-preference) {
    animation: ${te.fadeIn} ${e=>e.theme.motion.timings[200]}
      ${e=>e.theme.motion.easings.authenticMotion};
  }
`,Ys=p.img`
  ${Zo}
`;i.forwardRef((e,t)=>o.jsx(Qs,{...e,ref:t,tag:"div"}));const Qs=p(R)`
  & > ${Ot} + ${Ot} {
    margin-left: -${Qe/10/2}rem;
  }
`,Zs=({active:e=!1,size:t="M",textColor:n="neutral600",backgroundColor:r="neutral150",children:a,minWidth:s=5,...c})=>{const l=t==="S"?1:2;return o.jsx(Xs,{inline:!0,alignItems:"center",justifyContent:"center",minWidth:s,paddingLeft:l,paddingRight:l,background:e?"primary200":r,$size:t,...c,children:o.jsx(M,{variant:"sigma",textColor:e?"primary600":n,lineHeight:"1rem",children:a})})},Xs=p(R)`
  border-radius: ${({theme:e,$size:t})=>t==="S"?"2px":e.borderRadius};
  ${({$size:e,theme:t})=>e==="S"?D`
        padding-block: 0.3rem;
        padding-inline ${t.spaces[1]}
      `:D`
      padding-block: 0.7rem;
      padding-inline ${t.spaces[2]}
    `};
`,tt=de(({href:e,disabled:t=!1,isExternal:n=!1,...r},a)=>o.jsx(Js,{tag:"a",ref:a,target:n?"_blank":void 0,rel:n?"noreferrer noopener":void 0,href:e,tabIndex:t?-1:void 0,"aria-disabled":t,pointerEvents:t?"none":void 0,cursor:t?void 0:"pointer",...r})),Js=p(T)`
  text-decoration: none;

  &:visited {
    color: inherit;
  }
`,Xo=()=>o.jsx(T,{"aria-hidden":!0,paddingLeft:1,paddingRight:1,children:o.jsx(M,{variant:"pi",textColor:"neutral500",children:"/"})});Xo.displayName="Divider";const el=p(R)`
  // CrumbLinks do have padding-x, because they need to have a
  // interaction effect, which mis-aligns the breadcrumbs on the left.
  // This normalizes the behavior by moving the first item to left by
  // the same amount it has inner padding
  & > *:first-child {
    margin-left: ${({theme:e})=>`calc(-1*${e.spaces[2]})`};
  }
`,tl=i.forwardRef(({label:e,children:t,...n},r)=>{const a=i.Children.toArray(t);return o.jsx(T,{"aria-label":e,tag:"nav",...n,ref:r,children:o.jsx(el,{tag:"ol",children:i.Children.map(a,(s,c)=>{const l=a.length>1&&c+1<a.length;return o.jsxs(R,{inline:!0,tag:"li",children:[s,l&&o.jsx(Xo,{})]})})})})});tl.displayName="Breadcrumbs";const nl=i.forwardRef(({children:e,isCurrent:t=!1,...n},r)=>o.jsx(T,{paddingLeft:2,paddingRight:2,paddingTop:1,paddingBottom:1,ref:r,children:o.jsx(M,{variant:"pi",textColor:"neutral800",fontWeight:t?"bold":"regular","aria-current":t,...n,children:e})}));nl.displayName="Crumb";const ol=p(tt)`
  border-radius: ${({theme:e})=>e.borderRadius};
  color: ${({theme:e})=>e.colors.neutral600};
  font-size: ${({theme:e})=>e.fontSizes[1]};
  line-height: ${({theme:e})=>e.lineHeights[4]};
  padding: ${({theme:e})=>`${e.spaces[1]} ${e.spaces[2]}`};
  text-decoration: none;

  :hover,
  :focus {
    background-color: ${({theme:e})=>e.colors.neutral200};
    color: ${({theme:e})=>e.colors.neutral700};
  }
`,rl=i.forwardRef(({children:e,...t},n)=>o.jsx(ol,{ref:n,...t,children:e}));rl.displayName="CrumbLink";const Le=e=>e.replaceAll(":","");function al(e,t){typeof e=="function"?e(t):e!=null&&(e.current=t)}function Jo(...e){return t=>e.forEach(n=>al(n,t))}function fe(...e){return i.useCallback(Jo(...e),e)}const il=()=>typeof window>"u"||!window.navigator||/ServerSideRendering|^Deno\//.test(window.navigator.userAgent),ze=il()?i.useEffect:i.useLayoutEffect,sl=hi.useId||(()=>{});let ll=0;const $e=e=>{const[t,n]=i.useState(sl());return ze(()=>{e||n(r=>r??String(ll++))},[e]),e?.toString()??(t||"")},nt=(e,t,{selectorToWatch:n,skipWhen:r=!1})=>{const a=Qt(t);i.useEffect(()=>{if(r||!e.current)return;const s={root:e.current,rootMargin:"0px"},c=h=>{h.forEach(u=>{u.isIntersecting&&e.current&&e.current.scrollHeight>e.current.clientHeight&&a(u)})},l=new IntersectionObserver(c,s),d=e.current.querySelector(n);return d&&l.observe(d),()=>{l.disconnect()}},[r,a,n,e])},bn="success-light",xn="danger-light",pt="default",ot="tertiary",rt="secondary",er="danger",tr="success",mt="ghost",$n=[bn,xn],cl=[pt,ot,rt,er,tr,mt,...$n],dl=["XS","S","M","L"],ge=e=>e===bn||e===xn?`${e.substring(0,e.lastIndexOf("-"))}`:e===ot?"neutral":e===pt||e===rt||cl.every(t=>t!==e)?"primary":`${e}`,nr=({theme:e})=>D`
    border: 1px solid ${e.colors.neutral200};
    background: ${e.colors.neutral150};
    color: ${e.colors.neutral600};
    cursor: default;
  `,or=({theme:e,$variant:t})=>[...$n,rt].includes(t)?D`
      background-color: ${e.colors.neutral0};
    `:t===ot?D`
      background-color: ${e.colors.neutral100};
    `:t===mt?D`
      background-color: ${e.colors.neutral100};
    `:t===pt?D`
      border: 1px solid ${e.colors.buttonPrimary500};
      background: ${e.colors.buttonPrimary500};
    `:D`
    border: 1px solid ${e.colors[`${ge(t)}500`]};
    background: ${e.colors[`${ge(t)}500`]};
  `,rr=({theme:e,$variant:t})=>[...$n,rt].includes(t)?D`
      background-color: ${e.colors.neutral0};
      border: 1px solid ${e.colors[`${ge(t)}600`]};
      color: ${e.colors[`${ge(t)}600`]};
    `:t===ot||t===mt?D`
      background-color: ${e.colors.neutral150};
    `:D`
    border: 1px solid ${e.colors[`${ge(t)}600`]};
    background: ${e.colors[`${ge(t)}600`]};
  `,ar=({theme:e,$variant:t})=>{switch(t){case xn:case bn:case rt:return D`
        border: 1px solid ${e.colors[`${ge(t)}200`]};
        background: ${e.colors[`${ge(t)}100`]};
        color: ${e.colors[`${ge(t)}700`]};
      `;case ot:return D`
        border: 1px solid ${e.colors.neutral200};
        background: ${e.colors.neutral0};
        color: ${e.colors.neutral800};
      `;case mt:return D`
        border: 1px solid transparent;
        background: transparent;
        color: ${e.colors.neutral800};

        svg {
          fill: ${e.colors.neutral500};
        }
      `;case tr:case er:return D`
        border: 1px solid ${e.colors[`${ge(t)}600`]};
        background: ${e.colors[`${ge(t)}600`]};
        color: ${e.colors.neutral0};
      `;default:return D`
        border: 1px solid ${e.colors.buttonPrimary600};
        background: ${e.colors.buttonPrimary600};
        color: ${e.colors.buttonNeutral0};
      `}},Mt=de(({variant:e=pt,startIcon:t,endIcon:n,disabled:r=!1,children:a,onClick:s,size:c=dl[1],loading:l=!1,fullWidth:d=!1,...h},u)=>{const m=r||l,f=g=>{!m&&s&&s(g)};return o.jsxs(hl,{ref:u,"aria-disabled":m,disabled:m,$size:c,$variant:e,tag:"button",onClick:f,hasRadius:!0,gap:2,inline:!0,alignItems:"center",justifyContent:"center",width:d?"100%":void 0,paddingLeft:4,paddingRight:4,cursor:"pointer",...h,children:[(t||l)&&o.jsx(R,{tag:"span","aria-hidden":!0,children:l?o.jsx(fl,{}):t}),o.jsx(M,{variant:c==="S"?"pi":void 0,fontWeight:"bold",children:a}),n&&o.jsx(R,{tag:"span","aria-hidden":!0,children:n})]})}),ul=ie`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(359deg);
  }
`,fl=p(ao)`
  animation: ${ul} 2s infinite linear;
  will-change: transform;
`,hl=p(R)`
  height: ${({theme:e,$size:t})=>e.sizes.button[t]};
  text-decoration: none;
  ${ar}

  &:hover {
    ${or}
  }

  &:active {
    ${rr}
  }

  &[aria-disabled='true'] {
    ${nr}
  }

  @media (prefers-reduced-motion: no-preference) {
    transition:
      ${e=>e.theme.transitions.backgroundColor},
      ${e=>e.theme.transitions.color},
      border-color ${e=>e.theme.motion.timings[200]} ${e=>e.theme.motion.easings.easeOutQuad};
  }
`,ir=i.forwardRef(({children:e,description:t,label:n,defaultOpen:r,open:a,onOpenChange:s,delayDuration:c=500,disableHoverableContent:l,...d},h)=>!n&&!t?e:o.jsxs(to,{defaultOpen:r,open:a,onOpenChange:s,delayDuration:c,disableHoverableContent:l,children:[o.jsx(no,{asChild:!0,children:e}),o.jsx(oo,{children:o.jsx(pl,{ref:h,sideOffset:8,...d,children:o.jsx(M,{variant:"pi",fontWeight:"bold",children:n||t})})})]})),pl=p(ro)`
  background-color: ${e=>e.theme.colors.neutral900};
  color: ${e=>e.theme.colors.neutral0};
  padding-inline: ${e=>e.theme.spaces[2]};
  padding-block: ${e=>e.theme.spaces[2]};
  border-radius: ${e=>e.theme.borderRadius};
  z-index: ${e=>e.theme.zIndices.tooltip};
  will-change: opacity;
  transform-origin: var(--radix-tooltip-content-transform-origin);

  @media (prefers-reduced-motion: no-preference) {
    animation: ${te.fadeIn} ${e=>e.theme.motion.timings[200]}
      ${e=>e.theme.motion.easings.authenticMotion};
  }
`,Pe=de(({label:e,background:t,children:n,disabled:r=!1,onClick:a,size:s="S",variant:c="tertiary",withTooltip:l=!0,...d},h)=>{const u=f=>{!r&&a&&a(f)},m=o.jsx(Ge,{"aria-disabled":r,background:r?"neutral150":t,tag:"button",display:"inline-flex",justifyContent:"center",hasRadius:!0,cursor:"pointer",...d,ref:h,$size:s,onClick:u,$variant:c,children:o.jsx(Ye,{label:e,children:n})});return l?o.jsx(ir,{label:e,children:m}):m}),Ge=p(R)`
  text-decoration: none;

  ${e=>{switch(e.$size){case"XS":return D`
          padding-block: 0.2rem;
          padding-inline: 0.2rem;
        `;case"S":return D`
          padding-block: 0.7rem;
          padding-inline: 0.7rem;
        `;case"M":return D`
          padding-block: 0.9rem;
          padding-inline: 0.9rem;
        `;case"L":return D`
          padding-block: 1.1rem;
          padding-inline: 1.1rem;
        `}}}
  ${ar}
  ${e=>e.$variant==="tertiary"?D`
          color: ${e.theme.colors.neutral500};
        `:""}

  &:hover {
    ${or}
    ${e=>e.$variant==="tertiary"?D`
            color: ${e.theme.colors.neutral600};
          `:""}
  }

  &:active {
    ${rr}
  }

  &[aria-disabled='true'] {
    ${nr}
  }

  @media (prefers-reduced-motion: no-preference) {
    transition:
      ${e=>e.theme.transitions.backgroundColor},
      ${e=>e.theme.transitions.color},
      border-color ${e=>e.theme.motion.timings[200]} ${e=>e.theme.motion.easings.easeOutQuad};
  }
`;p(R)`
  & ${Ge}:first-child {
    border-radius: ${({theme:e})=>`${e.borderRadius} 0 0 ${e.borderRadius}`};
  }

  & ${Ge}:last-child {
    border-radius: ${({theme:e})=>`0 ${e.borderRadius} ${e.borderRadius} 0`};
  }

  & ${Ge} {
    border-radius: 0;

    & + ${Ge} {
      border-left: none;
    }
  }
`;const ml=de(({children:e,href:t,disabled:n=!1,startIcon:r,endIcon:a,isExternal:s=!1,...c},l)=>o.jsxs(gl,{ref:l,href:t,disabled:n,isExternal:s,...c,children:[r,o.jsx(M,{textColor:n?"neutral600":"primary600",children:e}),a,t&&!a&&s&&o.jsx(Jr,{})]})),gl=p(tt)`
  display: inline-flex;
  align-items: center;
  text-decoration: none;
  gap: ${({theme:e})=>e.spaces[2]};
  pointer-events: ${({disabled:e})=>e?"none":void 0};

  svg {
    font-size: 1rem;

    path {
      fill: ${({disabled:e,theme:t})=>e?t.colors.neutral600:t.colors.primary600};
    }
  }

  &:hover {
    & > span {
      color: ${({theme:e})=>e.colors.primary500};
    }

    svg path {
      fill: ${({theme:e})=>e.colors.primary500};
    }
  }

  &:active {
    color: ${({theme:e})=>e.colors.primary700};
  }

  ${ht};
`,bl=e=>{switch(e){case"danger":return"danger100";default:return"primary100"}},xl=pi,$l=i.forwardRef(({label:e,endIcon:t=o.jsx(De,{width:"1.2rem",height:"1.2rem","aria-hidden":!0}),tag:n=Mt,icon:r,...a},s)=>{const c={...a,ref:s,type:"button"};return o.jsx(ea,{asChild:!0,disabled:c.disabled,children:n===Pe?o.jsx(Pe,{label:e,variant:"tertiary",...c,children:r}):o.jsx(Mt,{endIcon:t,variant:"ghost",...c})})}),wl=i.forwardRef(({children:e,intersectionId:t,onCloseAutoFocus:n,popoverPlacement:r="bottom-start",...a},s)=>{const[c,l]=r.split("-");return o.jsx(io,{children:o.jsx(yl,{align:l,side:c,loop:!0,onCloseAutoFocus:n,asChild:!0,children:o.jsxs(sr,{ref:s,direction:"column",borderColor:"neutral150",hasRadius:!0,background:"neutral0",shadow:"filterShadow",maxHeight:"15rem",padding:1,marginTop:1,marginBottom:1,alignItems:"flex-start",position:"relative",overflow:"auto",...a,children:[e,o.jsx(T,{id:t,width:"100%",height:"1px"})]})})})}),sr=p(R)`
  scrollbar-width: none;
  -ms-overflow-style: none;
  -webkit-overflow-scrolling: touch;
  z-index: ${e=>e.theme.zIndices.popover};

  &::-webkit-scrollbar {
    display: none;
  }
`,yl=p(ta)`
  @media (prefers-reduced-motion: no-preference) {
    animation-duration: ${e=>e.theme.motion.timings[200]};

    &[data-state='open'] {
      animation-timing-function: ${e=>e.theme.motion.easings.authenticMotion};

      &[data-side='top'] {
        animation-name: ${te.slideUpIn};
      }

      &[data-side='bottom'] {
        animation-name: ${te.slideDownIn};
      }
    }
  }
`,lr=({theme:e,$variant:t})=>D`
  text-align: left;
  width: 100%;
  border-radius: ${e.borderRadius};
  padding: ${e.spaces[2]} ${e.spaces[4]};

  &[aria-disabled='true'] {
    cursor: not-allowed;
  }

  &[data-highlighted] {
    background-color: ${e.colors[bl(t)]};
  }

  &:focus-visible {
    outline: none;

    &:after {
      content: none;
    }
  }
`,Cl=p(R)`
  ${({theme:e,$variant:t})=>lr({theme:e,$variant:t})}
`;p(ml)`
  /* We include this here again because typically when people use OptionLink they provide an as prop which cancels the Box props */
  color: ${({theme:e,color:t})=>it(e.colors,t,void 0)};
  text-decoration: none;

  &:hover {
    color: unset;
  }

  /* TODO: do we need this? */
  svg > path,
  &:focus-visible svg > path {
    fill: currentColor;
  }

  ${({theme:e,$variant:t})=>lr({theme:e,$variant:t})}
`;const vl=p(T)`
  /* Negative horizontal margin to compensate Menu.Content's padding */
  margin: ${({theme:e})=>e.spaces[1]} -${({theme:e})=>e.spaces[1]};
  width: calc(100% + ${({theme:e})=>e.spaces[2]});
  /* Hide separator if there's nothing above in the menu */
  &:first-child {
    display: none;
  }
`;i.forwardRef((e,t)=>o.jsx(na,{...e,asChild:!0,children:o.jsx(vl,{height:"1px",shrink:0,background:"neutral150",ref:t})}));i.forwardRef((e,t)=>o.jsx(oa,{asChild:!0,children:o.jsx(Sl,{ref:t,variant:"sigma",textColor:"neutral600",...e})}));const Sl=p(M)`
  padding: ${({theme:e})=>e.spaces[2]} ${({theme:e})=>e.spaces[4]};
`;i.forwardRef(({disabled:e=!1,...t},n)=>o.jsx(ra,{asChild:!0,disabled:e,children:o.jsxs(jl,{ref:n,color:"neutral800",tag:"button",type:"button",background:"transparent",borderStyle:"none",gap:5,...t,children:[o.jsx(M,{children:t.children}),o.jsx(Wt,{fill:"neutral500",height:"1.2rem",width:"1.2rem"})]})}));const jl=p(Cl)`
  &[data-state='open'] {
    background-color: ${({theme:e})=>e.colors.primary100};
  }
`;i.forwardRef((e,t)=>o.jsx(io,{children:o.jsx(aa,{sideOffset:8,asChild:!0,children:o.jsx(sr,{ref:t,direction:"column",borderStyle:"solid",borderWidth:"1px",borderColor:"neutral150",hasRadius:!0,background:"neutral0",shadow:"filterShadow",maxHeight:"15rem",padding:1,alignItems:"flex-start",overflow:"auto",...e})})}));const Il=xl,Rl=$l,Tl=wl,kl=i.forwardRef(({children:e,onOpen:t,onClose:n,popoverPlacement:r,onReachEnd:a,...s},c)=>{const l=i.useRef(null),d=fe(c,l),h=i.useRef(null),[u,m]=i.useState(!1),f=y=>{a&&a(y)},g=y=>{y&&typeof t=="function"?t():!y&&typeof n=="function"&&n(),m(y)},b=$e(),x=`intersection-${Le(b)}`;return nt(h,f,{selectorToWatch:`#${x}`,skipWhen:!u}),o.jsxs(Il,{onOpenChange:g,children:[o.jsx(Rl,{ref:d,...s,children:s.label}),o.jsx(Tl,{ref:h,intersectionId:x,popoverPlacement:r,children:e})]})}),El=p(kl)`
  padding: ${({theme:e})=>`${e.spaces[1]} ${e.spaces[2]}`};
  height: unset;

  :hover,
  :focus {
    background-color: ${({theme:e})=>e.colors.neutral200};
  }
`,Dl=i.forwardRef(({children:e,...t},n)=>o.jsx(El,{ref:n,endIcon:null,size:"S",...t,children:e}));Dl.displayName="CrumbSimpleMenu";const cr=i.createContext({id:""}),Al=()=>i.useContext(cr);i.forwardRef(({id:e,...t},n)=>{const r=$e(e),a=i.useMemo(()=>({id:r}),[r]);return o.jsx(cr.Provider,{value:a,children:o.jsx(T,{ref:n,id:e,tabIndex:0,hasRadius:!0,background:"neutral0",borderStyle:"solid",borderWidth:"1px",borderColor:"neutral150",shadow:"tableShadow",tag:"article","aria-labelledby":`${r}-title`,...t})})});const Pl=i.forwardRef(({position:e,...t},n)=>o.jsx(Vl,{ref:n,$position:e,...t,direction:"row",gap:2})),Vl=p(R)`
  position: absolute;
  top: ${({theme:e})=>e.spaces[3]};
  right: ${({$position:e,theme:t})=>{if(e==="end")return t.spaces[3]}};
  left: ${({$position:e,theme:t})=>{if(e==="start")return t.spaces[3]}};
`;p.img`
  // inline flows is based on typography and displays an extra white space below the image
  // switch to block is required in order to make the img stick the bottom of the container
  // addition infos: https://stackoverflow.com/questions/5804256/image-inside-div-has-extra-space-below-the-image
  margin: 0;
  padding: 0;
  max-height: 100%;
  max-width: 100%;
  object-fit: contain;
`;p.div`
  display: flex;
  justify-content: center;
  height: ${({$size:e})=>e==="S"?"8.8rem":"16.4rem"};
  width: 100%;
  background: repeating-conic-gradient(${({theme:e})=>e.colors.neutral100} 0% 25%, transparent 0% 50%) 50% / 20px
    20px;
  border-top-left-radius: ${({theme:e})=>e.borderRadius};
  border-top-right-radius: ${({theme:e})=>e.borderRadius};
`;p.div`
  margin-left: auto;
  flex-shrink: 0;
`;p(Zs)`
  margin-left: ${({theme:e})=>e.spaces[1]};
`;const Nl=({fill:e,...t})=>{const{colors:n}=ci();return o.jsx(T,{tag:"svg",viewBox:"0 0 32 32",xmlns:"http://www.w3.org/2000/svg",fill:e?n[e]:void 0,...t,children:o.jsx("path",{d:"M29.0613 10.0613L13.0613 26.0613C12.9219 26.2011 12.7563 26.3121 12.574 26.3878C12.3917 26.4635 12.1962 26.5024 11.9988 26.5024C11.8013 26.5024 11.6059 26.4635 11.4235 26.3878C11.2412 26.3121 11.0756 26.2011 10.9363 26.0613L3.93626 19.0613C3.79673 18.9217 3.68605 18.7561 3.61053 18.5738C3.53502 18.3915 3.49615 18.1961 3.49615 17.9988C3.49615 17.8014 3.53502 17.606 3.61053 17.4237C3.68605 17.2414 3.79673 17.0758 3.93626 16.9363C4.07579 16.7967 4.24143 16.686 4.42374 16.6105C4.60604 16.535 4.80143 16.4962 4.99876 16.4962C5.19608 16.4962 5.39147 16.535 5.57378 16.6105C5.75608 16.686 5.92173 16.7967 6.06126 16.9363L12 22.875L26.9388 7.93876C27.2205 7.65697 27.6027 7.49866 28.0013 7.49866C28.3998 7.49866 28.782 7.65697 29.0638 7.93876C29.3455 8.22055 29.5039 8.60274 29.5039 9.00126C29.5039 9.39977 29.3455 9.78197 29.0638 10.0638L29.0613 10.0613Z"})})},Nn=i.forwardRef(({defaultChecked:e,checked:t,onCheckedChange:n,...r},a)=>{const s=i.useRef(null),[c,l]=ye({defaultProp:e,prop:t,onChange:n}),d=fe(s,a);return o.jsx(Ol,{ref:d,checked:c,onCheckedChange:l,...r,children:o.jsxs(Ml,{forceMount:!0,children:[c===!0?o.jsx(Nl,{width:"1.6rem",fill:"neutral0"}):null,c==="indeterminate"?o.jsx(ia,{fill:"neutral0"}):null]})})}),Ol=p(sa)`
  background: ${e=>e.theme.colors.neutral0};
  width: 2rem;
  height: 2rem;
  border-radius: ${e=>e.theme.borderRadius};
  border: 1px solid ${e=>e.theme.colors.neutral300};
  position: relative;
  z-index: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  // this ensures the checkbox is always a square even in flex-containers.
  flex: 0 0 2rem;

  &[data-state='checked']:not([data-disabled]),
  &[data-state='indeterminate']:not([data-disabled]) {
    border: 1px solid ${e=>e.theme.colors.primary600};
    background-color: ${e=>e.theme.colors.primary600};
  }

  &[data-disabled] {
    background-color: ${e=>e.theme.colors.neutral200};
  }

  /* increase target size for touch devices https://www.w3.org/WAI/WCAG21/Understanding/target-size.html */
  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
    height: 100%;
    z-index: -1;
    min-width: 44px;
    min-height: 44px;
  }
`,Ml=p(la)`
  display: inline-flex;
  pointer-events: auto !important;
  width: 100%;
  height: 100%;
  cursor: pointer;
  justify-content: center;
  align-items: center;

  &[data-disabled] {
    cursor: not-allowed;
  }
`,wn=i.forwardRef(({children:e,...t},n)=>{const r=$e(t.id);return e?o.jsxs(R,{gap:2,children:[o.jsx(Nn,{id:r,...t}),o.jsx(M,{tag:"label",textColor:"neutral800",htmlFor:r,children:e})]}):o.jsx(Nn,{ref:n,...t})});i.forwardRef((e,t)=>{const{id:n}=Al();return o.jsx(Pl,{position:"start",children:o.jsx(wn,{"aria-labelledby":`${n}-title`,...e,ref:t})})});p(T)`
  word-break: break-all;
`;p(R)`
  border-bottom: 1px solid ${({theme:e})=>e.colors.neutral150};
`;const se={DOWN:"ArrowDown",UP:"ArrowUp",RIGHT:"ArrowRight",LEFT:"ArrowLeft",ESCAPE:"Escape",ENTER:"Enter",TAB:"Tab",END:"End",HOME:"Home",PAGE_UP:"PageUp",PAGE_DOWN:"PageDown"},Ll=p(T)`
  grid-template-columns: auto 1fr auto;
  grid-template-areas: 'startAction slides endAction';
`,zl=p(R)`
  grid-area: slides;
`,On=p(T)`
  grid-area: ${({$area:e})=>e};

  &:focus svg path,
  &:hover svg path {
    fill: ${({theme:e})=>e.colors.neutral900};
  }
`,_l=i.forwardRef(({actions:e,children:t,label:n,nextLabel:r,onNext:a,onPrevious:s,previousLabel:c,secondaryLabel:l,selectedSlide:d,...h},u)=>{const m=i.useRef(null),f=i.useRef(null),g=i.Children.map(t,(x,y)=>i.cloneElement(x,{selected:y===d})),b=x=>{switch(x.key){case se.RIGHT:{x.preventDefault(),f?.current&&f.current.focus(),a&&a();break}case se.LEFT:{x.preventDefault(),m?.current&&m.current.focus(),s&&s();break}}};return o.jsx(T,{ref:u,...h,onKeyDown:b,children:o.jsxs(T,{padding:2,borderColor:"neutral200",hasRadius:!0,background:"neutral100",children:[o.jsxs(Ll,{tag:"section","aria-roledescription":"carousel","aria-label":n,display:"grid",position:"relative",children:[g&&g.length>1&&o.jsxs(o.Fragment,{children:[o.jsx(On,{tag:"button",onClick:s,$area:"startAction",ref:m,type:"button",children:o.jsx(Ye,{label:c,children:o.jsx(so,{width:"1.6rem",height:"1.6rem",fill:"neutral600"})})}),o.jsx(On,{tag:"button",onClick:a,$area:"endAction",ref:f,type:"button",children:o.jsx(Ye,{label:r,children:o.jsx(Wt,{width:"1.6rem",height:"1.6rem",fill:"neutral600"})})})]}),o.jsx(zl,{"aria-live":"polite",paddingLeft:2,paddingRight:2,width:"100%",overflow:"hidden",children:g}),e]}),l&&o.jsx(T,{paddingTop:2,paddingLeft:4,paddingRight:4,children:o.jsx(ir,{label:l,children:o.jsx(R,{justifyContent:"center",children:o.jsx(M,{variant:"pi",textColor:"neutral600",ellipsis:!0,children:l})})})})]})})}),Te=(e="&")=>({theme:t,$hasError:n=!1})=>D`
    outline: none;
    box-shadow: none;
    transition-property: border-color, box-shadow, fill;
    transition-duration: 0.2s;

    ${e}:focus-within {
      border: 1px solid ${n?t.colors.danger600:t.colors.primary600};
      box-shadow: ${n?t.colors.danger600:t.colors.primary600} 0px 0px 0px 2px;
    }
  `,[Fl,he]=et("Field",{}),Ve=i.forwardRef(({children:e,name:t,error:n=!1,hint:r,id:a,required:s=!1,...c},l)=>{const d=$e(a),[h,u]=i.useState();return o.jsx(Fl,{name:t,id:d,error:n,hint:r,required:s,labelNode:h,setLabelNode:u,children:o.jsx(R,{direction:"column",alignItems:"stretch",gap:1,ref:l,...c,children:e})})}),yn=i.forwardRef(({children:e,action:t,...n},r)=>{const{id:a,required:s,setLabelNode:c}=he("Label"),l=fe(r,c);return e?o.jsxs(Bl,{ref:l,variant:"pi",textColor:"neutral800",fontWeight:"bold",...n,id:`${a}-label`,htmlFor:a,tag:"label",ellipsis:!0,children:[e,s&&o.jsx(M,{"aria-hidden":!0,lineHeight:"1em",textColor:"danger600",children:"*"}),t&&o.jsx(Wl,{marginLeft:1,children:t})]}):null}),Bl=p(M)`
  display: flex;
`,Wl=p(R)`
  line-height: 0;
  color: ${({theme:e})=>e.colors.neutral500};
`,gt=i.forwardRef(({endAction:e,startAction:t,disabled:n=!1,onChange:r,hasError:a,required:s,className:c,size:l="M",...d},h)=>{const{id:u,error:m,hint:f,name:g,required:b}=he("Input");let x;m?x=`${u}-error`:f&&(x=`${u}-hint`);const y=!!m,w=i.useRef(null),$=i.useRef(null),C=fe($,h),v=S=>{!n&&r&&r(S)};return i.useLayoutEffect(()=>{if(w.current&&$.current){const S=w.current.offsetWidth,I=$.current;if(I){const j=S+8+16;I.style.paddingRight=`${j}px`}}},[e]),o.jsxs(Kl,{gap:2,justifyContent:"space-between",$hasError:y||a,$disabled:n,$size:l,$hasLeftAction:!!t,$hasRightAction:!!e,className:c,children:[t,o.jsx(Hl,{id:u,name:g,ref:C,$size:l,"aria-describedby":x,"aria-invalid":y||a,"aria-disabled":n,disabled:n,"data-disabled":n?"":void 0,onChange:v,"aria-required":b||s,$hasLeftAction:!!t,$hasRightAction:!!e,...d}),e&&o.jsx(Ul,{ref:w,children:e})]})}),Hl=p.input`
  border: none;
  border-radius: ${({theme:e})=>e.borderRadius};
  cursor: ${e=>e["aria-disabled"]?"not-allowed":void 0};

  color: ${({theme:e})=>e.colors.neutral800};
  font-weight: 400;
  font-size: ${e=>e.theme.fontSizes[2]};
  line-height: 2.2rem;
  display: block;
  width: 100%;
  background: inherit;

  &::placeholder {
    color: ${({theme:e})=>e.colors.neutral600};
    opacity: 1;
  }

  &[aria-disabled='true'] {
    color: inherit;
  }

  //focus managed by InputWrapper
  &:focus {
    outline: none;
    box-shadow: none;
  }

  ${e=>{switch(e.$size){case"S":return D`
          padding-inline-start: ${e.$hasLeftAction?0:e.theme.spaces[4]};
          padding-inline-end: ${e.$hasRightAction?0:e.theme.spaces[4]};
          padding-block: ${e.theme.spaces[1]};
        `;default:return D`
          padding-inline-start: ${e.$hasLeftAction?0:e.theme.spaces[4]};
          padding-inline-end: ${e.$hasRightAction?0:e.theme.spaces[4]};
          padding-block: ${e.theme.spaces[2]};
        `}}}
`,Ul=p(R)`
  position: absolute;
  right: ${({theme:e})=>e.spaces[4]};
  top: 50%;
  transform: translateY(-50%);
`,Kl=p(R)`
  border: 1px solid ${({theme:e,$hasError:t})=>t?e.colors.danger600:e.colors.neutral200};
  border-radius: ${({theme:e})=>e.borderRadius};
  background: ${({theme:e})=>e.colors.neutral0};
  padding-inline-start: ${({$hasLeftAction:e,theme:t})=>e?t.spaces[4]:0};
  position: relative;

  ${Te()}
  ${({theme:e,$disabled:t})=>t?D`
          color: ${e.colors.neutral600};
          background: ${e.colors.neutral150};
        `:void 0};
`,dr=()=>{const{id:e,hint:t,error:n}=he("Hint");return!t||n?null:o.jsx(M,{variant:"pi",tag:"p",id:`${e}-hint`,textColor:"neutral600",children:t})},ur=()=>{const{id:e,error:t}=he("Error");return!t||typeof t!="string"?null:o.jsx(M,{variant:"pi",tag:"p",id:`${e}-error`,textColor:"danger600","data-strapi-field-error":!0,children:t})},ql=i.forwardRef(({label:e,children:t,...n},r)=>o.jsx(Gl,{justifyContent:"unset",background:"transparent",borderStyle:"none",...n,type:"button",tag:"button",ref:r,children:o.jsx(Ye,{label:e,children:t})})),Gl=p(R)`
  font-size: 1.6rem;
  padding: 0;
`,Ru=Object.freeze(Object.defineProperty({__proto__:null,Action:ql,Error:ur,Hint:dr,Input:gt,Label:yn,Root:Ve,useField:he},Symbol.toStringTag,{value:"Module"}));i.forwardRef(({actions:e,children:t,error:n,hint:r,label:a,labelAction:s,nextLabel:c,onNext:l,onPrevious:d,previousLabel:h,required:u,secondaryLabel:m,selectedSlide:f,id:g,...b},x)=>{const y=$e(g);return o.jsx(Ve,{hint:r,error:n,id:y,required:u,children:o.jsxs(R,{direction:"column",alignItems:"stretch",gap:1,children:[a&&o.jsx(yn,{action:s,children:a}),o.jsx(_l,{ref:x,actions:e,label:a,nextLabel:c,onNext:l,onPrevious:d,previousLabel:h,secondaryLabel:m,selectedSlide:f,id:y,...b,children:t}),o.jsx(dr,{}),o.jsx(ur,{})]})})});p(T)`
  ${Uo}
`;p(R)`
  display: ${({$selected:e})=>e?"flex":"none"};
`;const bt=i.forwardRef(({children:e,viewportRef:t,...n},r)=>o.jsxs(Yl,{ref:r,...n,children:[o.jsx(Ql,{ref:t,children:e}),o.jsx(Mn,{orientation:"vertical",children:o.jsx(Ln,{})}),o.jsx(Mn,{orientation:"horizontal",children:o.jsx(Ln,{})})]})),Yl=p(ca)`
  width: 100%;
  height: 100%;
  overflow: hidden;
  display: flex;
`,Ql=p(da)`
  min-width: 100%;
`,Mn=p(ua)`
  display: flex;
  /* ensures no selection */
  user-select: none;
  /* disable browser handling of all panning and zooming gestures on touch devices */
  touch-action: none;

  &[data-orientation='vertical'] {
    width: 0.4rem;
    margin: 0.4rem;
  }

  &[data-orientation='horizontal'] {
    flex-direction: column;
    height: 0.4rem;
    margin: 0.4rem;
  }
`,Ln=p(fa)`
  position: relative;
  flex: 1;
  background-color: ${e=>e.theme.colors.neutral150};
  border-radius: 0.4rem;

  /* increase target size for touch devices https://www.w3.org/WAI/WCAG21/Understanding/target-size.html */
  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
    height: 100%;
    min-width: 44px;
    min-height: 44px;
  }
`,Zl="data:image/svg+xml,%3csvg%20width='63'%20height='63'%20viewBox='0%200%2063%2063'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M42.5563%2011.9816C39.484%2010.3071%2035.8575%209.29097%2032.3354%209.13521C28.6443%208.92888%2024.8295%209.72318%2021.3336%2011.4129C20.9123%2011.5901%2020.5376%2011.8101%2020.1722%2012.0249L20.0108%2012.1179C19.8774%2012.1951%2019.7441%2012.2724%2019.608%2012.3536C19.3253%2012.5146%2019.0492%2012.6744%2018.7544%2012.8792C18.5463%2013.0329%2018.3395%2013.1759%2018.1301%2013.323C17.5658%2013.7208%2016.9868%2014.1317%2016.4983%2014.5979C14.8476%2015.9524%2013.5571%2017.6075%2012.6071%2018.9214C10.4365%2022.1566%209.08622%2025.9567%208.80702%2029.6143L8.7764%2030.1588C8.73328%2030.9196%208.68476%2031.7057%208.75353%2032.4555C8.76648%2032.6084%208.7661%2032.7638%208.77506%2032.914C8.78895%2033.229%208.80152%2033.5373%208.846%2033.8672L9.07396%2035.4221C9.09756%2035.5764%209.1198%2035.7413%209.1633%2035.9263L9.65919%2037.9272L10.138%2039.2823C10.2729%2039.6673%2010.4158%2040.0751%2010.6%2040.43C12.0292%2043.637%2014.1425%2046.4578%2016.7063%2048.585C19.0508%2050.5296%2021.824%2052.0023%2024.7491%2052.8452L26.2371%2053.2376C26.3781%2053.2693%2026.4926%2053.2889%2026.6031%2053.3058L26.7775%2053.3311C27.0052%2053.3636%2027.2195%2053.3986%2027.4445%2053.435C27.8598%2053.5076%2028.2672%2053.5748%2028.7079%2053.6183L30.5641%2053.7229C30.9516%2053.7249%2031.3352%2053.7068%2031.7081%2053.6874C31.9039%2053.681%2032.0984%2053.6681%2032.3288%2053.662C34.5253%2053.4772%2036.5106%2053.0634%2038.0516%2052.4652C38.1769%2052.4171%2038.3008%2052.3796%2038.4234%2052.3355C38.6727%2052.2499%2038.9259%2052.167%2039.1432%2052.0599L40.8591%2051.2626L42.5702%2050.266C42.9009%2050.0682%2043.0205%2049.6414%2042.8282%2049.2984C42.632%2048.9526%2042.2034%2048.8308%2041.8634%2049.0166L40.1792%2049.9218L38.4995%2050.6224C38.3169%2050.6953%2038.121%2050.7534%2037.9224%2050.8155C37.7838%2050.8489%2037.6518%2050.8983%2037.5012%2050.9408C36.0711%2051.435%2034.2445%2051.7425%2032.244%2051.8346C32.0442%2051.8383%2031.8471%2051.8379%2031.654%2051.8403C31.3051%2051.8414%2030.9602%2051.8451%2030.6392%2051.8305L28.9177%2051.6725C28.5476%2051.619%2028.1695%2051.5427%2027.7848%2051.4678C27.5639%2051.4167%2027.3376%2051.3737%2027.1299%2051.3374L26.9529%2051.2987C26.8704%2051.2834%2026.7772%2051.2667%2026.7333%2051.2543L25.3466%2050.8322C22.7651%2049.9789%2020.33%2048.5729%2018.2942%2046.7557C16.1056%2044.7951%2014.3339%2042.2335%2013.1742%2039.3582C12.0276%2036.6013%2011.5988%2033.2792%2011.9716%2030.0076C12.3145%2027.0213%2013.3948%2024.1635%2015.1858%2021.5083C15.3034%2021.3339%2015.421%2021.1596%2015.5212%2021.0196C16.4309%2019.8688%2017.5408%2018.5589%2018.9483%2017.496C19.3367%2017.1525%2019.7862%2016.856%2020.2611%2016.5478C20.4878%2016.4009%2020.7079%2016.2553%2020.8907%2016.1306C21.0974%2016.0048%2021.3188%2015.8831%2021.5348%2015.7694C21.6761%2015.6975%2021.8162%2015.619%2021.9388%2015.5576L22.1002%2015.4646C22.4002%2015.3037%2022.6749%2015.1546%2022.9908%2015.039L24.1186%2014.5715C24.3399%2014.4844%2024.5718%2014.4159%2024.7997%2014.3447C24.953%2014.2982%2025.0982%2014.2635%2025.2635%2014.2078C25.786%2014.0182%2026.3283%2013.9112%2026.9105%2013.7965C27.117%2013.7571%2027.3302%2013.7163%2027.5608%2013.6585C27.7553%2013.611%2027.9737%2013.5969%2028.2082%2013.5762C28.364%2013.5603%2028.5172%2013.5483%2028.6318%2013.5333C28.7876%2013.5173%2028.9342%2013.5066%2029.0927%2013.4867C29.3285%2013.4555%2029.5456%2013.4347%2029.7494%2013.4337C30.0237%2013.44%2030.2994%2013.4357%2030.5777%2013.4274C31.0811%2013.421%2031.5579%2013.4197%2032.0318%2013.4914C34.9664%2013.7352%2037.7144%2014.6085%2040.2052%2016.0868C42.3489%2017.3655%2044.2716%2019.1525%2045.7607%2021.264C47.0255%2023.0628%2047.9756%2025.0528%2048.4928%2027.0393C48.572%2027.3176%2048.6299%2027.5931%2048.6839%2027.8659C48.7154%2028.0428%2048.7563%2028.2145%2048.7892%2028.3636C48.8037%2028.4541%2048.8208%2028.5406%2048.8445%2028.6258C48.8749%2028.7443%2048.8986%2028.864%2048.9116%2028.9651L48.9793%2029.6047C48.9922%2029.7748%2049.0132%2029.9331%2049.0301%2030.0887C49.0668%2030.3268%2049.0889%2030.5608%2049.0964%2030.7561L49.1083%2031.9001C49.1312%2032.3307%2049.089%2032.7116%2049.0522%2033.0673C49.0384%2033.2598%2049.0126%2033.4443%2049.0123%2033.5824C48.9961%2033.6926%2048.9918%2033.7935%2048.9836%2033.8917C48.9753%2034.0072%2048.9724%2034.1148%2048.9414%2034.2554L48.5449%2036.3059C48.3134%2037.8623%2049.3793%2039.3365%2050.9488%2039.5822C52.0417%2039.7601%2053.1536%2039.2819%2053.7711%2038.3664C54.0063%2038.0176%2054.1604%2037.6257%2054.2227%2037.2064L54.5217%2035.2574C54.5514%2035.0756%2054.572%2034.83%2054.5846%2034.5791L54.6028%2034.2338C54.6098%2034.0598%2054.6223%2033.8779%2054.6347%2033.6788C54.6734%2033.1052%2054.7163%2032.4479%2054.6619%2031.8058L54.5867%2030.4289C54.5622%2030.0952%2054.5097%2029.76%2054.4559%2029.4181C54.431%2029.2572%2054.4048%2029.0896%2054.3826%2028.9074L54.2687%2028.104C54.2332%2027.9244%2054.1804%2027.7273%2054.1329%2027.5396L54.0643%2027.2454C54.0195%2027.071%2053.9773%2026.8927%2053.9338%2026.7076C53.8455%2026.3309%2053.7479%2025.9422%2053.613%2025.5571C52.84%2023.0292%2051.5383%2020.5194%2049.8338%2018.2799C47.8544%2015.682%2045.3333%2013.5087%2042.5563%2011.9816Z'%20fill='%234945FF'/%3e%3c/svg%3e",Xl=i.forwardRef(({children:e,small:t=!1,...n},r)=>o.jsxs("div",{role:"alert","aria-live":"assertive",ref:r,...n,children:[o.jsx(We,{children:e}),o.jsx(ec,{src:Zl,"aria-hidden":!0,$small:t})]})),Jl=ie`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(359deg);
  }
`,ec=p.img`
  animation: ${Jl} 1s infinite linear;
  will-change: transform;
  ${({$small:e,theme:t})=>e&&`width: ${t.spaces[6]}; height: ${t.spaces[6]};`}
`,tc=i.forwardRef(({allowCustomValue:e,autocomplete:t,children:n,className:r,clearLabel:a="Clear",creatable:s=!1,creatableDisabled:c=!1,creatableStartIcon:l,createMessage:d=z=>`Create "${z}"`,defaultFilterValue:h,defaultTextValue:u,defaultOpen:m=!1,open:f,onOpenChange:g,disabled:b=!1,hasError:x,id:y,filterValue:w,hasMoreItems:$=!1,isPrintableCharacter:C,loading:v=!1,loadingMessage:S="Loading content...",name:I,noOptionsMessage:j=()=>"No results found",onChange:L,onClear:P,onCreateOption:O,onFilterValueChange:F,onInputChange:A,onTextValueChange:E,onLoadMore:V,placeholder:W="Select or enter a value",required:K=!1,size:U="M",startIcon:q,textValue:G,value:ee,...Y},ae)=>{const[z,oe]=ye({prop:f,defaultProp:m,onChange:g}),[J,ue]=ye({prop:G,defaultProp:e&&!u?ee:u,onChange:E}),[k,B]=ye({prop:w,defaultProp:h,onChange:F}),Q=i.useRef(null),_=i.useRef(null),N=fe(_,ae),H=i.useRef(null),le=pe=>{P&&!b&&(ue(""),B(""),P(pe),_.current.focus())},ce=pe=>{oe(pe)},X=pe=>{ue(pe)},we=pe=>{B(pe)},ve=pe=>{A&&A(pe)},Vr=pe=>{L&&L(pe)},Nr=pe=>{V&&$&&!v&&V(pe)},jn=()=>{O&&J&&s!=="visible"?O(J):O&&s==="visible"&&(O(),oe(!1))},Or=$e(),In=`intersection-${Le(Or)}`;nt(Q,Nr,{selectorToWatch:`#${In}`,skipWhen:!z});const{error:$t,...at}=he("Combobox"),Mr=!!$t||x,wt=at.id??y,Lr=at.name??I,zr=at.required||K;let yt;return $t?yt=`${wt}-error`:at.hint&&(yt=`${wt}-hint`),o.jsxs(be.Root,{autocomplete:t||(s===!0?"list":"both"),onOpenChange:ce,open:z,onTextValueChange:X,textValue:J,allowCustomValue:!!s||e,disabled:b,required:zr,value:ee,onValueChange:Vr,filterValue:k,onFilterValueChange:we,isPrintableCharacter:C,visible:s==="visible",children:[o.jsxs(nc,{$hasError:Mr,$size:U,className:r,children:[o.jsxs(R,{flex:"1",tag:"span",gap:3,children:[q?o.jsx(R,{flex:"0 0 1.6rem",tag:"span","aria-hidden":!0,children:q}):null,o.jsx(oc,{placeholder:W,id:wt,"aria-invalid":!!$t,onChange:ve,ref:N,name:Lr,"aria-describedby":yt,...Y})]}),o.jsxs(R,{tag:"span",gap:3,children:[J&&P?o.jsx(Pe,{size:"XS",variant:"ghost",onClick:le,"aria-disabled":b,"aria-label":a,label:a,ref:H,children:o.jsx(Fe,{})}):null,o.jsx(rc,{children:o.jsx(De,{fill:"neutral500"})})]})]}),o.jsx(be.Portal,{children:o.jsx(ac,{sideOffset:4,children:o.jsxs(be.Viewport,{ref:Q,children:[o.jsxs(sc,{children:[n,s!==!0&&!v?o.jsx(be.NoValueFound,{asChild:!0,children:o.jsx(Lt,{$hasHover:!1,children:o.jsx(M,{children:j(J??"")})})}):null,v?o.jsx(R,{justifyContent:"center",alignItems:"center",paddingTop:2,paddingBottom:2,children:o.jsx(Xl,{small:!0,children:S})}):null,o.jsx(T,{id:In,width:"100%",height:"1px"})]}),s?o.jsx(ic,{onPointerUp:jn,onClick:jn,disabled:c,asChild:!0,children:o.jsx(Lt,{children:o.jsxs(R,{gap:2,children:[l&&o.jsx(T,{tag:"span","aria-hidden":!0,display:"inline-flex",children:l}),o.jsx(M,{children:d(J??"")})]})})}):null]})})})]})}),nc=p(be.Trigger)`
  position: relative;
  border: 1px solid ${({theme:e,$hasError:t})=>t?e.colors.danger600:e.colors.neutral200};
  border-radius: ${({theme:e})=>e.borderRadius};
  background: ${({theme:e})=>e.colors.neutral0};
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${({theme:e})=>e.spaces[4]};

  ${e=>{switch(e.$size){case"S":return D`
          padding-inline-start: ${({theme:t})=>t.spaces[4]};
          padding-inline-end: ${({theme:t})=>t.spaces[3]};
          padding-block: ${({theme:t})=>t.spaces[1]};
        `;default:return D`
          padding-inline-start: ${({theme:t})=>t.spaces[4]};
          padding-inline-end: ${({theme:t})=>t.spaces[3]};
          padding-block: ${({theme:t})=>t.spaces[2]};
        `}}}

  &[data-disabled] {
    color: ${({theme:e})=>e.colors.neutral600};
    background: ${({theme:e})=>e.colors.neutral150};
    cursor: not-allowed;
  }

  /* Required to ensure the below inputFocusStyles are adhered too */
  &:focus-visible {
    outline: none;
  }

  ${({theme:e,$hasError:t})=>Te()({theme:e,$hasError:t})};
`,oc=p(be.TextInput)`
  width: 100%;
  font-size: 1.4rem;
  line-height: 2.2rem;
  color: ${({theme:e})=>e.colors.neutral800};
  padding: 0;
  border: none;
  background-color: transparent;

  &:focus-visible {
    outline: none;
  }

  &::placeholder {
    color: ${({theme:e})=>e.colors.neutral600};
    opacity: 1;
  }

  &[aria-disabled='true'] {
    cursor: inherit;
  }
`,rc=p(be.Icon)`
  border: none;
  background: transparent;
  padding: 0;
  color: ${({theme:e})=>e.colors.neutral600};
  display: flex;

  &[aria-disabled='true'] {
    cursor: inherit;
  }
`,ac=p(be.Content)`
  background: ${({theme:e})=>e.colors.neutral0};
  box-shadow: ${({theme:e})=>e.shadows.filterShadow};
  border: 1px solid ${({theme:e})=>e.colors.neutral150};
  border-radius: ${({theme:e})=>e.borderRadius};
  width: var(--radix-combobox-trigger-width);
  /* This is from the design-system figma file. */
  max-height: 15rem;
  z-index: ${({theme:e})=>e.zIndices.popover};

  &:focus-visible {
    outline: ${({theme:e})=>`2px solid ${e.colors.primary600}`};
    outline-offset: 2px;
  }

  @media (prefers-reduced-motion: no-preference) {
    animation-duration: ${e=>e.theme.motion.timings[200]};

    /* The select can't animate out yet, watch https://github.com/radix-ui/primitives/issues/1893, or take a look and solve it yourself. */
    &[data-state='open'] {
      animation-timing-function: ${e=>e.theme.motion.easings.authenticMotion};

      &[data-side='top'] {
        animation-name: ${te.slideUpIn};
      }

      &[data-side='bottom'] {
        animation-name: ${te.slideDownIn};
      }
    }
  }
`,ic=p(be.CreateItem)`
  && {
    border-top: 1px solid ${({theme:e})=>e.colors.neutral150};
    border-top-left-radius: 0;
    border-top-right-radius: 0;
    background: ${({theme:e})=>e.colors.neutral0};
    cursor: pointer;
    padding: ${({theme:e})=>e.spaces[1]};
    position: sticky;
    bottom: 0;
    left: 0;
  }
  &&:hover,
  &&[data-highlighted] {
    background: ${({theme:e})=>e.colors.neutral0};
  }
  &&[data-disabled] {
    color: ${({theme:e})=>e.colors.neutral600};
    cursor: not-allowed;
  }
  &&[data-disabled] svg {
    fill: ${({theme:e})=>e.colors.neutral300};
  }
  && > div {
    padding: ${({theme:e})=>e.spaces[2]} ${({theme:e})=>e.spaces[4]};
  }
  && > div:hover,
  &&[data-highlighted] > div {
    background-color: ${({theme:e})=>e.colors.primary100};
    border-radius: ${({theme:e})=>e.borderRadius};
  }
  &&[data-disabled] > div {
    background-color: inherit;
  }
`,sc=p(bt)`
  padding: ${({theme:e})=>e.spaces[1]};
`,lc=i.forwardRef(({children:e,value:t,disabled:n,textValue:r,...a},s)=>o.jsx(be.ComboboxItem,{asChild:!0,value:t,disabled:n,textValue:r,children:o.jsx(Lt,{ref:s,...a,children:o.jsx(be.ItemText,{asChild:!0,children:o.jsx(M,{children:e})})})})),Lt=p.div`
  width: 100%;
  border: none;
  text-align: left;
  outline-offset: -3px;
  padding: ${({theme:e})=>e.spaces[2]} ${({theme:e})=>e.spaces[4]};
  background-color: ${({theme:e})=>e.colors.neutral0};
  border-radius: ${({theme:e})=>e.borderRadius};
  user-select: none;

  &[data-state='checked'] {
    background-color: ${({theme:e})=>e.colors.primary100};
    color: ${({theme:e})=>e.colors.primary600};
    font-weight: bold;
  }

  &:hover,
  &[data-highlighted] {
    outline: none;
    background-color: ${({theme:e,$hasHover:t=!0})=>t?e.colors.primary100:e.colors.neutral0};
  }

  &[data-highlighted] {
    color: ${({theme:e})=>e.colors.primary600};
    font-weight: bold;
  }
`,fr=(e,t)=>`${e}${Math.floor(t*255).toString(16).padStart(2,"0")}`,cc=di,dc=i.forwardRef((e,t)=>o.jsx(ha,{...e,asChild:!0,ref:t})),uc=i.forwardRef((e,t)=>o.jsx(pa,{children:o.jsx(fc,{children:o.jsx(hc,{ref:t,...e})})})),fc=p(ma)`
  background: ${e=>fr(e.theme.colors.neutral800,.2)};
  position: fixed;
  inset: 0;
  z-index: ${e=>e.theme.zIndices.overlay};
  will-change: opacity;

  @media (prefers-reduced-motion: no-preference) {
    animation: ${te.overlayFadeIn} ${e=>e.theme.motion.timings[200]}
      ${e=>e.theme.motion.easings.authenticMotion};
  }
`,hc=p(ga)`
  max-width: 42rem;
  height: min-content;
  width: calc(100% - ${({theme:e})=>e.spaces[8]});
  overflow: hidden;
  margin: 0 auto;
  display: flex;
  flex-direction: column;

  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);

  border-radius: ${e=>e.theme.borderRadius};
  background-color: ${e=>e.theme.colors.neutral0};
  box-shadow: ${e=>e.theme.shadows.popupShadow};
  z-index: ${e=>e.theme.zIndices.modal};

  @media (prefers-reduced-motion: no-preference) {
    &[data-state='open'] {
      animation-duration: ${e=>e.theme.motion.timings[200]};
      animation-timing-function: ${e=>e.theme.motion.easings.authenticMotion};
      animation-name: ${te.modalPopIn};
    }

    &[data-state='closed'] {
      animation-duration: ${e=>e.theme.motion.timings[120]};
      animation-timing-function: ${e=>e.theme.motion.easings.easeOutQuad};
      animation-name: ${te.modalPopOut};
    }
  }
`,pc=i.forwardRef(({children:e,...t},n)=>o.jsx(ba,{asChild:!0,children:o.jsx(mc,{tag:"h2",variant:"beta",ref:n,padding:6,fontWeight:"bold",...t,children:e})})),mc=p(M)`
  display: flex;
  justify-content: center;
  border-bottom: solid 1px ${e=>e.theme.colors.neutral150};
`,gc=i.forwardRef(({children:e,icon:t,...n},r)=>o.jsx(R,{ref:r,gap:2,direction:"column",paddingTop:8,paddingBottom:8,paddingLeft:6,paddingRight:6,...n,children:typeof e=="string"?o.jsxs(o.Fragment,{children:[t?i.cloneElement(t,{width:24,height:24}):null,o.jsx(hr,{children:e})]}):e})),hr=i.forwardRef((e,t)=>o.jsx(xa,{asChild:!0,children:o.jsx(M,{ref:t,variant:"omega",...e,tag:"p"})})),bc=i.forwardRef((e,t)=>o.jsx(xc,{ref:t,gap:2,padding:4,justifyContent:"space-between",...e,tag:"footer"})),xc=p(R)`
  border-top: solid 1px ${e=>e.theme.colors.neutral150};
  flex: 1;
`,$c=i.forwardRef((e,t)=>o.jsx($a,{...e,asChild:!0,ref:t})),wc=i.forwardRef((e,t)=>o.jsx(wa,{...e,asChild:!0,ref:t})),Tu=Object.freeze(Object.defineProperty({__proto__:null,Action:wc,Body:gc,Cancel:$c,Content:uc,Description:hr,Footer:bc,Header:pc,Root:cc,Trigger:dc},Symbol.toStringTag,{value:"Module"}));function je(e,t){const n=i.useRef(null);return t&&n.current&&yc(t,n.current)&&(t=n.current),n.current=t??null,i.useMemo(()=>new ui(e,t),[e,t])}function yc(e,t){if(e===t)return!0;const n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(const a of n)if(t[a]!==e[a])return!1;return!0}ya`
${D`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  * {
    margin: 0;
  }

  html {
    /* Sets 1rem === 10px */
    font-size: 62.5%;
  }

  body {
    height: 100%;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans',
      'Helvetica Neue', sans-serif;
    color: ${({theme:e})=>e.colors.neutral800};
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
  }

  img,
  picture,
  video,
  canvas {
    display: block;
    max-width: 100%;
  }

  input,
  button,
  textarea,
  select {
    padding: 0;
    font: inherit;
  }

  button {
    border: unset;
    background: unset;
    padding: unset;
    margin: unset;
  }

  p,
  h1,
  h2,
  h3,
  h4,
  h5,
  h6 {
    overflow-wrap: break-word;
    font: unset;
  }

  #root {
    isolation: isolate;
  }

  ol,
  ul {
    list-style: none;
    padding: unset;
    margin: unset;
  }

  table {
    border-collapse: collapse;
    border-spacing: 0;
  }

  *:focus-visible {
    outline: 2px solid ${({theme:e})=>e.colors.primary600};
    outline-offset: 2px;
  }

  *:has(> :disabled:not(button)) {
    cursor: not-allowed !important;
  }

  [aria-disabled='true']:not(button) {
    cursor: not-allowed !important;
  }

  /* Focusing the button with a mouse, touch, or stylus will show a subtle drop shadow. */
  *:focus:not(:focus-visible) {
    outline: none;
  }

  .lock-body-scroll {
    height: 100vh;
    overflow-y: hidden;
  }
`}
`;const zn="en-EN",Cc=()=>typeof navigator>"u"?zn:navigator.language?navigator.language:zn,[ku,xt]=et("StrapiDesignSystem",{locale:Cc()}),vc=fi,pr=i.forwardRef(({container:e=globalThis?.document?.body,...t},n)=>e?_e.createPortal(o.jsx(T,{ref:n,...t}),e):null);pr.displayName="Portal";const Sc=i.forwardRef(({onClear:e,clearLabel:t="Clear",startIcon:n,disabled:r,hasError:a,children:s,id:c,size:l="M",withTags:d,...h},u)=>{const m=i.useRef(null),f=x=>{e&&!r&&(e(x),m.current.focus())},{labelNode:g}=he("SelectTrigger"),b=fe(m,u);return o.jsx(xe.Trigger,{asChild:!0,children:o.jsxs(jc,{"aria-disabled":r,$hasError:a,ref:b,alignItems:"center",justifyContent:"space-between",position:"relative",overflow:"hidden",hasRadius:!0,background:r?"neutral150":"neutral0",gap:4,cursor:"default","aria-labelledby":g?`${c}-label`:void 0,$size:l,$withTags:d,...h,children:[o.jsxs(R,{flex:"1",tag:"span",gap:3,children:[n&&o.jsx(R,{tag:"span","aria-hidden":!0,children:n}),s]}),o.jsxs(R,{tag:"span",gap:3,children:[e?o.jsx(Pe,{size:"XS",variant:"ghost",onClick:f,"aria-disabled":r,"aria-label":t,label:t,children:o.jsx(Fe,{})}):null,o.jsx(Ic,{children:o.jsx(De,{})})]})]})})}),jc=p(R)`
  border: 1px solid ${({theme:e,$hasError:t})=>t?e.colors.danger600:e.colors.neutral200};
  ${e=>{switch(e.$size){case"S":return D`
          padding-block: ${e.theme.spaces[1]};
          padding-inline-start: ${e.$withTags?e.theme.spaces[1]:e.theme.spaces[4]};
          padding-inline-end: ${e.theme.spaces[3]};
        `;default:return D`
          padding-block: ${e.$withTags?"0.3rem":e.theme.spaces[2]};
          padding-inline-start: ${e.$withTags?e.theme.spaces[1]:e.theme.spaces[4]};
          padding-inline-end: ${e.theme.spaces[3]};
        `}}}
  cursor: pointer;

  &[aria-disabled='true'] {
    color: ${e=>e.theme.colors.neutral500};
  }

  /* Required to ensure the below inputFocusStyles are adhered too */
  &:focus-visible {
    outline: none;
  }

  ${({theme:e,$hasError:t})=>Te()({theme:e,$hasError:t})};
`,Ic=p(xe.Icon)`
  display: flex;
  & > svg {
    fill: ${({theme:e})=>e.colors.neutral500};
  }
`,Rc=i.forwardRef(({children:e,placeholder:t,...n},r)=>o.jsx(Tc,{ref:r,ellipsis:!0,...n,children:o.jsx(kc,{placeholder:t,children:e})})),Tc=p(M)`
  flex: 1;
  font-size: 1.4rem;
  line-height: 2.2rem;
  min-height: 2.2rem;
`,kc=p(xe.Value)`
  display: flex;
  gap: ${({theme:e})=>e.spaces[1]};
  flex-wrap: wrap;
`,Ec=i.forwardRef((e,t)=>o.jsx(Dc,{ref:t,...e,children:o.jsx(bt,{children:e.children})})),Dc=p(xe.Content)`
  background: ${({theme:e})=>e.colors.neutral0};
  box-shadow: ${({theme:e})=>e.shadows.filterShadow};
  border: 1px solid ${({theme:e})=>e.colors.neutral150};
  border-radius: ${({theme:e})=>e.borderRadius};
  min-width: var(--radix-select-trigger-width);
  max-height: 15.6rem;
  z-index: ${({theme:e})=>e.zIndices.popover};

  @media (prefers-reduced-motion: no-preference) {
    animation-duration: ${e=>e.theme.motion.timings[200]};

    /* The select can't animate out yet, watch https://github.com/radix-ui/primitives/issues/1893, or take a look and solve it yourself. */
    &[data-state='open'] {
      animation-timing-function: ${e=>e.theme.motion.easings.authenticMotion};

      &[data-side='top'] {
        animation-name: ${te.slideUpIn};
      }

      &[data-side='bottom'] {
        animation-name: ${te.slideDownIn};
      }
    }
  }
`,Ac=p(xe.Viewport)`
  padding: ${({theme:e})=>e.spaces[1]};
`,Pc=i.forwardRef((e,t)=>o.jsx(Nc,{ref:t,...e})),Vc=D`
  width: 100%;
  border: none;
  text-align: left;
  outline-offset: -3px;
  border-radius: ${e=>e.theme.borderRadius};
  padding: ${e=>`${e.theme.spaces[2]} ${e.theme.spaces[4]}`};
  padding-left: ${({theme:e})=>e.spaces[4]};
  background-color: ${({theme:e})=>e.colors.neutral0};
  display: flex;
  align-items: center;
  gap: ${({theme:e})=>e.spaces[2]};
  white-space: nowrap;
  user-select: none;
  color: ${({theme:e})=>e.colors.neutral800};

  &:focus-visible {
    outline: none;
    background-color: ${({theme:e})=>e.colors.primary100};
    cursor: pointer;
  }
`,Nc=p(xe.Item)`
  ${Vc}

  &:hover {
    background-color: ${({theme:e})=>e.colors.primary100};
    cursor: pointer;
  }
`,mr=xe.Root,gr=Sc,br=Rc,xr=xe.Portal,$r=Ec,wr=Ac,Cn=Pc,yr=xe.ItemIndicator,Cr=xe.ItemText,Oc=xe.Group,_n=i.forwardRef(({children:e,clearLabel:t="Clear",customizeContent:n,disabled:r,hasError:a,id:s,name:c,onChange:l,onClear:d,onCloseAutoFocus:h,onReachEnd:u,placeholder:m,required:f,size:g,startIcon:b,value:x,...y},w)=>{const[$,C]=i.useState(),[v,S]=i.useState(!1),I=Y=>{S(Y)},j=Y=>{d&&d(Y),l||C("")},L=Y=>{l?l(typeof x=="number"?Number(Y):Y):C(Y)},P=i.useRef(null),O=$e(),F=`intersection-${Le(O)}`;nt(P,Y=>{u&&u(Y)},{selectorToWatch:`#${F}`,skipWhen:!v});const{error:E,required:V,...W}=he("SingleSelect"),K=!!E||a,U=W.id??s,q=W.name??c;let G;E?G=`${U}-error`:W.hint&&(G=`${U}-hint`);const ee=(typeof x<"u"&&x!==null?x.toString():$)??"";return o.jsxs(mr,{onOpenChange:I,disabled:r,required:V??f,onValueChange:L,value:ee,...y,children:[o.jsx(gr,{ref:w,id:U,name:q,startIcon:b,hasError:K,disabled:r,clearLabel:t,onClear:ee&&d?j:void 0,"aria-label":y["aria-label"],"aria-describedby":G??y["aria-describedby"],size:g,children:o.jsx(br,{placeholder:m,textColor:ee?"neutral800":"neutral600",children:ee&&n?n(ee):void 0})}),o.jsx(xr,{children:o.jsx($r,{position:"popper",sideOffset:4,onCloseAutoFocus:h,children:o.jsxs(wr,{ref:P,children:[e,o.jsx(T,{id:F,width:"100%",height:"1px"})]})})})]})}),Fn=i.forwardRef(({value:e,startIcon:t,children:n,...r},a)=>o.jsxs(Cn,{ref:a,value:e.toString(),...r,children:[t&&o.jsx(R,{tag:"span","aria-hidden":!0,children:t}),o.jsx(M,{lineHeight:"20px",width:"100%",children:o.jsx(Cr,{children:n})})]})),Mc=200,Bn=15,[Lc,He]=et("DatePicker"),zc=i.forwardRef(({calendarLabel:e,className:t,initialDate:n,locale:r,maxDate:a,minDate:s,monthSelectLabel:c="Month",onChange:l,value:d,yearSelectLabel:h="Year",hasError:u,id:m,name:f,disabled:g=!1,required:b=!1,onClear:x,clearLabel:y="Clear",size:w="M",...$},C)=>{const v=It(),S=xt("DatePicker"),I=r??S.locale,j=je(I,{day:"2-digit",month:"2-digit",year:"numeric"}),[L,P]=i.useState(!1),[O,F]=i.useState(null),[A,E]=i.useState(null),[V,W]=i.useState(null),[K,U]=i.useState(),[q,G]=ye({defaultProp:n?ke(n):void 0,prop:d?ke(d):void 0,onChange(X){l&&l(X?.toDate(v))}}),[ee,Y]=i.useMemo(()=>{const X=n?ke(n):Ht("UTC"),we=s?ke(s):X.set({day:1,month:1,year:X.year-Mc});let ve=a?ke(a):X.set({day:31,month:12,year:X.year+Bn});return ve.compare(we)<0&&(ve=we.set({day:31,month:12,year:we.year+Bn})),[we,ve]},[s,a,n]),[ae,z]=i.useState(_c({currentValue:q,minDate:ee,maxDate:Y})),oe=$e(),J=i.useRef(null),ue=X=>{x&&!g&&(U(""),G(void 0),x(X),A?.focus())},k=i.useCallback(X=>{X&&q&&z(q),P(X)},[q]);ze(()=>{if(d){const X=ke(d);U(j.format(X.toDate(v))),z(X)}else U("")},[d,j,v]),ze(()=>{if(n&&K===void 0){const X=ke(n);U(j.format(X.toDate(v)))}},[n,K,j,v]);const{error:B,...Q}=he("Combobox"),_=!!B||u,N=Q.id??m,H=Q.name??f,le=Q.required||b;let ce;return B?ce=`${N}-error`:Q.hint&&(ce=`${N}-hint`),o.jsxs(Lc,{calendarDate:ae,content:V,contentId:oe,disabled:g,locale:I,minDate:ee,maxDate:Y,open:L,onCalendarDateChange:z,onContentChange:W,onOpenChange:k,onTextInputChange:E,onTextValueChange:U,onTriggerChange:F,onValueChange:G,onClear:x,required:le,textInput:A,textValue:K,timeZone:v,trigger:O,value:q,children:[o.jsxs(Bc,{className:t,hasError:_,size:w,children:[o.jsx(Ca,{fill:"neutral500","aria-hidden":!0}),o.jsx(Uc,{ref:C,"aria-describedby":ce,id:N,name:H,...$}),K&&x?o.jsx(Pe,{size:"XS",variant:"ghost",onClick:ue,"aria-disabled":g,"aria-label":y,label:y,ref:J,children:o.jsx(Fe,{})}):null]}),o.jsx(pr,{children:o.jsx(Yc,{label:e,children:o.jsx(ed,{monthSelectLabel:c,yearSelectLabel:h})})})]})}),Wn=e=>!!e.match(/^[^a-zA-Z]*$/),_c=({currentValue:e,minDate:t,maxDate:n})=>{const r=Ht("UTC");return e||(Rt(t,r)===t&&Tt(n,r)===n?r:Rt(t,r)===r?t:Tt(n,r)===r?n:r)},Fc="DatePickerTrigger",Bc=i.forwardRef(({hasError:e,size:t,...n},r)=>{const a=He(Fc),s=fe(r,l=>a.onTriggerChange(l)),c=()=>{a.disabled||a.onOpenChange(!0)};return o.jsx(_t,{asChild:!0,trapped:a.open,onMountAutoFocus:l=>{l.preventDefault()},onUnmountAutoFocus:l=>{document.getSelection()?.empty(),l.preventDefault()},children:o.jsx(Wc,{ref:s,$hasError:e,$size:t,$hasOnClear:!!a.onClear,...n,hasRadius:!0,gap:3,overflow:"hidden",background:a.disabled?"neutral150":"neutral0",onClick:Ee(n.onClick,()=>{a.textInput?.focus()}),onPointerDown:Ee(n.onPointerDown,l=>{const d=l.target;d.hasPointerCapture(l.pointerId)&&d.releasePointerCapture(l.pointerId),(d.closest("button")??d.closest("div"))===l.currentTarget&&l.button===0&&l.ctrlKey===!1&&(c(),a.textInput?.focus())})})})}),Wc=p(R)`
  min-width: ${({$hasOnClear:e})=>e?"160px":"130px"};
  border: 1px solid ${({theme:e,$hasError:t})=>t?e.colors.danger600:e.colors.neutral200};
  ${e=>{switch(e.$size){case"S":return D`
          padding-block: ${e.theme.spaces[1]};
          padding-inline: ${e.theme.spaces[3]};
        `;default:return D`
          padding-block: ${e.theme.spaces[2]};
          padding-inline: ${e.theme.spaces[3]};
        `}}}

  & > svg {
    flex: 1 0 auto;
  }

  &[data-disabled] {
    color: ${({theme:e})=>e.colors.neutral600};
    background: ${({theme:e})=>e.colors.neutral150};
    cursor: not-allowed;
  }

  /* Required to ensure the below inputFocusStyles are adhered too */
  &:focus-visible {
    outline: none;
  }

  ${({theme:e,$hasError:t})=>Te()({theme:e,$hasError:t})};
`,Hc="DatePickerTextInput",Uc=i.forwardRef(({placeholder:e,...t},n)=>{const r=He(Hc),{onTextValueChange:a,textValue:s,onTextInputChange:c,onOpenChange:l,disabled:d,locale:h}=r,u=fe(n,w=>c(w)),m=()=>{d||l(!0)},f=je(h,{year:"numeric",month:"2-digit",day:"2-digit"}),[g,b,x]=i.useMemo(()=>{const w=f.formatToParts(new Date),$=w.filter(S=>S.type==="year"||S.type==="month"||S.type==="day"),C=$.map(S=>{switch(S.type){case"day":return"DD";case"month":return"MM";case"year":return"YYYY";default:return""}}),v=w.find(S=>S.type==="literal")?.value??"";return[C,v,$]},[f]),y=g.map(w=>`\\d{${w.length}}`).join(`\\${b}`);return o.jsx(qc,{role:"combobox",type:"text",inputMode:"numeric",ref:u,"aria-autocomplete":"none","aria-controls":r.contentId,"aria-disabled":r.disabled,"aria-expanded":r.open,"aria-required":r.required,"aria-haspopup":"dialog","data-state":r.open?"open":"closed",disabled:d,"data-disabled":d?"":void 0,pattern:y,placeholder:e??g.join(b),...t,value:s??"",onBlur:Ee(t.onBlur,()=>{if(!r.textValue){r.onValueChange(void 0);return}r.onTextValueChange(f.format(r.calendarDate.toDate(r.timeZone))),r.onValueChange(r.calendarDate)}),onChange:Ee(t.onChange,w=>{if(Wn(w.target.value)){const $=w.target.value.split(b),[C,v,S]=x.map((E,V)=>{const W=$[V];return{...E,value:W}}).sort((E,V)=>E.type==="year"?1:V.type==="year"?-1:E.type==="month"?1:V.type==="month"?-1:0).map(E=>E.value),I=r.calendarDate.year;let j=r.calendarDate.year;if(S){const E=S.length===1?`0${S}`:S;j=S.length<3?Number(`${I}`.slice(0,4-E.length)+E):Number(E)}S&&S.length<3&&j>r.maxDate.year&&(j-=100);const L=r.calendarDate.set({year:j}),P=L.calendar.getMonthsInYear(L),O=L.set({month:v&&Number(v)<=P?Number(v):void 0}),F=O.calendar.getDaysInMonth(O),A=O.set({day:C&&Number(C)<=F?Number(C):void 0});r.onCalendarDateChange(Kc(A,r.minDate,r.maxDate)),r.onTextValueChange(w.target.value)}}),onKeyDown:Ee(t.onKeyDown,w=>{if(!r.open&&(Wn(w.key)||["ArrowDown","Backspace"].includes(w.key)))m();else if(["Tab"].includes(w.key)&&r.open)w.preventDefault();else if(["Escape"].includes(w.key))r.open?r.onOpenChange(!1):(r.onValueChange(void 0),r.onTextValueChange("")),w.preventDefault();else if(r.open&&["ArrowDown","ArrowUp","ArrowLeft","ArrowRight"].includes(w.key))switch(w.preventDefault(),w.key){case"ArrowDown":{const $=r.calendarDate.add({weeks:1});if(r.maxDate&&$.compare(r.maxDate)>0)return;r.onCalendarDateChange($);return}case"ArrowRight":{const $=r.calendarDate.add({days:1});if(r.maxDate&&$.compare(r.maxDate)>0)return;r.onCalendarDateChange($);return}case"ArrowUp":{const $=r.calendarDate.subtract({weeks:1});if(r.minDate&&$.compare(r.minDate)<0)return;r.onCalendarDateChange($);return}case"ArrowLeft":{const $=r.calendarDate.subtract({days:1});if(r.minDate&&$.compare(r.minDate)<0)return;r.onCalendarDateChange($)}}else r.open&&["Enter"].includes(w.key)&&(w.preventDefault(),a(f.format(r.calendarDate.toDate(r.timeZone))),r.onValueChange(r.calendarDate),r.onOpenChange(!1))})})});function Kc(e,t,n){return t&&(e=Tt(e,t)),n&&(e=Rt(e,n)),e}const qc=p.input`
  width: 100%;
  font-size: 1.4rem;
  line-height: 2.2rem;
  color: ${({theme:e})=>e.colors.neutral800};
  border: none;
  background-color: transparent;

  &:focus-visible {
    outline: none;
  }

  &::placeholder {
    color: ${({theme:e})=>e.colors.neutral600};
    opacity: 1;
  }

  &[aria-disabled='true'] {
    cursor: inherit;
  }
`,Gc="DatePickerContent",Yc=i.forwardRef((e,t)=>{const[n,r]=i.useState(),a=He(Gc);if(ze(()=>{r(new DocumentFragment)},[]),!a.open){const s=n;return s?_e.createPortal(o.jsx("div",{children:e.children}),s):null}return o.jsx(Zc,{...e,ref:t})}),Qc="DatePickerContent",Zc=i.forwardRef((e,t)=>{const{label:n="Choose date",...r}=e,{onOpenChange:a,...s}=He(Qc),{x:c,y:l,refs:d,strategy:h,placement:u}=va({strategy:"fixed",placement:"bottom-start",middleware:[Sa({mainAxis:4}),ja(),Ia()],elements:{reference:s.trigger},whileElementsMounted:Ra});i.useEffect(()=>{const f=()=>{a(!1)};return window.addEventListener("blur",f),window.addEventListener("resize",f),()=>{window.removeEventListener("blur",f),window.removeEventListener("resize",f)}},[a]);const m=fe(t,f=>s.onContentChange(f),d.setFloating);return Ft(),o.jsx(Bt,{allowPinchZoom:!0,children:o.jsx(vc,{asChild:!0,onFocusOutside:f=>{f.preventDefault()},onDismiss:()=>{a(!1)},children:o.jsx(Xc,{ref:m,"data-state":s.open?"open":"closed","data-side":u.includes("top")?"top":"bottom",onContextMenu:f=>f.preventDefault(),id:s.contentId,role:"dialog","aria-modal":"true","aria-label":n,style:{left:c,top:l,position:h},hasRadius:!0,background:"neutral0",padding:1,...r})})})}),Xc=p(T)`
  box-shadow: ${({theme:e})=>e.shadows.filterShadow};
  z-index: ${({theme:e})=>e.zIndices.popover};
  border: 1px solid ${({theme:e})=>e.colors.neutral150};

  @media (prefers-reduced-motion: no-preference) {
    animation-duration: ${e=>e.theme.motion.timings[200]};

    &[data-state='open'] {
      animation-timing-function: ${e=>e.theme.motion.easings.authenticMotion};

      &[data-side='top'] {
        animation-name: ${te.slideUpIn};
      }

      &[data-side='bottom'] {
        animation-name: ${te.slideDownIn};
      }
    }
  }
`,Jc="DatePickerCalendar",ed=i.forwardRef(({monthSelectLabel:e,yearSelectLabel:t,...n},r)=>{const{locale:a,timeZone:s,minDate:c,maxDate:l,calendarDate:d,onCalendarDateChange:h}=He(Jc),u=Ta(d),m=i.useMemo(()=>{const C=c.year,v=l.year;return[...Array(v-C+1).keys()].map(S=>(C+S).toString())},[c,l]),f=je(a,{month:"long"}),g=i.useMemo(()=>[...Array(d.calendar.getMonthsInYear(d)).keys()].map(C=>f.format(d.set({month:C+1}).toDate(s))),[d,f,s]),b=je(a,{weekday:"short"}),x=i.useMemo(()=>{const C=lo(Ht(s),a);return[...new Array(7).keys()].map(v=>{const I=C.add({days:v}).toDate(s);return b.format(I)})},[s,a,b]),y=C=>{if(typeof C=="number")return;const v=d.set({month:g.indexOf(C)+1});h(v)},w=C=>{if(typeof C=="number")return;const v=d.set({year:parseInt(C,10)});h(v)},$=td(u,a);return o.jsxs(R,{ref:r,direction:"column",alignItems:"stretch",padding:4,...n,children:[o.jsxs(nd,{justifyContent:"flex-start",paddingBottom:4,paddingLeft:2,paddingRight:2,gap:2,children:[o.jsx(Ve,{children:o.jsx(_n,{"aria-label":e,value:g[d.month-1],onChange:y,children:g.map(C=>o.jsx(Fn,{value:C,children:C},C))})}),o.jsx(Ve,{children:o.jsx(_n,{value:d.year.toString(),"aria-label":t,onChange:w,children:m.map(C=>o.jsx(Fn,{value:C,children:C},C))})})]}),o.jsxs("table",{role:"grid",children:[o.jsx("thead",{"aria-hidden":!0,children:o.jsx("tr",{"aria-rowindex":0,children:x.map((C,v)=>o.jsx(od,{"aria-colindex":v,children:C},C))})}),o.jsx("tbody",{children:[...new Array(6).keys()].map(C=>o.jsx("tr",{"aria-rowindex":C+2,children:$(C).map((v,S)=>v?o.jsx(id,{"aria-colindex":S+1,date:v,startDate:u,disabled:c.compare(v)>0||v.compare(l)>0},v.toString()):o.jsx(vr,{"aria-colindex":S+1},S+1))},C))})]})]})}),td=(e,t)=>n=>{let r=e.add({weeks:n});const a=[];r=lo(r,t);const s=ka(r,t);for(let c=0;c<s;c++)a.push(null);for(;a.length<7;){a.push(r);const c=r.add({days:1});if(co(r,c))break;r=c}for(;a.length<7;)a.push(null);return a},nd=p(R)`
  div[role='combobox'] {
    border: 1px solid transparent;
    background: transparent;
    font-weight: ${e=>e.theme.fontWeights.bold};

    svg {
      fill: ${({theme:e})=>e.colors.neutral500};
    }

    &:hover {
      background-color: ${({theme:e})=>e.colors.neutral100};
    }
  }
`,od=i.forwardRef(({children:e,...t},n)=>o.jsx(rd,{tag:"th",role:"gridcell",ref:n,...t,height:"2.4rem",width:"3.2rem",children:o.jsx(M,{variant:"pi",fontWeight:"bold",color:"neutral800",children:e.slice(0,2)})})),rd=p(T)`
  border-radius: ${({theme:e})=>e.borderRadius};
  text-transform: capitalize;
`,ad="DatePickerCalendarCell",id=i.forwardRef(({date:e,startDate:t,disabled:n,...r},a)=>{const{timeZone:s,locale:c,calendarDate:l,onValueChange:d,onOpenChange:h,onTextValueChange:u,onCalendarDateChange:m}=He(ad),f=co(l,e),g=je(c,{weekday:"long",day:"numeric",month:"long",year:"numeric"}),b=i.useMemo(()=>g.format(e.toDate(s)),[g,e,s]),x=je(c,{day:"numeric",calendar:e.calendar.identifier}),y=i.useMemo(()=>x.formatToParts(e.toDate(s)).find(S=>S.type==="day").value,[x,e,s]),w=je(c,{day:"2-digit",month:"2-digit",year:"numeric"}),$=Ea(t),C=e.compare(t)<0||e.compare($)>0;let v="neutral900";return f?v="primary600":C&&(v="neutral600"),o.jsx(vr,{tag:"td",role:"gridcell",ref:a,"aria-selected":f,...r,hasRadius:!0,"aria-label":b,tabIndex:f?0:-1,background:f?"primary100":"neutral0",cursor:"pointer",onPointerDown:Ee(r.onPointerDown,S=>{S.preventDefault(),m(e),d(e),u(w.format(e.toDate(s))),h(!1)}),"aria-disabled":n,children:o.jsx(M,{variant:"pi",textColor:v,children:y})})}),vr=p(T)`
  text-align: center;
  padding: 0.7rem;
  // Trick to prevent the outline from overflowing because of the general outline-offset
  outline-offset: -2px !important;
  &[aria-disabled='true'] {
    pointer-events: none;
    opacity: 0.5;
  }

  &[aria-disabled='false'] {
    &:hover {
      background: ${({theme:e})=>e.colors.primary100};
      color: ${({theme:e})=>e.colors.primary600};
    }
  }
`,ke=e=>{const t=e.toISOString(),n=Da(t,"UTC");return Aa(n)},vt=e=>!!e.match(/^[^a-zA-Z]*$/);function sd(e=""){return e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}const ld=p(tc)`
  min-width: ${({onClear:e})=>e?"160px":"130px"};
`,cd=i.forwardRef(({step:e=15,value:t,defaultValue:n,onChange:r,...a},s)=>{const c=xt("TimePicker"),[l,d]=i.useState(""),[h,u]=ye({prop:t,defaultProp:n,onChange:r}),m=je(c.locale,{hour:"2-digit",minute:"2-digit",hour12:!1}),f=i.useMemo(()=>{const v=m.formatToParts(new Date),{value:S}=v.find(I=>I.type==="literal");return S},[m]),g=i.useMemo(()=>{const v=60/e;return[...Array(24).keys()].flatMap(S=>[...Array(v).keys()].map(I=>m.format(new Date(0,0,0,S,I*e))))},[e,m]),b=v=>{(!v||vt(v))&&d(v)},x=v=>{const[S,I]=v.split(f);if(!S&&!I)return;const j=Number(S??"0"),L=Number(I??"0");if(!(j>23||L>59))return m.format(new Date(0,0,0,j,L))},y=v=>{const S=x(v.target.value);S?(d(S),u(S)):d(h)},w=v=>{if(typeof v<"u"){const S=x(v);u(S)}else u(v)};i.useEffect(()=>{const v=typeof t>"u"?"":t;vt(v)&&d(v)},[t,d]);const C=`\\d{2}${sd(f)}\\d{2}`;return o.jsx(ld,{...a,ref:s,value:h,onChange:w,isPrintableCharacter:vt,allowCustomValue:!0,placeholder:`--${f}--`,autocomplete:"none",startIcon:o.jsx(Pa,{fill:"neutral500"}),inputMode:"numeric",pattern:C,textValue:l,onTextValueChange:b,onBlur:y,children:g.map(v=>o.jsx(lc,{value:v,children:v},v))})});i.forwardRef(({clearLabel:e="clear",dateLabel:t="Choose date",timeLabel:n="Choose time",disabled:r=!1,hasError:a,onChange:s,onClear:c,required:l=!1,step:d,value:h,initialDate:u,size:m,...f},g)=>{const b=i.useRef(null),[x,y]=ye({defaultProp:u?Ue(u,!1):void 0,prop:h?Ue(h,!1):h??void 0,onChange(E){s&&s(E?.toDate(It()))}}),w=xt("DateTimePicker"),$=je(w.locale,{hour:"2-digit",minute:"2-digit",hour12:!1}),C=x?$.format(x.toDate(It())):"",v=E=>{let V=E?Ue(E):void 0;if(!(V&&x&&V.compare(x)===0)){if(C&&V){const[W,K]=C.split(":");V=V.set({hour:parseInt(W,10),minute:parseInt(K,10)})}y(V)}},S=E=>{if(!E)return;const[V,W]=E.split(":"),K=x?x.set({hour:parseInt(V,10),minute:parseInt(W,10)}):Ue(new Date).set({hour:parseInt(V,10),minute:parseInt(W,10)});y(K)},I=E=>{y(void 0),c&&c(E)},j=()=>{const E=x?x.set({hour:0,minute:0}):Ue(new Date);y(E)},L=fe(b,g),{error:P,id:O,labelNode:F}=he("DateTimePicker"),A=!!P||a;return o.jsxs(R,{"aria-labelledby":F?`${O}-label`:void 0,role:"group",flex:"1",gap:1,wrap:"wrap",children:[o.jsx(Ve,{flex:"1",children:o.jsx(zc,{...f,size:m,value:x?.toDate("UTC"),onChange:v,required:l,onClear:c?I:void 0,clearLabel:`${e} date`,disabled:r,ref:L,"aria-label":t})}),o.jsx(Ve,{flex:"1",children:o.jsx(cd,{size:m,hasError:A,value:C,onChange:S,onClear:c&&C!==void 0&&C!=="00:00"?j:void 0,clearLabel:`${e} time`,required:l,disabled:r,step:d,"aria-label":n})})]})});const Ue=(e,t=!0)=>{const n=e.toISOString();let r=Va(n);return t&&(r=r.set({hour:0,minute:0})),Na(r)},dd=i.forwardRef((e,t)=>o.jsx(ud,{ref:t,background:"neutral150",...e,"data-orientation":"horizontal",role:"separator",tag:"div"})),ud=p(T)`
  height: 1px;
  border: none;
  /* If contained in a Flex parent we want to prevent the Divider to shink */
  flex-shrink: 0;
`,fd=p(T)`
  svg {
    height: 8.8rem;
  }
`,Eu=i.forwardRef(({icon:e,content:t,action:n,hasRadius:r=!0,shadow:a="tableShadow"},s)=>o.jsxs(R,{ref:s,alignItems:"center",direction:"column",padding:11,background:"neutral0",hasRadius:r,shadow:a,children:[e?o.jsx(fd,{paddingBottom:6,"aria-hidden":!0,children:e}):null,o.jsx(T,{paddingBottom:4,children:o.jsx(M,{variant:"delta",tag:"p",textAlign:"center",textColor:"neutral600",children:t})}),n]})),Sr=uo.define(),jr=uo.define(),hd=fo.mark({attributes:{style:"background-color: yellow; color: black"}}),pd=Oa.define({create(){return fo.none},update(e,t){return e=e.map(t.changes),t.effects.forEach(n=>{n.is(Sr)?e=e.update({add:n.value,sort:!0}):n.is(jr)&&(e=e.update({filter:n.value}))}),e},provide:e=>Ma.decorations.from(e)});i.forwardRef(({hasError:e,required:t,id:n,value:r="",disabled:a=!1,onChange:s=()=>null,...c},l)=>{const d=i.useRef(),h=i.useRef(),u=i.useRef(),{error:m,...f}=he("JsonInput"),g=!!m||e,b=f.id??n,x=f.required||t;let y;m?y=`${b}-error`:f.hint&&(y=`${b}-hint`);const w=P=>{const O=h.current?.doc;if(O){const{text:F,to:A}=O.line(P),E=A-F.trimStart().length;A>E&&u.current?.dispatch({effects:Sr.of([hd.range(E,A)])})}},$=()=>{const P=h.current?.doc;if(P){const O=P.length||0;u.current?.dispatch({effects:jr.of((F,A)=>A<=0||F>=O)})}},C=({state:P,view:O})=>{u.current=O,h.current=P,$();const A=mi()(O);A.length&&w(P.doc.lineAt(A[0].from).number)},v=(P,O)=>{C(O),s(P)},S=(P,O)=>{u.current=P,h.current=O,C({view:P,state:O})},{setContainer:I,view:j}=La({value:r,onCreateEditor:S,container:d.current,editable:!a,extensions:[za(),pd],onChange:v,theme:"dark",basicSetup:{lineNumbers:!0,bracketMatching:!0,closeBrackets:!0,indentOnInput:!0,syntaxHighlighting:!0,highlightSelectionMatches:!0,tabSize:2}}),L=fe(d,I);return i.useImperativeHandle(l,()=>({...j?.dom,focus(){j&&j.focus()},scrollIntoView(P){j&&j.dom.scrollIntoView(P)}}),[j]),o.jsx(md,{ref:L,$disabled:a,$hasError:g,alignItems:"stretch",fontSize:2,hasRadius:!0,"aria-required":x,id:b,"aria-describedby":y,...c})});const md=p(R)`
  line-height: ${({theme:e})=>e.lineHeights[2]};

  .cm-editor {
    /** 
     * Hard coded since the color is the same between themes,
     * theme.colors.neutral800 changes between themes 
     */
    background-color: #32324d;
    width: 100%;
    outline: none;
    cursor: ${({$disabled:e})=>e?"not-allowed":"text"};
  }

  .cm-scroller {
    border: 1px solid ${({theme:e,$hasError:t})=>t?e.colors.danger600:e.colors.neutral200};
    /* inputFocusStyle will receive hasError prop */
    ${Te()}
  }

  .cm-editor,
  .cm-scroller {
    border-radius: ${({theme:e})=>e.borderRadius};
  }

  .cm-gutters,
  .cm-activeLineGutter {
    /** 
     * Hard coded since the color is the same between themes,
     * theme.colors.neutral700 changes between themes 
     */
    background-color: #4a4a6a;
  }
`,Du=de(({disabled:e,...t},n)=>o.jsx(Mt,{ref:n,tag:tt,tabIndex:e?-1:void 0,disabled:e,...t})),gd=p(T)`
  // To prevent global outline on focus visible to force an outline when Main is focused
  &:focus-visible {
    outline: none;
  }
`,Au=({labelledBy:e="main-content-title",...t})=>o.jsx(gd,{"aria-labelledby":e,tag:"main",id:"main-content",tabIndex:-1,...t});p(T)`
  text-decoration: none;

  &:focus {
    left: ${({theme:e})=>e.spaces[3]};
    top: ${({theme:e})=>e.spaces[3]};
  }
`;i.forwardRef((e,t)=>o.jsx(_a,{...e,asChild:!0,ref:t}));i.forwardRef((e,t)=>o.jsx(Fa,{children:o.jsx(bd,{children:o.jsx(xd,{ref:t,...e})})}));const bd=p(Ba)`
  background: ${e=>fr(e.theme.colors.neutral800,.2)};
  position: fixed;
  inset: 0;
  z-index: ${e=>e.theme.zIndices.overlay};
  will-change: opacity;

  @media (prefers-reduced-motion: no-preference) {
    animation: ${te.overlayFadeIn} ${e=>e.theme.motion.timings[200]}
      ${e=>e.theme.motion.easings.authenticMotion};
  }
`,xd=p(Wa)`
  max-width: 83rem;
  max-height: 90vh;
  height: auto;
  width: calc(100% - ${({theme:e})=>e.spaces[8]});
  overflow: hidden;
  margin: 0 auto;
  display: flex;
  flex-direction: column;

  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);

  border-radius: ${e=>e.theme.borderRadius};
  background-color: ${e=>e.theme.colors.neutral0};
  box-shadow: ${e=>e.theme.shadows.popupShadow};
  z-index: ${e=>e.theme.zIndices.modal};

  ${({theme:e})=>e.breakpoints.medium} {
    width: calc(100% - ${({theme:e})=>e.spaces[9]});
  }
  > form {
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }
  @media (prefers-reduced-motion: no-preference) {
    &[data-state='open'] {
      animation-duration: ${e=>e.theme.motion.timings[200]};
      animation-timing-function: ${e=>e.theme.motion.easings.authenticMotion};
      animation-name: ${te.modalPopIn};
    }

    &[data-state='closed'] {
      animation-duration: ${e=>e.theme.motion.timings[120]};
      animation-timing-function: ${e=>e.theme.motion.easings.easeOutQuad};
      animation-name: ${te.modalPopOut};
    }
  }
`,$d=i.forwardRef((e,t)=>o.jsx(Ha,{...e,asChild:!0,ref:t}));i.forwardRef(({children:e,closeLabel:t="Close modal",...n},r)=>o.jsxs(wd,{ref:r,padding:4,paddingLeft:5,paddingRight:5,background:"neutral100",justifyContent:"space-between",...n,tag:"header",children:[e,o.jsx($d,{children:o.jsx(Pe,{withTooltip:!1,label:t,children:o.jsx(Fe,{})})})]}));const wd=p(R)`
  border-bottom: solid 1px ${e=>e.theme.colors.neutral150};
`;i.forwardRef((e,t)=>o.jsx(Ua,{asChild:!0,children:o.jsx(M,{tag:"h2",variant:"omega",fontWeight:"bold",ref:t,...e})}));i.forwardRef(({children:e,...t},n)=>o.jsx(yd,{ref:n,...t,children:e}));const yd=p(bt)`
  padding-inline: ${e=>e.theme.spaces[7]};

  & > div {
    padding-block: ${e=>e.theme.spaces[8]};
    /* Add negative margin and padding to avoid cropping the box shadow when the inputs are focused */
    margin: 0 -2px 0 -2px;
    padding-left: 2px;
    padding-right: 2px;

    & > div {
      // the scroll area component applies a display: table to the child, which we don't want.
      display: block !important;
    }
  }
`;i.forwardRef((e,t)=>o.jsx(Cd,{ref:t,padding:4,paddingLeft:5,paddingRight:5,background:"neutral100",justifyContent:"space-between",...e,tag:"footer"}));const Cd=p(R)`
  border-top: solid 1px ${e=>e.theme.colors.neutral150};
  flex: 1;
`,vd="";i.forwardRef(({startAction:e,locale:t,onValueChange:n,value:r,step:a=1,disabled:s=!1,...c},l)=>{const d=xt("NumberInput"),h=t||d.locale,u=i.useRef(new Ka(h,{style:"decimal"})),m=i.useRef(new qa(h,{maximumFractionDigits:20})),[f,g]=Sd({prop(I){const j=String(r);return isNaN(Number(j))||j!==I&&I!==""?I:m.current.format(Number(r))},defaultProp:vd,onChange(I){const j=u.current.parse(I??"");n(isNaN(j)?void 0:j)}}),b=I=>{g(String(I))},x=({target:{value:I}})=>{u.current.isValidPartialNumber(I)&&b(I)},w=(I=>{const j=I.toString();return j.includes(".")?j.split(".")[1].length:0})(a),$=()=>{if(!f){b(a);return}const I=u.current.parse(f),j=isNaN(I)?a:I+a,L=parseFloat(j.toFixed(w));b(m.current.format(L))},C=()=>{if(!f){b(-a);return}const I=u.current.parse(f),j=isNaN(I)?-a:I-a,L=parseFloat(j.toFixed(w));b(m.current.format(L))},v=I=>{if(!s)switch(I.key){case se.DOWN:{I.preventDefault(),C();break}case se.UP:{I.preventDefault(),$();break}}},S=()=>{if(f){const I=u.current.parse(f),j=isNaN(I)?"":m.current.format(I);b(j)}};return o.jsx(gt,{ref:l,startAction:e,disabled:s,type:"text",inputMode:"decimal",onChange:x,onKeyDown:v,onBlur:S,value:f,endAction:o.jsxs(R,{direction:"column",children:[o.jsx(Hn,{disabled:s,"aria-hidden":!0,$reverse:!0,onClick:$,tabIndex:-1,type:"button","data-testid":"ArrowUp",children:o.jsx(De,{fill:"neutral500"})}),o.jsx(Hn,{disabled:s,"aria-hidden":!0,onClick:C,tabIndex:-1,type:"button","data-testid":"ArrowDown",children:o.jsx(De,{fill:"neutral500"})})]}),...c})});const Hn=p.button`
  display: flex;
  justify-content: center;
  align-items: center;
  transform: translateY(${({$reverse:e})=>e?"-2px":"2px"});
  cursor: ${({disabled:e})=>e?"not-allowed":void 0};
  height: 1.1rem;

  svg {
    width: 1.2rem;
    transform: ${({$reverse:e})=>e?"rotateX(180deg)":void 0};
  }
`;function Sd({prop:e,defaultProp:t,onChange:n=()=>{}}){const[r,a]=Yo({defaultProp:t,onChange:n}),s=e!==void 0,c=e instanceof Function?e(r):e,l=s?c:r,d=Qt(n),h=i.useCallback(u=>{if(s){const f=typeof u=="function"?u(c):u;f!==c&&(d(f),a(u))}else a(u)},[s,c,a,d]);return[l,h]}const jd=i.createContext({activePage:1,pageCount:1}),vn=()=>i.useContext(jd);de(({children:e,...t},n)=>{const{activePage:r}=vn(),a=r===1;return o.jsxs(Rr,{ref:n,"aria-disabled":a,tabIndex:a?-1:void 0,...t,children:[o.jsx(We,{children:e}),o.jsx(so,{"aria-hidden":!0})]})});de(({children:e,...t},n)=>{const{activePage:r,pageCount:a}=vn(),s=r===a;return o.jsxs(Rr,{ref:n,"aria-disabled":s,tabIndex:s?-1:void 0,...t,children:[o.jsx(We,{children:e}),o.jsx(Wt,{"aria-hidden":!0})]})});const Ir=p(tt)`
  padding: ${({theme:e})=>e.spaces[3]};
  border-radius: ${({theme:e})=>e.borderRadius};
  box-shadow: ${({$active:e,theme:t})=>e?t.shadows.filterShadow:void 0};
  text-decoration: none;
  display: flex;

  ${ht}
`,Rr=p(Ir)`
  font-size: 1.1rem;

  svg path {
    fill: ${e=>e["aria-disabled"]?e.theme.colors.neutral300:e.theme.colors.neutral600};
  }

  &:focus,
  &:hover {
    svg path {
      fill: ${e=>e["aria-disabled"]?e.theme.colors.neutral300:e.theme.colors.neutral700};
    }
  }

  ${e=>e["aria-disabled"]?`
  pointer-events: none;
    `:void 0}
`;de(({number:e,children:t,...n},r)=>{const{activePage:a}=vn(),s=a===e;return o.jsxs(Id,{ref:r,...n,"aria-current":s,$active:s,children:[o.jsx(We,{children:t}),o.jsx(M,{"aria-hidden":!0,fontWeight:s?"bold":void 0,lineHeight:"revert",variant:"pi",children:e})]})});const Id=p(Ir)`
  color: ${({theme:e,$active:t})=>t?e.colors.primary700:e.colors.neutral800};
  background: ${({theme:e,$active:t})=>t?e.colors.neutral0:void 0};

  &:hover {
    box-shadow: ${({theme:e})=>e.shadows.filterShadow};
  }
`;i.forwardRef((e,t)=>o.jsx(Ga,{...e,asChild:!0,ref:t}));i.forwardRef((e,t)=>o.jsx(Ya,{children:o.jsx(Rd,{sideOffset:4,side:"bottom",align:"start",...e,ref:t})}));const Rd=p(Qa)`
  box-shadow: ${({theme:e})=>e.shadows.filterShadow};
  z-index: ${({theme:e})=>e.zIndices.popover};
  background-color: ${e=>e.theme.colors.neutral0};
  border: 1px solid ${({theme:e})=>e.colors.neutral150};
  border-radius: ${({theme:e})=>e.borderRadius};

  @media (prefers-reduced-motion: no-preference) {
    animation-duration: ${e=>e.theme.motion.timings[200]};

    &[data-state='open'] {
      animation-timing-function: ${e=>e.theme.motion.easings.authenticMotion};

      &[data-side='top'] {
        animation-name: ${te.slideUpIn};
      }

      &[data-side='bottom'] {
        animation-name: ${te.slideDownIn};
      }
    }

    &[data-state='closed'] {
      animation-timing-function: ${e=>e.theme.motion.easings.easeOutQuad};

      &[data-side='top'] {
        animation-name: ${te.slideUpOut};
      }

      &[data-side='bottom'] {
        animation-name: ${te.slideDownOut};
      }
    }
  }
`;i.forwardRef(({children:e,intersectionId:t,onReachEnd:n,...r},a)=>{const s=i.useRef(null),c=fe(s,a),l=$e();return nt(s,n??(()=>{}),{selectorToWatch:`#${Le(l)}`,skipWhen:!t||!n}),o.jsxs(Td,{ref:c,...r,children:[e,t&&n&&o.jsx(T,{id:Le(l),width:"100%",height:"1px"})]})});const Td=p(bt)`
  height: 20rem;
`;i.forwardRef(({size:e="M",value:t,...n},r)=>o.jsx(kd,{ref:r,$size:e,...n,children:o.jsx(Ed,{style:{transform:`translate3D(-${100-(t??0)}%, 0, 0)`}})}));const kd=p(Za)`
  position: relative;
  overflow: hidden;
  width: ${e=>e.$size==="S"?"7.8rem":"10.2rem"};
  height: ${e=>e.$size==="S"?"0.4rem":"0.8rem"};
  background-color: ${e=>e.theme.colors.neutral600};
  border-radius: ${e=>e.theme.borderRadius};

  /* Fix overflow clipping in Safari */
  /* https://gist.github.com/domske/b66047671c780a238b51c51ffde8d3a0 */
  transform: translateZ(0);
`,Ed=p(Xa)`
  background-color: ${({theme:e})=>e.colors.neutral0};
  border-radius: ${({theme:e})=>e.borderRadius};
  width: 100%;
  height: 100%;

  @media (prefers-reduced-motion: no-preference) {
    transition: transform ${e=>e.theme.motion.timings[320]}
      ${e=>e.theme.motion.easings.authenticMotion};
  }
`;i.forwardRef((e,t)=>o.jsx(Dd,{ref:t,...e}));const Dd=p(Ja)`
  display: flex;
  flex-direction: column;
  gap: ${e=>e.theme.spaces[3]};
`;i.forwardRef(({children:e,id:t,...n},r)=>{const a=$e(t);return o.jsxs(R,{gap:2,children:[o.jsx(Ad,{id:a,ref:r,...n,children:o.jsx(Pd,{})}),o.jsx(M,{tag:"label",htmlFor:a,children:e})]})});const Ad=p(ei)`
  background: ${e=>e.theme.colors.neutral0};
  width: 2rem;
  height: 2rem;
  flex: 0 0 2rem;
  border-radius: 50%;
  border: 1px solid ${e=>e.theme.colors.neutral300};
  position: relative;
  cursor: pointer;
  z-index: 0;

  @media (prefers-reduced-motion: no-preference) {
    transition: border-color ${e=>e.theme.motion.timings[120]}
      ${e=>e.theme.motion.easings.easeOutQuad};
  }

  &[data-state='checked'] {
    border: 1px solid ${e=>e.theme.colors.primary600};
  }

  &[data-disabled] {
    cursor: not-allowed;
    background-color: ${e=>e.theme.colors.neutral200};
  }

  /* increase target size for touch devices https://www.w3.org/WAI/WCAG21/Understanding/target-size.html */
  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
    height: 100%;
    min-width: 44px;
    min-height: 44px;
  }
`,Pd=p(ti)`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  position: relative;

  &[data-state='checked'] {
    @media (prefers-reduced-motion: no-preference) {
      animation: ${te.popIn} ${e=>e.theme.motion.timings[200]};
    }
  }

  &::after {
    content: '';
    display: block;
    width: 1rem;
    height: 1rem;
    border-radius: 50%;
    background: ${e=>e.theme.colors.primary600};
  }
`,Vd=e=>{const t=e.querySelector('[tabindex="0"]');t&&t.focus()},Tr=i.createContext({rowIndex:0,colIndex:0,setTableValues(){throw new Error("setTableValues must be initialized via the RawTableContext.Provider")}}),Nd=()=>i.useContext(Tr),Od=i.forwardRef(({colCount:e,rowCount:t,jumpStep:n=3,initialCol:r=0,initialRow:a=0,...s},c)=>{const l=i.useRef(null),d=i.useRef(!1),h=fe(l,c),[u,m]=i.useState(a),[f,g]=i.useState(r),b=i.useCallback(({colIndex:w,rowIndex:$})=>{g(w),m($)},[]);i.useEffect(()=>{d.current&&Vd(l.current),d.current||(d.current=!0)},[f,u]);const x=w=>{switch(w.key){case se.RIGHT:{w.preventDefault(),g($=>$<e-1?$+1:$);break}case se.LEFT:{w.preventDefault(),g($=>$>0?$-1:$);break}case se.UP:{w.preventDefault(),m($=>$>0?$-1:$);break}case se.DOWN:{w.preventDefault(),m($=>$<t-1?$+1:$);break}case se.HOME:{w.preventDefault(),w.ctrlKey&&m(0),g(0);break}case se.END:{w.preventDefault(),w.ctrlKey&&m(t-1),g(e-1);break}case se.PAGE_DOWN:{w.preventDefault(),m($=>$+n<t?$+n:t-1);break}case se.PAGE_UP:{w.preventDefault(),m($=>$-n>0?$-n:0);break}}},y=i.useMemo(()=>({rowIndex:u,colIndex:f,setTableValues:b}),[f,u,b]);return o.jsx(Tr.Provider,{value:y,children:o.jsx("table",{role:"grid",ref:h,"aria-rowcount":t,"aria-colcount":e,onKeyDown:x,...s})})}),Ke=(e,t)=>[...e.querySelectorAll('a, button, input, textarea, select, details, [tabindex]:not([tabindex="-1"])')].filter(a=>!a.hasAttribute("disabled")),St=e=>e.filter(t=>t.tagName==="INPUT"?t.type!=="checkbox"&&t.type!=="radio":!1),kr=i.forwardRef(({coords:e={col:0,row:0},tag:t="td",...n},r)=>{const a=i.useRef(null),s=fe(r,a),{rowIndex:c,colIndex:l,setTableValues:d}=Nd(),[h,u]=i.useState(!1),m=b=>{const x=Ke(a.current);if(x.length===0||x.length===1&&St(x).length===0)return;if(x.length>1&&!x.find(w=>w.tagName!=="BUTTON")){b.preventDefault();const w=x.findIndex($=>$===document.activeElement);if(b.key===se.RIGHT){const $=x[w+1];$&&(b.stopPropagation(),$.focus())}else if(b.key===se.LEFT){const $=x[w-1];$&&(b.stopPropagation(),$.focus())}return}const y=b.key===se.ENTER;if(y&&!h)u(!0);else if((b.key===se.ESCAPE||y)&&h){if(y&&document.activeElement?.tagName==="A")return;u(!1),a.current.focus()}else h&&b.stopPropagation()},f=c===e.row-1&&l===e.col-1;ze(()=>{const b=Ke(a.current);b.length===0||b.length===1&&St(b).length!==0||b.length>1&&b.find(x=>x.tagName!=="BUTTON")?(a.current.setAttribute("tabIndex",!h&&f?"0":"-1"),b.forEach((x,y)=>{x.setAttribute("tabIndex",h?"0":"-1"),h&&y===0&&x.focus()})):b.forEach(x=>{x.setAttribute("tabIndex",f?"0":"-1")})},[h,f]);const g=i.useCallback(()=>{const b=Ke(a.current);b.length>=1&&(St(b).length!==0||!b.find(x=>x.tagName!=="BUTTON"))&&u(!0),d({rowIndex:e.row-1,colIndex:e.col-1})},[e,d]);return ze(()=>{const b=a.current;return Ke(b).forEach(y=>{y.addEventListener("focus",g)}),()=>{Ke(b).forEach(w=>{w.removeEventListener("focus",g)})}},[g]),o.jsx(T,{role:"gridcell",tag:t,ref:s,onKeyDown:m,...n})}),Md=e=>o.jsx(kr,{...e,tag:"th"}),Ld=({children:e,...t})=>{const n=i.Children.toArray(e).map(r=>i.isValidElement(r)?i.cloneElement(r,{"aria-rowindex":1}):r);return o.jsx("thead",{...t,children:n})},zd=({children:e,...t})=>{const n=i.Children.toArray(e).map((r,a)=>i.isValidElement(r)?i.cloneElement(r,{"aria-rowindex":a+2}):r);return o.jsx("tbody",{...t,children:n})},_d=({children:e,...t})=>{const n=i.Children.toArray(e).map((r,a)=>i.isValidElement(r)?i.cloneElement(r,{"aria-colindex":a+1,coords:{col:a+1,row:t["aria-rowindex"]}}):r);return o.jsx(T,{tag:"tr",...t,children:n})},Fd=p(Fe)`
  font-size: 0.5rem;
  path {
    fill: ${({theme:e})=>e.colors.neutral500};
  }
`,Er=p(ni)`
  font-size: 1rem;
  path {
    fill: ${({theme:e})=>e.colors.neutral500};
  }
`,Bd=p.div`
  border-radius: ${({theme:e})=>e.borderRadius};
  border: 1px solid ${({theme:e})=>e.colors.neutral150}

  &:focus-within {
    ${Er} {
      fill: ${({theme:e})=>e.colors.primary600};
    }
  }
`,Wd=p(gt)`
  border: 1px solid ${({theme:e})=>e.colors.neutral150}
  height: 16px;
  padding: 0 0 0 8px;
  color: ${({theme:e})=>e.colors.neutral800};
  
  &:hover {
    button {
      cursor: pointer;
    }
  }

  ${Te()}
`;i.forwardRef(({name:e,children:t,value:n="",onClear:r,clearLabel:a="Clear",...s},c)=>{const l=i.useRef(null),d=n.length>0,h=m=>{r(m),l.current.focus()},u=Jo(c,l);return o.jsx(Bd,{children:o.jsxs(Ve,{name:e,children:[o.jsx(We,{children:o.jsx(yn,{children:t})}),o.jsx(Wd,{size:"S",ref:u,value:n,startAction:o.jsx(Er,{"aria-hidden":!0}),endAction:d?o.jsx(Pe,{onClick:h,onMouseDown:m=>{m.preventDefault()},label:a,size:"XS",variant:"ghost",type:"button",children:o.jsx(Fd,{})}):void 0,...s})]})})});const Hd=p(T)`
  display: inline-flex;
  border: none;

  & > svg {
    height: 1.2rem;
    width: 1.2rem;
  }

  & > svg path {
    fill: ${({theme:e,...t})=>t["aria-disabled"]?e.colors.neutral600:e.colors.primary600};
  }

  &:hover {
    cursor: ${({$iconAction:e})=>e?"pointer":"initial"};
  }
`,Ud=({children:e,icon:t,label:n,disabled:r=!1,onClick:a,...s})=>{const c=l=>{r||!a||a(l)};return o.jsxs(R,{inline:!0,background:r?"neutral200":"primary100",color:r?"neutral700":"primary600",paddingLeft:3,paddingRight:1,borderColor:r?"neutral300":"primary200",hasRadius:!0,height:"3.2rem",...s,children:[o.jsx(Kd,{$disabled:r,variant:"pi",fontWeight:"bold",children:e}),o.jsx(Hd,{tag:"button",disabled:r,"aria-disabled":r,"aria-label":n,padding:2,onClick:c,$iconAction:!!a,children:t})]})},Kd=p(M)`
  color: inherit;
  border-right: 1px solid ${({theme:e,$disabled:t})=>t?e.colors.neutral300:e.colors.primary200};
  padding-right: ${({theme:e})=>e.spaces[2]};
`;i.forwardRef(({children:e,clearLabel:t="Clear",customizeContent:n,disabled:r,hasError:a,id:s,name:c,onChange:l,onClear:d,onCloseAutoFocus:h,onReachEnd:u,placeholder:m,required:f,size:g,startIcon:b,value:x,withTags:y,...w},$)=>{const C=i.useRef(null),[v,S]=i.useState(),[I,j]=i.useState(!1),L=z=>{l?l(z):S(z)},P=z=>()=>{const oe=Array.isArray(x)?x.filter(J=>J!==z):(v??[]).filter(J=>J!==z);l?l(oe):S(oe)},O=z=>{j(z)},F=$e(),A=`intersection-${Le(F)}`;nt(C,z=>{u&&u(z)},{selectorToWatch:`#${A}`,skipWhen:!I});const V=typeof x<"u"&&x!==null?x:v,W=z=>z&&typeof z=="object"&&z.value?o.jsx(Ud,{tabIndex:-1,disabled:r,icon:o.jsx(Fe,{width:`${14/16}rem`,height:`${14/16}rem`}),onClick:P(z.value),children:z.textValue},z.value):null,{error:K,...U}=he("MultiSelect"),q=!!K||a,G=U.id??s,ee=U.name??c,Y=U.required??f;let ae;return K?ae=`${G}-error`:U.hint&&(ae=`${G}-hint`),o.jsxs(mr,{onOpenChange:O,disabled:r,required:Y,onValueChange:L,value:V,...w,multi:!0,children:[o.jsx(gr,{ref:$,id:G,name:ee,"aria-label":w["aria-label"],"aria-describedby":ae??w["aria-describedby"],startIcon:b,hasError:q,disabled:r,clearLabel:t,onClear:V?.length?d:void 0,withTags:!!(y&&(V?.length??!1)),size:g,children:o.jsx(br,{placeholder:m,textColor:V?.length?"neutral800":"neutral600",children:V?.length?y?W:n?n(V):void 0:void 0})}),o.jsx(xr,{children:o.jsx($r,{position:"popper",sideOffset:4,onCloseAutoFocus:h,children:o.jsxs(wr,{ref:C,children:[e,o.jsx(T,{id:A,width:"100%",height:"1px"})]})})})]})});const qd=i.forwardRef(({value:e,children:t,startIcon:n,...r},a)=>o.jsxs(Cn,{ref:a,value:e.toString(),...r,children:[n&&o.jsx(T,{tag:"span","aria-hidden":!0,children:n}),o.jsx(yr,{children:({isSelected:s,isIntermediate:c})=>o.jsx(wn,{checked:c?"indeterminate":s})}),o.jsx(M,{children:o.jsx(Cr,{children:t})})]}));i.forwardRef(({children:e,label:t,startIcon:n,values:r=[],...a},s)=>o.jsxs(Oc,{ref:s,children:[o.jsxs(Cn,{value:r,...a,children:[n&&o.jsx(T,{tag:"span","aria-hidden":!0,children:n}),o.jsx(yr,{children:({isSelected:c,isIntermediate:l})=>o.jsx(wn,{checked:l?"indeterminate":c})}),o.jsx(M,{children:t})]}),e]}));p(qd)`
  padding-left: ${({theme:e})=>e.spaces[7]};
`;const Gd="23.2rem";i.forwardRef(({...e},t)=>o.jsx(Yd,{ref:t,...e,tag:"nav"}));const Yd=p(T)`
  width: ${Gd};
  background: ${({theme:e})=>e.colors.neutral100};
  position: sticky;
  top: 0;
  height: 100vh;
  overflow-y: auto;
  border-right: 1px solid ${({theme:e})=>e.colors.neutral200};
  z-index: 1;
`;p(dd)`
  width: 2.4rem;
  background-color: ${({theme:e})=>e.colors.neutral200};
`;de(({active:e,children:t,icon:n=null,withBullet:r=!1,isSubSectionChild:a=!1,...s},c)=>o.jsxs(Qd,{background:"neutral100",paddingLeft:a?9:7,paddingBottom:2,paddingTop:2,ref:c,...s,children:[o.jsxs(R,{children:[n?o.jsx(Zd,{children:n}):o.jsx(zt,{$active:e}),o.jsx(M,{paddingLeft:2,children:t})]}),r&&o.jsx(R,{paddingRight:4,children:o.jsx(zt,{$active:!0})})]}));const zt=p.span`
  width: 0.4rem;
  height: 0.4rem;
  background-color: ${({theme:e,$active:t})=>t?e.colors.primary600:e.colors.neutral600};
  border-radius: 50%;
`,Qd=p(tt)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  text-decoration: none;
  color: ${({theme:e})=>e.colors.neutral800};
  svg > * {
    fill: ${({theme:e})=>e.colors.neutral600};
  }

  &.active {
    ${({theme:e})=>D`
        background-color: ${e.colors.primary100};
        border-right: 2px solid ${e.colors.primary600};
        color: ${e.colors.primary700};
        font-weight: 500;
      `}

    ${zt} {
      background-color: ${({theme:e})=>e.colors.primary600};
    }
  }

  &:focus-visible {
    outline-offset: -2px;
  }
`,Zd=p.div`
  svg {
    height: 1.6rem;
    width: 1.6rem;
  }
`;p.button`
  border: none;
  padding: 0;
  background: transparent;
  display: flex;
  align-items: center;
`;p(T)`
  & > svg {
    height: 0.4rem;
    fill: ${({theme:e})=>e.colors.neutral500};
  }
`;i.forwardRef(({visibleLabels:e,onLabel:t="On",offLabel:n="Off",onCheckedChange:r,checked:a,defaultChecked:s,disabled:c,...l},d)=>{const[h,u]=ye({prop:a,defaultProp:s}),m=f=>{u(f)};return o.jsxs(R,{gap:3,children:[o.jsx(Xd,{ref:d,onCheckedChange:Ee(r,m),checked:h,disabled:c,...l,children:o.jsx(Jd,{})}),e?o.jsx(eu,{"aria-hidden":!0,"data-disabled":c,"data-state":h?"checked":"unchecked",children:h?t:n}):null]})});const Xd=p(oi)`
  width: 4rem;
  height: 2.4rem;
  border-radius: 1.2rem;
  background-color: ${({theme:e})=>e.colors.danger500};

  &[data-state='checked'] {
    background-color: ${({theme:e})=>e.colors.success500};
  }

  &[data-disabled] {
    background-color: ${({theme:e})=>e.colors.neutral300};
  }

  @media (prefers-reduced-motion: no-preference) {
    transition: ${e=>e.theme.transitions.backgroundColor};
  }
`,Jd=p(ri)`
  display: block;
  height: 1.6rem;
  width: 1.6rem;
  border-radius: 50%;
  background-color: ${({theme:e})=>e.colors.neutral0};
  transform: translateX(4px);

  &[data-state='checked'] {
    transform: translateX(20px);
  }

  @media (prefers-reduced-motion: no-preference) {
    transition: transform ${e=>e.theme.motion.timings[120]}
      ${e=>e.theme.motion.easings.authenticMotion};
  }
`,eu=p(M)`
  color: ${e=>e.theme.colors.danger600};

  &[data-state='checked'] {
    color: ${e=>e.theme.colors.success600};
  }

  &[data-disabled='true'] {
    color: ${({theme:e})=>e.colors.neutral500};
  }
`,[tu,Sn]=et("Tabs");i.forwardRef(({disabled:e=!1,variant:t="regular",hasError:n,...r},a)=>o.jsx(tu,{disabled:e,hasError:n,variant:t,children:o.jsx(nu,{ref:a,...r})}));const nu=p(ai)`
  width: 100%;
  position: relative;
`;i.forwardRef((e,t)=>{const{variant:n}=Sn("List");return o.jsx(ou,{ref:t,...e,$variant:n})});const ou=p(ii)`
  display: flex;
  align-items: ${e=>e.$variant==="regular"?"flex-end":"unset"};
  position: relative;
  z-index: 0;
`;i.forwardRef(({children:e,disabled:t,...n},r)=>{const{disabled:a,variant:s,hasError:c}=Sn("Trigger"),l=a===!0||a===n.value||t,d=c===n.value;return o.jsxs(ru,{ref:r,...n,$hasError:d,$variant:s,disabled:l,children:[o.jsx(Ar,{fontWeight:"bold",variant:s==="simple"?"sigma":void 0,children:e}),s==="simple"?o.jsx(Dr,{}):null]})});const Dr=p.span`
  display: block;
  width: 100%;
  background-color: currentColor;
  position: absolute;
  bottom: 0;
  left: 0;
  opacity: 0;
  height: 0.2rem;
`,Ar=p(M)``,ru=p(si)`
  position: relative;
  color: ${e=>e.$hasError?e.theme.colors.danger600:e.theme.colors.neutral600};
  cursor: pointer;
  z-index: 0;

  ${e=>e.$variant==="simple"?D`
        padding-block: ${t=>t.theme.spaces[4]};
        padding-inline: ${t=>t.theme.spaces[4]};

        & > ${Ar} {
          line-height: 1.2rem;
        }

        &[data-state='active'] {
          color: ${e.$hasError?e.theme.colors.danger600:e.theme.colors.primary700};

          & > ${Dr} {
            opacity: 1;
          }
        }
      `:D`
        padding-block: ${t=>t.theme.spaces[3]};
        padding-inline: ${t=>t.theme.spaces[3]};
        flex: 1;
        background-color: ${t=>t.theme.colors.neutral100};
        border-bottom: solid 1px ${t=>t.theme.colors.neutral150};

        &:not([data-state='active']) + &:not([data-state='active']) {
          border-left: solid 1px ${t=>t.theme.colors.neutral150};
        }

        &[data-state='active'] {
          padding-block: ${t=>t.theme.spaces[4]};
          padding-inline: ${t=>t.theme.spaces[4]};
          color: ${e.$hasError?e.theme.colors.danger600:e.theme.colors.primary700};
          border-top-right-radius: ${t=>t.theme.borderRadius};
          border-top-left-radius: ${t=>t.theme.borderRadius};
          background-color: ${t=>t.theme.colors.neutral0};
          border-bottom: solid 1px ${t=>t.theme.colors.neutral0};
          box-shadow: ${e.theme.shadows.tableShadow};
          z-index: 1;
        }
      `}

  &[data-disabled] {
    cursor: not-allowed;
    color: ${e=>e.theme.colors.neutral400};
  }
`;i.forwardRef((e,t)=>{const{variant:n}=Sn("Content");return o.jsx(au,{$variant:n,ref:t,...e})});const au=p(li)`
  ${e=>e.$variant==="simple"?D``:D`
        position: relative;
        z-index: 1;
        background-color: ${t=>t.theme.colors.neutral0};
      `}
`,iu=p(T)`
  overflow: hidden;
  border: 1px solid ${({theme:e})=>e.colors.neutral150};
`,su=p(Od)`
  width: 100%;
  white-space: nowrap;
`,lu=p(T)`
  &:before {
    // TODO: make sure to add a token for this weird stuff
    background: linear-gradient(90deg, #c0c0cf 0%, rgba(0, 0, 0, 0) 100%);
    opacity: 0.2;
    position: absolute;
    height: 100%;
    content: ${({$overflowing:e})=>e==="both"||e==="left"?"''":void 0};
    box-shadow: ${({theme:e})=>e.shadows.tableShadow};
    width: ${({theme:e})=>e.spaces[2]};
    left: 0;
  }

  &:after {
    // TODO: make sure to add a token for this weird stuff
    background: linear-gradient(270deg, #c0c0cf 0%, rgba(0, 0, 0, 0) 100%);
    opacity: 0.2;
    position: absolute;
    height: 100%;
    content: ${({$overflowing:e})=>e==="both"||e==="right"?"''":void 0};
    box-shadow: ${({theme:e})=>e.shadows.tableShadow};
    width: ${({theme:e})=>e.spaces[2]};
    right: 0;
    top: 0;
  }
`,cu=p(T)`
  overflow-x: auto;
`,Pu=i.forwardRef(({footer:e,...t},n)=>{const r=i.useRef(null),[a,s]=i.useState(),c=l=>{const d=l.target.scrollWidth-l.target.clientWidth;if(l.target.scrollLeft===0){s("right");return}if(l.target.scrollLeft===d){s("left");return}l.target.scrollLeft>0&&s("both")};return i.useEffect(()=>{r.current.scrollWidth>r.current.clientWidth&&s("right")},[]),o.jsxs(iu,{shadow:"tableShadow",hasRadius:!0,background:"neutral0",children:[o.jsx(lu,{$overflowing:a,position:"relative",children:o.jsx(cu,{ref:r,onScroll:c,paddingLeft:6,paddingRight:6,children:o.jsx(su,{ref:n,...t})})}),e]})}),du=p(zd)`
  & tr:last-of-type {
    border-bottom: none;
  }
`,Vu=({children:e,...t})=>o.jsx(du,{...t,children:e}),uu=p(Ld)`
  border-bottom: 1px solid ${({theme:e})=>e.colors.neutral150};
`,Nu=({children:e,...t})=>o.jsx(uu,{...t,children:e}),fu=p(_d)`
  border-bottom: 1px solid ${({theme:e})=>e.colors.neutral150};

  & td,
  & th {
    padding: ${({theme:e})=>e.spaces[4]};
  }

  & td:first-of-type,
  & th:first-of-type {
    padding: 0 ${({theme:e})=>e.spaces[1]};
  }

  // Resetting padding values and fixing a height
  th {
    padding-top: 0;
    padding-bottom: 0;
    height: 5.6rem;
  }
`,Ou=e=>o.jsx(fu,{...e}),Pr=p(kr)`
  vertical-align: middle;
  text-align: left;
  outline-offset: -4px;

  /**
  * Hack to make sure the checkbox looks aligned
  */
  input {
    vertical-align: sub;
  }
`,Mu=i.forwardRef(({children:e,action:t,...n},r)=>o.jsx(Pr,{color:"neutral600",as:Md,ref:r,...n,children:o.jsxs(R,{children:[e,t]})})),Lu=i.forwardRef(({children:e,...t},n)=>o.jsx(Pr,{color:"neutral800",ref:n,...t,children:e}));p(T)`
  height: 2.4rem;
  width: 2.4rem;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;

  svg {
    height: 1rem;
    width: 1rem;
  }

  svg path {
    fill: ${({theme:e})=>e.colors.primary600};
  }
`;p(T)`
  border-radius: 0 0 ${({theme:e})=>e.borderRadius} ${({theme:e})=>e.borderRadius};
  display: block;
  width: 100%;
  border: none;
`;de(({children:e,startIcon:t,endIcon:n,disabled:r=!1,loading:a=!1,...s},c)=>{const l=r||a;return o.jsxs(mu,{ref:c,disabled:l,"aria-disabled":l,tag:"button",type:"button",gap:2,...s,children:[a?o.jsx(pu,{"aria-hidden":!0,children:o.jsx(ao,{})}):t,o.jsx(M,{variant:"pi",children:e}),n]})});const hu=ie`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(359deg);
  }
`,pu=p.span`
  display: flex;
  animation: ${hu} 2s infinite linear;
  will-change: transform;
`,mu=p(R)`
  border: none;
  background-color: transparent;
  color: ${e=>e.theme.colors.primary600};
  cursor: pointer;

  &[aria-disabled='true'] {
    pointer-events: none;
    color: ${e=>e.theme.colors.neutral600};
  }

  ${ht}
`,gu=i.forwardRef((e,t)=>o.jsx(gt,{ref:t,...e}));gu.displayName="TextInput";i.forwardRef(({disabled:e,hasError:t,id:n,name:r,required:a,resizable:s=!0,...c},l)=>{const{error:d,...h}=he("Textarea"),u=!!d||t,m=h.id??n,f=h.name??r,g=h.required||a;let b;return d?b=`${m}-error`:h.hint&&(b=`${m}-hint`),o.jsx(bu,{borderColor:u?"danger600":"neutral200",$hasError:u,hasRadius:!0,children:o.jsx(xu,{"aria-invalid":u,"aria-required":g,tag:"textarea",background:e?"neutral150":"neutral0",color:e?"neutral600":"neutral800",disabled:e,fontSize:2,hasRadius:!0,ref:l,lineHeight:4,padding:4,width:"100%",height:"100%",id:m,name:f,"aria-describedby":b,$resizable:s,...c})})});const bu=p(T)`
  ${Te()}
`,xu=p(T)`
  display: block;
  border: none;
  resize: ${({$resizable:e})=>e?"vertical":"none"};
  min-height: ${({minHeight:e})=>e||"10.5rem"};

  &::placeholder {
    color: ${({theme:e})=>e.colors.neutral600};
    font-size: ${({theme:e})=>e.fontSizes[2]};
    opacity: 1;
  }

  &:focus-within {
    outline: none;
  }

  &:disabled {
    cursor: not-allowed;
  }
`,zu=i.forwardRef(({offLabel:e,onLabel:t,disabled:n,hasError:r,required:a,id:s,name:c,checked:l,onChange:d,...h},u)=>{const[m=!1,f]=ye({prop:l}),g=m!==null&&!m,{error:b,...x}=he("Toggle"),y=!!b||r,w=x.id??s,$=x.name??c,C=x.required||a;let v;return b?v=`${w}-error`:x.hint&&(v=`${w}-hint`),o.jsxs($u,{position:"relative",hasRadius:!0,padding:1,background:n?"neutral150":"neutral100",borderStyle:"solid",borderWidth:"1px",borderColor:"neutral200",wrap:"wrap",cursor:n?"not-allowed":"pointer",$hasError:y,children:[o.jsx(Un,{hasRadius:!0,flex:"1 1 50%",paddingTop:2,paddingBottom:2,paddingLeft:3,paddingRight:3,justifyContent:"center",background:n&&g?"neutral200":g?"neutral0":"transparent",borderColor:n&&g?"neutral300":g?"neutral200":n?"neutral150":"neutral100",children:o.jsx(M,{variant:"pi",fontWeight:"bold",textTransform:"uppercase",textColor:n?"neutral700":g?"danger700":"neutral600",children:e})}),o.jsx(Un,{hasRadius:!0,flex:"1 1 50%",paddingLeft:3,paddingRight:3,justifyContent:"center",background:n&&m?"neutral200":m?"neutral0":"transparent",borderColor:n&&m?"neutral300":m?"neutral200":n?"neutral150":"neutral100",children:o.jsx(M,{variant:"pi",fontWeight:"bold",textTransform:"uppercase",textColor:n?"neutral700":m?"primary600":"neutral600",children:t})}),o.jsx(wu,{...h,id:w,name:$,ref:u,onChange:S=>{f(S.currentTarget.checked),d?.(S)},type:"checkbox","aria-required":C,disabled:n,"aria-disabled":n,checked:!!m,"aria-describedby":v})]})}),$u=p(R)`
  ${Te()}
`,Un=p(R)`
  padding-block: 0.6rem;
`,wu=p.input`
  height: 100%;
  left: 0;
  opacity: 0;
  position: absolute;
  top: 0;
  z-index: 0;
  width: 100%;
`,yu=de((e,t)=>{const{gap:n=0,gridCols:r=12,...a}=e;return o.jsx(Cu,{ref:t,$gap:n,$gridCols:r,...a})}),Cu=p(T)`
  display: grid;
  grid-template-columns: repeat(${({$gridCols:e})=>e}, 1fr);
  ${({theme:e,$gap:t})=>ft({gap:t},e)}
`,vu=de(({col:e,s:t,xs:n,m:r,...a},s)=>o.jsx(Su,{ref:s,$col:e,$s:t,$xs:n,$m:r,...a})),Su=p(R)`
  grid-column: span ${({$xs:e})=>e??12};
  max-width: 100%;

  ${({theme:e})=>e.breakpoints.small} {
    grid-column: span ${({$s:e,$xs:t})=>e??t??12};
  }

  ${({theme:e})=>e.breakpoints.medium} {
    grid-column: span ${({$m:e,$s:t,$xs:n})=>e??t??n??12};
  }

  ${({theme:e})=>e.breakpoints.large} {
    grid-column: span ${({$col:e,$m:t,$s:n,$xs:r})=>e??t??n??r??12};
  }
`,_u=Object.freeze(Object.defineProperty({__proto__:null,Item:vu,Root:yu},Symbol.toStringTag,{value:"Module"})),ju=gi.enhanceEndpoints({addTagTypes:["DocumentInfo"]}).injectEndpoints({endpoints:e=>({getInfo:e.query({query:()=>"/documentation/getInfos",providesTags:["DocumentInfo"]}),deleteVersion:e.mutation({query:({version:t})=>({url:`/documentation/deleteDoc/${t}`,method:"DELETE"}),invalidatesTags:["DocumentInfo"]}),updateSettings:e.mutation({query:({body:t})=>({url:"/documentation/updateSettings",method:"PUT",data:t}),invalidatesTags:["DocumentInfo"]}),regenerateDoc:e.mutation({query:({version:t})=>({url:"/documentation/regenerateDoc",method:"POST",data:{version:t}})})})}),{useGetInfoQuery:Fu,useDeleteVersionMutation:Bu,useUpdateSettingsMutation:Wu,useRegenerateDocMutation:Hu}=ju,Uu=e=>`${bi}.${e}`;export{Mt as B,Tu as D,Eu as E,R as F,_u as G,Pe as I,Du as L,Au as M,Pu as T,Hu as a,Bu as b,Nu as c,Ou as d,Mu as e,M as f,Uu as g,Vu as h,Lu as i,Ru as j,T as k,zu as l,gu as m,Wu as n,Fu as u};
