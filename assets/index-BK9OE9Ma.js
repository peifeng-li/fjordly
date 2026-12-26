import{G as wc,b as xc,T as yc,C as ua,S as mo,N as Mc,c as go,d as Re,I as yn,M as Ne,e as Wi,F as wa,f as ji,V as dt,g as Ge,h as rt,B as Ea,A as vo,P as qi,i as Nt,j as Wt,k as ke,a as de,O as Rr,l as kc,m as dr,n as Oi,o as Sc,p as Ii,q as Xt,r as Pe,s as Wa,t as bo,u as zc,v as Cc,w as hn,L as Mn,x as Ei,y as $t,Q as ct,E as _r,z as Ma,J as ft,R as Ui,W as Pt,K as ka,X as Gi,Y as Pc,Z as Wr,_ as jr,$ as ja,a0 as xa,a1 as wo,H as qr,a2 as Or,a3 as Ir,a4 as Hi,a5 as Lc,a6 as Tc,a7 as Bc,a8 as Fc,a9 as Ac,aa as Vi,ab as Dc,ac as Rc,ad as _c,ae as vs,D as Ni,U as Ki,af as Wc,ag as jc,ah as qc,ai as Oc,aj as Ic,ak as Ec,al as Uc,am as Gc,an as Hc,ao as Vc,ap as eo,aq as Nc,ar as Kc,as as Yc,at as Xc,au as $c,av as Jc}from"./three-DUQEy-Fq.js";import{v as Zc,m as Qc,s as ef}from"./ambient-CXFMtHQg.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))n(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&n(s)}).observe(document,{childList:!0,subtree:!0});function a(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(r){if(r.ep)return;r.ep=!0;const o=a(r);fetch(r.href,o)}})();const fn={auto:"自动",clear:"晴天",cloud:"阴天",drizzle:"小雨",rain:"大雨",snow:"下雪",fog:"起雾"},jt=Object.keys(fn),Yi=e=>jt[(jt.indexOf(e)+1)%jt.length],tf={spring:[31,21,24,7,2,15],summer:[48,19,16,10,0,7],autumn:[15,22,25,20,2,16],winter:[22,18,0,0,48,12]};function af(e,t,a=Math.random){const n=tf[e].map((o,s)=>jt[s+1]===t?0:o);let r=a()*n.reduce((o,s)=>o+s,0);for(const[o,s]of n.entries()){if(s>0&&r<s)return jt[o+1];r-=s}return jt[n.findLastIndex(o=>o>0)+1]}const nf=e=>e*e*(3-2*e),of={clear:[.046,.036,0,0,.779,0,0],cloud:[.396,.952,0,0,1.084,0,0],drizzle:[.485,.873,.465,.729,.915,0,0],rain:[.859,1,1,1,1.353,0,0],snow:[.731,.868,0,0,.876,1,0],fog:[1,.849,0,0,.358,0,1]};function rf(e,t=Math.random){const a=new Float64Array(7),n=new Float64Array(7);let r,o,s,i,l,c,u,d;function f(){r=e.season,o=s=e.weather||"auto",l=62+t()*53,i=c=1,u=d=0,n.fill(0),n[jt.indexOf(o)]=1}function g(v,h){s=v,i=0,c=h,a.set(n)}function p(v){const h=e.weather||"auto";if((o!==h||r!==e.season)&&(r=e.season,o=h,l=62+t()*53,s!==o&&g(o,1.84)),o==="auto"&&(l-=v)<=0&&(g(af(r,s,t),7.4+t()*5.8),l=68+t()*92),i<c){i=Math.min(i+v,c);const m=nf(i/c);for(let w=0;w<n.length;w++)n[w]=(1-m)*a[w]+m*+(jt[w]===s)}u=Math.max(0,u-v/(s==="clear"?20:33),d)}function x(v,h,m){const w=n[0];let y=v.mist*w,P=v.overcast*w,B=v.rain*w,z=v.damp*w,b=v.breeze*w,F=h.w*w,T=0;const S=.062*Math.sin(m*.423)+.043*Math.cos(m*.219)+.023*Math.sin(m*1.141);for(let A=1;A<n.length;A++){const M=n[A];if(!M)continue;const C=of[jt[A]];y+=C[0]*M,P+=C[1]*M,B+=M*C[2]*(.944+.43*S),z+=C[3]*M,b+=M*C[4]*(1+S*.615),F+=C[5]*M,T+=C[6]*M}return d=n[3]*.677+n[4]*.938,{mist:y,overcast:P,rain:B,damp:Math.max(u,z),breeze:b,snowfall:F,fog:T,override:1-w,fair:n[1],downpour:n[4]}}return f(),{reset:f,advance:p,sample:x,get target(){return s},get progress(){return i/c}}}const to=[250,850],sf=e=>new Promise(t=>setTimeout(t,e));function lf(e){if(e?.type==="error"&&e.target?.tagName==="IMG")return!0;const t=e?.response?.status;return t!==void 0?t===408||t===429||t>=500&&t<600:e?.name==="TypeError"&&/failed to fetch|fetch failed|load failed|network(error| request failed| connection was lost)|terminated/i.test(e.message)}async function Er(e,t=sf){for(let a=0;;a++)try{return await e()}catch(n){if(a===to.length||!lf(n))throw n;await t(to[a])}}function cf(e,t){let a=0;function n(){if(a===to.length){e.onerror=null;return}setTimeout(()=>{e.onerror===n&&e.isConnected&&e.getAttribute("src")===t&&!e.naturalWidth&&(e.src=t)},to[a++])}e.onerror=n,e.src=t}var ff={"maps/betula-snow.webp":"c9889e9a46e3","maps/betula.webp":"1a1427607826","maps/birch.webp":"6544ec898bde","maps/boot.webp":"e1a4fb163e32","maps/botany.webp":"0104138d3fdf","maps/bough-snow.webp":"a2bf34601913","maps/bough.webp":"663a5f891bdd","maps/cane-n.webp":"a613ec205553","maps/cane-r.webp":"ff3889dc222a","maps/cane.webp":"7c782ab297f1","maps/checks.webp":"0c17aa464228","maps/cloud.hdr":"d582f1123d13","maps/cloud.webp":"c9071d624b5f","maps/drifts-ao.webp":"cb1a0492daf8","maps/dusk.hdr":"9a78457c8de3","maps/dusk.webp":"88ea1730a536","maps/eider-n.webp":"69d3a9018908","maps/eider-r.webp":"8812fff027ff","maps/eider.webp":"b38dc46eaa67","maps/field-ao.webp":"93ffbab7a440","maps/fjord.webp":"6ab4ae12500b","maps/fleece-n.webp":"85e281dca131","maps/fleece-r.webp":"3bc1f9cf56c6","maps/fleece.webp":"c2c0ed8ae770","maps/gneiss-n.webp":"39963fbfcc37","maps/gneiss-r.webp":"0c44c06f65a4","maps/gneiss.webp":"a9caaafca699","maps/grain-n.webp":"f78d8fcaf252","maps/grain-r.webp":"58238166ea08","maps/grain.webp":"1a375f8556ab","maps/house-ao.webp":"9c66b0443114","maps/house-light.webp":"b057bf40924a","maps/iris.webp":"9e2b29a2cc63","maps/knit-n.webp":"1a62f08404c9","maps/knit-r.webp":"c76ba9bc80be","maps/knit.webp":"f0153af6b3aa","maps/kurbits.webp":"fd09bbb385a6","maps/leaf-plate.webp":"7da0cbefa1d1","maps/linen-n.webp":"bc037c80ac6e","maps/linen-r.webp":"3db6e15a78a7","maps/linen.webp":"b05720ce5672","maps/meadow-n.webp":"8f4fb5e553be","maps/meadow-r.webp":"93d136f52fa7","maps/meadow.webp":"06b404519f93","maps/milk-n.webp":"c687335a6a83","maps/milk-r.webp":"f373d466a881","maps/milk.webp":"3d8a1684d3a8","maps/mosaic-n.webp":"af5fbfd674a3","maps/mosaic-r.webp":"37d1d1adea5c","maps/mosaic.webp":"2e43d557a122","maps/norge.webp":"8ad1a877980f","maps/painting.webp":"5fd0e28a98f6","maps/pine-n.webp":"58fe969dafce","maps/pine-r.webp":"25db69a9ad4e","maps/pine.webp":"7f97f7b404cf","maps/plait-n.webp":"95cd704b3c23","maps/plait-r.webp":"18c9cc1371a3","maps/plait.webp":"eab349bdb64b","maps/portrait.webp":"f63cb413e6c8","maps/print-bell.webp":"cf8e9ffec7c3","maps/print-briar.webp":"7e45504b182a","maps/print-bud.webp":"5998813b0114","maps/print-check.webp":"f3c02b80e512","maps/print-dobby.webp":"02db4307dc41","maps/print-plaid.webp":"0ec6dbbb2802","maps/print-selbu.webp":"71686c7e1060","maps/print-stripe.webp":"dcca5c43d2d4","maps/print-tick.webp":"8e9b14a1d95f","maps/rime-n.webp":"58d8fc2a8baf","maps/rime-r.webp":"f6403cac7d9a","maps/rime.webp":"2b4d58cc5d32","maps/rings.webp":"18a8d40443b6","maps/room-ao.webp":"290e94594aa5","maps/room-light.webp":"f6e93323f342","maps/room-probe.webp":"87ea7d06d67b","maps/rose.webp":"fb8e0f1caaf4","maps/runner.webp":"1a4c3cf09c89","maps/selbu.webp":"31943fb48c9b","maps/shingle-n.webp":"85b02ec621a2","maps/shingle-r.webp":"d306dde206c6","maps/shingle.webp":"07dedf6ffc29","maps/snowline.webp":"f280b22e16ea","maps/sod-n.webp":"89d2877d3c50","maps/sod-r.webp":"08a4aea65ba2","maps/sod.webp":"edb4ff60de9c","maps/sorbus-snow.webp":"a8e4c3ffb707","maps/sorbus.webp":"ae47193b09f7","maps/spruce-bark.webp":"81d24b85a16b","maps/square-n.webp":"8f2e753859aa","maps/square-r.webp":"654a1dabd04d","maps/square.webp":"a0c98ea0ab01","maps/store-ao.webp":"8e08d57b643f","maps/store-light.webp":"e7a8ee0b7994","maps/sunset.hdr":"d320f900cde0","maps/sunset.webp":"2cac1571d898","maps/tabby.webp":"aac96b70019d","maps/tresses.webp":"7e4a1286e039","maps/tuft.webp":"1e1279f9198d","maps/wool-n.webp":"0607b28cdf9a","maps/wool-r.webp":"15bc7e8076f6","maps/wool.webp":"a5d6b20515f9","maps/yeast-n.webp":"bac5b353402f","maps/yeast-r.webp":"29326b2c6aa5","maps/yeast.webp":"08358490546f","models/almanac.glb":"075853306638","models/blades.glb":"ae19b600d931","models/cutaway.glb":"bdd936c9000c","models/furniture.glb":"393137246777","models/house.glb":"61cf8cd354c2","models/interior.glb":"bf3ed83ac81e","models/jul.glb":"ecdfca9c1091","models/land.glb":"2a51c5afc83d","models/trees.glb":"e24dad61a8df","models/wardrobe.glb":"32c8ba2d2d50","models/winter.glb":"dacf5ad093a6","models/yard.glb":"b751968cefe0","thumbs/ArchedGlass.webp":"f2fab0b98bfc","thumbs/Armoire.webp":"22c3a9312f26","thumbs/Balm.webp":"274dd0729a9e","thumbs/Barrel.webp":"c07ecae145d5","thumbs/Basket.webp":"c8a9a1201927","thumbs/Bathtub.webp":"5f253e481ed0","thumbs/Bear.webp":"5b82920c297e","thumbs/Bed.webp":"b53c9988c750","thumbs/Bedside.webp":"85361092931e","thumbs/Bench.webp":"f8bce3aded7e","thumbs/BerryBowl.webp":"f595d598194d","thumbs/Biscuit.webp":"c809b3213879","thumbs/Blanket.webp":"9ee531340325","thumbs/Bottle.webp":"5c05e11f696b","thumbs/BrushCup.webp":"f56bfd815674","thumbs/Bun.webp":"30bb785dd137","thumbs/CafeChair.webp":"ec0eb25cc30c","thumbs/CafeCurtain.webp":"d3038b6d6aa8","thumbs/Candle.webp":"2093c334934c","thumbs/CaneBed.webp":"74d4b1c82cb3","thumbs/Cat.webp":"8b31418072c8","thumbs/Chair.webp":"e1f1dc6c823c","thumbs/ChairTuft.webp":"2ab8e3564b6a","thumbs/Chest.webp":"8f291572c9ce","thumbs/Club.webp":"a515e54af27e","thumbs/Coffee.webp":"5e7db41d2e10","thumbs/Console.webp":"c9e1108df69d","thumbs/Corner.webp":"e66e64fc3510","thumbs/CornerLamp.webp":"41d2df4cde89","thumbs/CottageBed.webp":"cfb6d52542ec","thumbs/Counter.webp":"952cd0618101","thumbs/Crock.webp":"4afb06599bf6","thumbs/Curtain.webp":"a6e60662f5e8","thumbs/Dala.webp":"903ffe3b22b1","thumbs/Darwin.webp":"9425d38823b4","thumbs/Deckchair.webp":"685d779ff0aa","thumbs/Dessert.webp":"dab68c8d1bd7","thumbs/Dispenser.webp":"32600181e79f","thumbs/Drawers.webp":"18f6ea4e5d0f","thumbs/Eggs.webp":"e4734ba23812","thumbs/FarmTable.webp":"67f21d6677fd","thumbs/FlowerTub.webp":"c7bad037b244","thumbs/FlowersPrint.webp":"209f3f65f608","thumbs/Fridge.webp":"860e71735895","thumbs/Fruit.webp":"bb343278f9d2","thumbs/GableRack.webp":"3ac40aed33f2","thumbs/GardenTable.webp":"d5f6f7663910","thumbs/GlassCabinet.webp":"9e3de9ceebdd","thumbs/Goblet.webp":"6ad280bcf5a9","thumbs/Goose.webp":"14f91de15c60","thumbs/HearthMat.webp":"aed1cb139acb","thumbs/Hytte.webp":"98a9408cbef0","thumbs/IceTray.webp":"50959381b133","thumbs/Jam.webp":"3c0d37e61fef","thumbs/JuiceGlass.webp":"6d4369122c8c","thumbs/JulTree.webp":"2a6598765659","thumbs/Julekurv.webp":"0e1523f31ab3","thumbs/Korn.webp":"a9e6f888f319","thumbs/Ladder.webp":"08033c9dc02c","thumbs/LadderChair.webp":"bead0b61be6c","thumbs/Lamp.webp":"af0c4a5d6f29","thumbs/Lantern.webp":"2936f89e944b","thumbs/Lavender.webp":"ad1feab3a83c","thumbs/Loaf.webp":"982a11854d70","thumbs/LooseLinen.webp":"b218510f1f44","thumbs/LowShelf.webp":"b09abf0606ce","thumbs/Lyre.webp":"a079ddd7bb95","thumbs/Market.webp":"fbfaddfcf692","thumbs/Mat.webp":"899b66126589","thumbs/Milk.webp":"51b5de1f0f4b","thumbs/Mirror.webp":"bd9d4cdb05a2","thumbs/Mug.webp":"af3bd46aef8f","thumbs/MugRack.webp":"722a36443e06","thumbs/Nisse.webp":"7113251e1bb3","thumbs/OpenCase.webp":"ce43264df676","thumbs/OutdoorTree.webp":"88519e36e6d6","thumbs/OvalRug.webp":"5e3111b8d252","thumbs/Parcel.webp":"396cd43eda2e","thumbs/PegRail.webp":"b72dc93bdb5f","thumbs/Pendant.webp":"76098b4b3218","thumbs/Pillow.webp":"36824fc2d125","thumbs/Pitcher.webp":"88c38e41f681","thumbs/PlaitRug.webp":"85a2582c0df5","thumbs/Plant.webp":"ad7fcf334a12","thumbs/Plate.webp":"505e0a9c4bae","thumbs/PlateStack.webp":"e7a89c9e0dae","thumbs/PorcelainLamp.webp":"0328f939baea","thumbs/Portrait.webp":"32bc91a08d76","thumbs/Postcard.webp":"9414b823748a","thumbs/Posy.webp":"6b1c41434e8d","thumbs/Pot.webp":"f6ef28fa4540","thumbs/Potting.webp":"6ed896869cd3","thumbs/Print.webp":"0c2e8d1f4a01","thumbs/Range.webp":"f191e8df78a7","thumbs/ReadingLamp.webp":"1701b37e57db","thumbs/RollSofa.webp":"b52413a0038a","thumbs/Roman.webp":"c3e10f706d58","thumbs/RoundParcel.webp":"e8c0808e5934","thumbs/Rug.webp":"957ef607ce9c","thumbs/RushPendant.webp":"7205ed01b385","thumbs/Sconce.webp":"f4f10f2ef44b","thumbs/Serviette.webp":"8c359a965e01","thumbs/Settle.webp":"13f838f986a7","thumbs/Sewing.webp":"501dfde42ab0","thumbs/Shelf.webp":"d17ac81dc1ed","thumbs/SinkUnit.webp":"5cc3213b0795","thumbs/Sled.webp":"35046c858dca","thumbs/SlimVolumes.webp":"0c5752a93576","thumbs/Smor.webp":"cda97e929b6c","thumbs/Snowman.webp":"aeb79551251c","thumbs/SoapDish.webp":"f0640923a550","thumbs/Sofa.webp":"796ccb57046d","thumbs/SquareStool.webp":"e43f5e12477b","thumbs/Stack.webp":"b81d66db12a9","thumbs/StandingStar.webp":"da3df0c4fb96","thumbs/Stool.webp":"ca84ee4d309d","thumbs/Sunday.webp":"780497bc2a98","thumbs/Supper.webp":"7766dd147fd1","thumbs/SwanNeck.webp":"599dfd68a8f0","thumbs/Table.webp":"ca421eefaf3d","thumbs/TableFork.webp":"68ffb353fd71","thumbs/TableKnife.webp":"a2249b17c2d6","thumbs/TeaGlass.webp":"6755fb8d85a5","thumbs/TeaTable.webp":"cb60a9d93bbc","thumbs/Teaspoon.webp":"e2b71f38f97d","thumbs/Throw.webp":"aa8025dd270a","thumbs/TowelRail.webp":"ac97830785cc","thumbs/Trestle.webp":"6778a15afd51","thumbs/Tumbler.webp":"9c6b15690d8b","thumbs/Vanity.webp":"f4995cb388fc","thumbs/Vase.webp":"2b91b8eeb642","thumbs/VelvetPillow.webp":"2100e7c478da","thumbs/Volumes.webp":"956665b4177c","thumbs/WC.webp":"569d15e4c28b","thumbs/WallFlowers.webp":"87083d0de8f1","thumbs/WaterCan.webp":"e5de658111b9","thumbs/WindowSeat.webp":"9f3b02b74159","thumbs/Wing.webp":"d93c6e89509f","thumbs/Woodpile.webp":"4b507fc04b57"};function kn(e,t){cf(e,Sn("thumbs/"+t+".webp"))}function Sn(e){const t=ff[e];return"./"+e+(t?"?v="+t:"")}const uf=new wc().setMeshoptDecoder(xc),ba=new WeakMap;function df(e){const t=ba.get(e);return t?[t.near,t.far]:[e]}function Ua(e,t){const a=ba.get(e.geometry);a&&(e.geometry=t?a.far:a.near)}function pf(e,t,a){const n=ba.get(e);if(!n)return null;const r=a(n.far);for(const[o,s]of t){const i=r.get(o);if(!i||i===s)continue;const l={near:s,far:i};ba.set(s,l),ba.set(i,l)}return r}function hf(e){const t=e.scenes[1];if(!t||t.name!=="Distance")return;const a=n=>{const r=[];return n.traverse(o=>{o.isMesh&&r.push(o.geometry)}),r};for(const n of t.children){const r=e.scene.getObjectByName(n.name.slice(4));if(!r)continue;const o=a(n);for(const[s,i]of a(r).entries()){const l=o[s];if(!l||i.index===l.index)continue;const c={near:i,far:l};ba.set(i,c),ba.set(l,c)}}}async function xt(e,t){const a=await Er(()=>uf.loadAsync(Sn("models/"+e+".glb"),t));return hf(a),a.scene}const mf=new yc,Dn=new Map;function _e(e,t=!0){return Dn.has(e)||Dn.set(e,Er(()=>mf.loadAsync(Sn("maps/"+e+".webp"))).then(a=>(a.name=e,a.colorSpace=t?mo:Mc,a.flipY=!1,a.anisotropy=4,a.wrapT=a.wrapS=go,a)).catch(a=>{throw Dn.delete(e),a})),Dn.get(e)}async function qa(e,t=!1){const a=await _e(e,t);return a.channel=1,a.wrapT=a.wrapS=ua,a}const Xi={grain:"Falu Ochre Linen Tar Birch Steps Juniper Balsam Earth MilkPaint MainLid MainEast MainWest MainSouth MainPanel Skirting Hewn WingBeam BathBeam Cedar Ash Oxide BirchBark",gneiss:"Stone Lime Slate Fireclay Clinker",sod:"Sod",meadow:"Ground",pine:"FruitWood Sawn Cleft Oiled Birchwood Floorboard KFloorboard Sage TopWood MouldedOak Spool Miniature MiniTrim",cane:"Caning",milk:"ChalkPaint PaintedBoards WingLid BathLid KPanel PeaGreen Moulding Wainscot Larder Limewash",mosaic:"Mosaic",yeast:"Crust Rye Dough",eider:"Eider",fleece:"Teddy Paw",plait:"Jute WovenEdge WovenStripe",wool:"Wool DuskBlue Rust Runner Velvet Down Upholstery SeatLinen Boucle LooseSeat BenchPad BackLinen",knit:"Knit Vadmel WinterFlax",rime:"Powder",linen:"PreserveLinen CrispLinen FrenchSeam Flax HeadCloth Coverlet DustRuffle Bedlinen Ticking BearBow Gingham Pleat Nest CurtainPrint Drape Hem Skirt RibbonWeave Clothbound Doll Bias Bolster ThreadBox Tulip Awning SilkBinding"};async function ra(e){const[t,a,n]=await Promise.all([_e(e),_e(e+"-n",!1),_e(e+"-r",!1)]);return{map:t,normalMap:a,roughnessMap:n}}const $i={SplitEnd:"rings",PreserveLinen:"checks",FjordPainting:"painting",Botany:"botany",Gingham:"checks",Rose:"rose",Runner:"runner",Velvet:"tabby"};function gf(){return Promise.all([...Object.keys(Xi).map(ra),...Object.values($i).map(e=>_e(e))])}async function Kt(e){const t=new Map;e.traverse(a=>{if(!a.isMesh)return;a.castShadow=a.receiveShadow=!0;const n=a.material;t.has(n.name)||t.set(n.name,new Set),t.get(n.name).add(n),["Flint","BottleGreen"].includes(n.name)&&(a.castShadow=!1,n.transparent=!0,n.depthWrite=!1,n.opacity=.32),n.name==="CaseGlass"&&(n.transparent=!0,n.depthWrite=!1,n.opacity=.166,a.castShadow=!1),["Opal","Tulip","Pleat","flame"].includes(n.name)&&(a.castShadow=!1,n.emissive.setHex(16759662).multiplyScalar({Opal:2.6,Tulip:.43,Pleat:.57,flame:9}[n.name])),n.name==="Heather"&&(a.castShadow=!1),n.name==="LanternCore"&&(a.castShadow=!1,n.emissive.setHex(16755796).multiplyScalar(4.6))}),await Promise.all(Object.entries(Xi).map(async([a,n])=>{const r=n.split(" ").flatMap(s=>Array.from(t.get(s)||[]));if(!r.length)return;const o=await ra(a);for(const s of r)Object.assign(s,o),s.normalScale.set(.77,-.77),s.roughness=Math.min(1.08,.43+s.roughness*.76),s.name==="Dough"&&s.normalScale.set(.46,-.46),s.name==="Rye"&&s.normalScale.set(1.14,-1.14),(s.name==="Velvet"||s.name==="Down")&&s.normalScale.set(.19,-.19),s.name==="Falu"&&s.color.setHex(9849669),(s.name==="Ground"||s.name==="Sod")&&s.normalScale.set(.46,-.46)}));for(const[a,n]of Object.entries($i))if(t.has(a)){const r=await _e(n);for(const o of t.get(a))o.map=r}return t}function Jt(e){return()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296}function ya(e,t,a,n=null,r=0){e.updateWorldMatrix(!0,!0);const o=new Re,s=new Map;for(let i=0;i<t.length;i++){const l=t[i].elements,c=r?Math.floor(l[12]/r)+Math.floor(l[14]/r)*256:0;s.has(c)||s.set(c,[]),s.get(c).push(i)}return e.traverse(i=>{if(i.isMesh)for(const l of s.values()){const c=new yn(i.geometry,i.material,l.length),u=new Ne;for(let d=0;d<l.length;d++){const f=l[d];c.setMatrixAt(d,u.multiplyMatrices(t[f],i.matrixWorld)),n&&c.setColorAt(d,n[f])}c.name=e.name+"_"+i.material.name,c.castShadow=i.castShadow,c.receiveShadow=i.receiveShadow,o.add(c)}}),a.add(o),o}const ia={value:1},Ga=`
  uniform float windGain;
  const vec2 eastWind=vec2(.944,-.33);
  vec2 gust(vec2 p,float t){
    float along=dot(p,eastWind);
    float across=dot(p,vec2(.33,.944));
    float front=along-.22*across-2.86*t;
    float pulse=.53+.325*sin(.576*front+.674*sin(across*.729-t*.47));
    float swing=.112*sin(.904*front+.73*across-t*.73)+.143*sin(1.997*front-t*.43);
    return windGain*(eastWind*(pulse+swing)+vec2(.33,.944)*(.186*sin(.442*front-t+.917*across)));
  }
`,ao=Ga+`
  #ifdef USE_INSTANCING
    vec3 inBladeFrame(vec2 v){
      mat3 m=mat3(instanceMatrix);
      vec3 inverseScale=1./max(vec3(.0001),vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2])));
      return (vec3(v.x,0.,v.y)*m)*inverseScale;
    }
  #endif
`;function Ro(e,t,a,n=!1,r=!1){e.uniforms.windGain=ia,e.uniforms.breeze=t,e.uniforms.burden=a,e.vertexShader=ao+`uniform float breeze,burden;
`+e.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    #ifdef USE_INSTANCING
      vec3 tip=(instanceMatrix*vec4(transformed,1.)).xyz;
      vec2 base=instanceMatrix[3].xz;
      float h=max(0.,tip.y);
      float wave=breeze-h*.093;
      vec2 push=gust(base,wave);
      vec2 movement=push*${n?"min(.039,.184*h*h)":"min(.107,.00149*h*h)"};
      ${r?`
        float tremble=sin(dot(tip.xz,vec2(4.032,2.28))+.813*h-5.09*breeze);
        movement+=vec2(.0084,-.0046)*(1.-uv.y)*tremble*(.29+length(push));
      `:""}
      transformed+=inBladeFrame(movement*(1.-.45*burden));
      ${n?"":`
        // Yielding boughs. Limit the bend to the soft outer branches,
        // leaving the central stem and the far side of the tree in place.
        // Twigs, berries and leaves undergo exactly the same bend.
        vec2 treeToEye=cameraPosition.xz-base;
        float radius2=dot(treeToEye,treeToEye);
        if(radius2<17.64){
          vec3 offset=tip-cameraPosition;
          float proximity=1.-smoothstep(.053,2.182,dot(offset,offset));
          vec2 reach=tip.xz-base;
          float flex=smoothstep(.027,.651,dot(reach,reach));
          float give=flex*proximity;
          float fold=min(.627,.407*inversesqrt(.02+dot(reach,reach)));
          transformed+=inBladeFrame(-give*fold*reach);
          transformed.y+=give*smoothstep(-.487,.304,offset.y)*.218/length(instanceMatrix[1].xyz);
        }
      `}
    #endif
  `)}const Ur=`
  bool underRoof(vec3 p){
    vec2 store=mat2(.9669,.2552,-.2552,.9669)*(p.xz-vec2(-8.433,.34));
    vec2 logs=mat2(.69527,-.71875,.71875,.69527)*(p.xz-vec2(9.619,-2.533));
    return (abs(p.x)<4.92&&abs(p.z)<3.93&&p.y<5.52-.557*abs(p.z))
        || (abs(p.x-6.14)<1.98&&abs(p.z)<3.32&&p.y<4.76-.427*abs(p.z))
        || (abs(p.x)<1.88&&p.z>2.92&&p.z<5.26&&p.y<3.96-.463*abs(p.x))
        || (abs(store.x)<2.067&&abs(store.y)<1.967&&p.y<4.55-.512*abs(store.x))
        || (abs(logs.x)<1.79&&abs(logs.y)<.93&&p.y<2.32+.266*logs.y);
  }
`;function vf({scene:e,day:t,renderer:a}){const n=Jt(3251),r=10324,o=new Wi;o.setAttribute("position",new wa([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),o.setIndex([0,1,2,0,2,3]),o.setAttribute("drop",new ji(Float32Array.from({length:r*4},n),4)),o.instanceCount=r;const{seconds:s,night:i,weather:l,windGain:c}=t.uniforms,u={value:new dt(1280,800)},d=new Ge({uniforms:{seconds:s,night:i,weather:l,windGain:c,screen:u},transparent:!0,depthWrite:!1,vertexShader:Ga+Ur+`
      uniform float seconds;
      uniform vec2 screen;
      uniform vec4 weather;
      attribute vec4 drop;
      varying vec2 card;
      varying float opacity;
      void main(){
        card=position.xy;
        // Stagger the falls. At a new height a new drop is born laterally
        // offset, above the visible part of the preceding trajectory.
        float speed=4.43+2.143*drop.w;
        float cycle=drop.y+seconds*speed/10.6;
        float age=fract(cycle);
        vec2 start=drop.xz*21.+floor(cycle)*vec2(7.13,11.57);
        vec2 p=mod(start-cameraPosition.xz+10.5,21.)-10.5+cameraPosition.xz;
        vec2 wind=eastWind*(.51+.423*weather.z)+gust(p,seconds-age*.58)*.715;
        p+=wind*((age-.5)*10.6/speed);
        vec3 centre=vec3(p.x,9.-10.6*age,p.y);
        vec3 trail=vec3(wind.x,-speed,wind.y)*(.0064+.0063*drop.w)*(.885+.293*weather.z);
        vec4 head=projectionMatrix*viewMatrix*vec4(centre+trail,1.);
        vec4 tail=projectionMatrix*viewMatrix*vec4(centre-trail,1.);
        vec2 delta=(head.xy/max(.01,head.w)-tail.xy/max(.01,tail.w))*screen;
        vec2 side=vec2(delta.y,-delta.x)/max(.01,length(delta));
        vec4 clip=mix(tail,head,position.y*.5+.5);
        float fade=smoothstep(.56,1.711,clip.w)*(1.-smoothstep(5.89,9.1,length(centre-cameraPosition)));
        float width=clamp(.655+drop.w*.246+.734/max(.27,clip.w),.923,2.44);
        clip.xy+=side*position.x*width*2.*clip.w/screen;
        gl_Position=clip;
        float density=smoothstep(.0,.232,weather.z-fract(dot(drop.xz,vec2(56.31,71.16)))*.803);
        opacity=density*fade*(.143+.141*drop.w*drop.w)*(.51+.49*weather.z);
        if(underRoof(centre+trail)||underRoof(centre-trail))opacity=0.;
      }`,fragmentShader:`
      varying vec2 card;
      varying float opacity;
      uniform float night;
      void main(){
        float a=opacity*(1.-smoothstep(.08,1.,abs(card.x)))*(1.-smoothstep(.13,1.,abs(card.y)));
        if(a<.009)discard;
        gl_FragColor=vec4(mix(vec3(.722,.759,.781),vec3(.134,.171,.222),night),a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),f=new rt(o,d);f.name="Regn",f.frustumCulled=!1,f.renderOrder=75,e.add(f);function g(p=!1){f.visible=!p&&l.value.z>.002,f.visible&&a.getDrawingBufferSize(u.value)}return{drops:f,update:g}}function xe(e,t,a,n){const r=e.onBeforeCompile.bind(e),o=e.customProgramCacheKey();e.customProgramCacheKey=()=>o+"#"+t,e.onBeforeCompile=(s,i)=>{r(s,i),Object.assign(s.uniforms,a),n(s)}}function va(e,t,a,n=new Set){e.traverse(r=>{if(!r.isMesh||n.has(r.material))return;const o=r.material;if(a==="turf"&&o.name!=="Heather")return;n.add(o);const s=a==="grass"||a==="turf";xe(o,s?"grass":"frost",{jul:t},i=>{i.fragmentShader=`uniform float jul;
`+i.fragmentShader.replace("#include <clipping_planes_fragment>",`
        #include <clipping_planes_fragment>
        if(jul>0. && jul<1.){
          float noise = fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
          if(`+(s?"noise < jul":"noise >= jul")+`)discard;
        }
      `),s&&(i.fragmentShader=i.fragmentShader.replace("#include <clipping_planes_fragment>",`
          #include <clipping_planes_fragment>
          if(jul>=.99998)discard;
        `))})})}async function bs(e,t,a=new Set){const n=[];e.traverse(r=>{if(!r.isMesh||a.has(r.material))return;const o=r.material;["Needles","Leaves","RowanLeaf"].includes(o.name)&&(a.add(o),n.push(_e(o.map.name+"-snow").then(s=>{s.wrapS=s.wrapT=ua,xe(o,"snowyTwigs",{frostAtlas:{value:s},branchWeight:t},i=>{i.fragmentShader=`uniform sampler2D frostAtlas; uniform float branchWeight;
`+i.fragmentShader.replace("#include <map_fragment>",`
          vec4 twig = texture2D(map,vMapUv);
          if(branchWeight>0.){
            vec4 pale=texture2D(frostAtlas,vMapUv);
            pale.a=min(1.,pale.a*1.36);
            twig=mix(twig,pale,branchWeight);
          }
          diffuseColor*=twig;
        `)})})))}),await Promise.all(n)}function bf(e){const t=Jt(1221),a=[],n=[];for(let l=0;l<1540;l++)a.push(t()*27,t()*12,t()*27),n.push(t(),t(),t());const r=new Ea;r.setAttribute("position",new wa(a,3)),r.setAttribute("seed",new wa(n,3));const o={windGain:ia,jul:e,seconds:{value:0},height:{value:800},lightness:{value:1}},s=new Ge({uniforms:o,transparent:!0,depthWrite:!1,vertexShader:Ga+Ur+`
      attribute vec3 seed;
      varying float sharp,opacity;
      uniform float jul,seconds,height;
      void main(){
        float t=seconds+18.*seed.y;
        vec3 p=position;
        p.xz+=eastWind*.267*t+vec2(.276*cos(t*.8+position.y),.181*sin(.943*t+position.x));
        p.y=mod(p.y-(.51+.61*seed.x)*t,12.)-.739;
        p.xz=mod(p.xz-cameraPosition.xz+13.5,27.)-13.5+cameraPosition.xz;
        p.xz+=gust(p.xz,seconds)*(.194+seed.x*.334);
        bool under=underRoof(p);
        vec4 v=viewMatrix*vec4(p,1.);
        gl_Position=projectionMatrix*v;
        float depth=max(.01,-v.z);
        float fade=smoothstep(.27,1.42,depth)*(1.-smoothstep(9.,13.4,distance(p.xz,cameraPosition.xz)));
        sharp=smoothstep(.5,2.67,depth)*(1.-.76*smoothstep(6.,13.,depth));
        float r=(.009+.031*seed.z*seed.z)*.5*height*projectionMatrix[1][1]/depth;
        gl_PointSize=clamp(r*(1.+2.3*(1.-sharp)),1.,height*.035);
        opacity=under?0.:jul*fade*(.415+.47*seed.z)*(.24+.76*sharp);
      }`,fragmentShader:`
      varying float sharp,opacity;
      uniform float lightness;
      void main(){
        float r=length(gl_PointCoord-.5)*2.;
        float a=opacity*(1.-smoothstep(.52*sharp,1.,r));
        if(a<.01)discard;
        gl_FragColor=vec4(vec3(.873,.933,1.025)*lightness,a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),i=new qi(r,s);return i.name="Snø",i.frustumCulled=!1,i.renderOrder=76,i}function wf(e){const t=new Ea,a={jul:e,brightness:{value:1},height:{value:800}},n=new Ge({uniforms:a,transparent:!0,depthWrite:!1,blending:vo,vertexShader:`
      attribute vec2 magnitude;
      uniform float height;
      varying float intensity;
      void main(){
        vec4 v=modelViewMatrix*vec4(position,1.);
        v.xyz*=1.-.055/max(.411,-v.z);
        gl_Position=projectionMatrix*v;
        gl_PointSize=clamp(magnitude.x*height*projectionMatrix[1][1]*.5/max(.171,-v.z),1.7,245.);
        intensity=magnitude.y;
      }`,fragmentShader:`
      varying float intensity;
      uniform float jul,brightness;
      void main(){
        float r=length(gl_PointCoord-.5)*2.;
        if(r>1.)discard;
        float a=(1.-smoothstep(0.,1.,r))*(exp(-r*4.11)*.68+1.4*exp(-r*12.1));
        gl_FragColor=vec4(vec3(1.52,.736,.239)*brightness,jul*a*intensity);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),r=new qi(t,n);r.name="Levende lys",r.frustumCulled=!1,r.renderOrder=74;const o=6144,s=new Nt(new Float32Array(3*o),3),i=new Nt(new Float32Array(2*o),2);t.setAttribute("position",s),t.setAttribute("magnitude",i);function l(c){let u=0;for(const[d,f,g,p,x]of c){if(u===o)break;s.setXYZ(u,d,f,g),i.setXY(u++,p,x)}s.needsUpdate=i.needsUpdate=!0,t.setDrawRange(0,u)}return{points:r,uniforms:a,reset:l}}class xf{feet=Array.from({length:6},()=>new Wt(0,0,0,0));direction=Array.from({length:6},()=>new dt);count=0;uniforms={stepsInGrass:{value:this.feet},stride:{value:this.direction},brushing:{value:!1}};get active(){return this.uniforms.brushing.value}clear(){for(const t of this.feet)t.set(0,0,0,0);for(const t of this.direction)t.set(0,0);this.count=0,this.uniforms.brushing.value=!1}press(t,a,n=0,r=0,o=-1){const s=this.count++%this.feet.length;this.direction[s].set(r,o).normalize(),this.feet[s].set(t,a,1,n),this.uniforms.brushing.value=!0}settle(t){if(!this.active)return;let a=!1;for(const n of this.feet)n.z<=0||(n.w+=t,n.z=1-ke.smoothstep(n.w,.15,1.934),n.z>0&&(a=!0));this.uniforms.brushing.value=a}walk(t,a,n,r){const o=Math.floor(t.step/Math.PI);if(t.rest||t.winter>=.55||o===Math.floor(r/Math.PI)||t.step<=r||t.speed<.24)return;const s=t.x-a,i=t.z-n,l=Math.hypot(s,i);if(l<1e-4||l>.45)return;const c=(o*Math.PI-r)/(t.step-r),u=o%2?.105:-.105,d=c+(.071+.012*t.speed)/l;this.press(a+s*d+Math.cos(t.yaw)*u,n+i*d-Math.sin(t.yaw)*u,0,s,i)}}const pr=`
  uniform vec4 stepsInGrass[6];
  uniform vec2 stride[6];
  uniform bool brushing;
  vec3 pressure(vec2 base){
    vec3 flex=vec3(0.);
    if(brushing&&distance(base,cameraPosition.xz)<4.){
      for(int i=0;i<6;i++){
        vec3 foot=stepsInGrass[i].xyz;
        vec2 offset=base-foot.xy;
        // Flatten a longer strip under the sole and brush the tips
        // forward. Keep the blades visible over the soil.
        vec2 dir=stride[i];
        vec2 spread=offset-.274*dot(offset,dir)*dir;
        float w=foot.z*(1.-smoothstep(.029,.308,length(spread)));
        if(w>flex.y){
          vec2 lean=.71*offset+.155*dir;
          flex=vec3(lean.x,w,lean.y);
        }
      }
    }
    return flex;
  }
`;function Fe(e,t){const a=Math.max(Math.abs(e)-5.25,Math.abs(t)-5.75,0);return-.018+Math.min(a*.19,1)*(.173*Math.sin(.68*e+.15*t)*Math.cos(.53*t)+.09*Math.sin(e*1.13+.73*t)+.044*Math.cos(t*1.84))-.52*Math.max(0,-t-11.5)-.29*Math.max(0,Math.abs(e)-15)-.022*Math.max(0,t-17)}async function yf(e){const[t,a,n,r]=await Promise.all([xt("land"),_e("tuft"),qa("field-ao"),xt("blades")]);a.wrapT=ua;const o=t.getObjectByName("Field");await Kt(o),o.castShadow=!1,o.material.aoMap=n,o.material.aoMapIntensity=.613,o.material.color.setHex(13030089),e.add(o),o.material.normalScale.set(.805,-.805);const s=new de(0,1,0),i=new de;function l(L,k,O,E,N=0){i.set(Fe(k-.142,O)-Fe(k+.142,O),2*.142,Fe(k,O-.142)-Fe(k,O+.142)).normalize(),L.position.set(k,Fe(k,O)+N,O),L.quaternion.setFromUnitVectors(s,i),L.rotateY(E)}const c={value:1.47},u=new xf,d=Jt(1407),f=new Rr,g=new Re;g.name="Meadow",e.add(g);const p=new kc({name:"Blades",color:13553846,map:a,side:Xt,roughness:.95,vertexColors:!0,blending:Ii,blendSrc:Sc,blendDst:Oi,blendSrcAlpha:dr});p.onBeforeRender=L=>{p.depthWrite=(L.getRenderTarget()?.samples??0)>1},p.onBeforeCompile=L=>{L.uniforms.windGain=ia,L.uniforms.breeze=c,Object.assign(L.uniforms,u.uniforms),L.vertexShader=ao+pr+`uniform float breeze;
`+L.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      float h=1.-uv.y;
      vec3 tip=(instanceMatrix*vec4(transformed,1.)).xyz;
      vec2 base=instanceMatrix[3].xz;
      float height=length(instanceMatrix[1].xyz);
      vec2 push=gust(base,breeze);
      vec3 down=tip.y<1.1?pressure(base):vec3(0.);
      vec2 lean=push*.143*height+down.xz*down.y*.416;
      transformed+=inBladeFrame(lean*h*h);
      transformed.y-=h*(.029*dot(push,push)+down.y*.878);
    `).replace("#include <defaultnormal_vertex>",`
      #include <defaultnormal_vertex>
      transformedNormal = mat3(viewMatrix)*vec3(0.,1.,0.);
    `),L.fragmentShader=L.fragmentShader.replace("#include <alphatest_fragment>",`
      float tilt=abs(dot(normalize(vViewPosition),mat3(viewMatrix)*vec3(0.,1.,0.)));
      float overhead=smoothstep(.164,.714,tilt)*(1.-smoothstep(1.901,4.49,length(vViewPosition)));
      diffuseColor.a*=1.-overhead*(.564+.152*smoothstep(.58,.916,vMapUv.y));
      diffuseColor.a=smoothstep(.135,.83,diffuseColor.a);
      if(diffuseColor.a<.134)discard;
    `).replace("#include <normal_fragment_begin>",`
      #include <normal_fragment_begin>
      normal *= faceDirection;
    `)};for(let L=0;L<3;L++){const k=[],O=[];for(let N=0;N<6300;N++){const Y=(d()-.5)*35,V=(d()-.5)*33;if(Math.abs(Y-6)<1.69&&Math.abs(V)<2.91||Math.abs(Y)<4.39&&Math.abs(V)<3.22||Math.abs(Y)<1.63&&V>3.1&&V<4.98)continue;const _=Math.abs(Y-.27*Math.sin(.738*(V-5.46))+.151*Math.sin(.449*(V-5.46)))<.776+d()*.313&&V>4.65;if(_&&(d()>.11||Math.abs(Y)<.71))continue;const q=Math.max(Math.abs(Y)-4.35,Math.abs(V)-3.2),K=Math.sin(Y*.67+V*.43)*.16+Math.sin(-Y*.51+V*.71)*.16,I=Math.max(.531,.483+d()*.625+K)*(_?.49:1);l(f,Y,V,d()*6.283,-.006),f.scale.set(.47+d()*.513,Math.min(I,1.33),.596+d()*.462),f.updateMatrix();const U=(.973+d()*.344+K*.31)*Math.min(1,.49+q*.57),ae=new Pe(U*.98,U,U*(.83+d()*.27));V<-11.5&&f.position.y<-.666-.183*Math.sin(Y*3.04)||(k.push(f.matrix.clone()),O.push(ae))}const E=t.getObjectByName("Tuft"+L);E.material=p,E.receiveShadow=!0,ya(E,k,g,O,6).renderOrder=4}const x=new Re;x.name="Turf",e.add(x);const v=[],h=[];for(let L=0;L<2216;L++){const k=L<176,O=L>=1840,E=O?4.65+d()*3.392:(d()*2-1)*(k?1.746:4.864),N=O?(d()*2-1)*3.19:k?3.34+d()*1.68:(d()*2-1)*3.784,Y=O?4.46-.427*Math.abs(N)+.138:k?3.602-.463*Math.abs(E)+.127:5.18-Math.abs(N)*.56+.196,V=d()*.77+.34+.105*Math.sin(E*6-N);f.position.set(E,Y,N),f.rotation.set(k?0:Math.sign(N)*.501,0,k?-Math.sign(E)*.434:0),f.rotateY(d()*Math.PI*2),f.scale.set(.74,V,.59+d()*.55),f.updateMatrix(),v.push(f.matrix.clone());const _=.83+d()*.42;h.push(new Pe(_*1.03,_*.96,_*.93))}ya(t.getObjectByName("Tuft1"),v,x,h).renderOrder=4;const m=r.getObjectByName("Sprigs");m.updateWorldMatrix(!0,!1);const w={value:new dt(m.matrixWorld.elements[5],m.matrixWorld.elements[13])},y=new yn(m.geometry,m.material,668);y.frustumCulled=!1,y.receiveShadow=!0,y.name="Near sprigs",y.instanceMatrix.setUsage(Wa),y.material.onBeforeCompile=L=>{L.uniforms.windGain=ia,L.uniforms.meadowTime=c,Object.assign(L.uniforms,u.uniforms,{patchY:w}),L.vertexShader=ao+pr+`uniform vec2 patchY; uniform float meadowTime;
`+L.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 centre=instanceMatrix[3].xyz;
      float dist=distance(cameraPosition.xz,centre.xz);
      float bury=smoothstep(2.236,3.082,dist);
      float h=max(0.,transformed.y*patchY.x+patchY.y+.012);
      vec2 base=(instanceMatrix*vec4(transformed,1.)).xz;
      vec3 down=pressure(base);
      vec2 push=gust(base,meadowTime);
      transformed+=inBladeFrame(h*h*1.297*push+down.xz*down.y*.518*smoothstep(.004,.119,h));
      transformed.y-=(max(0.,h-.024)*.861*down.y+.071*h*dot(push,push))/patchY.x;
      transformed.y-=bury*.321/max(.01,length(instanceMatrix[1].xyz));
    `),L.fragmentShader=L.fragmentShader.replace("#include <normal_fragment_begin>",`
      #include <normal_fragment_begin>
      normal=normalize(normal*.348+mat3(viewMatrix)*vec3(0.,.794,0.));
    `)},g.add(y);const P=.237,B=new Map;m.geometry.boundingBox||m.geometry.computeBoundingBox();const z=new de(.223,.077,.223);for(let L=-78;L<=78;L++)for(let k=-66;k<=79;k++){const O=(L+d()-.5)*P,E=(k+d()-.5)*P;if(Math.abs(O-6)<1.72&&Math.abs(E)<2.95||Math.abs(O)<4.432&&Math.abs(E)<3.293||Math.abs(O)<1.72&&E>3.15&&E<5.37||Math.abs(O-.27*Math.sin(.738*(E-5.46))+.151*Math.sin(.449*(E-5.46)))<.832&&E>4.956||E<-13.22)continue;l(f,O,E,d()*Math.PI*2,-.006);const Y=.586+.477*d();if(f.scale.set(.651*Y,Y,.651*Y),f.updateMatrix(),E<-11.5&&f.position.y<-.694-.139*Math.sin(O*3.04))continue;const V=f.matrix.clone().multiply(m.matrixWorld),_=m.geometry.boundingBox.clone().applyMatrix4(V).expandByVector(z);B.set(L*256+k,{transform:V,bounds:_})}const b=new bo,F=new Ne,T=new de,S=new de,A=new de;let M,C,R;function j(L){const{position:k,fov:O,aspect:E}=L,N=Math.round(k.x/P),Y=Math.round(k.z/P),V=N*256+Y;if(L.getWorldDirection(S),!(V===M&&O===C&&E===R&&A.distanceToSquared(S)<81e-6&&T.distanceToSquared(k)<.001)){M=V,C=O,R=E,T.copy(k),A.copy(S),b.setFromProjectionMatrix(F.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse)),y.count=0;for(let _=-14;_<=14;_++)for(let q=-14;q<=14;q++){if(_*_+q*q>204)continue;const K=B.get(V+_*256+q);K&&b.intersectsBox(K.bounds)&&y.setMatrixAt(y.count++,K.transform)}y.instanceMatrix.needsUpdate=!0}}return{field:o,grass:g,roofs:x,wind:c,around:j,trail:u}}const la={x:-8.433,z:.34,angle:.258},{x:_t,z:Oa,angle:Gr}=la,no=Math.cos(Gr),oo=Math.sin(Gr),Ot=Fe(_t,Oa),Mf=Ot+.98;function xo(e,t){return{x:_t+e*no+t*oo,z:Oa+t*no-e*oo}}function ca(e,t){return{x:(e-_t)*no-(t-Oa)*oo,z:(t-Oa)*no+(e-_t)*oo}}function zn(e,t){if(Math.abs(e-_t)>2||Math.abs(t-Oa)>2)return!1;const a=ca(e,t);return Math.abs(a.x)<1.438&&a.z>=-1.298&&a.z<=1.49}function Ji(e,t,a=0){if(Math.abs(e-_t)>2.531||Math.abs(t-Oa)>3.33)return null;const n=ca(e,t);return n.z<=1.49&&n.z>=-1.298&&Math.abs(n.x)<1.438?Mf:Math.abs(n.x)>.594||n.z<1.49||n.z>2.99?null:Ot+.111+.155*Math.min(5,Math.floor((2.99-n.z)/.25))+.051*a}function kf(e,t){if(e.x>_t+2&&t.x>_t+2||e.x<_t-2&&t.x<_t-2)return!0;const a=ca(e.x,e.z),n=ca(t.x,t.z);for(const r of[-1.338,1.338]){const o=(r-a.x)/(n.x-a.x);if(o>0&&o<1&&Math.abs(a.z+o*(n.z-a.z))<1.405)return!1}for(const r of[-1.207,1.355]){const o=(r-a.z)/(n.z-a.z);if(o>0&&o<1){const s=Math.abs(a.x+o*(n.x-a.x));if(s<1.361&&(r<0||s>.47||(e.store??1)<.825))return!1}}return!0}const Sf=[[0,-.921,2.336,.429,1.7685,1.338],[1.1065,.142,.42,1.553,1.777,.419],[1.1745,.142,.284,1.553,2.248,.363],[1.181,.142,.271,1.553,2.665,.497]];function Zi(){const e=[];function t(a,n,r,o,s=0,i=.98,l,c=null){const u={id:"store_"+a,kind:n,...xo(r,o),angle:Gr+s,y:Ot+i,parent:c};u.x=Math.round(u.x*1e9)/1e9,u.z=Math.round(u.z*1e9)/1e9,l&&(u.style=l),e.push(u)}return t("grain","Barrel",-1.009,-.363,.061),t("malt","Barrel",-1.011,.221,-.171),t("sack","Korn",-1.015,.752,-.237),t("oats","Korn",-.472,-.402,.337),t("bottle","Bottle",-.848,-.942,.232,1.7685),t("pot","Pot",.779,-.907,-.241,1.7685),t("loaf","Loaf",-.38,-.89,.263,1.7685),t("plum","Jam",-.028,-.921,.04,1.7685,{cloth:["plaid","#676f55","#ebe2ce"]}),t("churn","Pitcher",1.1,.478,-1.463,1.777),t("kitchen","Crock",1.084,-.217,-1.12,1.777),t("cup","Mug",1.106,.212,-1.831,1.777),t("red","Jam",1.148,.336,-1.492,2.248),t("blue","Jam",1.156,.148,-1.431,2.248,{cloth:["check","#556c7e"]}),t("apple","Jam",1.143,-.019,-1.691,2.248,{cloth:["tick","#8d5639","#ebdfc9"]}),t("ceramic","Plate",1.18,-.322,-1.544,2.248),t("wine","Bottle",1.169,.489,-1.469,2.665),t("press","Bottle",1.178,.343,-1.561,2.665),e}let Ca;function Hr(){if(Ca)return Ca;const e=128,t=new Uint8Array(e*e*4);for(let a=0;a<e*e;a++){let n=((a%e+.5)/e-.5)**2+((Math.floor(a/e)+.5)/e-.5)**2;t.set([255,255,255,Math.round(255*Math.max(0,1-4*n)**3)],4*a)}return Ca=new hn(t,e,e),Ca.magFilter=Mn,Ca.needsUpdate=!0,Ca}function Xn(e,t,a,n=0){const r=new zc({map:Hr(),color:e,transparent:!0,opacity:a,depthWrite:!1,blending:vo,fog:!1});n&&(r.customProgramCacheKey=()=>"wickAura",r.onBeforeCompile=s=>{s.uniforms.wickClearance={value:n},s.vertexShader=`uniform float wickClearance;
`+s.vertexShader.replace("gl_Position = projectionMatrix * mvPosition;",`
        vec4 front=mvPosition;
        front.z+=min(wickClearance,max(0.,-front.z-.085));
        gl_Position=projectionMatrix*mvPosition;
        vec4 cap=projectionMatrix*front;
        gl_Position.z=cap.z*gl_Position.w/max(.0001,cap.w);
      `)});const o=new Cc(r);return o.scale.set(t,t,1),o}function hr(e,t,a){const n=new Ei({map:Hr(),color:1314311,transparent:!0,opacity:a,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),r=new rt(new $t(e,t),n);return r.rotation.x=-Math.PI/2,r}const Vr=[[-11.54,9.4,-1.28,9.4],[1.28,9.4,11.54,9.4],[11.54,9.4,11.54,-6.2],[-11.54,9.4,-11.54,-5.88]],wt={x:9.619,z:-2.533,angle:-.802},ro={x:6.92,z:4.675},yo=[["BirchTree",-5.667,5.132,.884],["BirchTree",6.411,-5.822,.81],["BirchTree",-9.761,-6.672,1.013],["BirchTree",11.361,9.922,.857],["BirchTree",-12.64,6.632,.976],["Rowan",10.41,3.259,.727],["Rowan",-6.816,-6.451,.813],["Rowan",-8.125,7.947,.69],["Spruce",11.068,-6.824,.88],["Spruce",-10.298,6.766,.971],["Spruce",14.318,2.458,1.185],["Spruce",9.873,7.719,.78],["Spruce",-12.657,-2.697,1.112],["Spruce",7.993,-6.973,1.238],["Spruce",-10.297,-8.868,.819],["Spruce",-11.714,-7.15,.554]];function sa(e){return .27*Math.sin(.738*(e-5.46))-.151*Math.sin(.449*(e-5.46))}const Pa=Math.PI;function Ve(e,t,a,n=0,r=1,o=r,s=r,i=0,l=0){return new Ne().compose(new de(e,t,a),new ct().setFromEuler(new _r(i,n,l,"YXZ")),new de(r,o,s))}function oa({x:e,z:t,angle:a=0},n=0){return Ve(e,Fe(e,t)+n,t,a)}const on={Endgrain:"rings",PaperBark:"birch",Needles:"bough",Leaves:"betula",RowanLeaf:"sorbus",Norge:"norge"};function zf(){const e=[on.Needles,on.Leaves,on.RowanLeaf].map(t=>t+"-snow");return Promise.all([_e("spruce-bark",!1),...[...Object.values(on),...e].map(t=>_e(t))])}async function mr(e,t,a={value:0},n=!1){const r=new Set;e.traverse(o=>{o.isMesh&&r.add(o.material)}),await Promise.all([...r].map(async o=>{const s=on[o.name],i=o.name==="GrassStem"||o.name==="Petals";if(n&&(i||["PaperBark","Cedar","Twigs","RowanFruit"].includes(o.name))&&(o.customProgramCacheKey=()=>i?"wildflower":"bark",o.onBeforeCompile=l=>Ro(l,t,a,i),o.name==="Cedar")){const l=await _e("spruce-bark",!1);o.customProgramCacheKey=()=>"barkScales",o.onBeforeCompile=c=>{Ro(c,t,a),c.uniforms.barkRelief={value:l};const u=Ma.normal_fragment_maps.replace("mapN.xy *= normalScale;",`
            mapN.xy=mapN.xy*normalScale+vec2(1.694,-1.694)*(scales.rb-.5)*barkRange;
          `);c.fragmentShader=`uniform sampler2D barkRelief;
`+c.fragmentShader.replace("#include <map_fragment>",`
            #include <map_fragment>
            vec3 scales=texture2D(barkRelief,vMapUv*vec2(2.,1.987)).rgb;
            float barkRange=1.-smoothstep(1.41,7.36,dot(vViewPosition,vViewPosition));
            diffuseColor.rgb*=mix(vec3(1.),vec3(.76,.997,1.136)*(.253+2.117*scales.g*scales.g),barkRange);
          `).replace("#include <normal_fragment_maps>",u)}}if(s&&(o.map=await _e(s),s!=="rings")){if(s==="birch"){o.color.setHex(13814715);return}if(o.map.wrapS=o.map.wrapT=ua,s==="norge"){o.onBeforeCompile=l=>{l.uniforms.windGain=ia,l.uniforms.clothTime=t,l.vertexShader=Ga+`uniform float clothTime;
`+l.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          float x=uv.x;
          vec2 wind=gust(modelMatrix[3].xz,clothTime-.14*x);
          float tension=smoothstep(-.121,1.29,wind.x);
          float phase=clothTime*3.96+.451*sin(clothTime*1.41)-.293*wind.y;
          float roll=(.62+.81*tension)*sin(x*10.49-phase+uv.y*1.53);
          transformed.z+=x*(.162*roll+.053*sin(22.*x-phase*1.713)+.721*wind.y);
          transformed.x-=.084*x*x*(1.1+sin(x*4.-phase*.681)+1.269*(1.-tension));
          transformed.y+=x*(.057*sin(phase*.935-6.*x-uv.y*2.)-.133*(1.-tension));
        `)};return}o.alphaTest=.392,o.side=Xt,o.roughness=.934,o.onBeforeCompile=l=>{Ro(l,t,a,!1,!0),l.fragmentShader=l.fragmentShader.replace("#include <alphatest_fragment>",`
        float nearLeaf=length(vViewPosition);
        vec2 px=dFdx(vMapUv),py=dFdy(vMapUv);
        float ratio=2.*abs(px.x*py.y-px.y*py.x)/max(1e-12,dot(px,px)+dot(py,py));
        float taper=mix(smoothstep(.20,.736,ratio),1.,smoothstep(.728,1.628,nearLeaf));
        diffuseColor.a*=taper*smoothstep(.175,.589,nearLeaf);
        #include <alphatest_fragment>
      `).replace("#include <normal_fragment_begin>",`
        #include <normal_fragment_begin>
        // The normal of a spray represents many tiny needles. A smooth
        // sheet at grazing incidence would catch a solid gold reflection.
        normal=normalize(normal*.292+mat3(viewMatrix)*vec3(0.,.79,0.));
      `).replace("#include <lights_physical_fragment>",`
        #include <lights_physical_fragment>
        material.specularF90=.08;
        material.specularColor*=.28;
        #if NUM_DIR_LIGHTS > 0
          float through=max(0.,dot(directionalLights[0].direction,-normalize(vViewPosition)));
          float rim=smoothstep(.03,.82,through);
          float thin=.27+.621*(1.-vMapUv.y)+.232*(1.-diffuseColor.a);
          // Diffuse forward scatter is strongest at the tips of the sprays.
          totalEmissiveRadiance+=.137*rim*thin*directionalLights[0].color*material.diffuseColor;
        #endif
      `)}}}))}function Qi(){const e={},t=[],a=[],n=[],r=Jt(77),o=(l,c)=>l+(c-l)*r();function s(l,c){(e[l]??=[]).push(c)}for(const[l,c,u,d]of Vr){const f=Math.hypot(u-l,d-c),g=-Math.atan2(d-c,u-l),p=Math.cos(g),x=-Math.sin(g),v=Math.round(f/1.74),h=Math.round(f/v/.188);for(let m=0;m<=v;m++){const w=l+m*f/v*p,y=c+m*f/v*x,P=Fe(w,y);if(t.push([w,P,y]),s("Pier",Ve(w,P,y,g)),m===v)break;const B=f/v,z=Fe(w+B*p,y+B*x)-P;for(const b of[.219,.649])s("Rail",Ve(w+p*B*.5+x*.049,P+b+z/2,y+x*B*.5-p*.049,g,B,1,1,0,Math.atan2(z,B)));for(let b=1;b<h;b++){const F=B*b/h,T=w+F*p,S=y+F*x;s("Picket",Ve(T,P+z*F/B,S,g,o(.938,1.05),o(.93,1.04),1,0,o(-.021,.021)))}}}const i=oa(wt);for(let l=0;l<11;l++)for(let c=0;c<15-l%2;c++)for(let u=0;u<2;u++){if(l>Math.floor(8.67+1.17*Math.sin(c*.85))||l===10&&u===1)continue;const d=Ve((c-7+.5*(l%2))*.162,.336+l*.108,(u-.5)*.542+o(-.05,.05),o(-.022,.022),o(.97,1.14),o(1.031,1.21),o(.94,1.16),o(-.062,.072),o(-.169,.193));s("Split"+(c+l+u)%3,d.premultiply(i))}for(let l=0;l<23;l++){const c=5.899+l*.566,u=sa(c)+o(-.16,.16),d=o(.963,1.315),f=o(.469,.56),g=o(-.178,.19),p=Fe(u,c)-.028;s("Rock"+l%4,Ve(u,p,c,g,d,.868,f)),a.push({x:u,y:p,z:c,w:d,d:f,yaw:g});for(let x=0;x<9;x++){const v=u+o(-1.027,1.021),h=c+o(-.4,.4),m=o(.029,.154);s("Gravel",Ve(v,Fe(v,h),h,r()*Pa,m,m*2.87,m*.71))}}for(let l=0;l<49;l++){const c=o(-15,15),u=o(-14.661,-12.218),d=o(.336,1.992),f=Fe(c,u);s("Rock"+l%4,Ve(c,f,u,r()*Pa,d,o(1.115,5.68),d*.734)),d>1.1&&n.push({x:c,z:u,w:d*.84,d:d*.81})}for(const[l,c,u,d]of yo)s(l,Ve(c,Fe(c,u),u,r()*Pa*2,d));for(let l=0;l<45;l++){const c=(l%2?1:-1)*o(12.51,18.225),u=o(-10.896,22.93);s("FirLine",Ve(c,Fe(c,u)-.123,u,r()*Pa,o(.629,1.302)))}for(let l=0;l<27;l++){const c=o(-18,18),u=o(14.311,21.664);Math.abs(c)<1.4||s("FirLine",Ve(c,Fe(c,u),u,r()*Pa,o(.736,1.38)))}for(let l=0;l<182;l++){const c=l%2===0?1:-1,u=l<86?o(4.242,10.292):o(-9.911,10.433),d=l<86?sa(u)+c*o(1.21,4.13):c*o(4.799,10.808);if(Math.abs(d)<2.06&&u<5.147||d<-6.72&&u<3.694&&u>-2.49)continue;const f=Ve(d,Fe(d,u)-.009,u,r()*Pa*2,o(.48,1.021));d>4.2&&d<7.73&&Math.abs(u)<2.95||s(l%4===0?"Lupin":"Daisy",f)}return{transforms:e,posts:t,stones:a,hedges:n,range:o}}async function Cf(e){const[t,a,n,r]=await Promise.all([xt("yard"),xt("trees"),qa("store-ao"),qa("store-light",!0)]),o={value:2.77},s={value:0};await Promise.all([Kt(t),Kt(a)]),await Promise.all([mr(t,o),mr(a,o,s,!0)]);const{transforms:i,posts:l,stones:c,hedges:u,range:d}=Qi(),f=new Re,g=new Re;e.add(f,g);const p=new Map;for(const b of[...t.children,...a.children])p.set(b.name,b);function x(b,F,T=g){const S=new Re;return S.name=b,S.applyMatrix4(F),S.add(p.get(b).clone()),T.add(S),S}const v=x("Stabbur",oa(la));v.traverse(b=>{!b.isMesh||!b.geometry.attributes.uv1||(b.material=b.material.clone(),b.material.aoMap=n,b.material.aoMapIntensity=.526,b.material.lightMap=r,b.material.lightMapIntensity=16.4)});const h=x("StoreDoor",Ve(-.487,0,1.374),v),m=xo(.838,1.743),w={value:new de(m.x,Ot+2.381,m.z)};h.traverse(b=>{if(!b.isMesh)return;const F=b.material=b.material.clone();F.onBeforeCompile=T=>{T.uniforms.entryLight=w,T.fragmentShader=`uniform vec3 entryLight;
`+T.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 l=entryLight-cameraPosition+(vec4(vViewPosition,0.)*viewMatrix).xyz;
        float falloff=1./(.49+dot(l,l));
        float facing=max(0.,dot(mat3(viewMatrix)*l,normal))*sqrt(falloff);
        outgoingLight+=diffuseColor.rgb*vec3(1.,.56,.264)*(.049+.511*falloff*(.26+facing));
        #include <opaque_fragment>
      `)}});const y=x("StoreGlass",new Ne,v),P=x("Skjul",oa(wt));x("Pole",oa(ro));const B=x("Norge",oa(ro,0));for(const[b,F,T]of[[v,5.415,4.559],[P,4.619,2.614]]){const S=hr(F,T,.97);S.position.y=.049,b.add(S)}const z={};for(const[b,F]of Object.entries(i)){let T;["Picket","Pier","Rail"].includes(b)||(T=F.map(()=>{const A=d(.69,1.05);return new Pe(A*d(.917,1.099),A,A*d(.921,1.051))}));const S=ya(p.get(b),F,f,T,b==="FirLine"?19:0);if(z[b]=S,["Daisy","Lupin","FirLine"].includes(b))for(const A of S.children)A.castShadow=!1}return{root:f,geometry:g,barn:v,storeDoor:h,storeGlass:y,shelter:P,bunting:B,posts:l,stones:c,transforms:i,hedges:u,meshes:p,groups:z,time:o,burden:s}}const _o=Math.PI*.5,Tt=[["porchWest",-2.5,2.946,Math.PI,1.39,"Curtain","check","#974341"],["porchEast",2.5,2.946,Math.PI,1.39,"CafeCurtain","check","#9e4941"],["sleep",2.54,-2.946,0,1.39,"LooseLinen","bud","#a97160"],["view",0,-2.946,0,1.39,"Curtain","stripe","#536f82"],["garden",-4.088,0,_o,1.25,"Roman","bud","#b6635c"],["dining",7.401,1.025,-_o,1.25,"Roman","stripe","#678069"],["larder",6.19,2.601,Math.PI,1.25,"CafeCurtain","linen","#efe9d7"],["bedside",7.401,-1.565,-_o,1.25,"CafeCurtain","linen","#f1e9da"]].map(([e,t,a,n,r,o,s,i])=>({name:e,x:t,z:a,angle:n,w:r,form:o,fabric:s,color:i,y:1.292}));function Cn({x:e,y:t,z:a,angle:n}){return{x:e,y:t,z:a,angle:n}}function el(){return Tt.map(e=>{const t={cloth:[e.fabric,e.color]};return e.form!=="Curtain"&&(t.form=e.form),{kind:"Curtain",id:"linen-"+e.name,...Cn(e),parent:null,style:t}})}const Lt=e=>Tt.find(t=>Math.hypot(t.x-e.x,t.z-e.z)<.01);function tl(e){const{origin:t,direction:a}=e;let n=5.35,r;for(const o of Tt){const s=Math.cos(o.angle),i=Math.sin(o.angle),l=a.x*i+a.z*s;if(l>-.015)continue;const c=((o.x-t.x)*i+(o.z-t.z)*s)/l;if(c<=.06||c>=n)continue;const u=t.y+c*a.y-o.y,d=(t.x+c*a.x-o.x)*s-(t.z+c*a.z-o.z)*i;u<-.14||u>1.65||Math.abs(d)>o.w/2+.21||(n=c,r=Cn(o))}return r||{x:t.x,y:t.y,z:t.z,angle:0,invalid:"从室内指向一扇窗"}}function Qt(e,t,a,n,r=0,o=.279,s=.353,i=.491){return{name:e,low:t,width:a,height:n,x:r,front:o,travel:s,depth:i}}const Nr={Counter:[Qt("备餐抽屉",.6005,.681,.135)],Drawers:[Qt("下层抽屉",.131,.698,.224),Qt("中层抽屉",.367,.698,.222),Qt("上层抽屉",.6005,.698,.135)],Chest:[...[.144,.32,.496].map((e,t)=>Qt(["下层抽屉","中层抽屉","上层抽屉"][t],e,.795,.164,0,.191,.256,.317)),...[-1,1].map(e=>Qt((e<0?"左":"右")+"小抽屉",.672,.387,.164,e*.201,.191,.256,.317))],Bedside:[Qt("床头抽屉",.3985,.356,.131,0,.155,.201,.252)],Console:[-1,1].map(e=>Qt((e<0?"左":"右")+"侧抽屉",.6115,.448,.129,e*.229,.187,.252,.316))},Mo={Armoire:[-1,1].map((e,t)=>[.163,.331,.381,e*.18,-.013,!1,.354,t+1]),Counter:[-1,1].map((e,t)=>[.119,.321,.421,e*.164,.002,!1,.455,t+1]),Corner:[.119,.4115].flatMap((e,t)=>[-1,1].map((a,n)=>[e,.417,.344,a*.233,-.012,!1,t?.295:.262,n+1])),Range:[[.324,.416,.392,0,-.008,!1,.222,1]]};for(const[e,t]of Object.entries(Nr)){const a=Mo[e]??=[],n=a.length+1;t.forEach(({low:r,width:o,height:s,x:i,front:l,travel:c},u)=>{const d=c-.059;a.push([r+.026,o-.084,d,i,l-.035-d*.5,!1,s-.04,n+u])})}function Pf(e,t,a){for(const[n,r,,o,,,,s]of Mo[e]||[])if(Math.abs(t-n)<.007&&Math.abs(a-o)<r*.5+.026)return s}const al=[[.187,.256],[.476,.353],[.861,.249],[1.229,.189],[1.451,.183]].map(([e,t])=>[e,.543,.324,0,-.043,!1,t]),gr=e=>e>=1.177?2:1;function nl(e){const t=Math.cos(e.angle),a=Math.sin(e.angle),n=[];function r(o,s,i,l,c=0,u){const f={id:"cold_"+o,kind:s,x:e.x+t*i+a*-.043,z:e.z+t*-.043-a*i,angle:e.angle+c,y:e.y+al[l][0],parent:e.id};u&&(f.style=u),n.push(f)}return r("fruit","Fruit",-.098,0,.073),r("lingon","Jam",.157,0,.216,{cloth:["check","#903f34"]}),r("milk","Milk",.091,1,-.118),r("milk2","Milk",.207,1,.196,{edge:["enamel","#876050"]}),r("jug","Pitcher",-.119,1,-.267),r("eggs","Eggs",-.102,2,-.116),r("butter","Smor",.152,2,.047),r("tray","IceTray",.002,3,-.005),r("preserve","Jam",-.143,4,.284,{cloth:["bud","#435a70"]}),r("preserve2","Jam",.024,4,-.118,{cloth:["stripe","#778469"]}),n}const Lf=[{x0:-4.13,x1:4.13,z0:-2.966,z1:2.974,roof:3.303,low:3.063,centre:0,pitch:1.323,beam:.083},{x0:4.552,x1:7.409,z0:-.477,z1:2.623,roof:3.044,low:2.928,centre:6,pitch:1.36,beam:.0615},{x0:4.552,x1:7.409,z0:-2.623,z1:-.763,roof:3.044,low:2.928,centre:6,pitch:1.36,beam:.0615}],ol=.702,so=(e,t)=>Lf.find(a=>e>a.x0&&e<a.x1&&t>a.z0&&t<a.z1),Kr=(e,t)=>e.centre+Math.round((t-e.centre)/e.pitch)*e.pitch,ws=e=>Math.round(e*100)/100;function ko(e,t){const a=so(e,t);if(!a)return;e=ws(e);const n=Kr(a,e),r=Math.abs(n-e)<a.beam+.083;return{x:r?n:e,z:ws(t),y:(r?a.low:a.roof)-ol}}function rl(e,t){const a=so(e.x,e.z),n=ko(e.x,e.z);return!n||e.parent||Math.abs(e.y-n.y)>.002||Math.abs(e.x-n.x)>.002?"请仰头对准室内天花板或横梁":Math.min(e.x-a.x0,a.x1-e.x,e.z-a.z0,a.z1-e.z)<t.w/2+.05?"吊灯太靠近墙面了":a.centre===0&&Math.abs(e.z)>2.52&&Math.abs(Kr(a,e.x)-e.x)<.335?"请避开屋梁的斜撑":""}function Tf({origin:e,direction:t}){const a=so(e.x,e.z);if(a&&t.y>.075)for(const n of[a.low,a.roof]){const r=(n-e.y)/t.y;if(r<.05||r>5.35)continue;const o=e.x+r*t.x,s=e.z+r*t.z;if(so(o,s)===a&&!(n===a.low&&Math.abs(Kr(a,o)-o)>a.beam+.018))return ko(o,s)}return{x:e.x+2*t.x,z:e.z+2*t.z,y:e.y+2*t.y,invalid:"请仰头对准室内天花板或横梁"}}function Bf(){return[["hearthLight",-1.323,-.31,{form:"RushPendant"}],["diningLight",2.22,1.34,{cloth:["bud","#a2574a"],edge:["linen","#914d40"]}],["kitchenLight",6,.77,{form:"PorcelainLamp"}],["bathLight",6,-1.64,{form:"PorcelainLamp",pot:["porcelain","#ebe1c8"],metal:["steel","#cecabb"]}]].map(([e,t,a,n])=>({id:e,kind:"Pendant",...ko(t,a),angle:0,parent:null,style:n}))}function Ff(e){e("Potting","园艺工作台",1,1.262,.604,1.431,{snow:.048,cap:"PottingSnow",hooks:[5,.207,1.263,-.141],shelf:!0,tops:[[.826,1.232,.45,0,.068,!1,.512],[1.431,1.243,.248,0,-.173],[.225,1.017,.291,0,0,!1,.47]]}),e("Ladder","阶梯花架",1,.663,.737,1.042,{snow:.041,cap:"LadderSnow",tops:[0,1,2].map(t=>[.27+.32*t,.546,.245,0,.229*(1-t)])}),e("WaterCan","长嘴洒水壶",1,.568,.24,.332,{small:!0,solid:!1}),e("FlowerTub","花草盆栽",1,.355,.355,.51,{small:!0,solid:!1,round:!0,foot:.187}),e("Deckchair","帆布躺椅",1,.662,.936,1.016,{cap:"DeckchairSnow"}),e("GardenTable","铁艺小圆桌",1,.811,.811,.706,{snow:.074,cap:"GardenTableSnow",round:!0,tops:[[.706,.792,.792,0,0,!0]]})}function Af({put:e,atop:t}){const a=(n,r,o,s,i,l)=>e(n,r,o,s,i,Fe(o,s),l);a("potter","Potting",5.677,3.329,-.055,{frame:["wear","#728375"],top:["oak","#b18764"]}),t("potter","can","WaterCan",-.308,.068,.826,-.063),t("potter","daisy","FlowerTub",.337,.075,.826,.214),t("potter","twigs","Market",-.207,-.141,1.061,0,void 0,1),t("potter","parsley","Plant",.257,-.166,1.431,.834,{pot:["porcelain","#d9cdb9"]}),a("steps","Ladder",-2.891,3.869,.221,{frame:["milk","#e2d8be"],top:["oak","#ac764b"]}),t("steps","jasmine","FlowerTub",-.102,.229,.27,-.635,{pot:["clay","#bb7452"]}),t("steps","lavender","FlowerTub",.087,-.229,.91,.064,{form:"Lavender",pot:["porcelain","#d7d7bf"]}),a("terrace","GardenTable",-.198,-8.888,.25,{frame:["iron","#435244"],top:["wear","#e2d2b8"]}),t("terrace","skyTea","Mug",-.136,-.112,.706,-.242,{pot:["enamel","#586d77"]}),a("daybed","Deckchair",-1.239,-8.598,2.536,{cloth:["stripe","#6c8798"],frame:["pine","#bf8e65"]})}function Df(e){e("Wing","拉扣扶手椅",0,.874,.841,1.125,{tops:[[.501,.545,.513,0,.123]]}),e("WindowSeat","窗边软榻",0,1.531,.492,.511,{tops:[[.511,1.424,.433]]}),e("FarmTable","长餐桌",0,1.527,.87,.754,{tops:[[.754,1.52,.865]]}),e("Console","花边书桌",0,1.111,.51,.798,{shelf:!0,tops:[[.798,1.11,.5],[.2025,.91,.327,0,-.011,!1,.34]]}),e("GlassCabinet","玻璃餐柜",0,.795,.455,1.371,{shelf:!0,tops:[[1.371,.79,.42],[.143,.655,.286,0,-.017,!1,.344],[.532,.655,.286,0,-.017,!1,.344],[.923,.655,.286,0,-.017,!1,.282]]}),e("Armoire","松木衣柜",0,.848,.536,1.984,{tops:[[1.984,.84,.53]]}),e("Chest","五斗橱",0,.934,.5,.8795,{tops:[[.8795,.934,.47]]}),e("Bedside","床头柜",0,.478,.431,.5715,{shelf:!0,tops:[[.5715,.478,.421],[.1515,.332,.312,0,0,!1,.233]]}),e("CornerLamp","小台灯",0,.354,.404,.51,{small:!0,solid:!1,foot:.181,round:!0}),e("Sewing","针线木盒",0,.35,.282,.277,{small:!0,solid:!1})}function Rf({put:e,atop:t}){e("bedSconce","Sconce",3.973,-2.148,-Math.PI/2,1.841,{cloth:["stripe","#9f665e"],edge:["linen","#875345"]}),e("reading","Wing",-3.459,1.786,2.064,.42,{cloth:["check","#70838b"],seat:["linen","#919e9e"],edge:["linen","#596f7c"],frame:["oil","#8d654f"]}),e("armoire","Armoire",1.174,2.662,Math.PI,.42,{frame:["wear","#c2b8a6"],door:["milk","#ded5bf"],top:["oil","#916745"]}),e("hutch","GlassCabinet",-1.224,2.703,Math.PI,.42,{frame:["wear","#818e72"],top:["oil","#a37d55"]}),t("hutch","pans","Basket",-.141,-.017,.143,.009),t("hutch","cups","PlateStack",-.153,-.008,.532,-.041),t("hutch","jug","Pitcher",.142,-.009,.532,.303),t("hutch","flowerCup","Mug",-.108,-.032,.923,.191,{pot:["porcelain","#e9c49d"]}),t("hutch","platter","Hytte",.129,-.018,.923,-.075,{frame:["milk","#d7bc83"]}),t("hutch","lampShade","CornerLamp",-.128,.011,1.371,.16,{frame:["oil","#92573b"],cloth:["linen","#ebdbb5"]})}function _f(e){const t={wall:!0,solid:!1},a={small:!0,solid:!1};e("GableRack","小屋壁挂架",0,.948,.237,1.011,{...t,solid:!0,shelf:!0,tops:[[.059,.376,.191,-.203,.014,!1,.257],[.059,.376,.191,.203,.014,!1,.257],[.348,.292,.191,-.236,.014,!1,.257],[.348,.445,.191,.165,.014,!1,.257],[.637,.274,.186,0,.016,!1,.183]]}),e("PegRail","木钩挂板",0,1.048,.156,.245,{...t,tops:[[.245,1.046,.147]],hooks:[6,.163,.156,.034]}),e("LowShelf","窗下矮柜",0,1.512,.39,.701,{shelf:!0,tops:[[.7,1.499,.38],...[.098,.39].flatMap(n=>[-.457,0,.457].map(r=>[n,.421,.289,r,.024,!1,n<.2?.252:.236]))]}),e("Print","木框挂画",0,.468,.068,.375,t),e("WallFlowers","挂篮野花",0,.317,.184,.438,t),e("Portrait","小相框",0,.216,.114,.174,a),e("Hytte","红屋模型",0,.217,.158,.204,a),e("Goose","丝带布鹅",0,.228,.117,.202,a),e("Basket","柳编收纳筐",0,.353,.264,.229,{...a}),e("Market","提篮",0,.264,.177,.302,{...a,hanging:{model:"HookBasket",w:.181,d:.122,h:.21,drop:.202}}),e("Mug","手绘马克杯",0,.124,.096,.089,{...a,hanging:{model:"HangingMug",w:.133,d:.097,h:.141,drop:.113}}),e("PlateStack","蓝边杯碟",0,.215,.215,.114,{...a,round:!0}),e("Stack","平放的书",0,.314,.25,.12,{...a,tops:[[.12,.242,.177,0,.006]]}),e("Volumes","精装藏书",0,.352,.223,.281,a),e("Posy","小瓶蔷薇",0,.184,.184,.375,{...a,round:!0,foot:.136})}function Wf(e){const t=-Math.PI/2,a=(r,o,s,i,l=0,c=.42,u)=>{const d={id:r,kind:o,x:s,y:c,z:i,angle:l,parent:null};return u&&(d.style=u),e.push(d),d},n=(r,o,s,i,l,c,u=0,d,f)=>{const g=e.find(h=>h.id===r),p=Math.cos(g.angle),x=Math.sin(g.angle),v=a(o,s,g.x+i*p+l*x,g.z+l*p-i*x,g.angle+u,g.y+c,d);v.parent=r,f!==void 0&&(v.hook=f)};a("gable","GableRack",4.0145,2.191,t,1.376,{frame:["oak","#9d744a"],top:["oil","#855d45"],panel:["milk","#f5edd9"]}),n("gable","goose","Goose",-.203,.02,.059,-.102),n("gable","mini","Hytte",.202,.017,.059,.013),n("gable","pic","Portrait",-.228,.025,.348,.047,{form:"Postcard"}),n("gable","mug","Mug",.169,.028,.348,-.33,{pot:["enamel","#839284"]}),n("gable","pearl","Mug",.007,.037,.637,.087,{pot:["enamel","#bd7a66"]}),n("books","bag","Basket",.211,0,.1,-.024),n("books","titles","Volumes",-.208,.011,.1,.061),n("books","scores","Stack",-.257,.006,.462,.053),n("scores","chinaCup","Mug",.015,.01,.12,.331),n("books","editions","Volumes",.173,.011,.462,.006,{form:"SlimVolumes"}),n("books","picnic","Market",-.239,.012,1.168,-.027),n("books","poetry","Volumes",.153,.018,1.168,-.047),n("books","collector","Hytte",.129,.011,1.521,.035,{frame:["milk","#dedacb"],top:["wear","#576c78"]}),n("books","northprint","Portrait",-.18,.011,1.521,.122),a("fieldNotes","Print",5.049,-2.589,0,1.892,{form:"FlowersPrint",frame:["oil","#95633f"]}),n("washstand","pump","Dispenser",-.328,.011,.811,.34),n("washstand","soap","SoapDish",-.241,-.166,.811,.04),n("washstand","brush","BrushCup",.311,-.144,.811,-.18),n("washstand","salve","Balm",.334,.062,.811,-.13),a("sprig","WallFlowers",6.689,-2.531,0,1.819),a("rosebud","Posy",7.336,-1.342,0,1.292),a("skerry","Print",4.907,-.443,0,1.786,{frame:["oil","#886445"]});for(const[r,o]of[[0,"#728073"],[1,"#f4e0c1"],[2,"#c38b71"]])n("coffeeRail","railCup"+r,"Mug",(r-2)*.149,.026,.104,0,{pot:["enamel",o]},r);return n("coffeeRail","railBasket","Market",.298,.026,.015,0,void 0,4),n("coffeeRail","tumbler","Pitcher",-.242,.006,.53,.126),n("coffeeRail","blue","PlateStack",.217,.003,.53),n("coffeeRail","enameled","Mug",-.018,.017,.53,.285,{pot:["enamel","#547060"]}),a("lowShelf","LowShelf",-2.602,2.708,Math.PI,.42,{frame:["milk","#e1dfcc"],top:["milk","#e8e2cf"]}),n("lowShelf","chest","Basket",-.46,.031,.098,-.032),n("lowShelf","pictureBooks","Volumes",.455,.018,.098,.014,{form:"SlimVolumes"}),n("lowShelf","clothGoose","Goose",-.458,.024,.39,.183,{edge:["stripe","#7f9379"]}),n("lowShelf","church","Hytte",.465,.028,.39,.062,{frame:["wear","#e7d5b1"]}),n("lowShelf","tier","Stack",.002,.022,.39,-.012),n("lowShelf","viewPrint","Portrait",.339,.021,.7,.147),n("lowShelf","bowl","PlateStack",-.445,.025,.7,.042),{put:a,atop:n}}const Yr=.42,ce={};function se(e,t,a,n,r,o,s={}){ce[e]={key:e,label:t,category:a,w:n,d:r,h:o,solid:!0,...s}}se("Sofa","鼠尾草沙发",0,2.121,.89,.97,{tops:[[.52,1.69,.54,0,.147],[.79,.214,.73,-.96,.06],[.79,.214,.73,.96,.06]]});se("Table","桦木圆桌",0,1.422,1.422,.754,{tops:[[.754,1.403,1.403,0,0,!0]],round:!0});se("Chair","弯背餐椅",0,.496,.52,.96,{tops:[[.511,.424,.38,0,.025]]});se("TeaTable","矮茶几",0,1.078,.61,.445,{tops:[[.445,1.064,.603],[.186,.87,.426]]});se("Bed","松木双人床",0,1.59,2.08,.991,{tops:[[.65,1.452,1.38,0,.23]]});se("Shelf","藏书架",0,1.13,.391,1.91,{shelf:!0,tops:[[1.907,1.13,.39],...[.1,.462,.81,1.168,1.521].map((e,t)=>[e,.936,.292,0,.009,!1,[.316,.303,.316,.308,.32][t]])]});se("Stool","三脚桦木凳",0,.4,.4,.456,{tops:[[.456,.39,.39,0,0,!0]],round:!0});se("Lamp","黄铜落地灯",0,.47,.47,1.66);se("Pendant","吊灯",0,.53,.53,ol,{ceiling:!0,solid:!1,round:!0});se("Sconce","壁灯",0,.225,.32,.36,{wall:!0,solid:!1});se("Rug","八瓣花地毯",0,2.6,1.86,.022,{solid:!1,flat:!0});se("Mat","编织小垫",0,1.24,.64,.022,{solid:!1,flat:!0});se("Throw","针织披毯",0,.472,.303,.113,{small:!0,solid:!1,fold:"KnitFold",drape:"Sofa"});se("Blanket","灰蓝羊毛毯",0,.58,.366,.13,{small:!0,solid:!1,fold:"WoolFold",drape:"Bed"});se("Bear","缝线小熊",0,.27,.221,.298,{small:!0,solid:!1});se("Cat","打盹的猫",0,.471,.36,.252,{small:!0,solid:!1});se("Candle","蜂蜡烛台",0,.167,.141,.234,{small:!0,solid:!1});se("Dala","达拉木马",0,.243,.12,.24,{small:!0,solid:!1});se("Plate","玫瑰彩绘盘",0,.294,.153,.307,{small:!0,solid:!1});se("Coffee","咖啡与肉桂卷",0,.593,.42,.265,{small:!0,solid:!1});se("Vase","陶瓶干花",0,.198,.198,.554,{small:!0,solid:!1});se("Pillow","包边抱枕",0,.435,.24,.423,{small:!0,solid:!1});se("Curtain","窗帘",0,1.73,.18,1.511,{window:!0,solid:!1});se("Fridge","搪瓷冰箱",0,.72,.747,1.759,{room:"厨",shelf:!0,tops:[[1.759,.596,.455,0,-.064],...al]});se("Range","铸铁烤炉",0,.64,.752,.819,{room:"厨",tops:[[.819,.613,.578,0,-.02]]});se("Counter","双门备餐柜",0,.786,.663,.804,{room:"厨",tops:[[.804,.786,.63]]});se("Corner","转角工作台",0,1.06,.615,.804,{room:"厨",tops:[[.804,1.06,.582]]});se("Drawers","橡木抽屉柜",0,.803,.663,.804,{room:"厨",tops:[[.804,.803,.63]]});se("SinkUnit","裙帘洗涤池",0,.993,.694,1.13,{room:"厨",tops:[[.804,.127,.499,.428,.067],[.804,.127,.499,-.428,.067]]});const nt={small:!0,room:"厨",solid:!1};se("Milk","花环牛奶瓶",0,.098,.098,.252,{...nt,round:!0});se("Eggs","橡木鸡蛋托",0,.234,.152,.086,nt);se("IceTray","搪瓷制冰格",0,.351,.142,.074,nt);se("Smor","条纹黄油盅",0,.209,.126,.106,nt);se("Jam","越橘果酱",0,.134,.134,.109,{...nt,round:!0,foot:.096});se("Goblet","高脚玻璃杯",0,.093,.093,.159,{...nt,round:!0,foot:.066});se("TeaGlass","带耳玻璃茶杯",0,.121,.09,.077,nt);se("Dessert","青花点心盘",0,.243,.243,.03,{...nt,round:!0,tops:[[.009,.144,.144,0,0,!0]]});se("BerryBowl","蓝边莓果碗",0,.162,.162,.063,{...nt,round:!0,foot:.082,tops:[[.017,.094,.094,0,0,!0]]});se("TableKnife","桦木柄餐刀",0,.021,.22,.011,nt);se("TableFork","桦木柄餐叉",0,.026,.184,.011,nt);se("Teaspoon","小茶匙",0,.029,.16,.013,nt);se("Bottle","瓷塞饮料瓶",0,.084,.084,.326,{...nt,round:!0});se("Crock","木勺与瓷罐",0,.181,.181,.375,{...nt,round:!0,foot:.118});se("Supper","花边盘与刀叉",0,.33,.247,.03,{...nt,tops:[[.009,.144,.144,0,0,!0]]});se("Serviette","亚麻餐垫",0,.455,.318,.009,{...nt,tops:[[.004,.431,.315]]});se("Bun","肉桂卷",0,.099,.099,.058,{...nt,round:!0});se("Pitcher","蓝花瓷壶",0,.251,.173,.261,{room:"厨",small:!0,solid:!1});se("Fruit","青苹果果盘",0,.303,.303,.223,{room:"厨",round:!0,small:!0,solid:!1});se("Pot","带盖铜锅",0,.291,.225,.178,{room:"厨",small:!0,solid:!1});se("Loaf","黑麦面包板",0,.384,.222,.138,{room:"厨",small:!0,solid:!1});se("Vanity","帘裙洗手台",0,.79,.574,1.054,{room:"浴",tops:[[.811,.103,.212,-.331,.034],[.811,.103,.212,.331,.034],[.811,.22,.091,-.237,-.168],[.811,.22,.091,.237,-.168]]});se("Dispenser","琥珀按压瓶",0,.067,.074,.167,{small:!0,round:!0,room:"浴",solid:!1});se("Balm","蓝花瓷罐",0,.076,.076,.081,{small:!0,round:!0,room:"浴",solid:!1});se("BrushCup","瓷杯与牙刷",0,.087,.079,.203,{small:!0,round:!0,foot:.067,room:"浴",solid:!1});se("SoapDish","手工皂与瓷碟",0,.146,.084,.043,{small:!0,room:"浴",solid:!1});se("Bathtub","铜脚浴缸",0,.772,1.64,.941,{room:"浴"});se("WC","白瓷坐便器",0,.427,.711,.789,{room:"浴"});se("Mirror","椭圆梳妆镜",0,.574,.084,.782,{room:"浴",wall:!0,solid:!1});se("TowelRail","黄铜巾架",0,.545,.138,.57,{room:"浴",wall:!0,solid:!1});se("MugRack","花边杯架",0,.87,.235,.53,{room:"厨",wall:!0,solid:!0,tops:[[.53,.862,.223]],hooks:[5,.149,.217,.026]});_f(se);Df(se);for(const[e,t]of Object.entries(Mo))ce[e].shelf=!0,ce[e].tops.push(...t);se("Plant","陶土花盆",1,.32,.32,.527,{small:!0,solid:!1,round:!0,foot:.209});se("Lantern","提灯",1,.254,.256,.447,{small:!0,solid:!1});se("Bench","花园长椅",1,1.597,.61,.885,{cap:"BenchSnow",snow:.086,tops:[[.46,1.58,.44,0,.028]]});se("Barrel","铁箍橡木桶",1,.518,.518,.642,{round:!0,tops:[[.63,.356,.356,0,0,!0]]});se("Korn","条纹燕麦袋",1,.421,.375,.542,{round:!0});se("Woodpile","桦木柴架",1,.692,.479,.518,{cap:"PileSnow"});Ff(se);se("JulTree","烛光云杉",2,1.24,1.24,2.46,{round:!0});se("Nisse","小精灵",2,.208,.194,.336,{small:!0,solid:!1});se("Biscuit","糖霜姜饼屋",2,.324,.324,.294,{small:!0,solid:!1,round:!0});se("Julekurv","编织心篮",2,.218,.044,.254,{small:!0,solid:!1});se("StandingStar","纸星台灯",2,.304,.135,.454,{small:!0,solid:!1});se("Parcel","松枝礼盒",2,.319,.261,.289,{small:!0,solid:!1});se("OutdoorTree","庭院圣诞树",2,1.677,1.677,3.34,{round:!0});se("Sled","白蜡木雪橇",2,.556,1.335,.432,{tops:[[.33,.484,.885]]});se("Snowman","雪人",2,.917,.917,1.815,{round:!0});function zt(e){return e.hook!=null?ce[e.kind].hanging.model:e.style?.form||(e.draped?e.kind:ce[e.kind].fold||e.kind)}function sl(){const e=Math.PI,t=-e/2,a={frame:["wear","#93a088"],top:["pine","#bf966e"]},n={frame:["milk","#e3dfcb"],top:["pine","#bd8f66"]},r=[];function o(s,i,l,c,u=0,d=null,f=Yr,g=null){const p={id:s,kind:i,x:l,z:c,angle:u,y:f,parent:g};d&&(p.style=structuredClone(d)),r.push(p)}return o("ice","Fridge",4.968,2.237,e,{pot:["enamel","#e7e3cc"]}),o("baker","Range",5.661,2.166,e,{pot:["enamel","#566660"],cloth:["stripe","#7d3831"]}),o("breadboard","Counter",6.386,2.279,e,a),o("sideboard","Corner",7.096,2.053,t,a),o("stepMat","Mat",6.214,1.032,t,{form:"HearthMat",edge:["plait","#576e67"],stripe:["plait","#e4d7bc"]}),o("scullery","SinkUnit",7.001,1.011,t,{...n,cloth:["check","#a34e48"]}),o("prep","Drawers",7.045,.099,t,n),o("copper","Pot",5.815,2.042,.053,null,1.239,"baker"),o("rye","Loaf",6.31,2.177,e-.152,null,1.224,"breadboard"),o("apples","Fruit",7.027,.126,t,null,1.224,"prep"),o("ewer","Pitcher",6.967,2.061,-1.09,null,1.224,"sideboard"),o("herbs","Plant",7.078,2.431,-.384,null,1.224,"sideboard"),o("whisk","Crock",6.627,2.351,-.375,null,1.224,"breadboard"),o("cordial","Bottle",7.241,2.131,-.083,null,1.224,"sideboard"),o("tub","Bathtub",4.973,-1.697,0,{pot:["enamel","#858f7b"],cloth:["stripe","#546f84"]}),o("washstand","Vanity",5.928,-2.303,0,{frame:["milk","#eae2cf"],cloth:["check","#456888"]}),o("wc","WC",7.031,-1.558,t,{frame:["oil","#a67550"]}),o("mirror","Mirror",5.928,-2.581,0,{frame:["oil","#976e51"]},1.523),o("towels","TowelRail",4.621,-1.348,e/2,{cloth:["stripe","#697b8e"]},1.479),o("coffeeRail","MugRack",6.936,-.3595,0,{frame:["wear","#8a997e"]},1.652),r}function Sa(){const e=[];function t(o,s,i,l,c=0,u=Yr,d=null){const f={id:o,kind:s,x:i,y:u,z:l,angle:c,parent:d};ce[s].drape&&(f.draped=!0),e.push(f)}const a=Math.PI;t("sofa","Sofa",-1.823,.773,a),t("table","Table",2.221,1.343),t("seatL","Chair",1.202,1.327,a/2+.07),t("seatR","Chair",3.219,1.33,-a/2-.035),t("seatN","Chair",2.236,2.386,a+.082),t("rug","Rug",-1.714,-.143,.041),t("low","TeaTable",-1.667,-.532,-.07),t("light","Lamp",-3.413,.392),t("bed","Bed",3.004,-1.712),t("books","Shelf",1.273,-2.499),t("stool","Stool",1.864,-1.963),t("rainSeat","Stool",.448,-2.354,.203),t("log","Woodpile",-3.843,-1.389,1.524),t("coffee","Coffee",2.123,1.451,-.126,1.174,"table"),t("tableVase","Vase",2.427,1.046,.03,1.174,"table"),t("glass","Goblet",2.173,1.036,.035,1.174,"table"),t("light1","Candle",2.557,1.494,-.118,1.174,"table"),t("bedLight","Candle",1.842,-1.963,.233,.876,"stool"),t("horse","Dala",-1.403,-.479,.47,.865,"low"),t("light2","Candle",-1.956,-.614,.113,.865,"low"),t("plate","Plate",1.306,-2.492,.06,1.23,"books"),t("dried","Vase",1.492,-2.49,-.173,2.327,"books"),t("cushionLeft","Pillow",-2.434,.687,a-.186,.94,"sofa"),t("cushionRight","Pillow",-1.205,.713,a+.207,.94,"sofa"),t("seatKnit","Throw",-1.783,.767,a,.94,"sofa"),t("blueWool","Blanket",3.004,-1.197,.008,1.073,"bed"),t("bear","Bear",2.788,-1.998,-.209,1.07,"bed"),t("cat","Cat",-.882,-1.026,.774,.437),t("sillFlowers","Plant",-2.607,2.927,.33,1.292),t("horse2","Dala",-.263,-2.922,-.081,1.292),t("bench","Bench",1.353,-8.864,-2.77,Fe(1.353,-8.864)),t("porchLamp","Lantern",1.165,4.451,.217),t("porchFlowers","Plant",-1.096,4.013,.27),t("gardenFlowers","Plant",1.535,5.309,-.076,Fe(1.535,5.309)),t("porchWood","Woodpile",3.402,3.638,-.08,Fe(3.402,3.638)),t("jul","JulTree",-1.087,-2.165,.14),t("little","Nisse",-1.656,-.433,.313,.865,"low"),t("ginger","Biscuit",1.917,1.025,-.825,1.174,"table"),t("heart","Julekurv",.324,-2.936,.132,1.292),t("gift1","Parcel",-.607,-1.599,.377),t("gift2","Parcel",-1.659,-1.619,-.331),t("gardenTree","OutdoorTree",4.267,6.413,-.137,Fe(4.267,6.413)),t("runners","Sled",2.716,5.706,-.511,Fe(2.716,5.706)),t("friend","Snowman",-3.143,6.163,.37,Fe(-3.143,6.163));const n={gift2:{form:"RoundParcel",paper:["bud","#a04341","#e7d3ad"],band:["silk","#8d302e"]},tableVase:{form:"Sunday"},seatL:{frame:["wear","#7f927b"],seat:["check","#b78c68"]},seatR:{form:"LadderChair",frame:["oil","#996747"]},seatN:{form:"CafeChair",frame:["milk","#ebdcc0"],seat:["cane","#dfbd83"]},cushionLeft:{cloth:["bud","#a34d47"],edge:["linen","#8f4440"]},cushionRight:{cloth:["stripe","#546d82"],edge:["linen","#ece1cb"]},rug:{cloth:["selbu","#884b3c","#c5ac87"]},sofa:{form:"RollSofa",cloth:["wool","#a4b49c"],frame:["oil","#83593c"],edge:["linen","#c9c09d"]},bed:{form:"CottageBed",frame:["oil","#866247"],head:["linen","#d2bf9e"],cloth:["briar","#a4535e","#f8efde"],pillows:["bud","#7e8d73"],sham:["stripe","#bd7775"],skirt:["bud","#e8cdbc","#ab8677"]},stool:{form:"SquareStool",frame:["milk","#9ca486"]},rainSeat:{frame:["wear","#728878"],top:["oil","#bc8d60"]}};for(const o of e)n[o.id]&&(o.style=n[o.id]);e.push(...el(),...sl(),...Bf());const r=Wf(e);return Rf(r),Af(r),e.push(...Zi(),...nl(e.find(o=>o.id==="ice"))),e}const Ie=(e,t,a)=>Math.max(t,Math.min(e,a)),mn=(e,t)=>e>=4.29&&e<7.607&&Math.abs(t)<2.818,et=(e,t)=>Math.abs(e)<4.29&&Math.abs(t)<3.16||mn(e,t),Ia=(e,t)=>Math.abs(e)<=1.682&&t>3.13&&t<=4.894,Yt=(e,t)=>et(e,t)||Ia(e,t)||zn(e,t),vt={left:-14.4,right:14.4,north:-12.58,south:14.58},io={x:0,z:11.51},il=1.598,Wo=.21;function Ka(e,t,a){const n=Ie((a-e)/(t-e),0,1);return n*n*(3-2*n)}function jf(e,t){const a=(1-Ka(.548,1.34,Math.abs(e-sa(t))))*Ka(4.92,5.67,t),n=.093+.009*Math.sin(t*5.176+e*4.395)+.006*Math.cos(9.844*e-t*7.22),r=.172+.034*Math.sin(e*2.14+t*1.87)*Math.cos(t*3.88)+.026*Math.cos(e*4.77-t*1.96)+.011*Math.sin(e*7.24+t*5.34),o=Math.min(Math.max(Math.abs(e)-4.471,Math.abs(t)-3.393,0),Math.max(Math.abs(e)-1.671,Math.abs(t-4.035)-.838,0),Math.max(Math.abs(e-6)-1.76,Math.abs(t)-3,0)),s=Math.min(Math.max(Math.abs(Math.abs(t-9.4)-.064),1.269-Math.abs(e),Math.abs(e)-11.54),Math.max(Math.abs(Math.abs(e)-11.54),-t-5.9,t-9.4)),i=(.089*(1-Ka(0,.677,o))+.063*(1-Ka(0,.391,s)))*(Math.abs(e)<1.21&&t>4.831&&t<5.91?Ka(.72,1.27,Math.abs(e)):1);return n*a+r*(1-a)+i}function Xe(e,t,a=0){if(et(e,t)||Ia(e,t))return Yr;const n=Ji(e,t,a);if(n!==null)return n;if(Math.abs(e)<1.143&&t>=4.89&&t<5.557)return t>5.199?.138+a*.03:.277+a*.015;const o=Math.abs(e)<1.05&&t>4.84?.032:0;return Fe(e,t)+o+(a?(jf(e,t)-o)*a:0)}function be(e,t,a,n,r=0,o=-.75,s=5,i={}){return{x:e,z:t,w:a,d:n,angle:r,y:o,h:s,c:Math.cos(r),s:Math.sin(r),...i}}function We(e){const t=ce[e.kind],a={id:e.id,kind:e.kind,round:t.round,flat:t.flat};if(e.hook!=null){const n=t.hanging;return be(e.x,e.z,n.w,n.d,e.angle,e.y,n.h,a)}if(e.style?.form==="JuiceGlass")return be(e.x,e.z,.076,.076,e.angle,e.y,.124,a);if(e.style?.form==="Tumbler")return be(e.x,e.z,.082,.082,e.angle,e.y,.096,a);if(e.style?.form==="SlimVolumes")return be(e.x,e.z,t.w,t.d,e.angle,e.y,.229,a);if(e.draped&&e.kind==="Throw"){const n=Ee(e,0,.232);return be(n.x,n.z,.562,.366,e.angle,e.y,.075,a)}return e.draped&&e.kind==="Blanket"?be(e.x,e.z,1.413,.543,e.angle,e.y,.078,a):be(e.x,e.z,t.w,t.d,e.angle,e.y,t.h,a)}function Ee(e,t,a){const n=Math.cos(e.angle),r=Math.sin(e.angle);return{x:e.x+n*t+r*a,z:e.z+n*a-r*t}}function tt(e,t,a){const n=t-e.x,r=a-e.z;return{x:n*e.c-r*e.s,z:n*e.s+r*e.c}}function ll(e,t,a,n,r){const o=Ee(e,t,a);return be(o.x,o.z,n,r,e.angle)}function Rn(e,t,a,n,r){const o=s=>.5*(s.w*Math.abs(s.c*a-s.s*n)+s.d*Math.abs(s.s*a+s.c*n));return Math.abs((t.x-e.x)*a+(t.z-e.z)*n)<o(e)+o(t)+r}function xs(e,t,a){const n=tt(t,e.x,e.z);return Math.hypot(Math.max(0,Math.abs(n.x)-t.w/2),Math.max(0,Math.abs(n.z)-t.d/2))<e.w/2+a}function Qe(e,t,a=0){return e.round&&t.round?Math.hypot(e.x-t.x,e.z-t.z)<(e.w+t.w)/2+a:e.round||t.round?e.round?xs(e,t,a):xs(t,e,a):Rn(e,t,e.c,-e.s,a)&&Rn(e,t,e.s,e.c,a)&&Rn(e,t,t.c,-t.s,a)&&Rn(e,t,t.s,t.c,a)}const cl=[be(-4.298,0,.305,6.596),be(4.342,-1.865,.381,2.871),be(4.342,2.317,.381,1.962),be(7.561,0,.266,5.92),be(6,-2.783,3.431,.282),be(6,2.783,3.431,.282),be(4.836,-.62,1.02,.249),be(6.978,-.62,1.336,.249),be(0,-3.129,8.824,.289),be(-2.485,3.139,3.93,.293),be(2.485,3.139,3.93,.293)],fl=Tt.map(e=>be(e.x,e.z,e.w,.302,Math.abs(Math.sin(e.angle))>.5?Math.PI/2:0,e.y,.064,{sill:!0})),qf=Tt.map(e=>{const t=Math.abs(Math.sin(e.angle))>.5,a=e.x>4.29,n=a?t?7.459:2.659:t?-4.164:Math.sign(e.z)*3.014;return be(t?n:e.x,t?e.z:n,e.w+(a?.272:.283),a?.409:.421,t?Math.PI/2:0,1.234,.058)}),ul=Sf.map(([e,t,a,n,r,o],s)=>{const i=xo(e,t);return be(i.x,i.z,s?n:a,s?a:n,la.angle-(s?Math.PI/2:0),r+Ot,.045,{shelf:!0,room:o,level:r,store:!0})}),Gt=(...e)=>ll(la,...e),Of=e=>{const t=e*e*(3-2*e)*Math.PI*.507,a=xo(-.487+.49*Math.cos(t),1.374-.49*Math.sin(t));return be(a.x,a.z,.986,.083,la.angle+t,Ot+.955,2)};function Xr(e={}){return[...cl,be(-2.793,-1.952,.918,.931,0,.42,2.61),be(-2.793,-2.775,1.345,.521),be(-2.793,-1.952,1.51,1.61,0,.42,.072,{placeOnly:!0}),be(1.418,3.933,.177,1.47,0,-.2,1.44),be(-1.418,3.933,.177,1.47,0,-.2,1.44),be(ro.x,ro.z,.28,.28,0,-.5,8,{round:!0}),Gt(-1.441,0,.254,2.864),Gt(1.441,0,.254,2.864),Gt(0,-1.288,3.178,.314),Gt(.998,1.334,1.048,.407),Gt(-.998,1.334,1.048,.407),...ul.map((a,n)=>be(a.x,a.z,a.w,a.d,a.angle,n<2?Ot+.9:a.y-.053,n<2?a.y-Ot-.9:.053)),{...Gt(0,2.29,1.217,1.573),placeOnly:!0},...[-1,1].map(a=>({...Gt(.652*a,2.009,.119,1.236),h:1.563})),ll(wt,0,0,2.983,1.291),...yo.map(([a,n,r,o])=>be(n,r,(a==="Spruce"?.83:.43)*o,(a==="Spruce"?.83:.43)*o,0,-.6,8,{round:!0})),...(e.hedges||[]).map(a=>be(a.x,a.z,a.w,a.d,0,Fe(a.x,a.z),.448,{round:!0})),...Vr.map(([a,n,r,o])=>be((a+r)/2,(n+o)/2,Math.abs(a-r)+.113,Math.abs(n-o)+.113,0,-.42,1.629))]}const If=[Gt(0,1.731,.878,3.112),Gt(-.123,.816,1.037,1.239),be(4.709,.223,1.898,.812),be(5.836,-.597,.871,1.729),be(0,3.539,1.357,3.765),be(0,9.427,1.28,1.132),be(io.x,io.z,1.22,1.22)],dl=e=>If.some(t=>Qe(t,e,.03));function Ef(e,t,a=.014){if(e.round){const n=tt(t,e.x,e.z),r=(ce[e.kind]?.foot||e.w)/2;return t.round?Math.hypot(n.x,n.z)+r<=t.w/2+a:Math.abs(n.x)+r<=t.w/2+a&&Math.abs(n.z)+r<=t.d/2+a}for(const n of[-e.w/2,e.w/2])for(const r of[-e.d/2,e.d/2]){const o=Ee(e,n,r),s=tt(t,o.x,o.z);if(t.round){if(Math.hypot(s.x,s.z)>t.w/2+a)return!1}else if(Math.abs(s.x)>t.w/2+a||Math.abs(s.z)>t.d/2+a)return!1}return!0}function vr(e){return e.x>=vt.left&&e.x<=vt.right&&e.z>=vt.north&&e.z<=vt.south}function da(e,t){if(t.placeOnly)return;const a=e.radius,n=Math.max(0,t.y-(e.y+e.height-a),e.y+a-(t.y+t.h));if(n>=a)return;const r=Math.sqrt(a*a-n*n);if(Math.abs(e.x-t.x)+Math.abs(e.z-t.z)>t.w+t.d+2*r)return;const o=tt(t,e.x,e.z);let s=o.x-Ie(o.x,-t.w/2,t.w/2),i=o.z-Ie(o.z,-t.d/2,t.d/2),l=Math.hypot(s,i),c=r-l;if(t.round&&(s=o.x,i=o.z,l=Math.hypot(s,i),c=r+t.w/2-l,l<1e-6&&(s=1,i=0,l=1)),!(c<=0)){if(l<1e-6){const u=t.w/2-Math.abs(o.x),d=t.d/2-Math.abs(o.z);s=u<d?Math.sign(o.x)||1:0,i=u>=d?Math.sign(o.z)||1:0,c=r+Math.min(u,d),l=1}e.x+=(s*t.c+i*t.s)*c/l,e.z+=(i*t.c-s*t.s)*c/l}}class Uf{constructor(t=Xr()){this.statics=t,this.radius=.223,this.height=1.723,this.eyeLift=this.seatedLift=0,this.winter=0,this.items=[],this.panels=[],this.swinging=new Map,this.reset()}reset(){this.x=io.x,this.z=io.z,this.y=Xe(this.x,this.z,this.winter),this.yaw=0,this.pitch=.037,this.visualY=this.y,this.step=0,this.bob=0,this.duck=0,this.velX=this.velZ=this.speed=0,this.door=0,this.slider=0,this.swing=1,this.store=0,this.rest=null}updateItems(t){this.items=t.filter(a=>ce[a.kind].solid).map(We)}setPanels(t,a){a.length?this.swinging.set(t,a):this.swinging.delete(t),this.panels=Array.from(this.swinging.values()).flat()}move(t,a){const n=Math.max(1,Math.ceil(Math.hypot(t,a)/.069)),r=3.2;for(let o=0;o<n;o++){const s=this.x,i=this.z,l=Xe(s,i,this.winter);this.x=Ie(s+t/n,vt.left,vt.right),this.z=Ie(i+a/n,vt.north,vt.south),Xe(this.x,this.z,this.winter)-l>Wo&&(Xe(s,this.z,this.winter)-l>Wo&&(this.z=i),Xe(this.x,this.z,this.winter)-l>Wo&&(this.x=s)),this.y=Xe(this.x,this.z,this.winter);for(let c=0;c<3;c++){for(const u of this.statics)da(this,u);for(const u of this.items)da(this,u);for(const u of this.panels)da(this,u);Math.abs(this.x-la.x)<2.14&&Math.abs(this.z-la.z)<2.62&&da(this,Of(this.store)),this.slider<.999&&da(this,be(5.836+this.slider*1.106,-.62,1.095,.071)),this.door<.86?da(this,be(0,r,1.06,.086)):da(this,be(-.51,r-.5*this.swing,.081,1.012))}this.x=Ie(this.x,vt.left,vt.right),this.z=Ie(this.z,vt.north,vt.south)}this.y=Xe(this.x,this.z,this.winter)}update(t,a,n,r=!1,o=!1){const s=this.door,i=this.slider,l=this.store,c=ca(this.x,this.z),u=c.z>.022&&c.z<(l>0?3.366:3.02)&&Math.abs(c.x)<.837||zn(this.x,this.z);this.store=Ie(l+(u?t*3.345:-t*1.916),0,1);const d=Math.hypot(this.x-5.836,this.z+.62);this.slider=Ie(this.slider+(d<(i>.02?1.494:1.265)?t*3.35:-t*2.45),0,1);const g=Math.hypot(this.x,this.z-3.21)<(this.door>.1?1.989:1.769);if(!this.door&&g&&(this.swing=this.z>3.2?1:-1),this.door=Ie(this.door+(g?t*3.29:-t*2.15),0,1),this.rest)return this.rest.update(t,!!(a||n)),s!==this.door||i!==this.slider||l!==this.store;this.duck+=(Number(o)-this.duck)*(1-Math.exp(-t*10.6));const p=(o?1.04:r?4.32:2.217)/Math.max(1,Math.hypot(a,n)),x=Math.cos(this.yaw),v=Math.sin(this.yaw),h=1-Math.exp(-t*15.3);this.velX+=((a*x-n*v)*p-this.velX)*h,this.velZ+=((-a*v-n*x)*p-this.velZ)*h;const m=this.x,w=this.z;this.move(this.velX*t,this.velZ*t),this.visualY+=(this.y-this.visualY)*(1-Math.exp(-t*16));const y=Math.hypot(this.x-m,this.z-w);return this.speed=y/Math.max(.001,t),this.bob+=(Math.min(1,this.speed*.48)-this.bob)*h,this.step+=y*4.66,s!==this.door||i!==this.slider||l!==this.store}pose(t){t.position.set(this.x,this.visualY+il+this.eyeLift-(.674+.42*this.eyeLift)*this.duck+this.bob*.018*Math.sin(this.step*2),this.z),t.rotation.set(this.pitch,this.yaw,.00295*this.bob*Math.sin(this.step),"YXZ")}look(t,a){if(this.rest)return this.rest.look(t,a);this.yaw-=t*.00224,this.pitch=Ie(this.pitch-a*.00216,-1.427,1.358)}}function br(e,t,a=0){if(t<-11.49||Math.abs(e)>14.88||t>15.22||Yt(e,t)||Ji(e,t)!=null||Math.abs(e)<4.99+a&&Math.abs(t)<4.02+a||e>4.18-a&&e<8.179+a&&Math.abs(t)<3.399+a||Math.abs(e)<1.88+a&&t>3&&t<5.62+a)return!1;const n=ca(e,t);if(Math.abs(n.x)<2.16+a&&Math.abs(n.z)<2.013+a)return!1;const r=e-wt.x,o=t-wt.z,s=Math.cos(wt.angle),i=Math.sin(wt.angle);return Math.abs(s*r-i*o)>2.05+a||Math.abs(s*o+i*r)>1.18+a}function Gf(e,t){const a=new Map,n=new Ne,r=new de,o=r.clone(),s=r.clone(),i=new ft,l=(f,g)=>f*128+g,c=f=>Math.floor(f*2);function u(f,g){const p=f.attributes.position,x=f.index.array;for(let v=0;v<x.length;v+=3){if(r.fromBufferAttribute(p,x[v]).applyMatrix4(g),o.fromBufferAttribute(p,x[v+1]).applyMatrix4(g),s.fromBufferAttribute(p,x[v+2]).applyMatrix4(g),i.setFromPoints([r,o,s]),i.max.z<-11.6||i.min.z>15.32||i.min.x>15||i.max.x<-15)continue;const h=o.x-r.x,m=o.z-r.z,w=s.x-r.x,y=s.z-r.z,P=h*y-w*m;if(Math.abs(P)<1e-9)continue;const B={x:r.x,y:r.y,z:r.z,ux:y/P,uz:-w/P,vx:-m/P,vz:h/P,uy:o.y-r.y,vy:s.y-r.y};for(let z=c(i.min.x);z<=c(i.max.x);z++)for(let b=c(i.min.z);b<=c(i.max.z);b++){const F=l(z,b);a.has(F)||a.set(F,[]),a.get(F).push(B)}}}e.field.updateWorldMatrix(!0,!1),u(e.field.geometry,e.field.matrixWorld);for(const f of["Rock0","Rock1","Rock2","Rock3","Gravel"])for(const g of t.groups[f].children)for(let p=0;p<g.count;p++)g.getMatrixAt(p,n),n.elements[14]>4&&u(g.geometry,n);function d(f,g){let p=-1/0;for(const x of a.get(l(c(f),c(g)))||[]){const v=f-x.x,h=g-x.z,m=v*x.ux+h*x.uz,w=v*x.vx+h*x.vz;m>=-1e-5&&w>=-1e-5&&m+w<=1.00001&&(p=Math.max(p,x.y+m*x.uy+w*x.vy))}return p}return d}function Hf({land:e,yard:t},a,n){const r=new Re,o={value:0};r.name="May";const s=Jt(1605),i=Math.PI*2,l=new Rr,c=[[],[],[]],u=[[],[],[]],d=["Anemone","Hepatica","Buttercup"],f=new Set,g=new de(0,1,0),p=new de;function x(w,y,P,B){if(!br(w,y)||y>13.41||y<-10.92||Math.abs(w)>12.44||Math.abs(w-sa(y))<1.073&&y>4.32)return;const z=Math.round(w*11)*512+Math.round(y*11);if(f.has(z))return;const b=n(w,y);if(!Number.isFinite(b))return;f.add(z);const F=B*(.779+s()*.487);l.position.set(w,b,y),p.set(n(w-.09,y)-n(w+.09,y),.18,n(w,y-.09)-n(w,y+.09)).normalize(),l.quaternion.setFromUnitVectors(g,p),l.rotateY(s()*i),l.rotateX(s()*.29-.145),l.scale.set(F,F*(.91+s()*.184),F),l.updateMatrix(),c[P].push(l.matrix.clone());const T=s(),S=s();u[P].push(new Pe(.824+.263*T,.839+.186*S,.793+.237*(1-T)))}function v(w,y,P,B,z,b=1){const F=.49+s()*.34,T=s()*i,S=Math.cos(T),A=Math.sin(T);for(let M=0;M<B;M++){const C=M*2.396+s()*1.136,R=z*Math.sqrt(s()),j=Math.cos(C)*R,L=Math.sin(C)*R*F;x(w+S*j+A*L,y+S*L-A*j,s()<.905?P:Math.floor(s()*3),b)}}for(const w of[[-1.338,6.33,0,23,.516],[-1.609,6.507,1,11,.312],[-1.537,5.711,2,8,.258],[1.747,6.952,0,19,.544],[1.43,7.243,2,8,.297],[-1.723,8.461,0,21,.545],[-1.26,8.87,1,19,.462],[1.343,8.647,1,13,.344],[1.759,8.954,0,13,.472],[-4.519,5.933,1,19,.472],[-5.422,5.578,0,16,.519],[3.761,-8.83,0,23,.557]])v(...w);for(let w=0;w<26;w++){const y=4.79+s()*6.535,P=w%2?1:-1;v(sa(y)+P*(1.163+s()**1.64*3.421),y,s()<.65?0:2,6+s()*7,.323+s()*.53)}for(const[w,y,P]of yo)if(w!=="Spruce")for(let B=0;B<5;B++){const z=s()*i,b=.431+s()*1.397;v(y+Math.cos(z)*b,P+Math.sin(z)*b,s()<.529?1:0,7+s()*8,.41+s()*.426,.936)}for(let w=0;w<39;w++){const y=s()*21.72-10.86,P=w%2?-4.654-s()*5.887:s()*19.681-9.773;v(y,P,s()<.473?2:0,5+s()*7,.55+s()*.715)}const h=new Set;for(const[w,y]of d.entries()){const P=c[w].map(B=>new de().setFromMatrixPosition(B));for(const B of[!1,!0]){const z=a.getObjectByName(y+(B?"Detail":""));m(z,w,P,B)}}function m(w,y,P,B){const z=w.material;w.receiveShadow=!0,h.has(z)||(xe(z,"nodding",{windGain:ia,breeze:t.time,...e.trail.uniforms},F=>{F.vertexShader=ao+pr+`varying vec3 petal; uniform float breeze;
`+F.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          float organ=step(.5,uv.x);
          petal=vec3((uv.x-.017-.503*organ)/.463,1.-uv.y,organ);
          vec3 shoot=instanceMatrix[3].xyz;
          vec2 gusts=gust(shoot.xz,breeze);
          vec3 lean=pressure(shoot.xz);
          float rise=smoothstep(-.92,.842,position.y);
          vec2 tilt=gusts*(.021+.006*sin(3.*breeze+shoot.x*6.))
            +lean.xz*lean.y*.581;
          transformed+=inBladeFrame(rise*tilt);
          transformed.y-=rise*(.069*dot(gusts,gusts)+1.147*lean.y);
        `),F.fragmentShader=`varying vec3 petal;
`+F.fragmentShader.replace("#include <color_fragment>",`
          #include <color_fragment>
          float sharp=1.-smoothstep(.052,.207,length(fwidth(petal)));
          float ray=(petal.x-.5)*(5.1+petal.y*1.03)+.088*sin(petal.y*4.+petal.x*5.);
          float line=pow(abs(cos(ray*3.14159)),11.);
          float petalMask=smoothstep(.018,.126,petal.y);
          float edge=abs(petal.x-.5)*2.;
          float run=5.82*(petal.y-.288*edge-.08*edge*edge);
          float rib=pow(abs(cos(3.14159*run)),14.)*(1.-edge*.54);
          float lime=.294*exp(-edge*28.)+.112*rib-.09*edge;
          vec3 ink=mix(-lime*vec3(1.2,1.,.716),line*vec3(.076,.118,.064),petal.z);
          diffuseColor.rgb*=1.-sharp*petalMask*ink;
        `).replace("#include <normal_fragment_begin>",`
          #include <normal_fragment_begin>
          normal=normalize(normal+.328*mat3(viewMatrix)*vec3(0.,1.,0.));
        `)}),va(w,o,"spring",h));const b=ya(w,c[y],r,u[y]);b.name=w.name;for(const F of b.children)F.userData.flowers={anchors:P,detail:B}}return t.root.add(r),{layer:r,counts:c.map(w=>w.length),update(w){o.value=w,r.visible=w>0}}}function pl(e){const t=e/32,a=new Uint8Array(e*e),n=new hn(a,e,e,Ui);n.minFilter=n.magFilter=Mn;function r(o,s,i,l,c=0,u=0){const d=Math.cos(o.angle),f=Math.sin(o.angle),g=(o.x+c*d+u*f)*t+e*.5-.5,p=(o.z+u*d-c*f)*t+e*.5-.5,x=Math.max(2.38,s*t),v=Math.max(2.38,i*t),h=Math.ceil(Math.abs(d)*x+Math.abs(f)*v),m=Math.ceil(Math.abs(d)*v+Math.abs(f)*x);for(let w=Math.max(0,Math.floor(p-m));w<=Math.min(e-1,p+m);w++)for(let y=Math.max(0,Math.floor(g-h));y<=Math.min(e-1,g+h);y++){const P=y-g,B=w-p,z=(P*d-B*f)/x,b=(P*f+B*d)/v,F=1-z*z-b*b;if(F<=0)continue;const T=w*e+y;a[T]+=Math.round((255-a[T])*F*F*F*l)}}return{map:n,pixels:a,shadow:r}}function Vf(e){const{map:t,pixels:a,shadow:n}=pl(1024),r=new Set;for(const s of e)s.traverse(i=>{!i.isMesh||r.has(i.material)||(r.add(i.material),xe(i.material,"gardenShade",{gardenAO:{value:t}},l=>{l.fragmentShader=`uniform sampler2D gardenAO;
`+l.fragmentShader.replace("#include <aomap_fragment>",`
        #include <aomap_fragment>
        vec3 lawnPoint=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
        float shelter=texture2D(gardenAO,lawnPoint.xz/32.+.5).r;
        reflectedLight.indirectDiffuse*=1.-.74*shelter;
        reflectedLight.directDiffuse*=1.-.24*shelter;
        reflectedLight.indirectSpecular*=1.-.48*shelter;
      `)}))});let o;return(s,i)=>{const l=s.filter(u=>!u.parent&&!Yt(u.x,u.z)&&i.get(u.id)?.visible),c=l.map(u=>[u.kind,u.x,u.z,u.angle].join()).join("|");if(c!==o){o=c,a.fill(0);for(const u of l){const d=ce[u.kind];if(n(u,d.w*.94,d.d*.96,d.small?.74:.59),u.kind==="Sled")for(const f of[-1,1])n(u,.113,.899,.93,.236*f,-.021);(u.kind==="Snowman"||u.kind==="OutdoorTree")&&n(u,.63,.63,.95)}t.needsUpdate=!0}}}const _n=Math.PI*2,ys=new de(0,1,0),Ms=["#c99739","#d4a547","#ebb75a","#a87836","#e0b85e","#bb8645","#b0a04a"],ks=["#bb643f","#ad5434","#d58943","#d5995e","#b97e37","#a86a39"],Ss=(e,t)=>e[Math.floor(t()*e.length)],Wn=e=>ke.smoothstep(e,0,1),Nf=yo.filter(([e])=>e!=="Spruce");function Kf({yard:e,land:t},a,n,r){const o=Jt(7773),s=new Re,i={value:0};s.name="October";const l=pl(2048),c=new Uint8Array(16384),u=(b,F)=>Math.floor((F+16)*4)*128+Math.floor((b+16)*4),d=(b,F)=>Math.min(1,c[u(b,F)]/5),f=[[],[]],g=[[],[]],p=[[],[]],x=[],v=new Rr;n.wrapS=n.wrapT=ua;const h=(b,F)=>{if(!br(b,F))return null;const T=r(b,F),S=.035,A=r(b-S,F),M=r(b+S,F),C=r(b,F-S),R=r(b,F+S);if(!Number.isFinite(T+A+M+C+R)||Math.max(A,M,C,R)-Math.min(A,M,C,R)>.039)return null;const L=F>5.54&&Math.abs(b-sa(F))<.92||T>Fe(b,F)+.013?.0019:.003+o()**1.83*.019,k=new de(A-M,S*2,C-R).normalize();return{x:b,y:T+L,z:F,normal:k}},m=new de;function w(b,F){for(const[T,S]of[[0,-.439],[-.33,-.204],[.33,-.204],[-.453,.037],[.453,.037],[0,.383]]){m.set(T*b,0,S*F).applyMatrix4(v.matrix);const A=m.y-r(m.x,m.z);if(A<-.0016||A>.0132)return!1}return!0}function y(b,F,T){const S=h(b,F);if(!S)return;v.position.set(b,S.y,F),v.quaternion.setFromUnitVectors(ys,S.normal);const A=o()*_n;v.rotateY(A),v.rotateZ((o()-.5)*.285);const M=.628+o()*.696;v.scale.set(M*(.806+o()*.338),M*(.408+o()*1.63),M);const C=new Pe(Ss(T?ks:Ms,o)).multiplyScalar(.724+.604*o());if(v.updateMatrix(),!(F>5.488&&Math.abs(b-sa(F))<1.24&&!w(T?.034:.059,T?.096:.102))){l.shadow({x:b,z:F,angle:A},(T?.036:.053)*v.scale.x,.079*M,.966,-.002,-.006),c[u(b,F)]+=2;for(const[R,j]of[[.187,0],[-.187,0],[0,.187],[0,-.187]])c[u(b+R,F+j)]++;f[T].push(v.matrix.clone()),g[T].push(C)}}for(const[b,F,T,S]of Nf){const A=+(b==="Rowan");for(let M=0;M<73;M++){const C=o()*_n,R=(.33+3.64*o()**1.44)*S,j=F+R*Math.cos(C)+o()*.93,L=T+R*Math.sin(C)-.14,k=2+o()*6;for(let O=0;O<k;O++)y(j+(o()-.5)*.952,L+(o()-.5)*.586,A)}for(let M=0;M<9;M++){const C=o()*_n,R=.61+o()*.968,j=F+Math.cos(C)*R,L=T+Math.sin(C)*R,k=Fe(F,T)+S*((A?2.093:2.579)+o()*(A?2.416:4.613)),O=h(j+.614+o()*1.634,L-.38+o()*.91);O&&[0,.25,.5,.75,1].every(E=>br(j+(O.x-j)*E,L+(O.z-L)*E,.364))&&p[A].push({sx:j,sy:k,sz:L,...O,duration:k*(1.97+o()*.761)+3.3,phase:o(),size:.947+o()*.362,angle:o()*_n,spin:(.65+o())*(o()>.5?1:-1)})}}for(let b=0;b<76;b++){const F=5.775+o()*8.144,T=o()<.74?-1:1,S=sa(F)+T*(.951-.916*o()**3);for(let A=0;A<1+o()*3;A++)y(S+.39*(o()-.5),F+.24*(o()-.5),+(o()<.162))}for(let b=0;b<184;b++)y((b%2?-1:1)*(1.31+o()*9.91),9.486+.443*(o()-.5),+(o()<.348));const P=new Set;for(const[b,F]of["Betula","Sorbus"].entries()){const T=a.getObjectByName(F),S=T.material;S.map=n,S.bumpMap=n,S.bumpScale=23e-5,S.alphaTest=.411,S.side=Xt,xe(S,"vena",{},C=>{C.vertexShader=C.vertexShader.replace("#include <uv_vertex>",`
        #include <uv_vertex>
        if(instanceColor.g>.29){
          vMapUv.x=1.-vMapUv.x;
          vBumpMapUv.x=1.-vBumpMapUv.x;
        }
      `)}),T.receiveShadow=!0,va(T,i,"fall",P);const A=ya(T,f[b],s,g[b],2.66);A.name=F+" litter";const M=new yn(T.geometry,S,p[b].length);M.name=F+" flight",M.userData.drifting=!0,M.instanceMatrix.setUsage(Wa),M.frustumCulled=!1,M.receiveShadow=!0;for(let C=0;C<p[b].length;C++)M.setColorAt(C,new Pe(Ss(b?ks:Ms,o)).multiplyScalar(1.417));s.add(M),x.push({src:T,mesh:M,paths:p[b]})}l.map.needsUpdate=!0;const B=[t.field,e.groups.Gravel,...[0,1,2,3].map(b=>e.groups["Rock"+b])];for(const b of B)b.traverse(F=>{!F.isMesh||P.has(F.material)||(P.add(F.material),xe(F.material,"belowLeaf",{leafAO:{value:l.map},october:i},T=>{T.fragmentShader=`uniform sampler2D leafAO; uniform float october;
`+T.fragmentShader.replace("#include <aomap_fragment>",`
        #include <aomap_fragment>
        if(october>0.){
          vec3 earth=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
          float occlusion=texture2D(leafAO,earth.xz/32.+.5).r*october;
          reflectedLight.indirectDiffuse*=1.-.831*occlusion;
          reflectedLight.directDiffuse*=1.-.758*occlusion;
          reflectedLight.indirectSpecular*=1.-.517*occlusion;
        }
      `)}))});e.root.add(s);function z(b,F){if(i.value=F,s.visible=F>0,!!s.visible)for(const{mesh:T,src:S,paths:A}of x){for(let M=0;M<A.length;M++){const C=A[M],R=(b/C.duration+C.phase)%1,j=Math.min(1,R/.678),L=Wn(j*6)*(1-Wn((j-.804)*5.11)),k=j*C.duration*C.spin,O=k*1.88+C.angle,E=.33*C.sx+.944*C.sz,N=.944*C.sx-.33*C.sz-.22*E-2.86*b,Y=.53+.325*Math.sin(.576*N+.674*Math.sin(E*.729-b*.47)),V=(.173+.046*Math.sin(O*.54)+Y*.069)*L,_=j*(1-.361*(1-j)**6);v.position.set(C.sx+(C.x-C.sx)*_+V*(Math.sin(O)+.28*(Y-.53)),C.sy+(C.y-C.sy)*_+.069*L*Math.sin(2.03*O)-Wn((R-.923)*13)*.079,C.sz+(C.z-C.sz)*_+.911*V*(Math.cos(.92*O)-.27)),v.quaternion.setFromUnitVectors(ys,C.normal),v.rotateY(C.angle+k),v.rotateX(L*(.694+1.12*Math.sin(1.437*O))),v.rotateZ(L*.872*Math.cos(O*.857)),v.scale.setScalar(C.size*Wn(R*16)),v.updateMatrix(),T.setMatrixAt(M,v.matrix.multiply(S.matrixWorld))}T.instanceMatrix.needsUpdate=!0}}return{layer:s,update:z,leafCover:d,counts:{floor:f.map(b=>b.length),air:p.map(b=>b.length)}}}const Yf=()=>Promise.all([xt("almanac"),_e("leaf-plate")]);function Xf(e,t){const a=e.name==="RowanLeaf";xe(e,a?"russet":"ochre",{year:t},n=>{n.vertexShader=`varying float treeColour;
`+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 crown=(instanceMatrix*vec4(position,1.)).xyz;
      treeColour=clamp(.48+.296*sin(crown.y*1.89+crown.x*1.04-crown.z*.86)
        +.183*sin(4.262*crown.x+2.64*crown.z)+.172*sin(3.426*crown.y+crown.z*1.731),0.,1.);
    `),n.fragmentShader=`uniform vec4 year; varying float treeColour;
`+n.fragmentShader.replace("#include <color_fragment>",`
      float fresh=smoothstep(-.012,.042,diffuseColor.g-diffuseColor.r);
      float curl=clamp(treeColour+.27*(diffuseColor.g-.255),0.,1.);
      vec3 pigment=${a?"mix(vec3(2.38,.579,.423),vec3(3.17,1.322,.652),curl)":"mix(vec3(2.71,.926,.473),vec3(3.625,1.845,.806),curl)"};
      pigment=mix(vec3(1.27,1.029,.88),pigment,smoothstep(.009,.276,curl));
      diffuseColor.rgb*=mix(vec3(1.),pigment,year.z*fresh);
      diffuseColor.rgb*=mix(vec3(1.),mix(vec3(1.142,1.315,1.17),vec3(1.545,1.543,1.389),curl),year.x*fresh);
      diffuseColor.a*=1.-year.x*(.154+.132*treeColour)*fresh;
      #include <color_fragment>
    `)})}function $f(e,t){const{name:a}=e,n=a==="Ground"||a==="Sod";xe(e,"drySward",{year:t},r=>{if(r.vertexShader=`uniform vec4 year; varying float sward;
`+r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec4 seed=vec4(position,1.);
      #ifdef USE_INSTANCING
        seed=instanceMatrix*seed;
      #endif
      vec3 plot=(modelMatrix*seed).xyz;
      sward=.536+.256*sin(plot.x*.941+plot.z*1.67)+.177*sin(1.317*plot.z-2.59*plot.x);
    `),a==="Blades"||a==="Sprig"){const o=a==="Blades"?".426*h":".403*h/patchY.x";r.vertexShader=r.vertexShader.replace("#include <project_vertex>","transformed.y-=year.x*"+o+`;
#include <project_vertex>`)}r.fragmentShader=`uniform vec4 year; varying float sward;
`+r.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec3 straw=mix(vec3(1.163,.901,.733),vec3(1.893,1.019,.864),sward);
      vec3 green=mix(vec3(.971,1.188,1.139),vec3(1.084,1.361,1.171),sward);
      diffuseColor.rgb*=mix(vec3(1.),green,year.x);
      diffuseColor.rgb*=mix(vec3(1.),straw,year.z*${n?".893":"1."});
    `)})}function Jf({yard:e,land:t,house:a,day:n},[r,o]){const s=n.uniforms.year,i=new Set,l={value:1},c=[e.groups.Daisy,e.groups.Lupin];for(const p of c)va(p,l,"summer",i);for(const p of[e.groups.BirchTree,e.groups.Rowan,t.grass,t.field,t.roofs,a,e.barn])p.traverse(x=>{const v=x.material;!x.isMesh||i.has(v)||(i.add(v),v.name==="Leaves"||v.name==="RowanLeaf"?Xf(v,s):v.name==="RowanFruit"?xe(v,"panicle",{year:s},h=>{h.fragmentShader=`uniform vec4 year;
`+h.fragmentShader.replace("#include <color_fragment>",`
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.904,.829,.652),year.x);
        #include <color_fragment>
      `)}):(p===t.grass||p===t.roofs||["Ground","Heather","Sod"].includes(v.name))&&$f(v,s))});const u=Gf(t,e),d=Kf({yard:e,land:t},r,o,u),f=Hf({land:t,yard:e},r,u);function g(p){const x=s.value;l.value=x.y,f.update(x.x);for(const v of c)v.visible=l.value>0;d.update(p,x.z)}return{october:d,may:f,update:g}}const lo=["spring","summer","autumn","winter"],jo={spring:"春天",summer:"夏天",autumn:"秋天",winter:"冬天"},hl=e=>lo[(lo.indexOf(e)+1)%4],zs=e=>new Wt(0,0,0,0).setComponent(lo.indexOf(e),1),Cs=e=>e*e*(3-2*e);function Zf(e,{year:t,festive:a}){const n=t.value,r=n.clone(),o=n.clone();let s,i,l;function c(){s=e.season,n.copy(zs(s)),o.copy(n),i=1,l=a.value=+e.christmas}c();function u(d){return s!==e.season&&(r.copy(n),s=e.season,o.copy(zs(s)),i=0),i===1&&l===+e.christmas?!1:(i<1&&(i=Math.min(1,i+d/1.48),i===1?n.copy(o):n.lerpVectors(r,o,Cs(i))),l!==+e.christmas&&(l=ke.clamp(l+(e.christmas?d:-d)/1.016,0,1),a.value=Cs(l)),!0)}return{advance:u,reset:c}}const ut={wood:[["pine","桦木","#d4ae80"],["oil","胡桃木","#895a3d"],["oak","旧橡木","#ac8256"],["milk","哑光漆","#e2dcc9"],["wear","磨旧漆","#91a18b"]],cloth:[["linen","亚麻","#eee5d1"],["wool","羊毛","#a7ad95"],["check","小格","#a04742"],["stripe","细条","#5a7486"],["bud","野蔷薇","#af5759"],["dobby","菱织","#637961"],["bell","风铃草","#5b728b"],["briar","庭园玫瑰","#a35459"],["fleece","短卷绒","#bd8b57"],["plaid","双线格","#974943"],["tick","细竖纹","#637487"],["plait","编绳","#cca875"]],seat:[],cover:[],paint:[],crystal:[["clear","水晶白","#e4eff1"],["spring","青玻璃","#8cb5a9"],["smoke","烟灰玻璃","#99a1ad"],["honey","琥珀玻璃","#ba7f4d"]],petal:[["silk","花瓣","#e5ba59"]],band:[["silk","缎带","#98322c"]],basket:[["reed","纸编","#f5dbac"]],icing:[["sugar","糖霜","#fff3d6"]],berry:[["fruit","糖果","#9f3527"]],soap:[["soap","乳霜皂","#e6cfb0"]],tile:[["mosaic","八角砖","#4a5c54"],["chequer","方格砖","#627786"],["stone","素面砖","#c9bca5"]],metal:[["brass","旧黄铜","#b49457"],["steel","银色","#ced2ce"],["iron","铸铁","#393631"]],pottery:[["porcelain","釉陶","#ebe4d3"],["clay","粗陶","#b47853"],["enamel","搪瓷","#3a605b"]]};ut.paper=[["paper","手工纸","#bc9466"],...ut.cloth.filter(([e])=>["tick","check","bud","stripe","plaid","bell","briar","dobby"].includes(e))];ut.rug=[["selbu","八瓣花","#985345"],...ut.cloth.filter(([e])=>e!=="tick")];ut.paint=[...ut.wood.filter(([e])=>["milk","wear","oak"].includes(e)),...ut.cloth.filter(([e])=>["stripe","bell","bud","briar"].includes(e))];const rn=e=>["bud","bell","briar","selbu","plaid","tick","check","stripe","dobby","mosaic","chequer"].includes(e),ml=e=>e==="selbu"?"#d8c6a2":["mosaic","chequer"].includes(e)?"#e2ddca":"#fffcf6";ut.seat=[...ut.cloth,["cane","藤编","#d9b781"]];ut.cover=[["none","不铺","#c6a784"],...ut.cloth];const gl=[["暖白","#f1eada"],["燕麦","#d9c7ab"],["奶油黄","#e7c680"],["陶土","#bb7962"],["法伦红","#963f36"],["莓果","#733c47"],["烟粉","#d39792"],["灰紫","#948692"],["鼠尾草","#93a089"],["豆绿","#b3bea3"],["橄榄","#6b704c"],["松针","#395849"],["峡湾蓝","#516e80"],["雾蓝","#9bb2bc"],["靛蓝","#364359"],["炭黑","#373532"]],oe=(e,t,a,n)=>({label:e,group:t,names:a.split(" "),options:ut[t],initial:n||ut[t][0].slice(0,1).concat(ut[t][0][2])}),He=oe("木架","wood","Birchwood Oiled Sawn Steps Cedar Sage"),St=oe("台面","wood","TopWood"),qo=oe("五金","metal","brass Iron"),ye=(e,t,a)=>oe(e,"cloth",t,a),Oe=(e,t,a)=>oe(e,"pottery",t,a),te=(e,t={})=>({parts:e,forms:t}),Ut=oe("把手","metal","Handles Nickel"),Ps=ye("布裙","Skirt"),La=Oe("瓷面","Vitreous"),Oo=Oe("搪瓷","Lacquer",["enamel","#e7e2cd"]),ea=te({frame:He,top:St,metal:Ut}),Ls=oe("木框","wood","MouldedOak"),jn=Oe("花纹","Cornflower",["enamel","#516b78"]),Ya={pot:Oe("瓷面","Ivory BlueSprig",["porcelain","#f3eee1"]),edge:Oe("钴彩","FlowBlue",["enamel","#486785"])},Io=oe("金属","metal","Nickel",["steel","#c6c6bc"]),Xa=oe("木柄","wood","FruitWood",["pine","#e7c79c"]),Eo=Oe("釉面","Glaze"),Ts=Oe("边线","DuskBlue",["enamel","#5a7392"]),qn=oe("编藤","seat","Caning Rush",["cane","#d4b17f"]),Uo=ye("滚边","Bias"),Go=ye("坐垫","LooseSeat",["wool","#bbc0a9"]),Bs={cloth:ye("灯罩","Tulip"),edge:ye("包边","SilkBinding",["linen","#9b7658"]),pot:Oe("灯壳","ConeEnamel",["enamel","#506455"]),metal:oe("灯架","metal","Handles")};function Qf(e,t){return!{Vase:["edge","petal"],Sofa:["metal"],Rug:["stripe"],Bed:["head","skirt","sham"],CaneBed:["skirt"],CornerLamp:["pot"],ReadingLamp:["frame"],Sconce:["pot"],SwanNeck:["cloth","edge"],Pendant:["pot","seat"],RushPendant:["pot","cloth","edge"],PorcelainLamp:["cloth","edge","seat"]}[e]?.includes(t)}const Fs={cloth:oe("毯面","rug","Runner Jute",["plait","#cfac7b"]),edge:ye("包边","FlaxEdge WovenEdge",["plait","#a57b58"]),stripe:ye("织带","WovenStripe",["plait","#e8d6a7"])},As=(e,t)=>({...ye(e,t,["wool","#a6ae96"]),follows:"cloth"});function vl(e,t,a){const n=e?.parts[a]?.follows;return t?.[a]??(n?t?.[n]:void 0)}const wr=oe("缎带","band","Ribbon"),bl=oe("编织条","basket","BasketWhite"),Ds={band:wr,basket:bl,metal:oe("烛托","metal","brass")},qt={Parcel:te({paper:oe("包装纸","paper","GiftWrap"),band:wr,metal:oe("金属饰件","metal","brass")},{Parcel:"松枝方盒",RoundParcel:"烫金圆盒"}),Sled:te({frame:oe("弯木","wood","Oiled",["oil","#8f5539"]),top:oe("座板","wood","Birchwood"),metal:oe("滑刃","metal","Iron",["iron","#393631"]),edge:oe("铆钉","metal","brass")}),StandingStar:te({frame:oe("灯座","wood","Birchwood"),metal:oe("灯柱","metal","brass")}),JulTree:te({...Ds,frame:oe("树座","wood","Oiled",["oil","#865e48"])}),OutdoorTree:te(Ds),Julekurv:te({band:wr,basket:bl}),Biscuit:te({icing:oe("糖霜","icing","Icing"),berry:oe("糖珠","berry","Berry"),frame:oe("底盘","wood","Birchwood")}),Snowman:te({cloth:ye("围巾","Vadmel",["wool","#aa4739"]),edge:ye("条纹","Knit"),felt:ye("礼帽","Ink",["wool","#39312d"])}),Nisse:te({cloth:ye("帽子与袖口","Vadmel",["wool","#aa4739"]),coat:ye("外套","WinterFlax",["wool","#99988b"])}),Pendant:te({...Bs,seat:qn},{Pendant:"褶边",RushPendant:"藤编",PorcelainLamp:"搪瓷"}),Sconce:te(Bs,{Sconce:"布艺",SwanNeck:"天鹅颈"}),Potting:te({frame:He,top:St,metal:oe("挂钩","metal","Handles")}),Ladder:te({frame:He,top:St,metal:oe("铆钉","metal","Handles")}),WaterCan:te({pot:Oe("壶身","Tinware",["enamel","#728173"]),frame:oe("提手","wood","Birchwood"),metal:oe("花洒","metal","LacquerEdge")}),FlowerTub:te({pot:Oe("花盆","Clay",["clay","#b56345"]),edge:oe("饰线","metal","LacquerEdge")},{FlowerTub:"雏菊",Lavender:"薰衣草"}),Deckchair:te({frame:He,cloth:ye("帆布","Awning"),seat:Go,edge:Uo,metal:oe("铆钉","metal","Handles")}),GardenTable:te({frame:oe("桌脚","metal","Iron",["iron","#3a362e"]),top:St,metal:oe("饰线","metal","Handles")}),Wing:te({frame:He,cloth:ye("椅背","Boucle",["wool","#d1c7b4"]),seat:Go,edge:Uo,metal:oe("铜钉","metal","Handles")},{Wing:"高背",Club:"圆背"}),WindowSeat:te({...ea.parts,seat:Go,edge:Uo}),FarmTable:te({frame:He,top:St,cloth:oe("桌旗","cover","Drape")},{FarmTable:"车木腿",Lyre:"交叉腿"}),Console:ea,GlassCabinet:te(ea.parts,{GlassCabinet:"玻璃门",OpenCase:"开放式"}),Armoire:te({frame:oe("柜身","wood","Birchwood"),door:oe("柜门","wood","Sage",["milk","#ded5bf"]),top:oe("顶线","wood","TopWood"),metal:Ut}),Chest:ea,Bedside:ea,CornerLamp:te({frame:He,cloth:ye("灯罩","Tulip"),pot:Oe("灯壳","TealEnamel",["enamel","#496154"]),metal:Ut},{CornerLamp:"花苞灯",ReadingLamp:"阅读灯"}),Sewing:te({frame:He,top:oe("底板","wood","TopWood"),metal:Ut,cloth:ye("毛线","ThreadBox")}),GableRack:te({frame:He,top:oe("屋顶","wood","MouldedOak"),panel:oe("背板","wood","MiniTrim",["milk","#ebdeca"]),stack:oe("烟囱","wood","Miniature",["milk","#a95546"])}),LowShelf:te({frame:He,top:St}),PegRail:te({frame:He,top:St}),Print:te({frame:Ls},{Print:"峡湾",FlowersPrint:"花枝"}),Portrait:te({frame:Ls},{Portrait:"峡湾",Postcard:"花枝"}),Hytte:te({frame:oe("外墙","wood","Miniature",["milk","#993b32"]),top:oe("屋顶","wood","Emerald",["milk","#506a65"]),panel:oe("窗框","wood","MiniTrim",["milk","#eee4cf"])}),Goose:te({cloth:ye("布身","Doll"),edge:ye("蝴蝶结","RibbonWeave",["linen","#933b3b"])}),WallFlowers:te({seat:qn}),Basket:te({seat:qn}),Market:te({seat:qn}),Volumes:te({cloth:ye("书脊","Clothbound")},{Volumes:"大开本",SlimVolumes:"小开本"}),Stack:te({cloth:ye("书封","Clothbound")}),Mug:te({pot:Eo,edge:Ts}),PlateStack:te({pot:Eo,edge:Ts}),Posy:te({pot:Eo}),Mirror:te({frame:oe("镜框","wood","Birchwood"),metal:oe("镶边","metal","Handles")},{Mirror:"椭圆",ArchedGlass:"拱顶"}),Dispenser:te({pot:Oe("瓶身","Apothecary",["porcelain","#94613b"]),metal:oe("压头","metal","Handles"),edge:jn}),BrushCup:te({pot:La,edge:jn,frame:oe("刷柄","wood","Birchwood")}),SoapDish:te({pot:La,edge:jn,soap:oe("手工皂","soap","Soap")}),Balm:te({pot:La,edge:jn,metal:oe("盖钮","metal","Handles")}),TowelRail:te({cloth:ye("毛巾","Skirt"),metal:Ut}),MugRack:te({frame:He,metal:Ut}),Counter:ea,Corner:ea,Drawers:ea,Fridge:te({pot:Oo,metal:Ut}),Range:te({pot:Oo,cloth:ye("茶巾","Skirt"),metal:Ut}),SinkUnit:te({frame:He,top:St,cloth:Ps,pot:La,metal:oe("龙头","metal","brass Handles")}),Vanity:te({frame:He,cloth:Ps,pot:La,metal:oe("龙头","metal","Nickel Handles",["steel","#c5c6bd"])}),Bathtub:te({pot:Oo,cloth:ye("浴巾","Skirt"),metal:oe("缸脚","metal","Handles"),faucet:oe("龙头","metal","Nickel",["steel","#c6c6bc"])}),WC:te({frame:oe("座板","wood","Birchwood"),pot:La,metal:Ut}),Pot:te({metal:oe("锅身","metal","Copper"),cover:oe("锅盖","metal","Nickel",["steel","#cacac2"])}),Loaf:te({top:oe("面包板","wood","TopWood")}),Fruit:te({pot:Oe("瓷碗","Glaze"),edge:Oe("碗边","Emerald",["enamel","#3d5a52"])}),Pitcher:te({pot:Oe("壶身","Glaze"),edge:Oe("花纹","Emerald DuskBlue",["enamel","#416375"])}),Chair:te({frame:He,seat:oe("座面","seat","SeatLinen Caning",["wool","#aeb798"])},{Chair:"弯背",LadderChair:"梯背",CafeChair:"曲木",ChairTuft:"软背"}),Table:te({frame:He,top:St,cloth:oe("桌布","cover","Drape")},{Table:"四脚",Trestle:"单柱"}),TeaTable:te({frame:He,top:St}),Stool:te({frame:He,top:St},{Stool:"三足圆凳",SquareStool:"车木方凳"}),Pillow:te({cloth:ye("枕套","Nest"),edge:ye("滚边","Hem")},{Pillow:"滚边",VelvetPillow:"荷叶边"}),Curtain:te({cloth:ye("帘布","CurtainPrint"),edge:ye("包边","Hem"),metal:qo},{Curtain:"束带",LooseLinen:"对开",CafeCurtain:"半帘",Roman:"罗马帘"}),Sofa:te({cloth:ye("主布","Upholstery Boucle",["wool","#a6ae96"]),seat:As("坐垫","BenchPad"),back:As("靠背","BackLinen"),edge:ye("滚边","Bias Cord"),frame:He,metal:oe("铜钉","metal","Handles")},{Sofa:"木扶手",RollSofa:"卷臂",Settle:"车木"}),Bed:te({frame:He,cloth:ye("被面","Eider Coverlet"),pillows:ye("枕套","DuskBlue Flax Bedlinen"),head:oe("床头","seat","HeadCloth Caning",["linen","#cebeab"]),skirt:ye("床裙","DustRuffle",["linen","#dbd2ba"]),sham:ye("靠枕","Ticking",["linen","#e1cfc2"])},{Bed:"松木",CottageBed:"软包",CaneBed:"藤背"}),Bear:te({cloth:ye("绒毛","Teddy",["fleece","#bd8b57"]),edge:ye("耳掌","Paw",["fleece","#e0c29a"]),bow:ye("领结","BearBow",["linen","#893f3b"])}),Blanket:te({cloth:ye("毯面","DuskBlue",["wool","#8199ac"])}),Throw:te({cloth:ye("毯面","Knit"),edge:ye("条纹","Rust")}),Rug:te(Fs,{Rug:"八瓣花",OvalRug:"椭圆",PlaitRug:"流苏"}),Mat:te(Fs,{Mat:"长方",HearthMat:"椭圆"}),Bench:te({frame:oe("支架","wood","Steps"),top:oe("木板","wood","Sawn")}),Barrel:te({frame:oe("桶身","wood","Oiled Steps"),metal:oe("桶箍","metal","Iron",["iron","#3a362e"])}),Korn:te({cloth:ye("粮袋","Flax"),edge:ye("扎绳","Cord")}),Milk:te({edge:Oe("瓶盖与花环","Banding",["enamel","#536f85"])}),Eggs:te({frame:oe("蛋托","wood","Oiled",["oak","#be935d"])}),IceTray:te({pot:Oe("制冰格","Banding",["enamel","#769392"]),edge:Oe("卷边","Dairy",["enamel","#e8dfd3"])}),Smor:te({pot:Oe("瓷盅","Dairy",["porcelain","#f3eee1"]),edge:Oe("描边","Banding",["enamel","#486785"])}),Jam:te({cloth:ye("封口布","PreserveLinen",["check","#953b39"]),edge:ye("扎绳","Cord")}),Shelf:te({frame:He}),Woodpile:te({frame:oe("柴架","wood","Steps")}),Dala:te({frame:oe("马身","wood","Horse",["milk","#944038"])}),Plate:te({frame:He}),Lamp:te({cloth:ye("灯罩","Pleat"),metal:qo}),Coffee:te({pot:Oe("咖啡壶","Enamel Emerald"),cup:Oe("杯碟","Glaze"),metal:qo}),Candle:te({metal:oe("烛台","metal","brass aged")}),Lantern:te({metal:oe("灯架","metal","Iron",["iron","#3a362e"])}),Vase:te({...Ya,pot:Oe("花瓶","Emerald Ivory BlueSprig",["enamel","#376558"]),petal:oe("花色","petal","Calendula")},{Vase:"陶瓶干花",Sunday:"金盏与雏菊",Darwin:"郁金香"}),Crock:te({...Ya,frame:Xa,metal:oe("打蛋器","metal","Nickel",["steel","#c6c6bc"])}),Supper:te({...Ya,frame:Xa,metal:oe("刀叉","metal","Nickel",["steel","#c6c6bc"])}),Serviette:te({cloth:ye("棉麻","CrispLinen"),edge:ye("绣线","FrenchSeam",["linen","#6d8590"])}),Goblet:te({glass:oe("杯身","crystal","Flint")},{Goblet:"高脚玻璃杯",Tumbler:"压花水杯",JuiceGlass:"棱纹果汁杯"}),TeaGlass:te({glass:oe("杯身","crystal","Flint")}),Dessert:te(Ya),BerryBowl:te(Ya),TableKnife:te({frame:Xa,metal:Io}),TableFork:te({frame:Xa,metal:Io}),Teaspoon:te({frame:Xa,metal:Io}),Bottle:te({glass:oe("瓶身","crystal","BottleGreen",["spring","#8cb5a9"]),pot:Oe("瓷塞","Ivory"),metal:oe("卡扣","metal","Nickel",["steel","#c6c6bc"])}),Plant:te({pot:Oe("花盆","Clay",["clay","#ab6248"])})},wl=e=>e==="Candle"||e==="Lantern",$r=e=>wl(e)||["Lamp","CornerLamp","Pendant","Sconce"].includes(e);function xl(e,t){if(!Array.isArray(t)||!(t.length===2||t.length===3&&rn(t[0]))||!e.options.some(a=>a[0]===t[0])||!t.slice(1).every(a=>typeof a=="string"&&/^#[0-9a-fA-F]{6}$/.test(a)))throw Error("款式或配色无效");return[t[0],...t.slice(1).map(a=>a.toLowerCase())]}function Jr(e,t){const a=qt[e],n=()=>{throw Error("款式或配色无效")};(!a||typeof t!="object"||!t||Array.isArray(t))&&n();const r={};for(const[o,s]of Object.entries(t))o==="dark"&&$r(e)?(typeof s!="boolean"&&n(),s&&(r.dark=!0)):o==="form"?((typeof s!="string"||!Object.hasOwn(a.forms,s))&&n(),s!==e&&(r.form=s)):(Object.hasOwn(a.parts,o)||n(),r[o]=xl(a.parts[o],s));return r}function yl(e,t){const a={...e};return t&&Object.keys(t).length?a.style=Jr(e.kind,t):delete a.style,a}function Zr(e){return(e.kind==="Table"||e.kind==="FarmTable")&&e.style?.cloth&&e.style.cloth[0]!=="none"}const Qr=128;function gn(e){if(!e||typeof e.kind!="string"||!Object.hasOwn(ce,e.kind))throw Error("找不到收藏的款式");const t=e.kind,a=e.style===void 0?null:Jr(t,e.style);return a&&Object.keys(a).length?{kind:t,style:a}:{kind:t}}function co({kind:e,style:t}){return e+JSON.stringify(Object.entries(t||{}).sort(([a],[n])=>a.localeCompare(n)))}function Ml(e){const t=new Set,a=[];for(const n of e){const r=gn(n),o=co(r);t.has(o)||(t.add(o),a.push(r))}return a}function eu(e=[]){if(!Array.isArray(e)||e.length>Qr)throw Error("收藏列表有误");return Ml(e)}function un(e,t){const a=co(t);return e.findIndex(n=>co(n)===a)}const tu={Parcel:"礼盒",Goblet:"玻璃杯",Vase:"花瓶",Rug:"地毯",Mat:"小垫",Mirror:"梳妆镜",Chair:"餐椅",Table:"圆餐桌",Stool:"木凳",Wing:"扶手椅",Sofa:"双人沙发",Bed:"双人床",GlassCabinet:"餐柜",Pillow:"抱枕",Blanket:"羊毛毯",CornerLamp:"台灯",FlowerTub:"花草盆栽",Print:"挂画",Portrait:"相框",Bench:"长椅",Dala:"木马",Volumes:"藏书",FarmTable:"长餐桌"},es=e=>tu[e]||ce[e].label,au=e=>qt[e.kind]?.forms[e.style?.form||e.kind]||"";function Je(e){const t=es(e.kind),a=au(e);return a?["FlowerTub","CornerLamp"].includes(e.kind)?a:["Rug","Mat","Sofa","Table","FarmTable","Pendant","Sconce","Mirror","Bed","Chair","Wing","Curtain","Pillow","GlassCabinet","Print","Portrait","Volumes"].includes(e.kind)?a+t:a:t}const kl={},Pn=(e,t)=>t.split(" ").forEach(a=>kl[a]=e);Pn("sitting","Sofa Chair Stool Wing WindowSeat Table FarmTable TeaTable Console");Pn("soft","Pillow Throw Curtain Rug Mat Blanket Bed");Pn("storage","Shelf GlassCabinet Armoire Chest Bedside LowShelf GableRack PegRail Basket Market");Pn("wall","Print WallFlowers PegRail GableRack");Pn("light","Lamp Candle CornerLamp Sconce Pendant");const nu=[["all","全部款式","grid"],["stars","我的收藏","heart"],["here","已摆放","house"],["sitting","桌椅沙发","chair"],["soft","床与布艺","cushion"],["storage","收纳","case"],["light","灯与烛台","lamp"],["wall","墙上","frame"],["small","生活小物","mug"],["cook","厨房","pot"],["bath","浴室","tap"],["outside","院子","sprig"],["jul","圣诞","fir"]],xr=nu.map(([e,t,a])=>({key:e,label:t,icon:a})),ou={IceTray:"冰块 冰箱 冷冻",Milk:"早餐 冰箱 牛奶 玻璃瓶 奶瓶",Eggs:"早餐 鸡蛋 冰箱 木架 鸡蛋盒",Smor:"冷藏 抹酱 奶油 早餐 黄油盒",Rug:"客厅 毛毯 编织 地垫",Mat:"浴室 浴缸 卧室 厨房 床边 地毯 地垫 门垫 脚垫",Sofa:"双人 客厅 靠背 软装 坐垫",Chair:"椅子 饭厅 靠背 坐垫 凳子",Wing:"椅子 阅读角 单人沙发 懒人椅 老虎椅",Bedside:"床头桌 边几 卧室 柜子",Bear:"泰迪熊 毛绒玩具 熊 布偶 布娃娃 床头 小动物",Bed:"卧室 床铺 被套 床单 床裙",WindowSeat:"飘窗 长凳 椅子 沙发 卧室 储物",Bench:"户外 凳子 休息 椅子",Table:"饭桌 餐桌 桌子 桌布 餐厅",FarmTable:"饭桌 桌子 桌旗 桌布 餐厅",Console:"写字台 桌子 梳妆桌 玄关桌 案台 书房",TeaTable:"小桌子 客厅 咖啡桌",GlassCabinet:"展示柜 柜子 碗柜 餐边柜 书柜",Stool:"凳子 椅子 矮凳",Curtain:"窗户 布艺 窗纱 布帘",Pillow:"靠垫 枕头 软装",Chest:"抽屉 柜子 收纳 斗柜",Armoire:"衣柜 衣橱 柜子 收纳 挂衣柜 更衣 换衣服 捏脸 试衣间 梳妆 卧室",Shelf:"书架 书柜 收纳 架子 书房",LowShelf:"柜子 书架 电视柜 书柜",WC:"马桶 厕所 卫生间 洗手间",Mirror:"浴室 镜子 穿衣镜",Dispenser:"浴室 沐浴 洗手液 按压瓶",Balm:"浴室 护手霜 面霜",SoapDish:"肥皂 香皂",BrushCup:"漱口杯 洗漱",Vanity:"盥洗盆 洗手池 卫生间",Range:"炉子 烤箱 炉灶 灶台",SinkUnit:"水槽 洗碗池 水池 龙头",Sconce:"墙上 挂灯 床头灯",Pendant:"厨房 灯罩 天花板 吊顶 餐厅 房梁",Fridge:"冷藏 家电",Pot:"炖锅 汤锅",Throw:"毛毯 织物 盖毯",Candle:"蜡烛",CornerLamp:"卧室 床头灯 书房",GableRack:"置物架 书架 收纳 架子 小房子",MugRack:"置物架 挂钩 收纳 架子",Mug:"杯子 陶瓷杯 瓷杯 水杯 茶杯 咖啡杯 挂钩 餐具",Print:"装饰画 油画 风景画 植物 花卉",WallFlowers:"植物 花卉",Biscuit:"饼干 姜饼房",Nisse:"圣诞老人 地精",StandingStar:"星星 星灯 灯具 窗台",Julekurv:"心形篮子",Parcel:"礼物 包装纸 缎带",JulTree:"圣诞树 星星",Coffee:"咖啡壶 咖啡杯 甜点",Posy:"花瓶 鲜花 玫瑰 植物",Lantern:"灯笼 马灯",FlowerTub:"盆栽 花卉 花盆 绿植 鲜花 园艺",Plant:"盆栽 绿植 植物 鲜花",Ladder:"架子 台阶 盆栽 园艺",WaterCan:"浇水壶 园艺",GardenTable:"户外 桌子 餐桌 茶几 露台",Deckchair:"椅子 沙滩椅 折叠椅 露台",PegRail:"挂钩 衣帽架 收纳 架子",Sewing:"毛线 编织 针织 手作",Vase:"鲜花 干花 插花 陶瓶 花卉 植物",Goblet:"果汁 饮料 酒杯 玻璃 玻璃杯 水杯 玻璃水杯 透明杯 杯子 高脚杯 餐桌 餐具",TeaGlass:"玻璃杯 透明杯 玻璃水杯 水杯 马克杯 花茶 茶杯 咖啡杯 杯子 餐具 餐桌",Bottle:"饮料 玻璃瓶 果汁瓶",Dessert:"独立餐盘 盘子 碟子 茶碟 蛋糕盘 餐具 瓷盘 餐桌 花边盘",BerryBowl:"饭碗 瓷碗 汤碗 水果 餐具 餐桌",TableKnife:"刀子 刀叉 餐具 西餐刀 餐桌",TableFork:"叉子 刀叉 餐具 餐桌",Teaspoon:"勺子 茶勺 汤勺 咖啡勺 餐具 餐桌",PlateStack:"碟子 盘子 餐具 叠盘 陶瓷 杯子",Counter:"厨房 橱柜 备餐台 抽屉 柜子",Drawers:"厨房 收纳 橱柜 柜子",Corner:"厨房 推拉门 移门 柜子",Supper:"餐具 餐盘 瓷盘 餐桌 刀叉",Serviette:"餐布 刺绣 桌布",Crock:"木铲 打蛋器 筷筒 厨具 餐具",Bun:"面包 点心 甜点",Pitcher:"奶壶 水壶 花瓶",Fruit:"水果 碗",Hytte:"小房子 小屋 手办",Goose:"玩偶 鸭子 公仔",Cat:"小猫 宠物 小动物"},Sl=[];for(const e of Object.values(ce)){const t=e.key,a=Object.keys(qt[t]?.forms||{});for(const n of a.length?a:[t])Sl.push(n===t?{kind:t}:{kind:t,style:{form:n}})}const ru=Sl;function Rs({kind:e},t){const a=ce[e];if(t==="all"||t==="stars"||t==="here")return!0;if(t==="wall")return!!a.wall;if(t==="small"&&a.category===0&&a.small||t==="cook"&&["Mug","PlateStack","Coffee","Market","Basket","Plate"].includes(e)||t==="storage"&&["Counter","Corner","Drawers","Console","Fridge"].includes(e)||t==="storage"&&["GableRack","PegRail","WindowSeat","MugRack"].includes(e)||t==="light"&&e==="Lantern")return!0;const n=a.category===2?"jul":a.category===1?"outside":a.room==="厨"?"cook":a.room==="浴"?"bath":kl[e]||"small";return t===n}function su(e,t,a){const n=a.trim().toLowerCase().split(/\s+/).map(r=>r.replace(/(杯|盘|碗|勺|叉|瓶|椅|凳|桌|柜)子$/,"$1"));return e.filter(r=>{if(!Rs(r,t))return!1;const o=ce[r.kind],s=qt[r.kind],i=[r.kind,Je(r),r.style?.form||"",o.label,es(r.kind),ou[r.kind]||"",...xr.slice(3).filter(l=>Rs(r,l.key)).map(l=>l.label),o.category===1?"花园 户外":o.category===2?"节日 圣诞 jul":o.room==="浴"?"卫生间 厕所":"室内",...Object.values(s?.parts||{}).flatMap(l=>[l.label,...l.options.map(c=>c[1])]),...gl.filter(([,l])=>Object.values(r.style||{}).some(c=>c[1]===l)).map(([l])=>l)].join(" ").toLowerCase();return n.every(l=>i.includes(l))})}const W=e=>document.getElementById(e),_s="M6 15a4.5 4.5 0 1 1 .6-9 6 6 0 0 1 11.2 1.8A3.6 3.6 0 1 1 18 15h-1",iu={link:"M10 13a4.5 4.5 0 0 0 6.8.54l3.8-3.8a4.5 4.5 0 0 0-6.4-6.4l-2.26 2.28M14 11a4.5 4.5 0 0 0-6.8-.54l-3.8 3.8a4.5 4.5 0 0 0 6.4 6.4l2.26-2.28",importLook:"M12 3v12m-5-5 5 5 5-5M4 15v4q0 2 2 2h12q2 0 2-2v-4",exportLook:"M12 16V3M7 8l5-5 5 5M4 15v4q0 2 2 2h12q2 0 2-2v-4",overcast:"M6 19a5 5 0 1 1 .3-10A6.4 6.4 0 0 1 18.6 11a4 4 0 1 1-.6 8z",drizzle:_s+"M10 13l-1 3m5 1-1 3M7 19l-.5 1.5",rain:_s+"M10 12l-3 8m7-8-3 8m6-3-1.4 4M5 18l-.5 1.5",fog:"M5 8h13M2 12h12m3 0h5M4 16h4m3 0h9M7 20h9M8 4h5",hanger:"M10 6a2.1 2.1 0 1 1 3.1 1.8c-.8.6-1.1 1-1.1 2V11l9.4 5.4a1.4 1.4 0 0 1-.7 2.6H3.3a1.4 1.4 0 0 1-.7-2.6L12 11",plan:"M3 3h18v18H3z M12 3v7m0 5v6 M12 11h4m3 0h2M3 11h5",minus:"M5 12h14",pendant:"M12 2v5M5 16c0-12 14-12 14 0zM10 19a2 2 0 0 0 4 0",hand:"M7 13V6a1.6 1.6 0 0 1 3.2 0v5-7.1a1.6 1.6 0 0 1 3.2 0V11 5a1.6 1.6 0 0 1 3.2 0v7-4.5a1.6 1.6 0 0 1 3.2 0V15c0 9-10 9-13 4L3 13a1.7 1.7 0 0 1 2.9-1.7Z",undo:"M9 5L3 11l6 6M4 11h11a6 6 0 0 1 6 6v2",redo:"M15 5l6 6-6 6M20 11H9a6 6 0 0 0-6 6v2",spin:"M4.2 9C3 9.9 2 10.9 2 12.2c0 3 4.4 5.3 10 5.3s10-2.3 10-5.3S17.6 7 12 7H8m3-3L8 7l3 3",heart:"M12 20.3l-8-7.8a5.6 5.6 0 0 1 8-7.6 5.6 5.6 0 0 1 8 7.6Z",search:"M17.5 10.2a7.25 7.25 0 1 1-14.5 0 7.25 7.25 0 1 1 14.5 0M15.6 15.6l5.7 5.7",grid:"M3 3h7v7H3z M14 3h7v7h-7zM3 14h7v7H3z M14 14h7v7h-7z",house:"M2 11l10-8 10 8M5 9v12h14V9M10 20v-7h4v7",chair:"M4 3v18m0-9h14q2 0 2 2v1H4m14 0v6M4 5h6v7",case:"M4 3h16v16H4zM4 11h16M6 19v2m12-2v2M11 7h2m-2 8h2",lamp:"M7 3h10l3 10H4L7 3ZM12 13v8m-5 0h10m-1-8v3",cushion:"M4 5h16q-2 7 0 14H4q2-7 0-14zM2 3l2 2m16 0 2-2M4 19l-2 2m18-2 2 2",frame:"M3 4h18v16H3zM3 17l6-6 6 6m-2-2 3-3 5 5M14 9h.2",snow:"M12 2v20M9 4l3 3 3-3M9 20l3-3 3 3M3.34 7l17.32 10M3.6 10.6l4-1.1-1.1-4M17.5 18.5l-1.1-4 4-1.1M3.34 17l17.32-10M3.6 13.4l4 1.1-1.1 4M17.5 5.5l-1.1 4 4 1.1",leaf:"M3 21l12-12m-5 5v-4m0 4h4M6.3 17.7C-2 6 14 7 20.5 3c.3 11-3.7 19-14.2 14.7Z",sprig:"M5 22c6-7 7-9 10-16m-5 9C2 14 4 9 4 7q6 1 6 8Zm1-3q1-10 8-10 0 8-8 10Zm-2 4q7-7 12-3-5 7-12 3",pot:"M5 9h14v8q0 3-3 3H8q-3 0-3-3ZM2 11h3m14 0h3M4 6h16m-10 0V3h4v3",mug:"M4 6h13v10q0 4-4 4H8q-4 0-4-4zM17 9h2a3 3 0 0 1 0 6h-2",tap:"M2 12h20m-19 0 2 5q.5 2 4 2h7q2 0 3-2l2-5M5 12V6a3 3 0 0 1 6 0v1M7 19v2m10-2v2",plus:"M5 12h14M12 5v14",brush:"M11 13C15 6 20 2 21 3s-2.5 6-9 11.5M10 12.5c-6 0-3.5 6.3-8 7 3.9 1.1 10.5 1 10.5-5z",mark:"M2 31l12-19 6 7L30 3l6 10 3-4 15 22 M10 31l8-10 6 6 7-9 10 13 M20 10l3-5 3 4 M27 8l3 2 3-2 M3 34h14m4 0h28 M11 38h16m4 0h12 M22 42h12",camera:"M3 7.5h4L9.4 4h5.2L17 7.5h4a1 1 0 0 1 1 1V19a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8.5a1 1 0 0 1 1-1Z M16 13.3a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M18.7 10.1h.3",settings:"M2 6h9m4 0h7M2 12h4m4 0h12M2 18h12m4 0h4M15 6a2 2 0 1 0-4 0 2 2 0 1 0 4 0M10 12a2 2 0 1 0-4 0 2 2 0 1 0 4 0M18 18a2 2 0 1 0-4 0 2 2 0 1 0 4 0",fir:"M12 2 6.8 9h2.7L5 14.1h3.2L4 19h16l-4.2-4.9H19L14.5 9h2.7ZM12 19v3",sound:"M3 9h4l5-4v14l-5-4H3Z M16 9a4.2 4.2 0 0 1 0 6 M18.5 5.5a9 9 0 0 1 0 13",quiet:"M3 9h4l5-4v14l-5-4H3Z M16 9.5l5 5m0-5-5 5",arrow:"M3 12h17m-7-7 7 7-7 7",left:"M15 5l-7 7 7 7",right:"M9 5l7 7-7 7",sun:"M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0 M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2 1.4 1.4M5 19l1.4-1.4M17.6 6.4 19 5",dusk:"M7 15a5 5 0 0 1 10 0 M2 15h20 M5 19h14 M12 4v2M3.9 7.5l1.6 1.4m13 0 1.6-1.4",moon:"M20.9 14.7A9 9 0 0 1 9.3 3.1a9 9 0 1 0 11.6 11.6Z M17 4v5m-2.5-2.5h5",close:"M5 5l14 14M5 19 19 5",tick:"M4 12l5 5L20 6",down:"M12 3v12M7 10l5 5 5-5M4 16v4h16v-4",up:"M12 15V3M7 8l5-5 5 5M4 16v4h16v-4"},Ze=e=>'<svg aria-hidden="true" viewBox="0 0 '+(e==="mark"?"56 45":"24 24")+'"><path d="'+iu[e]+'"/></svg>';for(const e of document.querySelectorAll("[data-icon]"))e.innerHTML=Ze(e.dataset.icon);const Ws=["清晨","白天","黄昏","夜晚"];let $a=0,js;function Ta(e){$a=Math.max($a,Math.min(100,Math.floor(e))),W("percent").textContent=$a+"%",W("fill").style.width=$a+"%",$a>80&&(W("loadText").textContent="快到家了")}function zl(e){W("loading").hidden=!1,W("loadText").textContent=e,W("retry").hidden=!1,W("retry").onclick=()=>location.reload()}function Se(e,t=2080){clearTimeout(js),W("notice").hidden=!1,W("notice").textContent=e,js=setTimeout(()=>W("notice").hidden=!0,t)}const ga=(e,t,a)=>document.querySelectorAll(e).forEach(n=>{const r=n.dataset[t]===String(a);n.classList.toggle("selected",r),n.setAttribute("aria-pressed",r)});let qs="";function lu(e,t,a=!1){const n=e+" "+t+" "+a;if(qs===n)return;qs=n;const r=W("weather");r.innerHTML=Ze({cloud:"overcast",clear:"sun"}[t]||t);const o=e==="auto",s=(o?"随季节变化 · ":"")+fn[t];r.title=s+"　切换到"+fn[Yi(e)]+" · Y",r.setAttribute("aria-label",r.title),W("conditions").textContent=a?"起身后恢复原天气":o?"随季节随机变化　·　"+fn[t]:e==="snow"?"暖季只飘雪，冬天有积雪":e==="rain"||e==="drizzle"?"听雨打在窗上":"手动选择　·　Y 切换"}function cu(e,t=e.weather){W("time").value=e.time;const a=Math.round(e.time);W("when").textContent=Ws[a],W("clock").lastElementChild.textContent=Ws[a],W("clock").firstElementChild.innerHTML=Ze(["dusk","sun","dusk","moon"][a]);const n=e.season,r=W("season");r.firstElementChild.innerHTML=Ze({spring:"sprig",summer:"sun",autumn:"leaf",winter:"snow"}[n]),r.querySelector("span").textContent=jo[n],r.title="切换到"+jo[hl(n)]+" · T",r.setAttribute("aria-label",jo[n]+"，"+r.title),ga("[data-season]","season",n),ga("[data-weather]","weather",t),W("rainLevel").value=e.rainLevel,W("rainLevel").setAttribute("aria-valuetext",e.rainLevel+"%"+(e.muted?"，环境声已静音":"")),W("rainReading").value=e.rainLevel+"%",W("rainMute").textContent=e.muted?"开启声音":"静音",W("menuJul").setAttribute("aria-checked",e.christmas),W("jul").setAttribute("aria-pressed",e.christmas),W("menuSound").setAttribute("aria-checked",!e.muted),W("sound").innerHTML=Ze(e.muted?"quiet":"sound"),W("sound").setAttribute("aria-label",e.muted?"开启声音":"静音"),W("sound").title=(e.muted?"开启声音":"静音")+" · M",ga("[data-quality]","quality",e.quality),ga("[data-sky]","sky",e.aurora?"lights":"stars"),ga("[data-time]","time",a)}let On=!1;const In={overWorld:()=>On,brush(e){W("paint").setAttribute("aria-pressed",e)},cursor(e,t,a){On=a;const n=W("reticle");n.style.left=e+"px",n.style.top=t+"px",n.hidden=!a,a||(W("tip").textContent="")},history(e,t){W("undo").disabled=!e,W("redo").disabled=!t},inventory(e,t,a,n,r){ga("[data-cat]","cat",a);const o=W("stock");o.dataset.category!==String(a)&&(this.photos.release(o),o.dataset.category=a,o.replaceChildren(...e.map(i=>{const l=document.createElement("button"),c=new Image;return c.alt="",c.draggable=!1,l.append(c,i.label),l.dataset.kind=i.key,l}))),ga("[data-kind]","kind",t);const s=o.querySelector(".selected");for(const i of o.children){const l=i.firstChild,c=i.dataset.kind===t&&r?.form||i.dataset.kind,u=c+JSON.stringify(i.dataset.kind===t?r:null);l.dataset.face!==u&&(l.dataset.face=u,kn(l,c),this.photos.bind(l,{kind:i.dataset.kind,style:i.dataset.kind===t?r:null}),i.lastChild.nodeValue=c===i.dataset.kind?e.find(d=>d.key===c).label:Je({kind:t,style:r}))}if(s){const i=s.getBoundingClientRect(),l=o.getBoundingClientRect();(i.right>l.right||i.left<l.left)&&(o.scrollLeft+=(i.right+i.left-l.right-l.left)/2)}W("modehint").textContent=n?"E 放回原处":"",W("browse").disabled=W("paint").disabled=n,document.querySelectorAll("[data-step],[data-kind],[data-cat]").forEach(i=>i.disabled=n)},aim(e,t,a,n,r=!1){const o=W("tip"),s=a?" · F 改造":"",i=e?e+" · ":"左键放下 · ",l=r?On&&t?"拖动"+t+s+" · V 同款":"":n?a?"点击改造 · "+t:"点选家具或窗帘来改造":On?t?i+"E 拿起"+t+" · V 同款"+s:e:"";o.textContent!==l&&(o.textContent=l),o.classList.toggle("error",!n&&!!e&&!t),W("reticle").classList.toggle("bad",!n&&!!e)}};function Os(e,t){W("question").textContent=e,W("confirmation").hidden=!1,W("never").onclick=()=>W("confirmation").hidden=!0,W("yes").onclick=()=>{W("confirmation").hidden=!0,t()},W("never").focus()}function fu(e){const t=W("guide"),a=W("settings"),n=W("showGuide"),r=[...t.querySelectorAll("[role=tab]")],o=u=>W(u.getAttribute("aria-controls")),s=()=>!t.hidden;let i=0;function l(u){for(const d of r){const f=d===u;d.tabIndex=f?0:-1,d.setAttribute("aria-selected",String(f));const g=o(d);if(g.hidden=!f,g.tabIndex=f?0:-1,f){const p=g.querySelector("img");p.hasAttribute("src")||kn(p,p.dataset.piece),g.scrollTop=0}}u.focus({preventScroll:!0})}for(const u of r)u.onclick=()=>l(u);t.querySelector("[role=tablist]").onkeydown=u=>{const d=r.indexOf(u.target),f=r.length,g={ArrowLeft:(d+f-1)%f,ArrowRight:(d+1)%f,Home:0,End:f-1}[u.code];g==null||d<0||u.metaKey||u.altKey||u.ctrlKey||(u.preventDefault(),l(r[g]))},n.onclick=()=>{i=a.scrollTop,a.hidden=!0,t.hidden=!1,W("menu").setAttribute("aria-labelledby","guideTitle"),l(W({start:"guideWalk",walk:"guideLife",build:"guideBuild"}[e()]||"guideWalk"))};function c(){t.hidden=!0,a.hidden=!1,W("menu").setAttribute("aria-labelledby","menuTitle"),a.scrollTop=i,n.focus({preventScroll:!0})}return W("guideBack").onclick=W("guideClose").onclick=c,{active:s,back:c}}function uu(e,t,a,n){const r=new Pt(2048,768);r.texture.name="Waterline";const o=new ka,s=new Gi,i=new Ge({side:Xt,uniforms:{typeId:{value:new dt}},vertexShader:`
      varying float shoreY;
      void main(){
        vec4 v=vec4(position,1.);
        #ifdef USE_INSTANCING
          v=instanceMatrix*v;
        #endif
        vec3 p=(modelMatrix*v).xyz;
        shoreY=p.y+1.561;
        gl_Position=vec4(p.x/19.2,(-15.1-p.z)/3.6,-.32*shoreY,1.);
      }`,fragmentShader:`
      varying float shoreY;
      uniform vec2 typeId;
      void main(){gl_FragColor=vec4(.5+shoreY/3.,typeId,1.);}
    `}),l=i.clone(),c=i.clone();l.uniforms.typeId.value.x=1,c.uniforms.typeId.value.y=1;const u=[];function d(v,h){v.updateWorldMatrix(!0,!0),v.traverse(m=>{if(!m.isMesh)return;const w=m.clone(!1);w.frustumCulled=!1,w.material=h,w.matrixAutoUpdate=!1,w.matrix.copy(m.matrixWorld),w.visible=!0,o.add(w),u.push(w)})}d(t,i);for(const v of a)d(v,l);const f=e.getRenderTarget(),g=e.getClearColor(new Pe),p=e.getClearAlpha(),x=e.autoClear;try{e.autoClear=!1,e.setClearColor(0,0),e.setRenderTarget(r),e.clear(),r.viewport.set(0,0,2048,384),e.setRenderTarget(r),e.render(o,s);for(const v of n)d(v,c);r.viewport.set(0,384,2048,384),e.setRenderTarget(r),e.render(o,s)}finally{r.viewport.set(0,0,2048,768),e.setRenderTarget(f),e.autoClear=x,e.setClearColor(g,p);for(const v of u)v.isInstancedMesh&&v.dispose();for(const v of[i,l,c])v.dispose()}return r}function Is(e,t,a,{weather:n,seconds:r}){const o=a?{beach:{value:t.map},pebbleN:{value:t.normalMap},pebbleR:{value:t.roughnessMap}}:{};xe(e,a?"shingle":"coastalRock",{...o,weather:n,impactTime:r},s=>{const i=a?`uniform sampler2D beach,pebbleN,pebbleR;
`:"";s.fragmentShader=i+Ur+`uniform vec4 weather; uniform float impactTime;
`+s.fragmentShader.replace("#include <map_fragment>",`
        vec3 groundPos=cameraPosition-vViewPosition*mat3(viewMatrix);
        float edge=1.-smoothstep(-12.46,-11.87,groundPos.z);
        vec2 gravelUV=groundPos.xz/1.73;
        float channel=.079*sin(groundPos.x*2.72+.46*groundPos.z)+.042*cos(groundPos.z*3.19+groundPos.x*5.71);
        float damp=edge*(1.-smoothstep(-1.545,-1.241,groundPos.y+channel*.41));
        vec3 stoneN=normalize(vNormal*mat3(viewMatrix));
        ${a?`
          #include <map_fragment>
          vec4 shingleTex=texture2D(beach,gravelUV);
          float stoneWeight=edge*(1.-smoothstep(-1.241,-.536,groundPos.y+channel+.48*(shingleTex.g-.12)));
          diffuseColor.rgb=mix(diffuseColor.rgb,shingleTex.rgb*.824,stoneWeight);
        `:`
          vec3 q=groundPos*.646;
          vec3 axes=stoneN*stoneN;
          axes*=axes;
          axes/=max(.001,dot(axes,vec3(1.)));
          vec3 lichen=texture2D(map,q.xz).rgb*axes.y
            +texture2D(map,q.zy).rgb*axes.x+texture2D(map,q.xy).rgb*axes.z;
          diffuseColor.rgb*=mix(texture2D(map,vMapUv).rgb,lichen,edge);
        `}
        diffuseColor.rgb*=mix(vec3(1.),vec3(.39,.445,.459),damp);
        float film=0.;
        if(weather.w>0.&&!underRoof(groundPos)){
          // Pores darken first. Water collects mostly on the near-horizontal
          // faces and contracts into patches while the storm clears.
          float face=smoothstep(-.25,.935,stoneN.y);
          float pools=.596+.314*channel/.126+.086*cos(dot(groundPos.xz,vec2(15.1,2.18)));
          film=weather.w*(.342+.658*face)*mix(.427,1.,smoothstep(.46,1.16,pools+weather.w*.647));
          diffuseColor.rgb*=mix(vec3(1.),${a?"vec3(.746,.767,.791)":"vec3(.461,.505,.567)"},film);
        }
      `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        ${a?"roughnessFactor=mix(roughnessFactor,texture2D(pebbleR,gravelUV).g,stoneWeight);":""}
        roughnessFactor=mix(roughnessFactor,${a?"mix(.692,.347,stoneWeight)":".294"},film);
        roughnessFactor=mix(roughnessFactor,.257,damp);
      `).replace("#include <normal_fragment_maps>",`
        vec3 macroNormal=normal;
        #include <normal_fragment_maps>
        ${a?`
          vec2 relief=texture2D(pebbleN,gravelUV).rg*2.-1.;
          vec3 raised=mat3(viewMatrix)*vec3(relief.x,0.,-relief.y);
          normal=normalize(mix(normal,macroNormal+.728*raised,stoneWeight));
        `:`
          vec2 nx=texture2D(normalMap,q.zy).rg*2.-1.;
          vec2 ny=texture2D(normalMap,q.xz).rg*2.-1.;
          vec2 nz=texture2D(normalMap,q.xy).rg*2.-1.;
          vec3 crags=vec3(0.,-nx.y,nx.x)*axes.x+vec3(ny.x,0.,-ny.y)*axes.y+vec3(nz.x,-nz.y,0.)*axes.z;
          normal=normalize(mix(normal,macroNormal+.786*mat3(viewMatrix)*crags,edge));
        `}
        // Short highlights travel outwards from rain impacts on wet
        // upward-facing stone. Resolve in world units and fade before
        // the narrow wavelets would fall below a screen pixel.
        float nearRain=(1.-smoothstep(2.,5.2,length(vViewPosition)));
        if(weather.z>.005&&film>.43&&stoneN.y>.85&&nearRain>0.${a?"&&stoneWeight>.5":""}){
          vec2 uv=groundPos.xz*6.47;
          vec2 cell=floor(uv);
          vec3 seed=fract(vec3(cell.xyx)*vec3(.16171,.15937,.17283));
          seed+=dot(seed,seed.yzx+33.33);
          seed=fract((seed.xxy+seed.yzz)*seed.zyx);
          float cycle=impactTime*(1.32+seed.z)+seed.y;
          float age=fract(cycle);
          vec2 d=fract(uv)-.5-.552*(fract(seed.xy+floor(cycle)*vec2(.432,.217))-.5);
          vec2 radial=d/max(.009,length(d));
          float r=length(d)*(.975+.055*sin(groundPos.z*154.));
          float ring=r-(.158+.081*seed.x)*age;
          float edge=exp(-abs(ring)*59.)*(1.-smoothstep(.046,.672,age));
          float gleam=max(.0,dot(radial,vec2(.54,-.842)));
          edge*=nearRain*film*weather.z*smoothstep(.85,1.,stoneN.y);
          vec2 push=radial*(.34*edge*sin(ring*71.));
          normal=normalize(normal+mat3(viewMatrix)*vec3(push.x,0.,push.y));
          diffuseColor.rgb+=vec3(.091,.10,.115)*edge*gleam*gleam;
        }
      `)})}function du(e){const t=Jt(9816),a=[],n=[];for(let o=0;o<344;o++){const s=t()*31-15.5,i=-12.816-2.112*t(),l=Fe(s,i),c=.059+.218*t()**2,u=Fe(s+.114,i)-Fe(s-.114,i),d=Fe(s,i+.114)-Fe(s,i-.114),f=Ve(s,l-.01,i,0,1,1,1,-Math.atan2(d,.228),Math.atan2(u,.228));f.multiply(Ve(0,0,0,t()*Math.PI*2,c,c*(1.91+t()*2.71),c*(.55+.45*t()))),a.push(f);const g=.429+.441*t();n.push(new Pe(g*(.85+.31*t()),g,g*(.85+.316*t())))}const r=ya(e.meshes.get("Gravel"),a,e.root,n,5);for(const o of r.children)o.castShadow=!1;return r}function pu({day:e,land:t,yard:a,renderer:n},r,o){const s=du(a),i=[0,1,2,3].map(d=>a.groups["Rock"+d]),l=new Set;for(const d of[...i,s])d.traverse(f=>{f.isMesh&&l.add(f.material)});for(const d of l)Is(d,o,!1,e.uniforms);Is(t.field.material,o,!0,e.uniforms);const c=uu(n,t.field,[...i,s],[r.drifts,...r.bankCaps]),u=e.sea;u.userData.chart=c,Object.assign(u.material.uniforms,{waterline:{value:c.texture},bedMap:{value:o.map},ledgeMap:{value:i[0].children[0].material.map}})}function hu(e,t,a){const n=t.elements,{min:r,max:o}=e,s=r.x+o.x,i=r.y+o.y,l=r.z+o.z,c=o.x-r.x,u=o.y-r.y,d=o.z-r.z,f=n[0]*s+n[4]*i+n[8]*l+2*n[12],g=Math.abs(n[0])*c+Math.abs(n[4])*u+Math.abs(n[8])*d;if(f+g<2*a.x||f-g>2*a.z)return!1;const p=n[1]*s+n[5]*i+n[9]*l+2*n[13],x=Math.abs(n[1])*c+Math.abs(n[5])*u+Math.abs(n[9])*d;return p+x>=2*a.y&&p-x<=2*a.w}function mu({home:e,scene:t,renderer:a,day:n},r){const o=n.sun,s=new ft,i=new ft,l=new Wt,c=new Pt(1,1,{depthBuffer:!1}),u=new Pc([]),d=new ka;function f(){a.render(t,u),a.render(d,u)}const g=[],p={updates:0,area:0,triangles:0};function x(m){a.shadowMap.needsUpdate||(m.updateWorldMatrix(!0,!1),s.expandByObject(m))}const v=m=>hu(m,o.shadow.matrix,l);function h(){const m=a.shadowMap.needsUpdate||!o.shadow.map;if(!a.shadowMap.enabled||!m&&s.isEmpty())return!1;const{map:w,matrix:y}=o.shadow;for(const M of e.roots.values()){const C=M.children[0];C.visible=!0,C.traverse(R=>{R.isMesh&&(R.visible=!0,Ua(R,!0))})}if(m){s.makeEmpty();const M=a.getRenderTarget();try{r.showAll(),a.setRenderTarget(c),a.shadowMap.needsUpdate=!0,f()}finally{a.setRenderTarget(M)}return!0}s.expandByScalar(.011).applyMatrix4(y);const P=w.width,B=w.height,z=Math.max(0,Math.floor(s.min.x*P)-2),b=Math.min(P,Math.ceil(s.max.x*P)+2),F=Math.max(0,Math.floor(s.min.y*B)-2),T=Math.min(B,Math.ceil(s.max.y*B)+2);if(s.makeEmpty(),b<=z||T<=F)return!0;l.set((z-1)/P,(F-1)/B,(b+1)/P,(T+1)/B);const S=a.getRenderTarget(),A=a.info.render.triangles;w.scissor.set(z,F,b-z,T-F),w.scissorTest=!0;try{r.update(null,!1,!1,v),t.updateMatrixWorld(),t.traverseVisible(M=>{if(!M.isMesh||!M.castShadow||M.isInstancedMesh)return;const C=M.geometry;C.boundingBox||C.computeBoundingBox(),v(i.copy(C.boundingBox).applyMatrix4(M.matrixWorld))||(g.push(M),M.castShadow=!1)}),a.setRenderTarget(c),a.shadowMap.needsUpdate=!0,f(),p.triangles=a.info.render.triangles-A,p.area=(b-z)*(T-F)/(P*B),p.updates++}finally{w.scissor.set(0,0,P,B),w.scissorTest=!1,a.setRenderTarget(S);for(const M of g)M.castShadow=!0;g.length=0,r.release()}return!0}return{touch:x,refresh:h,stats:p}}const yr=[["stature","身高","娇小","高挑"],["headScale","头围","小","大"],["legLength","腿长","短","长"],["armLength","臂长","短","长"],["shoulders","肩宽","窄","宽"],["build","体型","纤细","丰满"],["waist","腰围","小","大"],["hips","胯宽","窄","宽"],["legWidth","腿围","细","粗"]],Cl=yr.map(e=>e[0]),Pl=Object.fromEntries(Cl.map(e=>[e,0]));function ts(e){const t=(e.stature<0?.146:.086)*e.stature,a=.58*t+.044*e.legLength,n=1+.052*e.headScale,r=.015*e.shoulders+.012*e.build,o=.305*t+.032*e.armLength,s=a+.16/.501*(t-a),i=Math.max(0,.018*e.build-.021*e.shoulders+.031*e.hips);return{height:t,rise:a,spine:s,head:n,shoulder:r,length:o,ease:i}}function gu(e,t){const a=e.top==="Peacoat"?.092:0,n=["Camellia","Hoodie","Flannel"].includes(e.top)?.074:0;if(e.bottom==="Petal"&&!a){const o=.015*e.build+.01*e.hips+.009*e.legWidth-.015*e.shoulders+.012*e.legLength+.008*e.armLength-.016*e.stature;return Math.max(t.ease+n,.088,.131+.016*Math.abs(e.legWidth)+o/(.655+t.length))}const r=["Petal","Midi","Bias"].includes(e.bottom)?.096:0;return t.ease+Math.max(a,n,r)}function Ho(e,t){const{height:a,rise:n,head:r}=ts(t);e.eyeLift=a,e.seatedLift=a-n,e.height=1.723+a+.125*(r-1)}const sn={cut:[["Wave","披肩"],["Bob","短发"],["Chignon","低发髻"],["HalfUp","半扎长发"],["Tail","高马尾"],["Plait","松编辫"]],top:[["Kofte","提花毛衣","提花"],["Camellia","波点开衫","开衫"],["Waistcoat","衬衫背心","衬衫"],["Peacoat","羊毛大衣","围巾"],["Breton","海魂衫","条纹"],["Lark","针织短衫","内搭"],["Hoodie","连帽卫衣","抽绳"],["Flannel","格纹衬衫","打底衫"]],bottom:[["Cord","长裤"],["Midi","百褶裙"],["Petal","花瓣短裙"],["Denim","直筒牛仔"],["Bias","斜裁长裙"],["Culottes","毛呢短裤"]],foot:[["Hiking","系带短靴"],["Strap","玛丽珍鞋"],["Canvas","帆布鞋"],["Chelsea","切尔西靴"]]},fo=Object.fromEntries(Object.entries(sn).map(([e,t])=>[e,t.map(([a])=>a)])),vu={Kofte:["#697b71","#efe3ca"],Camellia:["#252e45","#f7f0df"],Waistcoat:["#8190a1","#efe3ca"],Peacoat:["#843e39","#ddc69d"],Breton:["#f5ead4","#293d57"],Lark:["#954d46","#f2e4d3"],Hoodie:["#95a399","#efe3ca"],Flannel:["#844f3c","#e5d7bd"],Cord:["#595455"],Midi:["#844d42"],Petal:["#f4ecdf"],Denim:["#506982"],Bias:["#865e48"],Culottes:["#715648"],Hiking:["#674737","#ecdfce"],Strap:["#2b2625","#f4ead6"],Canvas:["#e8ddc9","#9e9a8c"],Chelsea:["#473429","#372c28"]},Ll={top:["yarn","trim"],bottom:["weft"],foot:["shoes","socks"]};function $n(e,t){return Object.fromEntries(Ll[e].map((a,n)=>[a,vu[t][n]]))}function ta(e,t,a,n,r={}){return[e,{top:t,bottom:a,foot:n,...$n("top",t),...$n("bottom",a),...$n("foot",n),...r}]}const En=[ta("林间漫步","Kofte","Cord","Hiking"),ta("夏日微风","Camellia","Petal","Strap"),ta("小镇面包房","Waistcoat","Midi","Chelsea"),ta("初雪来信","Peacoat","Cord","Hiking",{weft:"#444d4f",shoes:"#583625"}),ta("渡船甲板","Breton","Denim","Canvas"),ta("栈桥晚霞","Lark","Bias","Strap",{weft:"#b89b74",socks:"#65544f"}),ta("晨跑回来","Hoodie","Denim","Canvas",{weft:"#59585c",shoes:"#f0e9df"}),ta("林边野餐","Flannel","Culottes","Chelsea")],Tl="Round Jaw Eye Fold Bridge Mouth Smile Broad Mandible Chin Bone Cheeks Spacing Angle Aperture Brow Tilt Nose Tip Point Span Bow Lip".split(" "),Bl=Object.fromEntries([...Tl,"Pupil","BrowWeight","Blush"].map(e=>[e.toLowerCase(),0])),bu={round:["脸型","清瘦","圆润"],jaw:["下巴","短","长"],eye:["眼睛","小","大"],fold:["眼睑","深","浅"],bridge:["鼻梁","低","高"],mouth:["嘴唇","薄","丰"],smile:["笑意","淡","浓"],broad:["脸宽","窄","宽"],bone:["颧骨","平","凸"],cheeks:["面颊","清瘦","饱满"],mandible:["下颌","收","宽"],chin:["下巴尖","圆","尖"],spacing:["眼距","近","远"],angle:["眼尾","垂","扬"],aperture:["眼高","窄","宽"],pupil:["虹膜","小","大"],brow:["眉高","低","高"],tilt:["眉梢","垂","扬"],nose:["鼻宽","窄","宽"],tip:["鼻尖","垂","翘"],point:["鼻头","细","圆"],span:["唇宽","窄","宽"],bow:["唇峰","平","深"],lip:["唇位","低","高"],browweight:["眉色","浅","浓"],blush:["红晕","淡","浓"]},Ja=(e,t)=>[e,t.split(" ").map(a=>[a,...bu[a]])],Vo=[Ja("常用","round jaw eye fold bridge mouth smile"),Ja("轮廓","round broad bone cheeks mandible jaw chin"),Ja("眉眼","brow tilt browweight spacing angle aperture fold pupil"),Ja("鼻唇","bridge nose tip point span mouth bow lip"),Ja("妆色","blush browweight smile")],wu=[["round broad mandible chin bone cheeks jaw",2.64],["bridge nose point tip",2.07],["span bow lip mouth smile",2.37],["eye aperture spacing fold angle pupil",2.61],["brow tilt",1.53]].map(([e,t])=>[e.split(" "),t]);function xu(e){let t;for(const[a,n]of wu){let r=0;for(const i of a)r+=e[i]**2;const o=r/n-1;if(o<=0)continue;const s=1/Math.sqrt(1+o*o/(o+.276));t??={...e};for(const i of a)t[i]*=s}return t??e}const Ha=()=>({...Pl,...Bl,lips:"#f3dae3",skin:"#f2c7af",iris:"#593a29",hair:"#352721",cut:"Wave",top:"Kofte",yarn:"#697b71",trim:"#efe3ca",bottom:"Cord",weft:"#595455",shoes:"#674737",foot:"Hiking",socks:"#ecdfce",pearls:!0,glasses:!1}),Mr=6;function fa(e){const t=Ha();if(e===void 0)return t;if(!e||typeof e!="object"||Array.isArray(e))throw Error("衣橱数据不完整");for(const a of Object.keys(t)){if(!Object.hasOwn(e,a))continue;const n=e[a];if(!(fo[a]?fo[a].includes(n):typeof t[a]=="boolean"?typeof n=="boolean":typeof t[a]=="number"?Number.isFinite(n)&&Math.abs(n)<=1:typeof n=="string"&&/^#[\da-f]{6}$/i.test(n)))throw Error("角色设置有误");t[a]=n}return t}function yu(e=[]){if(!Array.isArray(e)||e.length>Mr)throw Error("衣橱收藏有误");return e.map(fa)}const Fl="Fjordly.Look",Al=1,Dl=16*1024;function Mu(e){return JSON.stringify({type:Fl,revision:Al,appearance:fa(e)},null,2)}function ku(e){if(typeof e!="string"||e.length>Dl)throw Error("造型文件太大");const t=JSON.parse(e.replace(/^\uFEFF/,""));if(t?.type!==Fl||t.revision!==Al||!t.appearance||typeof t.appearance!="object"||Object.hasOwn(t,"layout")||!Object.keys(Ha()).every(a=>Object.hasOwn(t.appearance,a)))throw Error("请选择从衣橱导出的造型");return fa(t.appearance)}const as="stature headScale legLength armLength shoulders build waist hips legWidth round jaw eye fold bridge mouth smile broad mandible chin bone cheeks spacing angle aperture brow tilt nose tip point span bow lip pupil browweight blush".split(" "),ns="lips skin iris hair yarn trim weft shoes socks".split(" "),os={cut:["Wave","Bob","Chignon","HalfUp","Tail","Plait"],top:["Kofte","Camellia","Waistcoat","Peacoat","Breton","Lark","Hoodie","Flannel"],bottom:["Cord","Midi","Petal","Denim","Bias","Culottes"],foot:["Hiking","Strap","Canvas","Chelsea"]},Su=as.length+3*ns.length+Object.keys(os).length+1;function Rl(e){const t=fa(e),a=as.map(n=>100+Math.round(100*t[n]));for(const n of ns){const r=parseInt(t[n].slice(1),16);a.push(r>>>16,r>>>8&255,r&255)}for(const[n,r]of Object.entries(os)){const o=r.indexOf(t[n]);if(o<0)throw Error("款式未收录");a.push(o)}return a.push(+t.pearls+2*Number(t.glasses)),"#look=1."+btoa(String.fromCharCode(...a)).replaceAll("+","-").replaceAll("/","_").replaceAll("=","")}function zu(e,t){const a=new URL(t);return a.search="",a.hash=Rl(e),a.href}function Cu(e){if(!e.startsWith("#look="))return null;const t=/^#look=1\.([\w-]{1,120})$/.exec(e);if(!t)throw Error("造型链接版本不匹配");const a=atob(t[1].replaceAll("-","+").replaceAll("_","/"));if(a.length!==Su)throw Error("造型链接不完整");let n=0;const r=()=>a.charCodeAt(n++),o={};for(const i of as)o[i]=(r()-100)/100;for(const i of ns)o[i]="#"+((r()<<16)+(r()<<8)+r()).toString(16).padStart(6,"0");for(const[i,l]of Object.entries(os))o[i]=l[r()];const s=r();if(o.pearls=!!(s&1),o.glasses=!!(s&2),Rl(o)!==e)throw Error("造型链接有误");return fa(o)}const aa=(e,t=.736)=>[e-t,e+t,1.231,2.667],rs=[["z",3.197,-4.31,4.31,[aa(-2.5),aa(2.5),[-.587,.587,.38,2.666,"door"]]],["z",-3.197,-4.31,4.31,[aa(2.54),aa(0)]],["x",-4.331,-3.161,3.161,[aa(0,.674)]],["x",4.316,-3.161,3.161,[[-.524,1.458,.379,2.79]]],["x",7.596,-2.799,2.799,[aa(1.025,.68),aa(-1.565,.68)]],["z",2.817,4.323,7.596,[aa(6.19,.684)]],["z",-2.817,4.323,7.596,[]],["z",-.62,4.412,7.501,[[5.233,6.454,.352,2.72,"slider"]]]].map(([e,t,a,n,r])=>({n:e,where:t,l:a,r:n,gaps:r})),Pu=rs.filter(e=>e.n==="x"),Lu=rs.filter(e=>e.n==="z");function _l(e,{min:t,max:a},n,r=!0){return Es(Lu,e.z,e.x,e.y,t.z,a.z,t.x,a.x,t.y,a.y,n,r)||Es(Pu,e.x,e.z,e.y,t.x,a.x,t.z,a.z,t.y,a.y,n,r)}function Es(e,t,a,n,r,o,s,i,l,c,u,d){for(let f=0;f<e.length;f++){const{where:g,l:p,r:x,gaps:v}=e[f],h=g-t;if(h>-.035&&h<.035||(h>0?r<=g+.02:o>=g-.02))continue;const m=h/((h>0?r:o)-t),w=h/((h>0?o:r)-t),y=a+(s-a)*(s<a?m:w),P=a+(i-a)*(i>a?m:w);if(y<=p||P>=x)continue;const B=n+(l-n)*(l<n?m:w),z=n+(c-n)*(c>n?m:w);if(B<.29||z>2.998)continue;let b=!1;for(let F=0;F<v.length;F++){const T=v[F];if(!(T[4]&&u[T[4]]<.001)&&!(d&&T[4]==="slider"&&B>.455&&z<2.526&&y>5.309+1.106*u.slider)&&P>=T[0]&&y<=T[1]&&z>=T[2]&&B<=T[3]){b=!0;break}}if(!b)return!0}return!1}function Un(e,t,a,n){const r=a.n,o=r==="x"?"z":"x",s=a.where-e[r],i=s/((s>0?t.min[r]:t.max[r])-e[r]),l=s/((s>0?t.max[r]:t.min[r])-e[r]),c=e[o]+(t.min[o]-e[o])*(t.min[o]<e[o]?i:l),u=e[o]+(t.max[o]-e[o])*(t.max[o]>e[o]?i:l),d=e.y+(t.min.y-e.y)*(t.min.y<e.y?i:l),f=e.y+(t.max.y-e.y)*(t.max.y>e.y?i:l);for(const[g,p,x,v,h]of a.gaps)if(!(h&&n[h]<.001)&&u>=g&&c<=p&&f>=x&&d<=v)return!0;return!1}function Tu(e,t,a){if(e.y<=.48||e.y>2.924||t.min.y<.369||t.max.y>2.977)return!1;const{min:n,max:r}=t,[o,s,i,l,c,u,d]=rs;return Math.abs(e.z)>3.34&&(e.x<-4.449||e.x>4.449)&&n.x>-4.259&&r.x<4.231&&n.z>-3.087&&r.z<3.087?!Un(e,t,e.z>0?o:s,a)&&!Un(e,t,e.x>0?l:i,a):Math.abs(e.z)>2.946&&(e.x<4.191||e.x>7.712)&&n.x>4.419&&r.x<7.527&&n.z>-2.731&&r.z<2.731?!Un(e,t,e.z>0?u:d,a)&&!Un(e,t,e.x>4.306?c:l,a):!1}const kr=(e,t,a,n)=>_l(e,t,a,n)||n&&Tu(e,t,a),vn=new WeakMap;function No(e){let t=vn.get(e);t||vn.set(e,t=new ft),t.setFromObject(e).expandByScalar(.026)}function dn(e){No(e.children[0]),e.children[0].traverse(t=>{t.isMesh&&No(t)});for(let t=1;t<e.children.length;t++){const a=e.children[t];a.userData.fx&&a.isMesh&&a.material.isMeshBasicMaterial&&No(a)}}function Bu(e,t,a,n){for(const r of e.values())if(r.visible)for(let o=1;o<r.children.length;o++){const s=r.children[o],i=vn.get(s);s.visible&&i&&kr(t,i,a,!0)&&(n.push(s),s.visible=!1)}}function uo(e,t,a,n=!0){const r=t.position,o=ca(r.x,r.z),s=!a.store&&o.z>-.97&&(Math.abs(o.x)>1.639||o.z>1.49);for(const i of e.values()){const l=i.children[0];if(l.visible=!i.userData.stowed&&!(s&&zn(i.position.x,i.position.z))&&!kr(r,vn.get(l),a,n),!l.visible)continue;const c=r.distanceToSquared(i.position)>37.21;l.traverse(u=>{u.isMesh&&(u.visible=!kr(r,vn.get(u),a,n),u.visible&&Ua(u,c))})}}const Ko=new WeakMap,Yo=new WeakMap;function Us(e){if(Ko.has(e))return Ko.get(e);const t=e.attributes._part;if(!t)return new Map([[0,e]]);const a=new Map,n=e.index;for(let o=0;o<n.count;o+=3){const s=n.getX(o),i=Math.round(t.getX(s));a.has(i)||a.set(i,[]),a.get(i).push(s,n.getX(o+1),n.getX(o+2))}const r=new Map;if(a.size===1)r.set(a.keys().next().value,e);else for(const[o,s]of a){const i=new Ea;for(const[c,u]of Object.entries(e.attributes))i.setAttribute(c,u);i.setIndex(s);const l=new de;i.boundingBox=new ft;for(const c of s)i.boundingBox.expandByPoint(l.fromBufferAttribute(e.attributes.position,c));i.boundingSphere=i.boundingBox.getBoundingSphere(new Wr),r.set(o,i)}return Ko.set(e,r),r}function Ln(e,t){if(Yo.has(e))return Yo.get(e);const a=e.children[0],n=[a],r=[];a.traverse(o=>{o.isMesh&&r.push(o)});for(const[o,[s,i,l,c=0]]of t.entries()){const u=new Re;u.name=e.name+"_pivot_"+(o+1),u.position.set(s,i,l),c&&u.position.sub(n[c].position),n[c].add(u),n.push(u)}a.updateWorldMatrix(!0,!0);for(const o of r){Ua(o,!1);const s=Us(o.geometry);if(s.size===1&&s.has(0))continue;const i=pf(o.geometry,s,Us);for(const[l,c]of s){const u=o.clone(!1);u.geometry=c,u.userData.part=l,o.parent.add(u),n[l].attach(u),i&&!i.has(l)&&(u.userData.nearOnly=!0)}o.removeFromParent()}return Yo.set(e,n),dn(e),n}const Ct=ke.smoothstep,pn=[[.075,.136,.018],[-.116,.049,.117],[.071,.163,.072,1],[.17,.157,.084,1]],Gs=[];function Wl(e){let t;if(e.traverse(r=>{r.material?.name==="Hazel"&&(t=r)}),!t)return;const a=t.material;let n=Gs.pop();if(!n){n=a.clone(),n.onBeforeCompile=a.onBeforeCompile,n.customProgramCacheKey=a.customProgramCacheKey;const r=n.userData.lid={value:0};xe(n,"amberEyes",{lid:r},o=>{o.vertexShader=`varying vec2 irisCoord;
`+o.vertexShader.replace("#include <uv_vertex>",`
        #include <uv_vertex>
        irisCoord=vec2(uv.x,1.-uv.y);
      `),o.fragmentShader=`varying vec2 irisCoord; uniform float lid;
`+o.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec2 coord=irisCoord;
        float arch=1.-pow(abs(2.*coord.x-1.),2.);
        float top=lid*(.93+.09*arch);
        if(coord.y>top)discard;
        // Account for the variable height of a column of cornea as it
        // approaches a corner. Keep the pupils round in the dim cottage.
        vec2 q=(coord-vec2(.5,.424))*vec2(2.176,1.829);
        q.y*=.67+.33*arch;
        float outer=length(q);
        float pupil=length(q*vec2(1.073,1.));
        float angle=atan(q.y,q.x+.00001);
        float fibre=.094*sin(angle*38.+outer*4.16)+.062*cos(angle*27.-outer*4.3);
        vec3 iris=mix(vec3(.264,.174,.057),vec3(.486,.437,.214),smoothstep(.516,.765,outer));
        iris*=1.+fibre;
        iris=mix(iris,vec3(.153,.168,.081),smoothstep(.721,1.036,outer));
        vec3 deep=vec3(.011,.009,.007);
        vec3 surface=mix(deep,iris,smoothstep(.504,.541,pupil));
        float rim=(1.-smoothstep(.865,1.034,outer))*smoothstep(.003,.097,top-coord.y);
        diffuseColor.rgb=mix(deep,surface,rim)*(.62+.51*rim);
      `).replace("#include <opaque_fragment>",`
        // The broad upper reflection is broken by the mullion, with
        // one pin of light from a lamp on the opposite side.
        vec2 uvEye=(irisCoord-vec2(.421,.596))*vec2(1.48,1.);
        float pane=(1.-smoothstep(.064,.102,abs(uvEye.x)))*(1.-smoothstep(.053,.103,abs(uvEye.y)));
        pane*=.48+.52*smoothstep(.004,.017,abs(uvEye.x));
        pane*=1.-smoothstep(.036,.132,length(uvEye));
        pane+=.052*(1.-smoothstep(.087,.295,length(uvEye)));
        float lamp=1.-smoothstep(.005,.026,length(uvEye-vec2(.109,-.063)));
        outgoingLight+=(vec3(.392,.442,.442)*pane+vec3(.745,.667,.539)*lamp)*smoothstep(.298,.716,lid);
        #include <opaque_fragment>
      `)})}return t.material=n,{lift(r){n.userData.lid.value=r,n.visible=r>.051},release(){t.material=a,Gs.push(n)}}}function Fu(e){const t=Wl(e);return t?a=>{const n=Ct(a,1.084,1.239)*(1-Ct(a,1.247,1.522));t.lift(.778*Ct(a,.337,.734)*(1-n)*(1-Ct(a,1.652,2.274))),a>=3.74&&t.release()}:null}function Au(e){const[,t,a,n,r]=Ln(e,pn),o=Wl(t);return{update(s){const i=s%8.46,l=Ct(i,4.274,4.521)*(1-Ct(i,4.878,5.136));o?.lift((.676+.093*Math.sin(s*1.971))*(1-l)),t.rotation.set(-.173+.051*Math.sin(.936*s),-.204+.139*Math.sin(1.118*s),-.084,"YXZ"),t.position.y=pn[0][1]+.012+.004*Math.sin(1.202*s),a.position.y=pn[1][1]+.019,a.rotation.x=-.154+.031*Math.sin(s*1.924);const c=Math.max(i-2.361,0);n.rotation.z=.062+.268*Math.sin(20*c)*Math.exp(-c*6.6),r.rotation.z=-.073+.063*Math.sin(s*2.24)},release(){o?.release()}}}function Du(e,t,a){const[,n,r,o,s]=e,i=Ct(t,0,.589)*(1-Ct(t,1.67,3.738)),l=i*(.872+.128*Math.sin(t*6.193)),c=Ct(t,.09,.45)*(1-Ct(t,1.56,2.91)),u=(d,f)=>{const g=Math.max(0,t-f);return d*(Math.sin(g*19.84)*Math.exp(-g*4.1)*.566+Math.sin(Math.max(0,g-1.177)*14.28)*Math.exp(-Math.max(0,g-1.177)*5.22)*.307)*(1-Ct(t,2.51,3.684))};return n.rotation.set(-.29*l,i*(a+.072*Math.sin(4.3*t)),.207*l*Math.cos(2.313*t),"YXZ"),n.position.y=pn[0][1]+.015*l,o.rotation.set(-.173*l,0,u(1,.151)+.051*i),s.rotation.set(-.119*l,0,u(-1,0)-.074*i),r.rotation.set(-.039*c,-.098*c*(.59+.41*Math.sin(5.32*t)),.088*c),t<3.74}function Ru({home:e,audio:t,camera:a}){const n=new Map;function r(s,i){const{item:l,root:c}=s,u=Ln(c,pn),d=n.get(l.id);if(d&&i-d.start<1.947)return;d?.lids?.(4);const f=c.worldToLocal(a.position.clone()),g=ke.clamp(Math.atan2(f.x-.095,f.z-.031),-.419,.39);n.set(l.id,{parts:u,root:c,start:i,towards:g,lids:Fu(u[1])}),t.purr()}function o(s){for(const[i,l]of n){const u=e.roots.get(i)!==l.root||!l.root.visible?4:Math.max(0,s-l.start);l.lids?.(u),Du(l.parts,u,l.towards)||n.delete(i)}}return{update:o,pat:r,active:n}}function _u(e){const t={value:800};e.traverse(a=>{if(a.material?.name!=="Cord")return;const n=a.material,r=n.clone();r.onBeforeCompile=n.onBeforeCompile;const o=n.customProgramCacheKey();r.customProgramCacheKey=()=>o,r.transparent=!0,r.depthWrite=!1,r.onBeforeRender=s=>{t.value=s.getRenderTarget()?.height||800},xe(r,"taper",{paneHeight:t},s=>{s.vertexShader=`uniform float paneHeight;varying float taper;
`+s.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float r=mix(.00031,.000066,clamp((1.-uv.y)/.087,0.,1.));
        float dist=-(modelViewMatrix*vec4(position,1.)).z;
        float footprint=(projectionMatrix[2][3]<0.?dist:1.)/(projectionMatrix[1][1]*paneHeight);
        float expanded=clamp(1.62*footprint,r,.00153);
        transformed+=normalize(objectNormal)*(expanded-r)/max(.01,length(modelMatrix[0].xyz));
        taper=r/expanded;
      `),s.fragmentShader=`varying float taper;
`+s.fragmentShader.replace("#include <opaque_fragment>",`
        diffuseColor.a*=clamp(taper,0.,1.);
        #include <opaque_fragment>`)}),a.material=r,a.castShadow=!1})}const jl={Cat:{offset:[.019,1.144,.284],shade:[.233,.127,.187],yaw:-.076,width:.157,y:1.121,z:.288,inward:.518,wrap:.373,around:!0},Bear:{offset:[0,1.126,.228],shade:[.124,.145,.127],yaw:-.044,width:.139,y:1.111,z:.211,inward:.688,wrap:.526},Goose:{offset:[.004,1.16,.231],shade:[.104,.081,.076],yaw:-.29,width:.129,y:1.147,z:.176,inward:.719,wrap:.485}},ss=e=>Object.hasOwn(jl,e),Za=new Map,bt=(...e)=>new de(...e),Hs=(e,t)=>new ct().setFromUnitVectors(e.normalize(),t.normalize());function Vs(e,t,a,{height:n,spine:r,shoulder:o,length:s}){e.around&&t<0&&(e={...e,width:.182,y:1.132,z:.296,inward:.458,wrap:.529});const i=n-r,l=1+s/.522,c=bt((.159+o)*t,1.361+i,.021),u=bt(.04*t,-.275*l,-.01),d=bt(.013*t,-.247*l,.044),f=bt(t*e.width,e.y+i*.395,e.z+a).sub(c),g=f.length(),p=f.clone();f.normalize();const x=(u.lengthSq()-d.lengthSq()+g*g)/(2*g),v=bt(t*.376,-1,-.808);v.addScaledVector(f,-v.dot(f)).setLength(Math.sqrt(Math.max(0,u.lengthSq()-x*x)));const h=v.addScaledVector(f,x),m=p.sub(h),w=Hs(u,h),y=Hs(d,m),P=bt(-e.wrap*t,1,0).normalize(),B=bt(-e.inward*t,e.around&&t<0?.033:-.025,Math.sqrt(1-e.inward**2)).normalize(),z=P.multiplyScalar(-t),b=B.negate(),F=bt().crossVectors(z,b).normalize();z.crossVectors(b,F).normalize();const T=new ct().setFromRotationMatrix(new Ne().makeBasis(z,b,F)),S=new ct().setFromAxisAngle(m,-t*.619);return y.premultiply(S),{upper:w,elbow:w.clone().invert().multiply(y),palm:y.invert().multiply(T)}}const Wu={height:0,spine:0,shoulder:0,length:0};function ju(e,t,a=Wu){const n=jl[e];if(!ss(e))return null;const r=t==="Peacoat"?.031:t==="Waistcoat"?.007:0,o=[e,r,a.height,a.spine,a.shoulder,a.length].join("/");if(!Za.has(o)){const s=bt(...n.offset);Za.size>96&&Za.clear(),s.z+=r,s.y+=(a.height-a.spine)*.395;const i=bt(...n.shade),l=s.clone();l.y+=i.y*.838,Za.set(o,{offset:s,yaw:n.yaw,radii:i,centre:l,Right:Vs(n,-1,r,a),Left:Vs(n,1,r,a)})}return Za.get(o)}function qu(e){const t={value:bt()},a={value:bt()},n={value:new Ne},r=["HandsTone","Rib","Knitwear","Melton","Bishop","Tweed","Twill","Muffler","Facings","Cable","Hem","Welt","Dimity","Gauze","Bound","Picot","Cameo","StripeKnit","Ringer","TrimCotton","FrenchTerry","TerryRib","Drawstring","Brioche","Cuff","Poplin","Windowpane","BiasTape","Jersey"];for(const o of r){const s=e.materials.get(o);s&&xe(s,"embrace",{bundle:t,inverseSize:a,worldToChest:n},i=>{i.fragmentShader=`uniform mat4 worldToChest;uniform vec3 bundle,inverseSize;
`+i.fragmentShader.replace("#include <opaque_fragment>",`
          if(inverseSize.y>0.){
            vec3 worldPoint=cameraPosition-vViewPosition*mat3(viewMatrix);
            vec3 delta=(worldToChest*vec4(worldPoint,1.)).xyz-bundle;
            float falloff=length(delta*inverseSize);
            outgoingLight*=.52+.48*smoothstep(.739,1.571,falloff);
          }
          #include <opaque_fragment>`)})}return o=>{if(!o){a.value.setScalar(0);return}e.chest.updateWorldMatrix(!0,!1),n.value.copy(e.chest.matrixWorld).invert(),t.value.copy(o.centre),a.value.setScalar(1).divide(o.radii)}}function Ou(e,t){const a=e.name==="Locks",n=e.name==="Wisps";e.map=t,e.roughness=.841,e.alphaToCoverage=!(a||n),e.alphaTest=a?0:n?.018:.178,n&&(e.transparent=!0,e.depthWrite=!1,e.forceSinglePass=!0),xe(e,"hair"+e.name,{},r=>{const o=`varying vec3 combAxis;varying float combValue;
`;r.vertexShader=o+r.vertexShader.replace("#include <color_vertex>",`
      vec3 localAxis=color.rgb-.5;
      combValue=length(localAxis)*3.035;
      combAxis=normalize(normalMatrix*localAxis);
    `),r.fragmentShader=o+r.fragmentShader.replace("#include <map_fragment>",`
      vec4 sampledDiffuseColor=texture2D(map, ${a?"vec2(vMapUv.x,.21+.573*vMapUv.y)":"vMapUv"});
      diffuseColor*=sampledDiffuseColor;
      float fall=clamp(1.-vMapUv.y,0.,1.);
      float tooth=sampledDiffuseColor.r;
      diffuseColor.rgb*=combValue*(.734+.346*smoothstep(.085,.641,fall));
      ${a?"diffuseColor.a=1.;":`
        float edge=1.-abs(2.*vMapUv.x-1.);
        diffuseColor.a*=smoothstep(.0,.254,edge);
        ${n?"diffuseColor.a*=.852*(1.-smoothstep(.57,1.,vMapUv.y));":""}
      `}
    `).replace("#include <color_fragment>","").replace("#include <opaque_fragment>",`
      vec3 axis=normalize(combAxis);
      vec3 eye=normalize(vViewPosition);
      vec3 glint=vec3(0.);
      #if NUM_DIR_LIGHTS>0
        for(int i=0;i<NUM_DIR_LIGHTS;i++){
          vec3 lightDir=directionalLights[i].direction;
          vec3 halfWay=normalize(eye+lightDir);
          float d=abs(dot(halfWay,axis));
          float smoothLobe=exp(-32.*d*d);
          float glaze=exp(-127.*d*d);
          float visibility=.211+.789*max(0.,dot(normal,lightDir));
          glint+=visibility*(vec3(.0031,.0029,.0027)*glaze+sqrt(diffuseColor.rgb)*.054*smoothLobe)*
            directionalLights[i].color;
        }
      #endif
      outgoingLight+=glint*(.526+tooth)*${n?".85":"1."} - totalSpecular*.58;
      #include <opaque_fragment>`)})}function Iu(e,t){const{smoothstep:a}=ke,n=new Map,r=new de;e.updateMatrixWorld(!0);for(const o of["Wave","HalfUp","Tail","Plait"]){let s="";const i=[];t.get(o).traverse(l=>{if(!l.isMesh||!["Locks","Combed","Wisps"].includes(l.material.name))return;const c=l.geometry,u=c.attributes.position,d=new Nt(new Float32Array(u.count*3),3),f=l.matrixWorld.clone().invert(),g=[],p=[],x=[],v=[];for(let h=0;h<u.count;h++){r.fromBufferAttribute(u,h).toArray(d.array,h*3),r.applyMatrix4(l.matrixWorld);const{y:m,z:w,x:y}=r;if(m>=1.523)continue;const P=a(w,.019,.083),B=1-a(w,-.041,.034),z=(1-a(m,1.308,1.523))*a(m,1.044,1.231),b=.019*z*P,F=(1-a(m,1.211,1.385))*a(m,.964,1.182),T=(o==="Tail"?.007:.023)*(.671*z+.73*F)*B,S=(1-a(m,1.36,1.506))*a(m,1.146,1.287)*B,A=o==="Tail"?.406:o==="Plait"?.781:1,M=S*(1-.31*a(Math.abs(y),.06,.104))*A;g.push(h),p.push(y,m,w),x.push(b-T),v.push(.014*P*z-.063*M)}g.length&&(c.setAttribute("position",d),i.push(h=>{for(let m=0;m<g.length;m++){const w=g[m];r.fromArray(p,m*3),r.z+=x[m]+h*v[m],r.applyMatrix4(f).toArray(d.array,w*3)}d.needsUpdate=!0,c.boundingSphere=null,c.boundingBox=null}))}),n.set(o,l=>{if(s!==l){s=l;for(const c of i)c(l)}})}return o=>n.get(o.cut)?.(o.top==="Hoodie"?1:o.top==="Peacoat"?.293:0)}const Eu=Ma.shadowmap_pars_fragment.replace(/#elif defined\( SHADOWMAP_TYPE_PCF_SOFT \)[\s\S]*?#elif defined\( SHADOWMAP_TYPE_VSM \)/,`#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
    vec2 dist=vec2(shadowRadius)/shadowMapSize;
    vec2 p=vec2(0.,1.);
    shadow=0.;
    for(int i=0;i<22;i++){
      p=mat2(-.737369,.67549,-.67549,-.737369)*p;
      vec2 delta=p*dist*sqrt((float(i)+.33)/22.);
      shadow+=texture2DCompare(shadowMap,shadowCoord.xy+delta,shadowCoord.z);
    }
    shadow/=22.;
   #elif defined( SHADOWMAP_TYPE_VSM )`),Uu=Ma.lights_physical_pars_fragment.replace("reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );",`// A wider diffuse lobe in red and a narrow one in blue soften the
   // light terminator on thin cartilage. Specular stays on the true surface.
   float raw=dot(geometryNormal,directLight.direction);
   vec3 spread=vec3(.351,.209,.137);
   vec3 wrapped=clamp((vec3(raw)+spread)/(1.+spread),0.,1.);
   reflectedLight.directDiffuse+=directLight.color*mix(vec3(dotNL),wrapped,.62)*
     BRDF_Lambert(material.diffuseColor);`);function Gu(e){for(const r of["Brow","Lash"]){const o=e.get(r);o.transparent=!0,o.depthWrite=!1,xe(o,"follicle",{},s=>{const i=`varying float strandArc;
`;s.vertexShader=i+s.vertexShader.replace("#include <uv_vertex>",`
        #include <uv_vertex>
        strandArc=uv.x;
      `),s.fragmentShader=i+s.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float girth=fwidth(strandArc);
        diffuseColor.a*=mix(.918,.223,smoothstep(.106,1.244,girth));
      `)})}const t={value:new Wt},a={value:0},n={value:0};for(const r of["Iris","Sclera"]){const o=r==="Sclera",s=e.get(r);xe(s,"lid-"+r,{contour:t,irisScale:a,closing:n},i=>{i.vertexShader=`varying vec2 eyeMm;
`+i.vertexShader.replace("#include <uv_vertex>",`
        #include <uv_vertex>
        eyeMm=12.49*(uv-.5)*vec2(sign(position.x),-1.);
      `),i.fragmentShader=`
        varying vec2 eyeMm;
        uniform vec4 contour;
        uniform float irisScale,closing;
      `+i.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        float r=length(eyeMm);
        vec2 p=eyeMm*(1.+.119*irisScale*(1.-smoothstep(6.19,13.1,r)));
        float x=p.x;
        float reach=smoothstep(-3.,11.5,x);
        float rise=contour.z*reach*1.218;
        float joy=contour.w*(1.29-.00434*x*x);
        float top=3.46+.082*x-.0254*x*x+contour.x*1.12+.53*contour.y+.82*rise-.28*joy;
        float low=-5.04+.013*x*x+.046*x+.005*max(.0,x)*x+rise-.784*contour.x-.515*contour.y+joy;
        top=mix(top,low+.27,closing);
        float shade=1.-smoothstep(-.914,3.86,top-p.y);
        float edge=1.-smoothstep(-.61,1.35,p.y-low);
        diffuseColor.rgb*=1.-vec3(.462,.529,.576)*shade;
        diffuseColor.rgb*=mix(vec3(1.),vec3(.826,.608,.586),edge);
        ${o?`
          float corner=smoothstep(6.4,12.45,r);
          diffuseColor.rgb*=mix(vec3(.908,.92,.932),vec3(.728,.47,.427),corner);
          diffuseColor.rgb*=.77+.23*smoothstep(6.2,7.58,r);
        `:`
          float bottom=smoothstep(-.42,.86,-p.y*.184);
          diffuseColor.rgb*=1.+bottom*vec3(.625,.493,.372);
        `}
      `).replace("#include <opaque_fragment>",`
        // Only reflect a narrow line of the light already in the room.
        // Fade the wet edge before the lashes meet.
        float film=(p.y-low-.36)/.33;
        float rim=exp(-film*film)*(1.-smoothstep(6.44,10.1,abs(x)));
        vec3 room=irradiance+iblIrradiance;
        outgoingLight+=room*vec3(.026,.021,.016)*rim*(1.-closing);
        #include <opaque_fragment>
      `)})}return{fit(r){t.value.set(r.eye,r.aperture,r.angle,r.smile),a.value=r.pupil},blink(r){n.value=r}}}function Hu(e){const t={value:new Pe},a={value:new Pe},n={value:0},r={value:0};return xe(e,"skin",{browShade:t,lipStain:a,bloom:n,browWeight:r},o=>{o.fragmentShader=`
      uniform vec3 browShade,lipStain;
      uniform float bloom,browWeight;
      float flush(vec2 q,vec2 scale){
        vec2 d=q/scale;
        return exp(-dot(d,d));
      }
    `+o.fragmentShader.replace("#include <shadowmap_pars_fragment>",Eu).replace("#include <lights_physical_pars_fragment>",Uu).replace("#include <map_fragment>",`
        #include <map_fragment>
        // All masks live in the unmorphed face UV. They follow the skin
        // through a smile, a blink or any combination of the shape keys.
        vec2 mm=vec2(abs(vMapUv.x-.5)*200.,(1.-vMapUv.y)*256.+500.);
        float u=(mm.x-11.76)/35.42;
        float arch=649.14+2.88*sin(u*2.56)-4.6*pow(max(.0,u),5.);
        float taper=smoothstep(-.09,.194,u)*(1.-smoothstep(.748,1.076,u));
        float brow=flush(vec2(.0,mm.y-arch),vec2(1.,2.744-.722*clamp(u,.0,1.)+browWeight*.48));
        float amount=brow*taper*(.768+.187*browWeight);
        diffuseColor.rgb=mix(diffuseColor.rgb,browShade+diffuseColor.rgb*.052,amount);
        float cheek=flush(mm-vec2(37.,606.),vec2(22.,12.2));
        float tip=flush(mm-vec2(0.,602.),vec2(9.,10.));
        diffuseColor.rgb*=exp2((cheek+tip*.38)*bloom*vec3(.053,-.401,-.318));
        float bow=579.57+1.03*exp(-pow(abs(mm.x-5.9)/3.36,2.))-6.61*pow(mm.x/22.4,2.29);
        float lower=562.49+10.1*pow(mm.x/22.4,2.16);
        float lip=(1.-smoothstep(19.6,24.,mm.x))*smoothstep(lower-2.22,lower+2.46,mm.y)*
             (1.-smoothstep(bow-1.37,bow+1.27,mm.y));
        diffuseColor.rgb*=mix(vec3(1.),lipStain,lip);
      `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        float seam=lip*exp(-pow(abs(mm.y-572.13)/2.315,2.));
        roughnessFactor=clamp(roughnessFactor-.061*tip-.06*lip+.096*amount+.23*seam,.34,.814);
      `).replace("#include <opaque_fragment>",`
        // The lip seam and the nostril are too small for the shadow map.
        // Keep the area light from leaving a white specular pixel inside.
        float recess=flush(mm-vec2(7.76,595.25),vec2(5.6,3.98));
        float mouthFold=lip*exp(-pow(abs(mm.y-572.31)/3.44,2.));
        outgoingLight-=totalSpecular*min(.982,max(1.55*recess,1.774*mouthFold));
        // Warm diffuse light scattered from adjacent tissue softens the
        // fold. Couple it to the room light, even at night in the mirror.
        vec3 tissue=diffuse*lipStain*lipStain*lip;
        outgoingLight+=tissue*(irradiance+iblIrradiance)*mouthFold*vec3(.069,.041,.044);
        #include <opaque_fragment>
      `)}),o=>{t.value.set(o.hair).multiplyScalar(.782).lerp(new Pe(.094,.05,.027),.29),a.value.set(o.lips||"#f3dae3").multiplyScalar(1.022),n.value=o.blush??0,r.value=o.browweight??0}}const Vu=Ma.shadowmap_pars_fragment.replace(/#elif defined\( SHADOWMAP_TYPE_PCF_SOFT \)[\s\S]*?#elif defined\( SHADOWMAP_TYPE_VSM \)/,`#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
    vec2 pixel=1./shadowMapSize;
    vec2 p=vec2(.0,1.);
    mat2 spiral=mat2(-.737369,.67549,-.67549,-.737369);
    float soft=shadowRadius;
    if(shadowRadius>5.){
      float gap=.0,weight=.0;
      for(int i=0;i<14;i++){
        p=spiral*p;
        float r=(float(i)+.5)/14.;
        r=r*r*31.;
        float z=unpackRGBAToDepth(texture2D(shadowMap,shadowCoord.xy+pixel*p*r));
        float dist=shadowCoord.z-z;
        float occlusion=smoothstep(.00044,.0031,dist-r*.000162);
        gap+=clamp(dist,.0,.067)*occlusion;
        weight+=occlusion;
      }
      soft+=min(32.,gap*925./(weight+1.11));
    }
    shadow=0.;
    for(int i=0;i<32;i++){
      p=spiral*p;
      float r=soft*sqrt((float(i)+.158)/32.);
      float z=unpackRGBAToDepth(texture2D(shadowMap,shadowCoord.xy+pixel*p*r));
      float bias=.000081*r;
      shadow+=smoothstep(-.00026-bias,.00032+.269*bias,z-shadowCoord.z+.54*bias);
    }
    shadow*=.03125;
   #elif defined( SHADOWMAP_TYPE_VSM )`);function Nu(e){xe(e,"clothLight",{},t=>{t.fragmentShader=t.fragmentShader.replace("#include <shadowmap_pars_fragment>",Vu)})}const{clamp:Ku,smoothstep:Et}=ke,na=e=>Ku(e,0,1);function Yu(e){const t=new Map,a=new Map;e.traverse(r=>{r.isBone&&t.set(r,{start:r.getWorldPosition(new de),next:new de,frame:r.matrixWorld.clone(),inverse:r.matrixWorld.clone().invert(),parent:r.parent.matrixWorld.clone().invert()})});const n=[];return e.traverse(r=>{if(!r.isSkinnedMesh)return;const o=r.skeleton;a.has(o)||a.set(o,o.bones.map((s,i)=>t.get(s).frame.clone().multiply(o.boneInverses[i]))),n.push(Xu(r,a.get(o)[0]))}),{joints:t,decoders:a,panels:n}}function Xu(e,t){const a=e.geometry,{position:n,skinIndex:r,skinWeight:o}=a.attributes,s=e.skeleton.bones,i=n.count,l=new Nt(new Float32Array(i*3),3).setUsage(Wa),c=new Float32Array(l.array.length),u=new Float32Array(i*10),d=t.elements[0],f=new de;for(let p=0;p<i;p++){f.fromBufferAttribute(n,p).toArray(c,3*p);const{x,y:v,z:h}=f.applyMatrix4(t),m=x<0?-1:1;let w=0,y=0;for(let L=0;L<4;L++){const k=s[r.getComponent(p,L)]?.name??"",O=o.getComponent(p,L);/^(Sleeve|Forearm|Palm)/.test(k)&&(w+=O),k.startsWith("Boot")&&(y+=O)}w=na(w*2.85);const P=1-w,B=Et(v,1.09,1.322)*(1-Et(v,1.356,1.451)),z=P*B*na(Math.abs(x)/.159),b=P*(1-Et(v,1.36,1.458))*(1-y),F=Et(v,.876,1.068)*(1-Et(v,1.068,1.225)),T=Et(v,.565,.819)*(1-Et(v,.919,1.072)),S=Et(v,.17,.38)*(1-Et(v,.6,.844)),A=na((1.361-v)/.522),M=na((v-.86)/.501),C=na((v-.136)/.724),R=.212-.053*na((v-.839)/.522),j=p*10;u[j]=m*(w+z),u[j+1]=.09*(b*x*(1-.8*B)+(x-m*R)*w),u[j+2]=(b+w*.7)*(h-.019)*.105,u[j+3]=F*b*.094,u[j+4]=T*b*.079,u[j+5]=S*b*.077,u[j+6]=M*P+w,u[j+7]=(C-M)*P,u[j+8]=w*A,u[j+9]=h-.02}a.setAttribute("position",l);const g=t.elements[12];return(p,x)=>{const v=l.array,h=u,m=c;for(let w=0,y=0;w<v.length;w+=3,y+=10){const P=m[w]*d+g,B=h[y+3]*p.waist+h[y+4]*p.hips,z=h[y+5]*p.legWidth,b=h[y]*x.shoulder+h[y+1]*p.build+B*P+z*(P-.074*Math.sign(P)),F=h[y+2]*p.build+h[y+9]*(B*.701+z),T=h[y+6]*x.height+h[y+7]*x.rise-h[y+8]*x.length;v[w]=m[w]+b/d,v[w+1]=m[w+1]+T/d,v[w+2]=m[w+2]+F/d}l.needsUpdate=!0,a.boundingBox=null,a.boundingSphere=null}}function $u(e,t,a){e.updateMatrixWorld(!0);const{joints:n,decoders:r,panels:o}=Yu(e),s=new de;let i,l;return c=>{const u=Cl.map(f=>c[f]).join(",");if(i===u)return l;i=u;const d=l=ts(c);for(const[f,g]of n){const p=g.next.copy(g.start);/^(Sleeve|Forearm|Palm)/.test(f.name)?(p.x+=Math.sign(p.x)*d.shoulder,p.y+=d.height-d.length*na((1.361-p.y)/.522)):f.name==="Spine"?p.y+=d.spine:p.y+=d.rise*na((p.y-.136)/.724),g.inverse.copy(g.frame).setPosition(p).invert(),f.name==="Spine"&&s.set(0,1.468+d.height+.13*(1-d.head),.012).applyMatrix4(g.inverse)}for(const[f,g]of n)f.position.copy(g.next).applyMatrix4(n.get(f.parent)?.inverse??g.parent);for(const[f,g]of r)f.bones.forEach((p,x)=>f.boneInverses[x].multiplyMatrices(n.get(p).inverse,g[x]));t.scale.setScalar(d.head);for(const f of o)f(c,d);return a.resize(s,d),d}}const Ju=[-1,1],{sin:Gn,cos:Xo,atan2:ln,hypot:cn,acos:Ns}=Math,{clamp:Jn,lerp:Ks}=ke,Zu=new de(0,1.468,.012);function Qu(e,t,a){const{a:n,b:r,alpha:o,beta:s}=e,i=Jn(cn(t,a),.144,n+r-2e-5),l=ln(a,t)+Ns(Jn((i*i+n*n-r*r)/(2*i*n),-1,1)),c=Ns(Jn((i*i-n*n-r*r)/(2*n*r),-1,1));e.thigh=o-l,e.knee=c+s-o}function ed(e,t){const a=new Map,n=new _r(0,0,0,"YXZ"),r=new ct;e.updateMatrixWorld(!0),e.traverse(h=>{if(!h.isBone)return;const m=h.parent.getWorldQuaternion(new ct),w=h.getWorldQuaternion(new ct);a.set(h.name,{b:h,basis:m.invert(),bind:w})});const o=a.get("Pelvis").b,s=a.get("Spine").b,i=s.worldToLocal(Zu.clone()),l=Ju.map(h=>{const m=h<0?.013:-.01;return{s:h,name:h<0?"Right":"Left",a:cn(.398,.022),b:cn(.326,m),alpha:ln(.022,.398),beta:ln(m,.326),z:.022+m}}),c=new ct,u=o.position.clone();let d=0;function f(h,m){u.copy(o.position),d=m.rise,i.copy(h);const w=1+d/.724;for(const y of l){const P=y.s<0?.013:-.01;y.a=cn(.398*w,.022),y.b=cn(.326*w,P),y.alpha=ln(.022,.398*w),y.beta=ln(P,.326*w)}}function g(h,m){const{b:w,basis:y,bind:P}=a.get(h);w.quaternion.copy(y).multiply(m).multiply(P)}function p(h,m,w=0,y=0){g(h,r.setFromEuler(n.set(m,w,y)))}function x(h=0,m=0,w=0,y=0,P=0,B=0,z=0,b=1,F=!1,T=null){o.position.copy(u);const S=w*(1-.61*y),A=Xo(m)*S,M=Gn(m)*S,C=Gn(h*1.83)*.0037,R=.34*y+(F?-.263:.083)*P+.045*S+C-.11*z,j=-.095*A;p("Pelvis",0,j,.024*M),p("Spine",R,.23*B+.199*A,-.033*M-.006*Gn(h*1.73)),o.updateMatrix(),s.updateMatrix(),t.position.copy(i).applyMatrix4(s.matrix).applyMatrix4(o.matrix),t.rotation.set(-z*.622+.053*y,.67*B+.021*Gn(h*.82),.011*Xo(h*.693),"YXZ");const L=S*(.008+.043*Xo(m)**2);for(const k of l){const{s:O,name:E}=k,N=O*A*b,Y=Math.max(0,-O*M*b);if(T){const K=T[E];g("Sleeve"+E,K.upper),g("Forearm"+E,K.elbow),g("Palm"+E,K.palm)}else{const K=.028+(x.ease??0)+.038*w+.157*y+.158*P,I=y*.2+P*.115;p("Sleeve"+E,.065+.262*N-.026*M*O-R-I,.035*O,O*K),p("Forearm"+E,-.107-.099*Math.max(0,-N)-.066*S-.621*y-.861*P,-O*.033,-O*.023),p("Palm"+E,.031+.07*O*M,-O*.083,-O*(.022+.101*P))}const V=.724+d-L-.077*Y-(.641+d*.63)*y+.015*y*Y,_=k.z+(.254*N+.199*y)*Math.min(1,1+d/.724);Qu(k,Ks(V,(F?.277:.366)+d*.48,P),Ks(_,F?.616:.455,P)),p("Thigh"+E,k.thigh,-j*.5,O*(.127*y+.061*P)-.024*M);const q=.686*k.thigh+.017*S*M*O;p("Pleat"+E,q+.151*y-.202*P,-j*.57,O*(.049*y+.017*P)),p("Shin"+E,k.knee),p("Boot"+E,-k.thigh-k.knee+.16*Y-.013*y+.135*P)}return L}function v(h=1){if(x(),!h)return 0;const m=(b,F,T)=>new ct().setFromEuler(n.set(b,F,T)),w=de,y=1+d/.724,P=m(.006,.074*h,.048*h),B=m(-.024,-.066*h,.019*h),z=(b,F)=>b.clone().invert().multiply(F);o.position.x+=.033*h,o.position.y-=.0089*y,o.position.z-=.009,g("Pelvis",P),g("Spine",z(P,B)),o.updateMatrix(),s.updateMatrix(),t.position.copy(i).applyMatrix4(s.matrix).applyMatrix4(o.matrix),t.rotation.set(.061,-.052*h,-.066*h,"YXZ");for(const{s:b,name:F}of l){const T=b!==h,S=a.get("Thigh"+F).b.position.clone().applyMatrix4(o.matrix),A=b<0?.051:.028,M=new w(b*(T?.047:.092),.136,A+(T?.069*y:-.031)),C=new w(.012*b,-.398*y,.022),R=new w(.014*b,-.326*y,A-.038),j=C.length(),L=R.length(),k=M.sub(S),O=Jn(k.length(),.2,j+L-1e-6);k.normalize();const E=(j*j+O*O-L*L)/(2*O),N=new w(b*(T?.061:.093),0,1);N.addScaledVector(k,-N.dot(k)).normalize();const Y=k.clone().multiplyScalar(E).addScaledVector(N,Math.sqrt(Math.max(0,j*j-E*E))),V=k.multiplyScalar(O).sub(Y),_=new ct().setFromUnitVectors(C.normalize(),Y.normalize()),q=new ct().setFromUnitVectors(R.normalize(),V.normalize());g("Thigh"+F,z(P,_)),g("Shin"+F,z(_,q)),g("Boot"+F,z(q,m(0,b*(T?.063:.181),0))),g("Pleat"+F,z(P,_).slerp(c,.412));const K=x.ease??0;g("Sleeve"+F,z(B,m(T?.021:.091,b*.074,b*(K+(T?.038:.079))))),g("Forearm"+F,m(T?-.216:-.136,-b*.064,-b*(T?.069:.046))),g("Palm"+F,m(.043,-b*(T?.103:.107),b*(T?-.033:.018)))}return 0}return x.stand=v,x.resize=f,x}function td(e){xe(e,"dimity",{},t=>{t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`
      vec2 lattice=vMapUv*vec2(14.22,13.74);
      vec2 ray=fwidth(lattice);
      lattice.x+=.5*mod(floor(lattice.y),2.);
      float cell=length(fract(lattice)-.5);
      float edge=clamp(.52*max(ray.x,ray.y),.007,.32);
      float dots=1.-smoothstep(.087-edge,.087+edge,cell);
      dots=mix(dots,.0238,smoothstep(.116,.345,edge));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.978,.927,.795),dots);
      #include <map_fragment>`)})}function ad(e,t){const a=e.name==="StripeKnit"?`
      float repeatY=(1.-vMapUv.y)/3.1;
      float q=repeatY*20.;
      float edge=clamp(fwidth(q)*.52,.001,.49);
      float mask=1.-smoothstep(.162-edge,.162+edge,abs(fract(q+.5)-.5));
      mask*=1.-smoothstep(.291,.308,repeatY);
      diffuseColor.rgb=mix(diffuseColor.rgb,accent,mask);
    `:e.name==="Windowpane"?`
      vec2 q=vMapUv*3.574;
      vec2 edge=clamp(fwidth(q)*.53,.004,.36);
      vec2 field=abs(fract(q)-.5);
      vec2 stripes=1.-smoothstep(vec2(.171)-edge,vec2(.171)+edge,field);
      vec2 bars=1.-smoothstep(vec2(.021)-edge,vec2(.021)+edge,abs(field-.322));
      vec2 thread=1.-smoothstep(vec2(.018)-edge,vec2(.018)+edge,field);
      float tone=1.-.27*dot(stripes,vec2(1.))-.113*dot(bars,vec2(1.));
      diffuseColor.rgb=mix(diffuseColor.rgb*tone,accent*.824,.45*max(thread.x,thread.y));
    `:`
      float k=vMapUv.x*18.12;
      float x=fract(k)-.5;
      float wave=abs(x+.063*sin(vMapUv.y*108.));
      float fade=1.-smoothstep(.15,.64,fwidth(k));
      float rib=1.-smoothstep(.026,.111,wave);
      diffuseColor.rgb*=1.+.08*fade-.266*fade*rib;
    `;xe(e,"pullovers"+e.name,{accent:{value:t}},n=>{n.fragmentShader=`uniform vec3 accent;
`+n.fragmentShader.replace("#include <map_fragment>",a+`
#include <map_fragment>`)})}function nd(e){xe(e,"twill"+e.name,{},t=>{const n=e.name==="DenimWeave"?`
      vec2 thread=vMapUv*vec2(75.,88.);
      float slant=sin(6.2832*(thread.x+thread.y));
      float knee=exp(-36.*pow(abs((1.-vMapUv.y)/3.31-.357),2.));
      vec2 panel=vec2((vMapUv.x/1.55-.5)*2.,knee);
      float rub=.112*panel.y*exp(-panel.x*panel.x*10.);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.356,.387,.403),rub);
      diffuseColor.rgb*=1.+.106*slant*(1.-smoothstep(.18,.62,fwidth(thread.x)));
    `:`
      vec2 weft=vMapUv*vec2(15.6,26.);
      float chev=abs(fract(weft.x)-.5);
      float band=sin(6.2832*(chev+.843*weft.y));
      diffuseColor.rgb*=1.+.176*band*(1.-smoothstep(.24,.66,fwidth(weft.x)));
    `;t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",n+`
#include <map_fragment>`)})}function od(e,t,a){xe(e,"selbuYoke",{selbu:{value:t},contrast:{value:a}},n=>{n.vertexShader=`varying vec2 stitch;
`+n.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 stitch=vec2(uv.x,1.-uv.y);`),n.fragmentShader=`uniform sampler2D selbu;uniform vec3 contrast;varying vec2 stitch;
`+n.fragmentShader.replace("#include <map_fragment>",`
        float y=stitch.y+.033*sin(stitch.x*2.0944+1.571);
        float h=(y-.316)/.111;
        float c=texture2D(selbu,vec2(stitch.x*3.+.5,h)).r;
        c*=smoothstep(-.006,.004,h)*(1.-smoothstep(.996,1.006,h));
        diffuseColor.rgb=mix(diffuseColor.rgb,contrast,c);
        #include <map_fragment>`)})}const rd=["Portrait","Pearls","Spectacles","Brows","Gaze",...fo.cut];async function sd(){const[e,t,a,n,r,o,s,i]=await Promise.all([xt("wardrobe"),_e("portrait"),_e("iris"),_e("tresses"),_e("selbu",!1),ra("knit"),ra("linen"),ra("wool")]),l=new Re,c=new Re,u=new de(0,1.468,.012);c.position.copy(u),l.add(e,c);const d={DenimWeave:s,Selvedge:s,Herringbone:i,TurnUp:i,Satin:s,CanvasUpper:s,Gore:o,StripeKnit:s,Ringer:o,TrimCotton:o,FrenchTerry:s,TerryRib:o,Drawstring:s,Brioche:o,Cuff:o,Poplin:s,Windowpane:i,BiasTape:s,Jersey:o,Dimity:s,Bound:s,Gauze:s,Picot:o,Batiste:s,Soutache:s,Hosiery:o,Knitwear:o,Hem:o,Welt:o,Tweed:i,Twill:s,Melton:i,Facings:i,Muffler:o,Bishop:s,Cable:o,Rib:o},f=new Map,g=[],p=new Map;e.traverse(M=>p.set(M.name,M));const x=new Pe;l.name="Sitter";for(const M of rd){const C=p.get(M);C.position.sub(u),c.add(C)}l.traverse(M=>{if(!M.isMesh)return;M.isSkinnedMesh&&(M.frustumCulled=!1,M.normalizeSkinWeights()),M.castShadow=!["Combed","Wisps"].includes(M.material.name),M.receiveShadow=!0,(M.name.startsWith("Brows")||M.name.startsWith("Gaze"))&&(M.castShadow=!1),M.morphTargetInfluences&&g.push(M);const C=M.material;f.has(C.name)||(f.set(C.name,C),M.isSkinnedMesh&&Nu(C),d[C.name]&&(Object.assign(C,d[C.name]),C.normalScale.set(.493,.493)),["StripeKnit","Windowpane","Brioche"].includes(C.name)&&ad(C,x),["DenimWeave","Herringbone"].includes(C.name)&&nd(C),C.name==="Satin"&&C.normalScale.set(.147,.147),C.name==="Dimity"&&td(C),C.name==="Knitwear"&&od(C,r,x),C.name==="Complexion"&&(C.map=t),C.name==="Iris"&&(C.map=a,C.roughness=.285),C.name==="Lash"&&C.color.set("#48302a"),C.name==="Catchlight"&&C.emissive.setRGB(1.76,1.63,1.54),["Locks","Combed","Wisps"].includes(C.name)&&Ou(C,n))});const v=Hu(f.get("Complexion")),h=Gu(f);function m(M,C,R=1){const j=f.get(M);j&&j.color.set(C).multiplyScalar(R)}let w=0,y=0,P=0;function B(M,C){M==="Blink"&&(h.blink(C),B("CloseWide",w*C),B("CloseTall",y*C),B("CloseSmile",P*C));for(const R of g){const j=R.morphTargetDictionary?.[M];j!==void 0&&(R.morphTargetInfluences[j]=C)}}function z(M){F=T(M),S(M),b.ease=gu(M,F);const C=xu(M);w=C.eye,y=C.aperture,P=C.smile,v(M),h.fit(C),B("CloseWide",0),B("CloseTall",0),B("CloseSmile",0),B("Pupil",C.pupil);for(const[O,E]of Object.entries(fo))for(const N of E)p.get(N).visible=N===M[O];B("CoatEase",+(M.top==="Peacoat")),B("Ankle",+["Cord","Midi","Denim","Culottes"].includes(M.bottom)),p.get("Spectacles").visible=M.glasses,p.get("Pearls").visible=M.pearls,m("Cable",M.yarn,1.469),m("Rib",M.yarn,1.251),m("Bishop",M.trim,1.245),m("Melton",M.yarn,1.259),m("Facings",M.yarn,1.054),m("Muffler",M.trim,1.466),m("Complexion",M.skin),m("HandsTone",M.skin,.919);const R=f.get("Iris").color.set(M.iris),j=R.r*.213+R.g*.715+R.b*.072;R.multiplyScalar(1.891/(1+6.25*Math.max(0,j-.045))),f.get("Part").color.set(M.hair).lerp(f.get("Complexion").color,.119),m("Locks",M.hair,1.89),m("Combed",M.hair,1.518),m("Wisps",M.hair,2.116),m("Brow",M.hair,1.258),m("Knitwear",M.yarn,1.498),m("Hem",M.yarn,1.196),m("Welt",M.trim,1.467),m("Tweed",M.weft,1.256),m("Twill",M.weft,1.239),m("Leather",M.shoes),m("StripeKnit",M.yarn,1.378),m("Ringer",M.trim,1.306),m("TrimCotton",M.yarn,1.364),m("FrenchTerry",M.yarn,1.297),m("TerryRib",M.yarn,1.172),m("Drawstring",M.trim,1.23),m("Cuff",M.yarn,1.24),m("Brioche",M.yarn,1.44),m("Poplin",M.trim,1.365),m("Windowpane",M.yarn,1.568),m("BiasTape",M.yarn,.995),m("Jersey",M.trim,1.449),m("Cameo",M.skin,.919),m("Dimity",M.yarn,1.419),m("Bound",M.yarn,1.119),m("Gauze",M.trim,1.27),m("Picot",M.trim,1.309),m("Batiste",M.weft,1.29),m("Soutache",M.weft,1.139),m("Patent",M.shoes,.826),m("PatentTrim",M.shoes,.692),m("Hosiery",M.socks,1.403);const k=["Chelsea","Hiking"].includes(M.foot);m("Stocking",k?"#665e55":M.socks,k?1:1.176),m("Tights",k?"#423c38":M.socks,k?1:1.147),m("Satin",M.weft,1.316),m("Rolled",M.weft,1.077),m("DenimWeave",M.weft,1.371),m("Selvedge",M.weft,1.953),m("Herringbone",M.weft,1.309),m("TurnUp",M.weft,1.071),m("CanvasUpper",M.shoes,1.27),m("Toe",M.shoes,1.034),m("BootLeather",M.shoes,.94),m("Gore",M.socks,.715),m("WeltLeather",M.shoes,.767),m("Lace",M.socks,.761),x.set(M.trim).multiplyScalar(1.459);for(const O of Tl)B(O,C[O.toLowerCase()])}const b=ed(e,c);let F;const T=$u(e,c,b),S=Iu(l,p),A=new Re;return A.name="Embrace",p.get("Spine").attach(A),z(Ha()),{root:l,neck:c,chest:A,dress:z,shape:B,parts:p,morph:g,materials:f,pose:b,get size(){return F}}}const ql="衣橱暂时打不开，请稍后再试";function id({scene:e,state:t,home:a,camera:n,body:r},o){const s=new de,i=Ha();let l,c,u,d=-1/0,f=0;function g(){return l||(l=sd().then(z=>{c=z,z.root.visible=!1;for(const b of z.materials.values())a.softLight(b,!1,!0);return m=qu(z),e.add(z.root),f++,z}).catch(z=>{throw d=performance.now(),l=null,o(ql),z})),l}function p(){!l&&performance.now()-d>2e4&&g().catch(()=>{})}let x=null,v=null,h=null,m=null;function w(z){const b=z&&ss(z.kind)?z:null;x!==b&&(v&&(h?.release(),h=null,v.removeFromParent(),a.studio.release(v),v=null),b||m?.(null),x=b,f++)}function y(z){if(!c)return!1;const{root:b,neck:F,dress:T,shape:S}=c,A=t.appearance||i;u!==A&&(T(A),u=A),n.getWorldDirection(s);const M=Math.atan2(s.x,s.z),C=ke.clamp(Math.asin(s.y),-.72,.67),R=r.rest,j=R?.seat.kind==="Bed"?R.blend:0,L=(R?.blend??0)-j,k=R?M-(Math.PI+R.seat.facing):0,O=R?.seat.kind==="Stool"?0:L*ke.clamp(Math.atan2(Math.sin(k),Math.cos(k)),-1.22,1.22),E=s.x*r.velX+s.z*r.velZ,N=ke.clamp(E/Math.max(.31,Math.hypot(r.velX,r.velZ)),-1,1),Y=M-O-j*Math.atan2(Math.sin(k),Math.cos(k));b.rotation.set(-1.473*j,Y,0,"YXZ");const V=x&&ju(x.kind,A.top,c.size);return V&&(v||(v=new Re,v.add(a.instance(x)),x.kind==="Cat"&&(h=Au(v)),v.traverse(_=>{_.layers.mask=c.chest.layers.mask,_.castShadow=!1}),c.chest.add(v)),h?.update(z),v.position.copy(V.offset),v.rotation.set(.012,V.yaw,0,"YXZ")),c.pose(z,r.step,r.bob,r.duck,L,O+j*Math.sin(k)*.67,C-.5*j,N,R?.seat.kind==="Deckchair",V),s.set(0,.13,.1077).multiplyScalar(F.scale.x).applyQuaternion(F.quaternion).add(F.position).applyQuaternion(b.quaternion),b.position.copy(n.position).sub(s),m(V),S("Blink",Ol(z)),b.visible=!0,!0}function P(){c&&(c.root.visible=!1)}function B(){c&&(u=null,c.root.visible=!1,e.add(c.root),f++)}return{load:g,approach:p,hold:w,reflect:y,hide:P,returnHome:B,get current(){return c},get revision(){return f}}}function Ol(e){const t=(e+1.53)%13.92;let a=0;for(const n of[1.186,5.327,5.786,10.825]){const r=t-n;r<0||r>.233||(a=ke.smoothstep(r,0,.092)*(1-ke.smoothstep(r,.096,.233)))}return a}function Il(e,t,a){const n=new Pt(512,512,{minFilter:jr,generateMipmaps:!0}),r=new Ge({side:Xt,uniforms:{anchor:{value:a}},vertexShader:`uniform vec3 anchor; varying float height;
    #include <common>
    #include <morphtarget_pars_vertex>
    #include <skinning_pars_vertex>
    void main(){
      #include <skinbase_vertex>
      #include <begin_vertex>
      #include <morphtarget_vertex>
      #include <skinning_vertex>
      vec3 p=(modelMatrix*vec4(transformed,1.)).xyz-anchor;
      height=max(p.y,0.);
      gl_Position=vec4((vec2(p.x,-p.z)+height*vec2(.26,.18))*.5,height*.8-.99,1.);
    }`,fragmentShader:`varying float height;
      void main(){gl_FragColor=vec4(exp(-height*vec3(26.,6.,1.94)),1.);}`}),o=new rt(new $t(4,4),new Ge({transparent:!0,depthWrite:!1,uniforms:{matte:{value:n.texture}},vertexShader:`varying vec2 st;
      void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform sampler2D matte;varying vec2 st;
      vec3 soft(float level){
        vec2 stepUV=vec2(exp2(level)/512.*.69,0.);
        vec3 k=textureLod(matte,st,level).rgb*.32;
        k+=.17*(textureLod(matte,st+stepUV.xy,level).rgb+textureLod(matte,st-stepUV.xy,level).rgb);
        k+=.17*(textureLod(matte,st+stepUV.yx,level).rgb+textureLod(matte,st-stepUV.yx,level).rgb);
        return k;
      }
      void main(){
        float shadow=.66*soft(1.089).r+.48*soft(3.109).g+.32*soft(4.876).b;
        gl_FragColor=vec4(.039,.021,.013,min(.69,shadow));
        #include <colorspace_fragment>
      }`}));o.position.copy(a),o.rotation.x=-Math.PI*.5,t.add(o);const s=new Pe;function i(l,c){if(!o.visible)return;const u=e.shadowMap.enabled,d=e.getClearAlpha();e.getClearColor(s),e.shadowMap.enabled=!1,t.overrideMaterial=r,o.visible=c.visible=!1,e.setClearColor(0,1),e.setRenderTarget(n),e.render(t,l),e.setRenderTarget(null),e.setClearColor(s,d),t.overrideMaterial=null,o.visible=c.visible=!0,e.shadowMap.enabled=u}return{floor:o,update:i}}function ld({renderer:e,sitter:t,state:a}){const n=new ka,r=new ja(24,1,.026,15),o=new de(35,0,6),s=new de,i=new xa(16773352,1.89);i.position.set(-1.574,2.782,1.956).add(o),i.target.position.set(0,1.347,.046).add(o),i.castShadow=!0,i.shadow.radius=6.3,i.shadow.intensity=.74,i.shadow.mapSize.set(2048,2048),Object.assign(i.shadow.camera,{left:-.77,right:.77,top:.62,bottom:-1.38,near:.72,far:5.2}),i.shadow.camera.updateProjectionMatrix(),i.shadow.normalBias=.0011,i.shadow.bias=-121e-6;const l=new xa(16771526,1.966);l.position.set(1.56,2.787,-2.186).add(o),l.target=i.target;const c=new wo(15331583,16768974,1.61);n.add(i,i.target,l,c);const u=new rt(new $t(2,2),new Ge({vertexShader:`
      varying vec2 st;
      void main(){st=uv;gl_Position=vec4(position.xy,1.,1.);}
    `,fragmentShader:`
      varying vec2 st;
      void main(){
        vec2 p=st-vec2(.328,.572);
        // Indirect window light falls across an unpainted linen backdrop.
        float w=.67+st.y*.1-1.04*dot(p,p);
        float pane=st.x*.78-st.y*.16;
        w+=.152*(1.-smoothstep(.04,.193,pane))-.063*exp(-280.*pow(abs(pane+.031),2.));
        float floorLight=1.-smoothstep(.049,.414,st.y);
        vec3 light=mix(vec3(.688,.631,.506),vec3(.452,.458,.389),st.y)*w;
        light=mix(light,vec3(.624,.562,.437)*(.848-.186*st.x),floorLight);
        float tooth=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
        gl_FragColor=vec4(max(vec3(.107),light)+.014*(tooth-.5),1.);
      }`,depthWrite:!1,depthTest:!1}));u.renderOrder=-102,u.frustumCulled=!1,n.add(u);const d=Il(e,n,o),f=e.extensions.has("EXT_color_buffer_half_float")||e.extensions.has("EXT_color_buffer_float"),g=e.getContext(),p=g.getInternalformatParameter(g.RENDERBUFFER,f?g.RGBA16F:g.RGBA8,g.SAMPLES),x=Array.from(p??[]).find(U=>U<=4&&U>1)??0,v=new Pt(1,1,{type:f?qr:Or,samples:x});v.texture.name="Fitting room";const h=new Ir(new Ge({uniforms:{image:{value:v.texture}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
      uniform sampler2D image;varying vec2 st;
      void main(){
        gl_FragColor=vec4(max(texture2D(image,st).rgb,vec3(0.)),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,depthTest:!1,depthWrite:!1}));let m=null,w=!0,y=null,P=.089,B=.036,z=1,b=!1,F=!1,T=0,S=0,A=0,M={width:0,height:0};const C=e.domElement;function R(U,ae){m=U,n.add(U.root),U.root.position.copy(o),U.root.visible=!0,U.pose(),U.shape("Blink",0),U.dress(ae),b=!0}function j(U){m?.dress(U),b=!0}function L(U,ae=!1){F=!1,S=U||ae?0:1,w=U,z=1,B=U?.03:.057,P=ae?0:U?.09:.205,b=!0}function k(){b=!0}function O(){m&&(t.returnHome(),e.shadowMap.needsUpdate=!0),y=m=null,v.dispose()}function E(U,ae=!1){if(!m)return;F&&(ae||(T=U),b=!0);const ne=ae?0:Ol(U);if(!b&&!ae&&ne===A)return;A=ne;const Z=matchMedia("(max-width: 735px) and (orientation: portrait)").matches,$=document.getElementById("closetDesk").getBoundingClientRect(),re=Math.max(1,Z?innerWidth:$.left),Q=Math.max(1,Z?$.top:innerHeight),ve=C.width/innerWidth,De=C.height/innerHeight;M={x:0,y:0,width:Math.round(re*ve),height:Math.round(Q*De)};const me=Math.max(1,Q-(Z?59:w?79:124)),{height:D,head:J}=m.size,ee=Math.max(w?.238*J:.988,(w?.22:.369)*me/re)/(Math.tan(r.fov*Math.PI/360)*z);s.set(0,w?1.51+D:.9,w?.046:.026).add(o),r.position.set(0,ee*Math.sin(B),ee*Math.cos(B)).add(s),r.lookAt(s),r.setViewOffset(re,me,0,-(Q-me)*.262,innerWidth,innerHeight),r.updateProjectionMatrix(),m.root.position.copy(o);const le=F?m.pose(T,T*5.93,.97):m.pose.stand(S);m.root.position.y-=le,m.root.rotation.set(0,P,0),m.shape("Blink",ne),d.floor.visible=!w;const ge=e.getRenderTarget(),Le=e.toneMappingExposure,Me=e.shadowMap.needsUpdate,je=e.shadowMap.enabled;try{e.info.reset(),e.toneMappingExposure=.956,b&&d.update(r,u),e.shadowMap.enabled=a.quality!=="low",e.shadowMap.needsUpdate=b,v.samples=a.quality==="low"?0:x,v.setSize(C.width,C.height),e.setRenderTarget(v),e.render(n,r),e.setRenderTarget(null),h.render(e)}finally{e.setRenderTarget(ge),e.toneMappingExposure=Le,e.shadowMap.needsUpdate=Me,e.shadowMap.enabled=je}b=!1}function N(){if(!m)return;E(0,!0);const U=document.createElement("canvas");return U.width=M.width,U.height=M.height,U.getContext("2d").drawImage(C,0,0,U.width,U.height,0,0,U.width,U.height),U}C.addEventListener("pointerdown",U=>{!m||U.button!==0||(y={id:U.pointerId,x:U.clientX,y:U.clientY},C.setPointerCapture?.(U.pointerId),U.preventDefault())}),C.addEventListener("pointermove",U=>{!m||y?.id!==U.pointerId||(P+=(U.clientX-y.x)*.0097,B=ke.clamp(B+(U.clientY-y.y)*.00316,-.324,.45),y.x=U.clientX,y.y=U.clientY,b=!0)}),C.addEventListener("lostpointercapture",()=>{y=null}),C.addEventListener("wheel",U=>{if(!m)return;U.preventDefault();const ae=U.deltaY*(U.deltaMode===1?16:1);z=ke.clamp(z*Math.exp(-ae*(U.ctrlKey?.012:.00157)),.64,w?1.81:2.094),b=!0},{passive:!1});const Y=new Pt(248,248,{colorSpace:mo,samples:x}),V=new ja(24,1,.018,12);function _(U,ae,ne){const Z=e.shadowMap.enabled,$=e.getRenderTarget(),re={HalfUp:[1.505,1.1,-1.132],Tail:[1.502,1.127,-1.374],Plait:[1.476,1.263,-1.983],Chignon:[1.543,1.022,-1.03]},[Q,ve,De]=ae==="cut"?re[U.cut]??[1.509,1.005,-.369]:ae==="top"?[1.091,1.871,.245]:ae==="bottom"?[.507,2.456,.302]:ae==="foot"?[.122,1.087,.711]:ae==="ensemble"?[.868,4.586,.186]:ae==="face"?[1.568,.803,.103]:[1.205,2.818,.169],me=new Uint8Array(Y.width*Y.height*4),D=document.createElement("canvas");D.width=Y.width,D.height=Y.height;const J=D.getContext("2d"),ie=d.floor.visible;try{m.dress(U),m.pose(),m.root.position.copy(o),m.root.rotation.set(0,De,0),m.shape("Blink",0),e.shadowMap.enabled=!1,d.floor.visible=!1;const ge=Q>1.39?m.size.height:Q>1?m.size.spine:m.size.rise*.5,Le=s.set(ae==="foot"?.052:0,Q+(ae==="foot"?0:ge),.05).add(o);V.position.set(0,ae==="foot"?.256:.041,ve).add(Le),V.lookAt(Le),e.setRenderTarget(Y),e.render(n,V),e.readRenderTargetPixels(Y,0,0,D.width,D.height,me)}finally{d.floor.visible=ie,e.setRenderTarget($),e.shadowMap.enabled=Z,m.dress(ne),b=!0}for(let ge=3;ge<me.length;ge+=4)me[ge]=255;const ee=J.createImageData(D.width,D.height),le=4*D.width;for(let ge=0;ge<D.height;ge++)ee.data.set(me.subarray(ge*le,ge*le+le),(D.height-1-ge)*le);return J.putImageData(ee,0,0),D.toDataURL("image/webp",.92)}function q(U){P+=U,b=!0}function K(){return F=!F,b=!0,F}function I(U){return F=!1,S=U??(S===1?-1:S===0?1:0),b=!0,S}return{show:R,set:j,hide:O,step:K,stand:I,get stance(){return S},get walking(){return F},swatch:_,reset:L,invalidate:k,render:E,snapshot:N,turn:q,get yaw(){return P},get zoom(){return z},get face(){return w}}}const El={north:"北 · 炉边",east:"东 · 床边",south:"南 · 门边",west:"西 · 窗边"},Ys={north:"MilkPaint",east:"MainEast",south:"MainSouth",west:"MainWest"},Rt=(e,t,a,n="milk")=>oe(e,"wood",t,[n,a]),$o=(e,t)=>oe("墙面","paint",e,["milk",t]),Jo=e=>Rt("屋梁",e,"#a17b54","oak"),Zo=e=>Rt("天花",e,"#e9deca"),Xs=e=>Rt("地板",e,"#ba9369","pine"),bn={main:{label:"主屋",parts:{wall:{...$o(Object.values(Ys).join(" "),"#e3dacb"),sides:Ys},panel:Rt("护墙板","MainPanel","#dddbcb"),frame:Rt("线脚","Skirting","#d4d2bf"),floor:Xs("Floorboard"),beam:Jo("Hewn"),lid:Zo("MainLid")}},kitchen:{label:"厨房",parts:{wall:$o("PaintedBoards","#efe6d3"),panel:Rt("护墙板","KPanel","#ebe1c7"),frame:Rt("线脚","Moulding","#eae0c8"),floor:Xs("KFloorboard"),beam:Jo("WingBeam"),lid:Zo("WingLid")}},bath:{label:"浴室",parts:{wall:$o("Limewash","#e6e1d2"),panel:Rt("护墙板","Wainscot","#a8b19b"),frame:Rt("线脚","PeaGreen","#969f89"),floor:oe("地砖","tile","Mosaic",["mosaic","#4a5c54"]),beam:Jo("BathBeam"),lid:Zo("BathLid"),door:Rt("移门","Larder","#cbcfc2")}}},Ul=Object.entries(bn).flatMap(([e,t])=>Object.entries(t.parts).flatMap(([a,n])=>Object.entries(n.sides||{[a]:n.names[0]}).map(([r,o])=>({area:e,slot:r,name:o,part:n}))));function cd(e,t,a){return bn[e].parts[t].sides?a==="all"?Object.keys(El):[a]:[t]}function Gl(e){const t=()=>{throw Error("墙面或地面配色有误")};if(e===void 0)return{};(!e||typeof e!="object"||Array.isArray(e))&&t();const a={};for(const[n,r]of Object.entries(e)){(!Object.hasOwn(bn,n)||!r||typeof r!="object"||Array.isArray(r))&&t();const o={};for(const[s,i]of Object.entries(r)){const l=Ul.find(c=>c.area===n&&c.slot===s);l||t(),o[s]=xl(l.part,i)}Object.keys(o).length&&(a[n]=o)}return a}function fd({x:e,z:t}){return e<4.3||e>7.6||Math.abs(t)>2.82?"main":t<-.62?"bath":"kitchen"}function Hl(e,t,a){const n=e&&ce[e.kind].hooks;if(!n||!t.hanging||!Number.isInteger(a)||a<0||a>=n[0])return null;const[r,o,s,i]=n,l=Ee(e,(a-(r-1)/2)*o,i),c=t.hanging;return be(l.x,l.z,c.w,c.d,e.angle,e.y+s-c.drop,.018,{hook:a,parent:e.id,kind:e.kind,drop:c.drop})}function Vl(e,t){const a=Hl(t,ce[e.kind],e.hook);return a&&Math.hypot(e.x-a.x,e.y-a.y,e.z-a.z)<.003&&Math.cos(e.angle-t.angle)>.99999}function ud(e,t,a,n){if(!a?.hanging)return;const{origin:r,direction:o}=e;let s=.093,i;for(const l of t){const c=ce[l.kind].hooks;if(c)for(let u=0;u<c[0];u++){const d=Hl(l,a,u),f=d.x-r.x,g=d.y+d.drop-.017-r.y,p=d.z-r.z,x=f*o.x+g*o.y+p*o.z;if(x<.13||x>n+.071)continue;const v=Math.hypot(f-x*o.x,g-x*o.y,p-x*o.z);v>=s||(s=v,i={x:d.x,y:d.y,z:d.z,angle:d.angle,surface:d})}}return i}function Nl(e,t){let a=1/0;for(let n=e;n?.parent;){const r=t.get(n.parent);if(!r)break;for(const[o,,,,,,s]of ce[r.kind].tops||[])s&&Math.abs(r.y+o-n.y)<.007&&(a=Math.min(a,r.y+o+s));n=r}return a}function dd(e,t,a,n){if(!a.shelf||!Number.isFinite(a.room))return;const{origin:r,direction:o}=e,s=o.x*a.s+o.z*a.c;if(s>-.054)return;const i=((a.x-r.x)*a.s+(a.z-r.z)*a.c)/s;if(i<.131||i>n+.016)return;const l=r.y+i*o.y;if(l<a.y-.032||l>a.y+a.room+.001)return;const c=tt(a,r.x+i*o.x,r.z+i*o.z).x;if(Math.abs(c)>a.w*.5+.008)return;const u=Math.max(0,(a.w-(t?.w||0))/2-.006),d=Math.max(-u,Math.min(u,c));return{point:{...Ee(a,Math.abs(d)<.014?0:d,0),y:a.y,surface:a,snap:!0},distance:i}}const pa=Math.PI/2,is=[[-4.127,-2.954,2.952,pa],[4.133,-2.95,-.562,-pa],[4.133,1.508,2.948,-pa],[-2.966,-4.072,4.08,0],[2.974,-4.064,-.652,Math.PI],[2.974,.652,4.067,Math.PI],[4.552,-2.612,-.759,pa],[4.552,1.503,2.623,pa],[7.409,-2.611,-.75,-pa],[7.409,-.468,2.605,-pa],[-2.623,4.563,7.403,0],[2.623,4.554,7.409,Math.PI],[-.477,4.552,5.21,0],[-.477,6.458,7.406,0],[-.763,4.556,5.217,Math.PI],[-.763,6.445,7.406,Math.PI]].map(([e,t,a,n],r)=>{const o=Math.abs(Math.sin(n))>.5,s={id:r,side:o,from:t,to:a,axis:e,angle:n,x:o?e:0,z:o?0:e};return s.gaps=Tt.filter(i=>Math.abs((o?i.x:i.z)-e)<.11&&i.angle===n).map(i=>({u:o?i.z:i.x,r:i.w*.5+.151})),s});function Kl(e,t,a,n){const r={...e,[e.side?"z":"x"]:t};return{...Ee(r,0,n/2),y:a,angle:e.angle}}function Yl(e,t){if(e.parent||e.y<.544||e.y+t.h>2.918)return"请调一下悬挂高度";const a=is.find(r=>Math.abs(Math.cos(e.angle-r.angle)-1)<1e-6&&Math.abs((r.side?e.x:e.z)-r.axis-t.d/2*(r.side?Math.sin(r.angle):Math.cos(r.angle)))<.002&&(r.side?e.z:e.x)>=r.from&&(r.side?e.z:e.x)<=r.to);if(!a)return"请对准室内墙面";const n=a.side?e.z:e.x;return n-t.w/2<a.from||n+t.w/2>a.to?"请避开门框和转角":e.y+t.h>1.132&&e.y<2.847&&a.gaps.some(r=>Math.abs(r.u-n)<r.r+t.w/2)?"请避开窗框和帘布":""}function pd(e,t){const{origin:a,direction:n}=e;let r=5.35,o;for(const s of is){const i=s.side?n.x:n.z;if(i*(s.side?Math.sin(s.angle):Math.cos(s.angle))>-.02)continue;const l=(s.axis-(s.side?a.x:a.z))/i;if(l<.081||l>r)continue;const c=s.side?a.z+n.z*l:a.x+n.x*l;if(c<s.from-.015||c>s.to+.015)continue;const u=a.y+l*n.y-t.h*.5,d=(s.from+s.to)*.5,f=Math.abs(c-d)<.043?d:Math.round(c*100)*.01;o=Kl(s,f,Ie(Math.round(u*100)*.01,.545,2.918-t.h),t.d),r=l}return o||{x:a.x,z:a.z,y:a.y,angle:0,invalid:"从室内对准一块空墙"}}const $s="sofa table seatL seatR seatN rug low light bed books stool log coffee tableVase light1 bedLight horse light2 plate dried seatKnit blueWool cat sillFlowers horse2 bench porchLamp porchFlowers gardenFlowers porchWood jul little ginger heart gift1 gift2 gardenTree runners friend".split(" ");function hd(e){if(e.length!==$s.length)return!1;const t=new Map(Sa().map(a=>[a.id,a]));return e.every(a=>{if(a.style||!$s.includes(a.id))return!1;let n=t.get(a.id);return a.id==="seatN"&&(n={...n,z:.33,angle:.105}),n&&n.kind===a.kind&&a.parent===n.parent&&["x","y","z","angle"].every(r=>Math.abs(a[r]-(a.id==="seatKnit"&&r==="x"?-1.681:n[r]))<1e-4)})}function Xl(e){if(!(Math.abs(e.y-1.292)>.01||Math.abs(e.x-4.088)>.178))for(const[t,a]of[["dining",1.25],["bedside",-1.34]]){if(Math.abs(e.z-a)>.668)continue;const n=Tt.find(r=>r.name===t);return e.kind==="Curtain"?Cn(n):{x:e.x+n.x-4.088,z:e.z+n.z-a}}}function md(e){const t=new Map(e.map(l=>[l.id,l])),a=be(6,0,3.64,6.03),n=be(wt.x,wt.z,3.27,1.545,wt.angle),r=be(4.03,.248,1.13,.943),o=be(10.41,3.259,.44,.44,0,-.28,4,{round:!0}),s=Xr(Qi()),i=e.filter(l=>!l.parent&&l.kind!=="Curtain");for(const l of i){const c=Xl(l),u=We(l),d=et(l.x,l.z)&&l.x<4.29;if(!c&&!(d?Qe(u,r)&&!u.flat:[a,n,o].some(v=>Qe(u,v,.04))))continue;let f=c&&{...c,y:l.y};if(!f){const v=i.filter(h=>l!==h).map(We);for(const h of d?[!0,!1]:[!1]){let m=1/0;for(let w=h?-4:-10.95;w<(h?4:11);w+=.224)for(let y=h?-2.89:-10.98;y<(h?2.95:8.92);y+=.224){const P=(w-l.x)**2+(y-l.z)**2;if(P>=m||h!==et(w,y)||w>4.28&&h||Ia(w,y))continue;const B={...u,x:w,z:y};if(dl(B)||Qe(a,B,.061)||s.some(b=>Qe(B,b,.02))||v.some(b=>Qe(B,b,.028)))continue;const z=Xe(w,y);!h&&[1,-1].some(b=>[1,-1].some(F=>{const T=Ee(B,b*u.w/2,F*u.d/2);return et(T.x,T.z)||Ia(T.x,T.z)||Math.abs(Xe(T.x,T.z)-z)>.094}))||(m=P,f={x:w,y:z,z:y})}if(f)break}}if(!f)continue;const g=f.x-l.x,p=f.y-l.y,x=f.z-l.z;for(const v of e){let h=v;for(;h.parent;)h=t.get(h.parent);h===l&&(v.x+=g,v.y+=p,v.z+=x)}}}function gd(e,t,a){const n=vd(e,t,a);if(t<7&&n.length<a){let o=function(s,i){if(n.length>=a||n.some(f=>f.id===s))return;const l=n.find(f=>f.id===i),c=r.find(f=>f.id===i);if(!l||l.kind!==c.kind||Math.hypot(l.x-c.x,l.z-c.z,l.y-c.y,l.angle-c.angle)>.003)return;const u=r.find(f=>f.id===s),d=We(u);n.some(f=>{const g=We(f);return g.y<d.y+d.h+.02&&g.y+g.h>d.y+.003&&Qe(d,g,.016)})||n.push(u)};const r=Sa();o("rainSeat","books"),o("armoire","bed")}return n}function vd(e,t,a){if(t===1&&hd(e))return Sa();if(t>=5)return e;if(t<3&&bd(e,t,a),t<4)for(const r of Zi()){if(e.length>=a)break;const o=We(r);e.every(s=>{const i=We(s);return s.id!==r.id&&(i.y>=o.y+o.h||o.y>=i.y+i.h||!Qe(o,i,.002))})&&e.push(r)}const n=e.find(r=>r.id==="ice"&&r.kind==="Fridge");if(n&&Math.hypot(n.x-4.968,n.z-2.237,n.y-.42,n.angle-Math.PI)<.003&&!e.some(r=>r.parent===n.id&&r.y-n.y<1.75))for(const r of nl(n)){if(e.length>=a)break;e.some(o=>o.id===r.id)||e.push(r)}return e}function bd(e,t,a){const n=new Set(e.map(l=>l.id));md(e);const r=new Set(e.filter(l=>l.kind==="Curtain").map(l=>Lt(l).name));for(const l of el()){const c=Lt(l).name;(t<2||c==="larder")&&!r.has(c)&&e.length<a&&!n.has(l.id)&&(e.push(l),n.add(l.id))}const o=new Set;for(const l of sl())e.length>=a||n.has(l.id)||l.parent&&!o.has(l.parent)||(n.add(l.id),o.add(l.id),e.push(l));const s=Sa();for(const l of s.filter(c=>c.kind==="Pendant")){if(e.length>=a||n.has(l.id))continue;const c=We(l);e.some(u=>{const d=We(u);return d.y+d.h>c.y&&Qe(c,d,.006)})||(e.push(l),n.add(l.id))}for(const l of s)e.length>=a||n.has(l.id)||!mn(l.x,l.z)||l.kind==="Curtain"||Math.abs(l.y-1.292)<.003||l.parent&&!o.has(l.parent)||!l.parent&&!ce[l.kind].wall||(e.push(l),n.add(l.id),o.add(l.id));const i=s.find(l=>l.id==="books");for(const l of e.filter(c=>c.kind==="Shelf"))for(const c of s.filter(u=>u.parent==="books"&&["Stack","Volumes"].includes(u.kind))){const u="item-"+e.length+"-"+c.id;if(e.length>=a||n.has(u))continue;const d=tt(We(i),c.x,c.z),f={...c,...Ee(l,d.x,d.z),y:l.y+(c.y-i.y),angle:c.angle+l.angle-i.angle,parent:l.id,id:u},g=We(f);e.some(p=>{if(p.id===l.id||p.kind==="Curtain")return!1;const x=We(p);return x.y<g.y+g.h&&x.y+x.h>g.y&&Qe(g,x,.006)})||(n.add(u),e.push(f))}return e}const Sr="fjordly.hytte.v1",wd=["low","medium","high"],zr=224,wn=7,Js=()=>({version:1,edition:wn,season:"summer",weather:"auto",rainLevel:50,aurora:!0,appearance:Ha(),looks:[],rooms:{},favorites:[],layout:Sa(),time:2,quality:"high",christmas:!1,muted:!1});function $l(e){if(!e||e.version!==1||!Array.isArray(e.layout)||e.layout.length>zr)throw Error("不是可用的峡湾小屋存档");if(!wd.includes(e.quality)||typeof e.christmas!="boolean"||typeof e.muted!="boolean"||!Number.isFinite(e.time)||e.time<0||e.time>3)throw Error("时间、画质或节日设置有误");if(e.aurora!==void 0&&typeof e.aurora!="boolean")throw Error("夜空设置有误");if(e.edition!=null&&(!Number.isInteger(e.edition)||e.edition<1||e.edition>wn))throw Error("请使用更新的小屋版本");const t=e.season===void 0&&(e.edition??1)<6?e.christmas?"winter":"summer":e.season;if(!lo.includes(t))throw Error("季节设置有误");const a=e.weather===void 0?"auto":e.weather;if(!jt.includes(a))throw Error("天气选择有误");const n=e.rainLevel===void 0?50:e.rainLevel;if(!Number.isInteger(n)||n<0||n>100)throw Error("雨声音量无效");const r=new Map,o=new Set,s=e.layout.map(c=>{if(!c||typeof c.id!="string"||!/^[a-zA-Z0-9_-]{1,72}$/.test(c.id)||r.has(c.id)||typeof c.kind!="string"||!Object.hasOwn(ce,c.kind))throw Error("物件名称或编号有误");const{id:u,kind:d,x:f,y:g,z:p,angle:x,parent:v}=c;if(![f,g,p,x].every(Number.isFinite)||!vr(c)||g<-1.58||g>5.6||Math.abs(x)>1e4)throw Error("物件位置超出院落");if(v!=null&&typeof v!="string")throw Error("承托物编号有误");r.set(u,v);const h={id:u,kind:d,x:f,y:g,z:p,angle:x,parent:v??null};if(c.drawn!==void 0){if(d!=="Curtain"||typeof c.drawn!="boolean")throw Error("窗帘开合设置有误");h.drawn=c.drawn}if(c.style!==void 0&&(h.style=Jr(d,c.style)),ce[d].ceiling&&rl(h,ce[d]))throw Error("吊灯需要固定在天花板或横梁上");if(ce[d].wall&&Yl(h,ce[d]))throw Error("挂件需要贴合室内墙面");if(ce[d].window){const m=Lt(c)||(e.edition??1)<3&&Lt(Xl(c)||{});if(!m||v||o.has(m.name))throw Error("窗帘位置有误");o.add(m.name),Object.assign(h,Cn(m))}return c.draped===!0&&(h.draped=!0),c.hook!=null&&(h.hook=c.hook),h}),i=new Map(s.map(c=>[c.id,c])),l=new Set;for(const c of s){if(c.hook!=null){const u=c.parent+"#"+c.hook;if(l.has(u)||!Vl(c,i.get(c.parent)))throw Error("挂钩位置无效或已被占用");l.add(u)}if(c.draped&&(!ce[c.kind].drape||i.get(c.parent)?.kind!==ce[c.kind].drape))throw Error("垂毯缺少对应的家具")}for(const[c,u]of r){let d=u;const f=new Set([c]);for(;d!=null;){if(!r.has(d)||f.has(d))throw Error("物件之间的承托关系有误");f.add(d),d=r.get(d)}}return{version:1,edition:wn,season:t,weather:a,rainLevel:n,aurora:e.aurora??!0,appearance:fa(e.appearance),looks:yu(e.looks),rooms:Gl(e.rooms),favorites:eu(e.favorites),layout:gd(s,e.edition??1,zr),quality:e.quality,muted:e.muted,time:e.time,christmas:e.christmas}}function xd(e){try{const t=localStorage.getItem(Sr);if(!t)return Js();const a=JSON.parse(t),n=$l(a);if((a.edition??1)<wn)try{const r=Sr+".before-"+wn;localStorage.getItem(r)||localStorage.setItem(r,t)}catch{e("浏览器空间不足，建议先导出存档")}return n}catch{return e("本地存档无法读取，已打开默认布置"),Js()}}function yd(e,t){try{return localStorage.setItem(Sr,JSON.stringify(e)),!0}catch{return t("浏览器未允许本地保存，请导出存档"),!1}}function po(e,t){const a=URL.createObjectURL(e),n=document.createElement("a");n.download=t,n.href=a,document.body.appendChild(n),n.click(),n.remove(),setTimeout(()=>URL.revokeObjectURL(a),2e4)}function Md(e){po(new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),"Fjordly-"+new Date().toISOString().slice(0,10)+".json")}const Zs=["#efe3ca","#ceb183","#95644b","#9e5147","#793e3c","#697b71","#3f5349","#8190a1","#3a4d63","#595455"],Qs={lips:["#fff7ed","#f3dae3","#eebeb6","#db998e","#d4919c","#c47884","#b05f6b","#994452"],skin:["#fae0cb","#f2c7af","#edb99c","#daa382","#c98c6c","#a97152","#87543c","#643d31"],iris:["#312522","#593a29","#715340","#866846","#707049","#536b5a","#526b76","#758b98"],hair:["#211d1a","#352721","#583d30","#865637","#a96d43","#b48d63","#c3a67e","#b4aaa0"],socks:["#fffbef","#ecdfce","#d7bca2","#9c9588","#725952","#753639","#475565","#292625"],shoes:["#392e28","#674737","#8b5235","#aa7750","#6f3e37","#434d40","#2f3a46","#262528"]},kt=(e,t)=>e.setAttribute("aria-pressed",String(t)),Hn=(e,t)=>Object.keys(t).every(a=>t[a]===e[a]),kd=(e,t)=>'<button class="lookIcon" aria-label="'+t+'" title="'+t+'">'+Ze(e)+"</button>";function Sd(e,{leave:t,save:a}){const{sitter:n,state:r}=e,o=W("closet"),s=W("fittingTools"),i=W("closetDesk"),l=W("wardrobeBody");let c=0,u="top",d=null,f,g,p="face",x=!1,v=0,h=!1;const m=new Map,w=new Map;let y=0,P=!1;function B(){for(const[_,q]of Object.entries(Ll))w.set(f[_],Object.fromEntries(q.map(K=>[K,f[K]])))}function z(_,q){return P||f[_]===q||_==="cut"?{[_]:q}:{[_]:q,...w.get(q)??$n(_,q)}}function b(){h&&d.snapshot().toBlob(_=>{if(!_)return Se("人像保存失败，请重试");po(_,"Fjordly-"+new Date().toISOString().slice(0,19).replaceAll(":","-")+".png"),Se("人像已保存")},"image/png")}function F(){const _=W("measuredHeight");if(_){const{height:I,head:U}=ts(f);_.textContent="约 "+Math.round((1.723+I+.125*(U-1))*100)+" 厘米"}const q=W("keepLook"),K=g.some(I=>Hn(I,f));kt(q,K),q.title=K?"取消收藏":"收藏当前造型",q.setAttribute("aria-label",q.title);for(const I of l.querySelectorAll("[data-choice]"))kt(I,f[I.dataset.choice]===I.dataset.value);for(const I of l.querySelectorAll("[data-tint]"))kt(I,f[I.dataset.tint]===I.dataset.colour);for(const I of l.querySelectorAll("[data-accessory]"))kt(I,f[I.dataset.accessory]);for(const I of l.querySelectorAll("[data-preset]"))kt(I,Hn(f,En[I.dataset.preset][1]));for(const I of l.querySelectorAll("[data-favourite]"))kt(I,Hn(f,g[I.dataset.favourite]));for(const I of l.querySelectorAll("[data-mix]")){const U=I.dataset.mix;I.value=f[U],I.parentElement.style.setProperty("--ink",f[U]),I.parentElement.classList.toggle("unique",!(Qs[U]||Zs).includes(f[U]))}}function T(_,q=""){return'<div class="lookCaption"><h3>'+_+"</h3>"+q+"</div>"}function S(_,q){const K=(Qs[_]||Zs).map((U,ae)=>'<button class="pigment" data-tint="'+_+'" data-colour="'+U+'" style="--ink:'+U+'" aria-label="'+q+" "+(ae+1)+'"></button>').join(""),I='<label title="自选'+q+'" class="mixColour">'+Ze("plus")+'<input data-mix="'+_+'" aria-label="自选'+q+'" type="color"></label>';return'<section class="paintRow">'+T(q)+"<div>"+K+I+"</div></section>"}function A(_,q){const K={...f,..._},I=q+JSON.stringify(K);return m.has(I)||(m.size>32&&m.delete(m.keys().next().value),m.set(I,d.swatch(K,q,f))),'<img draggable="false" alt="" src="'+m.get(I)+'">'}function M(_,q){const K=sn[_].length>=7||sn[_].length===4?" compact":"",I=_==="cut"?"":'<button id="keepDye" aria-pressed="'+P+'" title="切换款式时沿用现在的颜色"><i>'+Ze("tick")+"</i>沿用配色</button>";return T(q,I)+'<div class="lookGrid'+K+'">'+sn[_].map(([U,ae])=>'<button class="lookCard" data-choice="'+_+'" data-value="'+U+'">'+A(z(_,U),_)+"<span>"+ae+"</span></button>").join("")+"</div>"}function C(_){return _.map(([q,K,I,U])=>'<label class="sculpt"><b>'+K+"</b><span>"+I+'</span><input type="range" min="-100" max="100" step="1" value="'+Math.round(f[q]*100)+'" data-sculpt="'+q+'" aria-label="'+K+'"><span>'+U+"</span></label>").join("")}function R(_=!1){const q=_?l.scrollTop:0;if(p==="face"){const K=Vo.map(([ae],ne)=>'<button data-area="'+ne+'" aria-pressed="'+(ne===c)+'">'+ae+"</button>").join(""),I=C(Vo[c][1]),U=c===4?S("lips","唇色"):c===0?S("skin","肤色")+S("iris","瞳色"):"";l.innerHTML='<div class="areas" role="group" aria-label="细调五官">'+K+"</div>"+U+T(c===0?"轮廓与神情":Vo[c][0]+"细调",'<button id="originalFace">重置五官</button>')+'<div class="sculptors">'+I+"</div>"+(c===0?"":'<p class="revertTip">双击滑块还原这一项</p>')}else if(p==="figure")l.innerHTML=T("全身比例",'<small id="measuredHeight"></small><button id="originalFigure">重置身形</button>')+'<div class="sculptors">'+C(yr.slice(0,4))+"</div>"+T("身形轮廓")+'<div class="sculptors">'+C(yr.slice(4))+'</div><p class="revertTip">双击滑块还原这一项　·　试走时也能调整</p>';else if(p==="hair")l.innerHTML=M("cut","发型")+S("hair","发色")+T("配饰")+'<div class="jewels">'+["glasses","pearls"].map((K,I)=>'<button data-accessory="'+K+'"><i>'+Ze("tick")+"</i>"+(I?"珍珠耳坠":"黄铜圆框镜")+"</button>").join("")+"</div>";else if(p==="clothes"){const K=[["top","上衣"],["bottom","下装"],["foot","鞋袜"]].map(([U,ae])=>'<button data-rail="'+U+'" aria-pressed="'+(U===u)+'">'+ae+"</button>").join(""),I=sn.top.find(U=>U[0]===f.top)[2];l.innerHTML='<div class="areas" role="group" aria-label="分件穿搭">'+K+"</div>"+M(u,{top:"上衣款式",bottom:"下装款式",foot:"鞋履款式"}[u])+(u==="top"?S("yarn","主色")+S("trim",I):u==="bottom"?S("weft","下装颜色"):S("shoes","鞋面")+S("socks",f.foot==="Hiking"?"鞋带":f.foot==="Chelsea"?"侧片":"袜子"))}else{const K=g.map((ae,ne)=>'<div class="keptLook"><button class="lookCard" data-favourite="'+ne+'" aria-label="穿上收藏 '+(ne+1)+'">'+A(ae,"wear")+'</button><div data-forget="'+ne+'">'+kd("close","移除收藏 "+(ne+1))+"</div></div>").join(""),I='<div class="lookFiles"><button id="lookIn">'+Ze("importLook")+'导入造型</button><button id="lookOut">'+Ze("exportLook")+'导出造型</button><button id="shareLook" title="只分享当前造型，拿到链接的人都可以试穿">'+Ze("link")+'复制链接</button></div><input id="showLink" aria-label="造型链接" readonly hidden>',U=e.incoming?'<button id="againLook">'+Ze("hanger")+"再试收到的造型</button>":"";l.innerHTML=I+T("我的造型","<small>"+g.length+" / "+Mr+"</small>"+U)+(K?'<div class="keptGrid">'+K+"</div>":'<p class="emptyBook">点右上角的心，收好喜欢的造型。<br>捏好的脸、发型和衣服都会一起记住。</p>')+T("成套穿搭",'<small>只换衣服</small><button id="changeSets">换一组 '+Ze("right")+"</button>")+'<div class="keptGrid presets">'+En.slice(y*4,y*4+4).map(([ae,ne],Z)=>'<button class="lookCard" data-preset="'+(Z+y*4)+'">'+A(ne,"ensemble")+"<span>"+ae+"</span></button>").join("")+"</div>"}l.scrollTop=q,F()}function j(_,q=!1){d.reset(_,q),p==="figure"&&d.stand(0),kt(W("poseWalk"),!1),W("poseStand").hidden=_,W("poseWalk").hidden=_;for(const K of s.querySelectorAll("[data-pose]"))kt(K,K.dataset.pose==="face"===_)}function L(_){p=_,_==="face"&&(c=0),_==="clothes"&&(u="top"),l.dataset.page=_;for(const q of o.querySelectorAll("[data-desk]"))kt(q,q.dataset.desk===_);j(_==="face"||_==="hair"),R()}function k(_=!1){d.set(f),_?R(!0):F()}function O(){const _=g.findIndex(q=>Hn(q,f));if(_>=0)g.splice(_,1);else{if(g.length>=Mr)return Se("已收好 6 套造型，请先在收藏中移除一套");g.push({...f})}p==="book"?R(!0):F(),Se(_<0?"已加入收藏，确认造型后保存":"已从收藏中取下，确认造型后保存")}async function E(_="face",q=null){if(x)return;W("notice").textContent===ql&&(W("notice").hidden=!0),x=!0,h=!1,o.hidden=!1,s.hidden=i.hidden=!0,W("closetWait").hidden=!1;const K=++v;let I;try{I=await n.load()}catch{x&&K===v&&N(!1);return}!x||K!==v||(d??=ld(e),f=fa(q??r.appearance),W("closetTitle").textContent=q?"试穿新造型":"我的衣橱",w.clear(),y=0,P=!1,g=r.looks.map(U=>({...U})),d.show(I,f),s.hidden=i.hidden=!1,W("closetWait").hidden=!0,h=!0,L(_),q&&Se("确认后才会保存，不影响房间布置"),i.tabIndex=-1,i.focus({preventScroll:!0}))}function N(_){x&&(++v,_&&h&&(r.appearance={...f},r.looks=g.map(q=>({...q})),a()),x=h=!1,o.hidden=!0,d?.hide(),t(_))}function Y(_){if(_.code==="Escape"||_.code==="KeyI"&&!_.metaKey&&!_.ctrlKey){_.preventDefault(),_.repeat||N(!1);return}if(h){if(_.code==="Tab"){const q=[...o.querySelectorAll("button,input")].filter(I=>!I.disabled&&I.offsetParent),K=q.indexOf(document.activeElement);(K===-1||_.shiftKey&&K===0||!_.shiftKey&&K===q.length-1)&&(_.preventDefault(),q[_.shiftKey?q.length-1:0]?.focus())}_.metaKey||_.ctrlKey||_.altKey||(_.code==="KeyP"&&!_.repeat&&b(),_.target.type!=="range"&&["ArrowLeft","ArrowRight"].includes(_.code)&&(_.preventDefault(),d.turn(_.code==="ArrowLeft"?-.175:.175)))}}function V(_,q){const K=W("showLink");!K||q!==v||!h||(K.value=_,K.hidden=!1,K.select(),Se("造型链接已选中，按 ⌘ C 复制"))}W("lookFile").onchange=async _=>{const q=_.target.files?.[0];if(_.target.value="",!q||!h)return;const K=v;if(q.size>Dl)return Se("文件太大，请选择衣橱导出的造型。当前试穿已保留");try{const I=ku(await q.text());if(!h||K!==v)return;B(),f=I,k(!0),j(!1,!0),Se("正在试穿，点「用这个造型」才会保存")}catch{h&&K===v&&Se("请选择衣橱导出的造型，当前试穿已保留")}},W("exitCloset").onclick=W("discardLook").onclick=()=>N(!1),W("saveLook").onclick=()=>N(!0),W("keepLook").onclick=O,W("resetLook").onclick=()=>{f=fa(r.appearance),w.clear(),k(!0)};for(const _ of o.querySelectorAll("[data-desk]"))_.onclick=()=>L(_.dataset.desk);for(const _ of o.querySelectorAll("[data-pose]"))_.onclick=()=>j(_.dataset.pose==="face");return W("poseStand").onclick=()=>{d.stand(),kt(W("poseWalk"),!1)},W("poseWalk").onclick=()=>kt(W("poseWalk"),d.step()),W("posePhoto").onclick=b,W("poseFront").onclick=()=>j(d.face,!0),l.addEventListener("dblclick",_=>{const q=_.target.dataset.sculpt;q&&(_.target.value=0,f[q]=0,k())}),l.addEventListener("input",_=>{const{sculpt:q,mix:K}=_.target.dataset;if(q)f[q]=_.target.valueAsNumber*.01;else if(K)f[K]=_.target.value;else return;k()}),l.addEventListener("change",_=>{_.target.dataset.mix&&["hair","clothes"].includes(p)&&R(!0)}),l.addEventListener("click",_=>{const q=_.target.closest("button");if(!q)return;const{choice:K,value:I,tint:U,colour:ae,accessory:ne,preset:Z,favourite:$}=q.dataset;if(q.hasAttribute("data-area"))c=Number(q.dataset.area),R(),l.querySelector('[data-area="'+c+'"]').focus({preventScroll:!0});else if(q.hasAttribute("data-rail"))u=q.dataset.rail,R(),_.detail||l.querySelector('[data-rail="'+u+'"]').focus({preventScroll:!0});else if(q.id==="lookIn")W("lookFile").click();else if(q.id==="againLook"&&e.incoming)B(),f={...e.incoming},k(!0),j(!1,!0);else if(q.id==="shareLook"){const re=zu(f,location.href),Q=v;navigator.clipboard?.writeText&&window.isSecureContext?navigator.clipboard.writeText(re).then(()=>{Q===v&&Se("已复制，收到链接的人可以试穿这套造型")},()=>V(re,Q)):V(re,Q)}else if(q.id==="lookOut"){const re=new Blob([Mu(f)],{type:"application/json"});po(re,"Fjordly-Look-"+new Date().toISOString().slice(0,10)+".json"),Se("造型已导出，不包含房间布置")}else if(q.id==="changeSets")y=(y+1)%(En.length/4),R(!0),_.detail||W("changeSets").focus({preventScroll:!0});else if(q.id==="keepDye")P=!P,R(!0),_.detail||W("keepDye").focus({preventScroll:!0});else if(K)B(),Object.assign(f,z(K,I)),k(K!=="cut"),_.detail||l.querySelector('[data-value="'+I+'"]').focus({preventScroll:!0});else if(U)f[U]=ae,k(p==="hair"||p==="clothes");else if(ne)f[ne]=!f[ne],k(!0);else if(q.id==="originalFigure")Object.assign(f,Pl),k(!0);else if(q.id==="originalFace"){const re=Ha();for(const Q of[...Object.keys(Bl),"lips"])f[Q]=re[Q];k(!0)}else Z!==void 0?(B(),Object.assign(f,En[Z][1]),k()):$!==void 0?(B(),f={...g[$]},k(!0)):q.closest("[data-forget]")&&(g.splice(+q.closest("[data-forget]").dataset.forget,1),R(!0))}),{start:E,finish:N,keys:Y,tab:L,pose:j,photo:b,get active(){return x},get ready(){return h},get preview(){return d},invalidate(){d?.invalidate()},render(_,q){h&&d.render(_,q)}}}const Jl=`
  vec4 paneClip(vec3 p,vec3 normalWorld){
    vec4 clip=projectionMatrix*viewMatrix*vec4(p,1.);
    float gap=abs(dot(cameraPosition-p,normalWorld));
    const float rebate=.061;
    clip.z-=projectionMatrix[3].z*(rebate/(gap+rebate));
    return clip;
  }
`,Zl=`
  vec3 wetSeed(vec2 tile){
    vec3 k=fract(tile.xyx*vec3(.1137,.1711,.1391));
    k+=dot(k,k.yzx+27.82);
    return fract((k.xxy+k.yzz)*k.zyx);
  }
  vec4 sphereCap(vec2 p,float footprint,float shine){
    float d=length(p);
    float face=(1.-smoothstep(1.-footprint,1.+footprint,d));
    float filterGain=1.-smoothstep(.742,1.705,footprint);
    float highlight=1.-smoothstep(.052,.319+.321*footprint,length(p-vec2(-.181-.153*shine,.522-.124*shine)));
    float crescent=smoothstep(.211,.914,-p.y)*(1.-smoothstep(.746,.984,d));
    float rim=smoothstep(.621,.868,d)*(1.-smoothstep(.844,1.1,d));
    return vec4(p,face*filterGain,(shine*highlight+.438*crescent+.141*rim)*filterGain);
  }
  vec4 standing(vec2 p,vec2 grid,float scale,float footprint,float seed,float persistence){
    vec2 tile=p*grid;
    vec3 key=wetSeed(floor(tile)+seed);
    float reach=scale*(.00256+.00221*weather.z);
    // Pinned beads gather, coalesce and release at staggered times.
    // Both ends of each cycle are invisible, including on a frozen pane.
    float age=fract(seconds*(.027+.131*key.y*key.y)+key.x*9.82);
    float opening=smoothstep(0.,.081,age);
    float settle=opening*(1.-smoothstep(.873,1.,age));
    float radius=(.00057*scale+reach*key.z*key.z)*(.69+.191*opening+.214*age);
    vec2 xy=(fract(tile)-.5-.686*(key.xy-.5))/grid;
    xy.y*=.79+.291*key.x;
    xy.x+=xy.y*(.211*key.y-.136);
    vec2 shape=xy/radius;
    shape.x+=.089*sin(shape.y*3.+key.x*4.);
    vec4 spot=sphereCap(shape,max(.127,footprint/radius),.616+.593*key.x);
    // Fine condensation holds after a shower. The large trapped drops
    // catch running water, shrink away, and gather again in its wake.
    float density=smoothstep(.218,.701,fract(51.28*key.x)+.159*weather.z);
    spot.z*=persistence*density*settle;
    return spot;
  }
  vec4 trackDrop(vec2 p,float footprint,float frequency,float offset,out float clearLine){
    float lane=floor(p.x*frequency+offset);
    vec3 seed=wetSeed(vec2(lane+offset,1.871));
    float spacing=.362+.754*seed.x;
    // Speed belongs to the lane, not to the current weather. Multiplying
    // total elapsed time by a varying intensity rewound the whole pane
    // on a gentle lull, especially after several minutes by the window.
    float pace=(.047+.231*seed.z)*(.788+.381*seed.x);
    float t=pace*seconds+seed.y;
    // Pinned for a moment by surface tension, then a faster slide.
    float travel=t-.076*sin(12.4*t+seed.z*15.);
    float cycle=(p.y+travel)/spacing+seed.y;
    float birth=floor(cycle+.073);
    vec3 k=wetSeed(vec2(lane,birth)+offset);
    float dy=(fract(cycle+.073)-.073)*spacing;
    float centre=(lane+.5-offset+(seed.x-.5)*.504)/frequency;
    float bend=.00214*sin(39.36*p.y+seed.y*26.)+.00082*sin(151.4*p.y+seed.x*41.);
    float dx=p.x-centre-bend-.00317*cos(9.26*p.y+lane);
    float radius=(.00247+.00284*k.x+.00196*weather.z)*(.901+.094*sin(p.y*138.));
    // Light showers mainly feed the slower threads. Show more of the
    // fast ones in a downpour without changing an existing trajectory.
    float level=.63*k.y+.37*seed.z;
    float gate=smoothstep(.106,.344,weather.z-level*.586);
    float pass=1.-smoothstep(.0,spacing*.397,max(0.,dy));
    clearLine=gate*(1.-smoothstep(.617,1.771,abs(dx)/radius))*step(0.,dy)*pass;
    float tail=1.-smoothstep(.029,spacing*(.194+.31*seed.y),dy);
    float span=.096+.475*exp(-abs(dy)*47.)+.077*sin(167.*p.y+seed.z);
    span+=.038*sin(364.*p.y+3.6*lane)+.045*cos(37.*p.y+113.*seed.x);
    float along=1.-smoothstep(.0012,.011,abs(dy));
    vec2 xy=vec2(dx,dy)/radius;
    xy.y*=.591+.117*k.y;
    xy.x+=.089*sin(3.812*xy.y+k.z*4.732)+.133*xy.y*(k.y-.513);
    xy.x*=1.+.42*smoothstep(-.3,1.62,xy.y);
    vec4 head=sphereCap(xy,max(.113,footprint/radius),.956+.576*k.y);
    float width=max(.00016,span*radius);
    vec2 narrow=vec2(dx/width,0.);
    vec4 trail=sphereCap(narrow,max(.166,.758*footprint/width),.223);
    trail.z*=tail*smoothstep(0.,.006,dy)*(.693-.34*along);
    vec4 drop=trail.z>head.z?trail:head;
    drop.z*=gate;
    return drop;
  }
  vec4 wetGlass(vec2 p,float pixel){
    float a,b;
    vec4 lead=trackDrop(p,pixel,9.573,7.91,a);
    vec4 other=trackDrop(p,pixel,15.61,20.53,b);
    float cleared=1.-max(a,b);
    vec4 large=standing(p,vec2(19.62,23.87),.852,pixel,1.56,cleared);
    vec4 small=standing(p+7.414,vec2(42.72,46.33),.458,pixel,2.48,cleared);
    vec4 dew=standing(p+9.091,vec2(84.62,78.6),.212,pixel,19.27,cleared);
    vec4 pinned=large.z>small.z?large:small;
    pinned=dew.z>pinned.z?dew:pinned;
    pinned.z*=weather.w*(.561+.394*weather.z);
    vec4 slider=lead.z>other.z?lead:other;
    vec4 sampleWet=pinned.z>slider.z?pinned:slider;
    float sheltered=1.-.497*smoothstep(1.92,2.61,p.y);
    sampleWet.z*=sheltered;
    return sampleWet;
  }
  vec3 dropletColour(vec4 bead,vec3 bg){
    vec3 white=mix(vec3(.961,1.034,1.17),vec3(.107,.142,.223),night);
    float rim=smoothstep(.766,1.,length(bead.xy));
    vec3 lens=bg*(.613-.179*bead.y-.276*rim);
    lens+=white*(.014+.473*bead.w);
    lens+=vec3(.433,.266,.125)*bead.w*(.086+.372*night);
    return lens;
  }
  uniform bool resolvedRain;
  void rainOnWindow(vec2 pane,inout vec3 light,inout float alpha){
    vec2 pixel=fwidth(pane);
    float px=max(pixel.x,pixel.y)*.558;
    if(resolvedRain||weather.w<=0.||px>.0106)return;
    vec4 bead=wetGlass(pane,px);
    float cover=bead.z*.829;
    vec3 lens=dropletColour(bead,mix(vec3(.187,.229,.263),vec3(.013,.031,.056),night));
    float base=alpha*(1.-cover);
    alpha=base+cover;
    light=(light*base+lens*cover)/max(.0001,alpha);
  }
`;function zd(e,t,a,n){const r=[],o=a.uniforms.resolvedRain={value:!1},s=new Ge({uniforms:{...n,windowFocus:{value:0},weather:a.uniforms.weather,seconds:a.uniforms.seconds},transparent:!0,depthWrite:!1,depthTest:!0,vertexShader:`
      varying vec3 panePos;
      `+Jl+`
      void main(){
        panePos=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=paneClip(panePos,normalize(mat3(modelMatrix)*normal));
      }`,fragmentShader:`
      uniform sampler2D behind,opaqueDepth;
      uniform vec2 texel,focus;
      uniform vec4 weather;
      uniform float seconds,night;
      varying vec3 panePos;
      `+Zl+`
      uniform float windowFocus;
      // Focus at the wet pane. Perspective depth is affine in inverse
      // distance. The ratio gives the circle of confusion directly.
      // Reject every tap in front of the window, particularly woodwork.
      vec3 beyond(vec2 st,float radius){
        vec3 radiance=texture2D(behind,st).rgb;
        float weight=1.;
        vec2 d=vec2(.831,.556);
        vec2 scale=texel*radius;
        for(int i=0;i<18;i++){
          d=mat2(-.737369,.67549,-.67549,-.737369)*d;
          float t=(float(i)+.47)/18.;
          vec2 tap=clamp(st+scale*d*sqrt(t),vec2(.001),vec2(.999));
          float depth=texture2D(opaqueDepth,tap).r;
          float w=step(gl_FragCoord.z,depth)*(1.-.52*t*t);
          radiance+=texture2D(behind,tap).rgb*w;
          weight+=w;
        }
        return radiance/weight;
      }
      void main(){
        vec2 uv=vec2(panePos.x+panePos.z,panePos.y);
        vec2 dx=dFdx(uv),dy=dFdy(uv);
        vec2 pixel=abs(dx)+abs(dy);
        float px=max(pixel.x,pixel.y)*.558;
        vec2 st=gl_FragCoord.xy*texel;
        float depth=texture2D(opaqueDepth,st).r;
        if(px>.0106||depth<gl_FragCoord.z)discard;
        float separation=clamp((depth-gl_FragCoord.z)/max(.0001,1.-gl_FragCoord.z),0.,1.);
        float close=smoothstep(.48,1.06,gl_FragCoord.w);
        float aperture=windowFocus*close*smoothstep(.084,.396,weather.z);
        float radius=clamp(.0071*aperture*separation/texel.y,.0,8.);
        float defocus=smoothstep(.21,1.41,radius)*.958;
        vec4 bead=wetGlass(uv,px);
        float cover=.926*bead.z;
        if(cover<.009&&defocus==0.)discard;
        vec3 background=vec3(.0);
        if(defocus>0.)background=beyond(st,radius);
        if(cover<.009){
          gl_FragColor=vec4(background,defocus);
          return;
        }
        // A convex drop inverts a small piece of the real window view.
        // A second, weaker ray broadens the edge of the inverted image.
        vec2 n=vec2(dot(bead.xy,dx),dot(bead.xy,dy))/max(.00001,px);
        float power=.056+.026*weather.z;
        vec2 nearUV=clamp(st-power*n*focus,vec2(.001),vec2(.999));
        vec2 farUV=clamp(mix(st,nearUV,.54),vec2(.001),vec2(.999));
        if(texture2D(opaqueDepth,nearUV).r<gl_FragCoord.z)nearUV=st;
        if(texture2D(opaqueDepth,farUV).r<gl_FragCoord.z)farUV=st;
        vec3 env=mix(texture2D(behind,nearUV).rgb,texture2D(behind,farUV).rgb,.334);
        vec3 light=dropletColour(bead,env);
        float transmitted=(1.-cover)*defocus;
        float alpha=transmitted+cover;
        gl_FragColor=vec4((light*cover+background*transmitted)/alpha,alpha);
      }`});e.traverse(c=>{if(c.material!==a||!c.isMesh)return;const u=new rt(c.geometry,s);u.matrixAutoUpdate=!1,u.visible=!1,r.push({o:c,pane:u}),t.add(u)});function i(c,u){s.uniforms.windowFocus.value=u,s.uniforms.weather=a.uniforms.weather,s.uniforms.seconds=a.uniforms.seconds;let d=!1;if(s.uniforms.weather.value.w>0)for(const{o:f,pane:g}of r)!f.visible||!c.intersectsObject(f)||(g.matrix.copy(f.matrixWorld),g.matrixWorldNeedsUpdate=!0,g.visible=d=!0);return o.value=d}function l(){for(const{pane:c}of r)c.visible=!1;o.value=!1}return{start:i,release:l}}const Vt=`
  uniform sampler2D roomProbe;
  vec3 reflectedRoom(vec3 point,vec3 ray,float blur){
    vec3 scale=vec3(4.242,1.351,3.084);
    float index=0.;
    vec3 centre=vec3(0.,1.77,0.);
    if(point.x>4.29){
      bool bath=point.z<-.62;
      index=bath?2.:1.;
      scale=vec3(1.51,1.28,bath?1.:1.64);
      centre=vec3(5.98,1.70,bath?-1.66:1.06);
    }
    vec3 pos=clamp(point-centre,-scale+.001,scale-.001);
    vec3 r=mix(-max(abs(ray),vec3(.0001)),max(abs(ray),vec3(.0001)),step(vec3(0.),ray));
    vec3 edge=(sign(r)*scale-pos)/r;
    vec3 lookup=normalize(pos+min(edge.x,min(edge.y,edge.z))*r);
    vec2 st=vec2(.5+atan(lookup.x,-lookup.z)*.159154943,.5-asin(clamp(lookup.y,-1.,1.))*.318309886);
    float border=.0021*exp2(min(blur,5.));
    st.y=(index+clamp(st.y,border,1.-border))/3.;
    return textureLod(roomProbe,st,blur).rgb;
  }
`;function Cd(e,t){xe(e,"floorGlaze",{roomProbe:{value:t}},a=>{a.fragmentShader=Vt+a.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 at=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
      vec3 n=(vec4(normal,0.)*viewMatrix).xyz;
      vec3 eye=normalize(at-cameraPosition);
      float fresnel=pow(1.-clamp(dot(-eye,n),0.,1.),4.);
      vec3 reflection=reflectedRoom(at,reflect(eye,n),2.32+roughnessFactor*2.98);
      outgoingLight+=reflection*(.039+.23*fresnel)*(1.-smoothstep(.4,.84,roughnessFactor));
      #include <opaque_fragment>
    `)})}function Pd(e,t,a){if(e.name==="Silvering")return xe(e,"silver",{roomProbe:{value:t},...a},n=>{n.fragmentShader=Vt+`
        uniform sampler2D silverMap;
        uniform mat4 silverEye;
        uniform vec3 silverCentre;
        uniform float silverGain;
      `+n.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 eyeRay=normalize(ws-cameraPosition);
        vec3 view=reflectedRoom(ws,reflect(eyeRay,wn),.938);
        view*=clamp(envMapIntensity+.713,.75,1.6);
        if(silverGain>0. && distance(ws,silverCentre)<.412){
          vec4 projected=silverEye*vec4(ws,1.);
          vec2 uv=projected.xy/projected.w*.5+.5;
          vec3 silver=texture2D(silverMap,clamp(uv,vec2(0.),vec2(1.))).rgb;
          view=mix(view,silver,silverGain);
        }
        outgoingLight=mix(outgoingLight,vec3(.913,.979,.936)*view,.998);
        #include <opaque_fragment>
      `)});if(e.name==="Flint"||e.name==="BottleGreen"){xe(e,"flint",{roomProbe:{value:t}},n=>{n.fragmentShader=Vt+n.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 ray=normalize(ws-cameraPosition);
        float grazing=1.-clamp(dot(-ray,wn),0.,1.);
        float edge=grazing*grazing;
        vec3 refl=reflectedRoom(ws,reflect(ray,wn),.942);
        vec3 through=reflectedRoom(ws,refract(ray,wn,.682),1.53);
        vec3 dye=diffuseColor.rgb;
        float chroma=max(max(dye.r,dye.b),dye.g)-min(min(dye.r,dye.b),dye.g);
        float depth=.065+.53*chroma+.6*edge;
        float glint=smoothstep(.31,.96,dot(refl,vec3(.22,.717,.063)));
        outgoingLight=mix(dye*(.082+.166*through),outgoingLight,.067);
        outgoingLight+=refl*(.176+.936*edge+.72*glint)*mix(.34,1.,inside);
        diffuseColor.a=max(diffuseColor.a*.22,min(.85,depth+.293*glint));
        #include <opaque_fragment>
      `)});return}if(e.name==="Apothecary"){xe(e,"amber",{roomProbe:{value:t}},n=>{n.fragmentShader=Vt+n.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 incident=normalize(ws-cameraPosition);
        vec3 reflected=reflectedRoom(ws,reflect(incident,wn),1.924);
        float edge=pow(1.-clamp(dot(-incident,wn),0.,1.),2.);
        outgoingLight*=.693-.312*edge;
        outgoingLight+=reflected*(.053+.396*edge)+diffuseColor.rgb*(.156-.128*edge);
        #include <opaque_fragment>
      `)});return}["Dairy","Banding","IceCore","IceEdge","BlueSprig","FlowBlue","Ivory","Glaze","Emerald","Enamel","Brew","brass","Lacquer","Copper","Nickel","CaseGlass","Tinware","ConeEnamel","TealEnamel","OvenGlass","Vitreous","Handles"].includes(e.name)&&xe(e,"ceramic",{roomProbe:{value:t}},n=>{n.fragmentShader=Vt+n.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 eyeRay=normalize(ws-cameraPosition);
      float rim=pow(1.-clamp(dot(-eyeRay,wn),0.,1.),4.);
      vec3 localLight=reflectedRoom(ws,reflect(eyeRay,wn),1.47+roughnessFactor*5.5);
      // Shiny fittings catch a brighter window and the much darker timbers
      // behind the viewer. Keep the metal's tint in its reflected light.
      float polish=inside*metalnessFactor*(1.-smoothstep(.34,.68,roughnessFactor));
      vec3 silverTint=dot(localLight,vec3(.299,.587,.114))*vec3(.962,1.009,1.047);
      localLight=mix(localLight,silverTint,polish*.687);
      outgoingLight*=1.-.59*polish;
      outgoingLight+=localLight*inside*(.055+rim*.15);
      outgoingLight+=pow(localLight,vec3(1.697))*(diffuseColor.rgb*1.294+rim*.27)*polish;
      #include <opaque_fragment>
    `)})}function Ld(e,t){return new Ge({name:"Glass",transparent:!0,depthWrite:!1,uniforms:t,vertexShader:`
      varying vec3 dir,paneNormal;
      `+Jl+`
      void main(){
        dir=(modelMatrix*vec4(position,1.)).xyz;
        paneNormal=normalize(mat3(modelMatrix)*normal);
        gl_Position=paneClip(dir,paneNormal);
      }`,fragmentShader:e+Vt+Zl+`
      varying vec3 paneNormal;
      void main(){
        vec3 incident=normalize(dir-cameraPosition);
        vec3 n=normalize(paneNormal);
        bool outside=dot(n.xz,dir.xz)>0.;
        // The old panes are slightly rolled. Light moves across this surface
        // as the viewer walks past, without shifting the transmitted image.
        vec2 uv=vec2(dir.x+dir.z,dir.y);
        float ripple=.0028*sin(uv.x*39.+cos(uv.y*6.1))+.0014*cos(uv.x*85.+uv.y*7.);
        n=normalize(n+vec3(n.z*ripple,.0018*sin(uv.y*48.+uv.x*4.),-n.x*ripple));
        float f=pow(1.-clamp(dot(-incident,n),0.,1.),4.);
        vec3 ray=reflect(incident,n);
        vec3 light;
        float alpha;
        if(outside){
          vec3 land=mix(vec3(.058,.057,.036),vec3(.521,.568,.593),winter);
          land*=1.-.83*night;
          vec3 vista=panorama(normalize(vec3(ray.x,max(ray.y,-.013),ray.z)));
          light=mix(land,vista,smoothstep(-.076,.026,ray.y));
          light=light*vec3(.872,.945,1.)+vec3(.006,.011,.012);
          alpha=.15+.51*f;
          // The window transmits some of the warm diffuse room lighting.
          light+=vec3(.98,.385,.094)*(.018+.131*night+.038*winter);
          alpha+=.095*night;
        }else{
          light=reflectedRoom(dir,ray,1.194)*(.71+.164*night);
          alpha=.059+.074*night+.337*f;
        }
        rainOnWindow(uv,light,alpha);
        gl_FragColor=vec4(light,alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`})}function Td(e,t){const a=e.templates.get(t),n=a.geometry;a.updateMatrix();const r=n.attributes.position,o=new wa(new Float32Array(r.count*3),3),s=new de;for(let l=0;l<r.count;l++)s.fromBufferAttribute(r,l).applyMatrix4(a.matrix),o.setXYZ(l,s.x,s.y,s.z);const i=new Ea;return i.setAttribute("position",o),i.setIndex(n.index),i}const ei=`
varying vec3 at;
varying vec3 faceWater;
varying vec2 plane;
varying float mist;
uniform float t,night,feed,wet,agitate,height,speed,force,wetAge;
uniform vec2 centre;
uniform float toward,pool,vacuum;
varying float edge;
`,Bd=`
  float flight(float y){return (sqrt(speed*speed+19.62*abs(y))-speed)/9.81;}
`,Fd=`
  #ifndef POND
    edge=0.;
  #endif
  vec4 world=modelMatrix*vec4(v,1.);
  at=world.xyz;
  faceWater=mat3(modelMatrix)*n;
  gl_Position=projectionMatrix*viewMatrix*world;
`,Ad=`
  float h=clamp(-position.y,0.,1.)*height;
  float age=flight(h);
  float a=t-age;
  vec2 d=normalize(position.xz);
  float wave=sin(96.2*a+d.y*2.8)+.48*cos(163.*a+d.x*2.1);
  float r=.0106*force*sqrt(speed/(speed+9.81*age));
  float tail=smoothstep(.0,.13,wetAge-age);
  float spread=.92+.059*wave+.036*sin(182.*age);
  vec2 w=d*r*spread*sqrt(feed)*tail;
  vec3 v=vec3(w.x+.00047*sin(a*48.17)*h,-h,w.y+.00043*cos(a*62.84)*h);
  vec3 n=vec3(d.x,.17*wave,d.y);
  plane=vec2(age,d.y);
  mist=feed*tail;
`,Dd=`
  // Three short arcs around the point of contact. Each drop returns
  // under gravity rather than stretching a screen-space particle.
  float u=instanceMatrix[3].x;
  float spin=instanceMatrix[3].y;
  float stepTime=instanceMatrix[3].z;
  float cycle=t/stepTime+u;
  float age=fract(cycle)*stepTime;
  float a=spin+2.13*floor(cycle);
  float y=4.905*age*(stepTime-age);
  float r=.006+(.23+.233*u)*age;
  float size=(.00082+.00109*u)*feed;
  vec3 v=vec3(r*cos(a),y,r*sin(a))+position*size*vec3(1.,1.4,1.);
  vec3 n=position;
  plane=vec2(u,y);
  mist=feed*(1.-smoothstep(.78,1.,fract(cycle)));
`,Rd=`
  vec2 d=position.xz;
  vec2 a=sign(d)*pow(abs(d),vec2(curve))*pow(max(length(d),.0001),1.-curve);
  edge=length(d);
  vec2 p=a*radii;
  plane=p-centre;
  float r=length(plane);
  float h=(.0013*sin(119.*r-14.*t)+.00087*sin(167.*r-16.7*t+.91))*exp(-6.4*r);
  h*=1.-smoothstep(.714,.989,dot(d,d));
  vec3 v=vec3(p.x,h*agitate,p.y);
  vec3 n=vec3(0.,1.,0.);
  mist=wet;
`,_d=`
  vec3 eye=normalize(cameraPosition-at);
  vec3 n=normalize(faceWater);
  float t0=length(plane);
  #ifdef POND
    vec2 dir=plane/max(.000001,t0);
    vec2 dx=plane-vec2(.008,-.013);
    float rim=exp(-7.86*t0)*agitate;
    vec2 off=plane-vec2(0.,toward);
    float nearWaste=length(off);
    vec2 angle=off/max(.0001,nearWaste);
    float outlet=exp(-10.*nearWaste)*vacuum;
    float twist=sin(104.*nearWaste+8.91*t+angle.x*1.3-angle.y*2.);
    float r=length(dx);
    vec2 grad=dir*(.224*cos(119.*t0-14.*t)+.15*cos(167.*t0-16.7*t+.91));
    grad+=dx*(.132*sin(92.*r-16.3*t)/max(.001,r));
    grad+=vec2(sin(81.4*at.x+1.97*t),cos(68.8*at.z-3.51*t))*.037;
    grad*=rim;
    grad+=(angle+.48*vec2(angle.y,-angle.x))*outlet*(.741+.42*twist);
    grad-=dir*.186*smoothstep(.944,1.023,edge);
    n=normalize(n+vec3(grad.x,.0,grad.y));
  #endif
  if(dot(eye,n)<0.)n=-n;
  float f=pow(1.-clamp(dot(eye,n),0.,1.),4.);
  vec3 ray=reflect(-eye,n);
  vec3 room=reflectedRoom(at,ray,.937)*(1.28-.63*night);
  vec3 beam=normalize(vec3(.389,.837,-.487));
  vec3 sky=vec3(.483,.602,.658)*(1.-night*.66);
  vec3 warm=vec3(1.,.738,.39);
  float spot=pow(clamp(dot(ray,beam),0.,1.),96.);
  float strip=pow(clamp(1.-abs(ray.x+.371),0.,1.),27.)*smoothstep(-.237,.49,ray.y);
  vec3 sparkle=warm*(1.66*spot+.78*strip);
  vec3 color;
  float alpha;
  #ifdef POND
    vec3 glass=vec3(.207,.344,.356)*(1.-night*.473);
    color=mix(glass,.057+room,.513+.479*f);
    color+=sparkle+sky*.143;
    float foam=(1.-smoothstep(.008,.038,t0))*(.7+.3*sin(t*54.+t0*1720.))*feed;
    float froth=(1.-smoothstep(.0,.0036,abs(t0-.018-.005*sin(t*13.2))))*feed;
    color+=vec3(.694,.738,.726)*(.72*foam+.52*froth);
    // Before it fills, a narrow, shallow runnel connects jet and outlet.
    float gap=length(plane-vec2(0.,clamp(plane.y,min(0.,toward),max(0.,toward))));
    float cover=smoothstep(.0,.073,pool);
    float film=(1.-smoothstep(.012,.142,gap))*.886+.114;
    float seam=smoothstep(.956,.994,edge);
    color*=vec3(1.-.242*pool,1.-.088*pool,1.-.053*pool)-seam*.22;
    color+=.045*seam;
    alpha=(.231+.21*pool+.457*f+foam*.413+.224*(spot+strip)+.164*seam)*mist*mix(film,1.,cover);
  #else
    float light=.34*max(0.,n.y)+.27*max(0.,n.x);
    vec3 bend=reflectedRoom(at,refract(-eye,n,.751),2.012);
    color=mix(bend*.683+sky*.5,room,.38+.44*f)+light*sky+sparkle;
    color+=vec3(.107,.126,.131)*f;
    alpha=(.764+.23*f)*mist;
    #ifdef SPRAY
      color+=vec3(.487,.581,.61)*(1.-night*.66);
    #endif
  #endif
  gl_FragColor=vec4(max(vec3(.0),color),clamp(alpha,0.,1.));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`;function Qo(e,t){return new Ge({name:e,uniforms:t,defines:{[e]:1},transparent:!0,depthWrite:!1,side:e==="POND"?Xt:Hi,forceSinglePass:!0,vertexShader:ei+Bd+`
      uniform vec2 radii;
      uniform float curve;
      void main(){`+{POND:Rd,SPRAY:Dd,JET:Ad}[e]+Fd+"}",fragmentShader:Vt+ei+"void main(){"+_d+"}"})}const Cr={SinkUnit:{label:"洗涤池",mount:.804,pole:-.208,scale:1.08,reach:.205,depth:.076,drain:.076,waste:.6225,r:.038,power:1,seconds:12.5,lip:.624,wet:.63,full:.776,exponent:.224,sections:[[.624,.234,.14],[.629,.305,.2],[.636,.319,.214],[.674,.335,.229],[.795,.337,.232]]},Vanity:{label:"洗手台",mount:.809,pole:-.185,scale:.841,reach:.191,depth:.038,drain:.036,waste:.696,r:.029,power:.837,seconds:9,lip:.696,wet:.706,full:.781,exponent:1,sections:[[.696,.055,.037],[.701,.138,.086],[.718,.195,.122],[.748,.232,.151],[.793,.247,.162]]},Bathtub:{label:"浴缸",mount:.651,pole:.772,scale:1.04,reach:.251,depth:0,drain:.346,waste:.203,r:.032,power:1.297,seconds:32,lip:.203,wet:.226,full:.533,exponent:.686,sections:[[.203,.176,.396],[.214,.22,.497],[.248,.245,.551],[.286,.265,.596],[.408,.29,.653],[.529,.301,.679],[.581,.31,.698]]}},Wd=e=>{const t=Cr[e];if(!t)return;const{mount:a,scale:n,reach:r,pole:o}=t,s=o>0?-1:1;return{...t,tip:a+.166*n,z:o+s*r*n,pivots:[-1,1].map(i=>[s*i*.088*n,a+.118*n,o])}};function jd(e,t){const a=e.sections;let n=1;for(;n<a.length-1&&a[n][0]<t;)n++;const r=a[n-1],o=a[n],s=Math.min(1,Math.max(0,(t-r[0])/(o[0]-r[0])));return[r[1]+s*(o[1]-r[1]),r[2]+s*(o[2]-r[2])]}const ti=9.81;function qd(e,t){return(Math.sqrt(t**2+2*ti*Math.max(e,0))-t)/ti}const Qa=(e,t,a)=>e+Math.sign(t-e)*Math.min(Math.abs(e-t),a);function ai(e){return{valve:!1,plug:e==="Bathtub",handle:0,pressure:0,level:0,ring:0,wet:0,runoff:0}}function Od(e,t,a){let n=!1;const r=Math.max(1,Math.ceil(a/.024)),o=a/r;for(let s=0;s<r;s++){const i=e;i.handle=Qa(i.handle,+i.valve,o*3.812),i.pressure=Qa(i.pressure,i.handle,o*3.45);const l=i.pressure/t.seconds,c=i.plug?0:(1.51+.916*Math.sqrt(i.level))/t.seconds;i.level=Math.min(1,Math.max(0,i.level+(l-c)*o)),i.level>=1&&i.valve&&(n=!0,i.valve=!1);const u=i.level>0&&!i.plug?.32:0;i.runoff=Qa(i.runoff,u,o*2.6),i.ring=Qa(i.ring,Math.max(i.pressure,i.runoff),o*(i.pressure>i.ring?2.1:.813)),i.wet=Qa(i.wet,+(i.pressure>0||i.level>0),o*(i.pressure>0?2.48:.796))}return n}const{MathUtils:ni}=Lc,er=e=>(e.userData.fx=!0,e.castShadow=!1,e.frustumCulled=!1,e);function Id({home:e,scene:t,day:a,camera:n,audio:r,solar:o},s){const i=new Map,l={};function c(h){const m=Wd(h.kind);if(!m)return;const w=e.roots.get(h.id),y=Ln(w,m.pivots);for(const M of["TapFlow","TapSurface","TapDrop"])l[M]??=Td(e,M);const P=ai(h.kind),B={roomProbe:{value:e.probe},night:a.uniforms.night,t:{value:0},feed:{value:0},height:{value:0},speed:{value:1.103*m.power},force:{value:m.power},wet:{value:0},agitate:{value:0},wetAge:{value:0},radii:{value:new dt},centre:{value:new dt(0,m.z-m.depth)},curve:{value:m.exponent},toward:{value:m.drain-m.z},pool:{value:0},vacuum:{value:0}},z=er(new rt(l.TapFlow,Qo("JET",B))),b=er(new rt(l.TapSurface,Qo("POND",B))),F=er(new yn(l.TapDrop,Qo("SPRAY",B),15));for(let M=0;M<15;M++){const C=(M+.5)/15;F.setMatrixAt(M,new Ne().makeTranslation(C,M*2.39996,.097+.074*(.5+.5*Math.cos(M*239.4))))}F.instanceMatrix.needsUpdate=!0;const T=new Re;T.visible=!1,T.add(e.templates.get("DrainCap").clone()),T.scale.setScalar(m.r*.841),T.position.set(0,m.waste+.0039,m.drain),z.renderOrder=34,b.renderOrder=33,F.renderOrder=35,z.position.set(0,m.tip+.0017,m.z);const S=new Re;S.visible=!1,S.name="Water_"+h.id,S.add(z,b,F,T),t.add(S);const A={w:P,u:B,root:w,parts:y,spec:m,kind:h.kind,fill:b,drops:F,jet:z,group:S,plug:T,last:null};return i.set(h.id,A),A}function u(h){h.group.removeFromParent();for(const m of[h.fill,h.drops,h.jet])m.material.dispose();h.drops.dispose(),h.parts[1].rotation.y=0,h.parts[2].rotation.y=0}function d(){for(const h of i.values())u(h);i.clear(),r.faucet(0,0)}function f(h){return i.get(h.id)||c(h)}function g(h){for(const m of h)m.kind==="Bathtub"&&e.roots.has(m.id)&&f(m)}function p(h,m=!1,w=!1){const{w:y,u:P}=f(h);if(m)y.plug=!y.plug,w||(s(y.plug?"已塞上排水口":"已打开排水口"),r.valve(!1));else{if(!y.valve&&y.plug&&y.level>.998){s("水满了，按 E 放水");return}y.valve=!y.valve,y.valve&&y.pressure<.001&&(P.wetAge.value=0),w||r.valve(!0)}}function x({item:h}){if(!Object.hasOwn(Cr,h.kind))return;const m=i.get(h.id)?.w||ai(h.kind),w=m.valve?"关水":"开水",y=m.plug?"E 打开排水口":"E 塞住排水口";return{text:w,subject:Cr[h.kind].label+"龙头",run:()=>p(h),extra:()=>p(h,!0),help:y}}function v(h){let m=0,w=0;for(const[y,P]of i){const{w:B,u:z,spec:b,group:F,root:T,jet:S,fill:A,drops:M,parts:C}=P;if(T!==e.roots.get(y)){if(u(P),i.delete(y),e.roots.get(y)?.name===P.kind){const q=c({kind:P.kind,id:y});Object.assign(q.w,B),q.u.wetAge.value=z.wetAge.value}continue}const R=P.last===null?0:Math.max(0,Math.min(.216,h-P.last));P.last=h,Od(B,b,R)&&s(b.label+"水已满，已关水");const j=ni.smoothstep(B.handle,0,1)*1.073;if(C[1].rotation.y!==j&&(o.touch(C[1]),o.touch(C[2]),C[1].rotation.y=j,C[2].rotation.y=-j,o.touch(C[1]),o.touch(C[2])),F.visible=T.visible,F.position.copy(T.position),F.rotation.y=T.rotation.y,P.plug.visible!==B.plug&&(P.plug.visible=B.plug,o.touch(P.plug)),!T.visible)continue;const L=n.position.distanceTo(F.position),k=1-ni.smoothstep(L,.94,5.83);m=Math.max(m,B.pressure*k),w=Math.max(w,B.runoff*k),z.t.value=h,z.wetAge.value+=R,z.pool.value=B.level,z.vacuum.value=B.runoff,z.feed.value=B.pressure,z.agitate.value=B.ring,z.wet.value=B.wet;const O=b.wet+(b.full-b.wet)*B.level,E=b.tip-O,[N,Y]=jd(b,O);z.radii.value.set(N+.002,Y+.002),z.height.value=E+.002;const V=z.wetAge.value>qd(E,z.speed.value);if(A.position.set(0,O,b.depth),M.position.set(0,O+.0017,b.z),S.visible=B.pressure>.001,A.visible=(V||B.level>0)&&B.wet>.001,M.visible=V&&B.pressure>.041,!B.valve&&B.wet===0&&B.level===0&&!B.handle&&B.plug===(P.kind==="Bathtub")){if(B.plug)continue;u(P),i.delete(y)}}r.faucet(m,w)}return{intent:x,arrange:g,actuate:p,active:i,get:f,update:v,clear:d}}function oi(e,t,a,n){return{name:e,pivot:[.337,0,.234],swing:1.464,bounds:[[-.34,.019,.69,.135,t,a],n]}}function tr(e,t,a,n,r,o,s=1.596){return[-1,1].map(i=>({name:(i<0?"左":"右")+e,pivot:[i*t,0,a],swing:i*s,bounds:[[-i*o*.5,-.023,o,.054,n,r],[-i*(o-.025),.015,.044,.059,n+r*.36,r*.31]]}))}function ri(e,t){return{name:e,pivot:[0,0,0],shift:t}}function en(e){return Nr[e].map(({name:t,low:a,width:n,height:r,x:o,front:s,travel:i,depth:l})=>({name:t,pivot:[0,0,0],slide:i,bounds:[[o,s-l*.5,n-.023,l,a+.009,r-.021],[o,s+.034,n,.065,a,r]]}))}const Ed={Counter:[...tr("扇柜门",.34,.31,.129,.456,.336,1.418),...en("Counter")],Corner:[ri("左移门",.469),ri("右移门",-.469)],Range:[{name:"烤箱门",pivot:[0,.126,.273],lift:1.522,oven:!0}],Drawers:en("Drawers"),Chest:en("Chest"),Bedside:en("Bedside"),Console:en("Console"),Fridge:[oi("冷藏室",.125,1.045,[-.576,.109,.036,.063,.874,.25]),oi("冷冻室",1.181,.572,[-.526,.109,.211,.063,1.241,.039])],Armoire:tr("扇衣柜门",.352,.242,.167,1.702,.35,1.691),GlassCabinet:tr("扇玻璃门",.342,.211,.132,1.168,.34,1.663),WC:[{name:"马桶盖",pivot:[0,.426,-.133],lift:-1.563},{name:"坐圈",pivot:[0,.418,-.133],lift:-1.377}]};function _a(e){return Ed[e.style?.form||e.kind]}function Ud(e,t,a){if(e.kind==="WC")return 1;if(a)return a;if(e.kind==="Fridge")return gr(t.y-e.y);const n=tt(We(e),t.x,t.z).x,r=t.y-e.y;if(e.kind==="Range"||e.kind==="Bedside")return 1;if(e.kind==="Counter"&&r>.59)return 3;if(e.kind==="Chest"&&r>.664)return n<0?4:5;if(e.kind==="Drawers"||e.kind==="Chest"){const o=Nr[e.kind];return r<o[1].low?1:r<o[2].low?2:3}return n<0?1:2}function si(e,t,a){t.lift?e.rotation.x=t.lift*a:t.shift?e.position.x=t.pivot[0]+t.shift*a:t.slide?e.position.z=t.pivot[2]+t.slide*a:e.rotation.y=t.swing*a}function Ql(e,t,a){const n=_a(e)[t-1];if(n.oven){const c=n.lift*a,u=.489*Math.sin(c)+.102*Math.cos(c),d=.489*Math.cos(c)+.126*Math.sin(c),f=Ee(e,0,.273+u/2);return[be(f.x,f.z,.557,u,e.angle,e.y+.122-.12*Math.sin(c),d,{id:e.id,index:t})]}if(!n.bounds)return[];const r=(n.swing||0)*a,o=Math.cos(r),s=Math.sin(r),[i,,l]=n.pivot;return n.bounds.map(([c,u,d,f,g,p])=>{const x=Ee(e,i+c*o+u*s,l-c*s+u*o+(n.slide||0)*a);return be(x.x,x.z,d,f,e.angle+r,e.y+g,p,{id:e.id,index:t})})}function ii(e,t,a,n,r,o){const s=_a(e)?.[t-1];if(!s?.bounds&&!s?.oven)return"";const i=be(r.x,r.z,r.radius*2,r.radius*2,0,r.y,r.height,{round:!0}),l=o.filter(u=>{if(u.id===e.id||Math.hypot(e.x-u.x,e.z-u.z)>2.87)return!1;for(let d=u;d?.parent;){if(d.parent===e.id)return!1;d=o.find(f=>f.id===d.parent)}return!0}).map(We),c=Math.max(1,Math.ceil(Math.abs(n-a)*27));for(let u=1;u<=c;u++){const d=ke.lerp(a,n,u/c);for(const f of Ql(e,t,d)){const g=(p,x=0)=>p.y+p.h>f.y+.002&&f.y+f.h>p.y+.002&&Qe(f,p,x);if(g(i,.004))return s.slide?"退开半步，给抽屉留点空间":"退开半步，给门留点空间";if(r.statics.some(p=>!p.placeOnly&&g(p)))return"门会碰到墙或柱子";if(l.some(p=>!p.flat&&g(p))||(r.panels||[]).some(p=>p.id!==e.id&&g(p)))return"先挪开门前的东西"}}return""}function Gd({body:e,home:t,solar:a,audio:n},r){const o=new Map,s=[],i=new Map,l=new Map,c=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;let u=[];function d(P){if(P.bay){const B=o.get(P.parent);if(!(B?.doors[P.bay]?.value>.97))return!1;const z=B.specs[P.bay-1].slide;z&&(P.ride={x:P.s*z,z:P.c*z},P.x+=P.ride.x,P.z+=P.ride.z)}return l.get(P.parent)?.root.userData.stowed?!1:P.kind!=="Fridge"||P.level>1.748?!0:(o.get(P.parent)?.doors[gr(P.level)]?.value||0)>.78}function f(P){return l.size?P.map(B=>{const z=l.get(B.id)?.ride;return z?{...B,x:B.x+z.x,z:B.z+z.z,ride:z}:B}):P}function g(P,B){if(!P||P.kind!=="GlassCabinet"||P.level>1.36)return!1;const z=i.get(P.parent);if(!z)return!1;const b=tt(We(z),B.x,B.z).x,F=o.get(z.id)?.doors;return b<.008&&!(F?.[1].value>.72)||b>-.008&&!(F?.[2].value>.72)}function p(){const P=[];t.coldDoors.set(0,0,0,0);for(const B of o.values()){if(!B.root.visible)continue;const z=B.item;z.kind==="Fridge"&&(t.coldBox.set(z.x,z.y,z.z,Math.cos(z.angle)),t.coldDoors.set(Math.sin(z.angle),ke.smoothstep(B.doors[1].value,0,.34),ke.smoothstep(B.doors[2].value,0,.34),1));for(let b=1;b<B.doors.length;b++)B.doors[b].value>.023&&P.push(...Ql(B.item,b,B.doors[b].value))}e.setPanels("cold",P);for(const B of s){const{root:z,it:b,owner:F,dock:T,travel:S}=B,A=o.get(F),M=A?.doors[T]?.value||0,C=(A?.item.kind==="Counter"||A?.item.kind==="Corner")&&T<3,R=M<.012&&!(C&&A.doors[3-T].value>=.012);if(S){const L=B.ride={x:S.x*M,z:S.z*M};(z.position.x!==b.x+L.x||z.position.z!==b.z+L.z)&&(a.touch(z),z.position.set(b.x+L.x,b.y,b.z+L.z),dn(z),a.touch(z))}z.userData.stowed=R;const j=z.children.find(L=>L.userData.footprint);j&&(j.visible=!R)}}function x(P){P.specs.forEach((B,z)=>si(P.parts[z+1],B,0)),dn(P.root)}function v(P){u=P;const B=new Map(u.map(z=>[z.id,z]));for(const[z,b]of o){const F=B.get(z);!F||b.root!==t.roots.get(z)||b.item.x!==F.x||b.item.z!==F.z||b.item.angle!==F.angle?(x(b),o.delete(z)):b.item=F}s.length=0,l.clear(),i.clear();for(const z of u){const b=t.roots.get(z.id);if(!b)continue;b.userData.stowed=!1,z.kind==="GlassCabinet"&&_a(z)&&i.set(z.id,z);let F=z,T;for(;F.parent&&(T=B.get(F.parent));){if(T.kind==="Fridge"){const S=F.y-T.y;S<1.748&&s.push({root:b,owner:T.id,dock:gr(S)});break}if(Mo[T.kind]){const S=Pf(T.kind,F.y-T.y,tt(We(T),F.x,F.z).x);if(S){const A=_a(T)[S-1].slide,M=A&&{x:Math.sin(T.angle)*A,z:Math.cos(T.angle)*A},C={root:b,it:z,dock:S,owner:T.id,travel:M};s.push(C),l.set(z.id,C)}break}F=T}}p()}function h(P,B,z,b=!1){const F=t.roots.get(P.id),T=_a(P);if(!F||!T?.[B-1])return!1;let S=o.get(P.id);const A=S?.doors[B],M=A?.target?0:1;if(P.kind==="WC"&&B===2&&M&&!(S?.doors[1].value>.98&&S.doors[1].target))return!1;if(!b){const R=ii(P,B,A?.value||0,M,e,u);if(R)return r(R),!1}if(!S){const R=()=>({target:0,value:0,start:z,from:0}),j=Ln(F,T.map(L=>L.pivot));S={item:P,root:F,specs:T,parts:j,doors:[null,...T.map(R)]},o.set(P.id,S)}if(T[B-1].shift&&M){const R=S.doors[3-B];if(R.target||R.value)return Object.assign(R,{target:0,from:R.value,start:z,force:b}),!0}const C=S.doors[B];if(Object.assign(C,{target:M,from:C.value,start:z,force:b}),P.kind==="WC"&&B===1&&!M){const R=S.doors[2];Object.assign(R,{target:0,from:R.value,start:z,force:b})}return b||n.hinge(!!M,T[B-1].slide||T[B-1].shift?"runner":P.kind),!0}function m(P){if(!o.size)return;let B=!1;for(const[z,b]of o){let F=!1;for(let T=1;T<b.doors.length;T++){const S=b.doors[T];if(S.value===S.target)continue;const A=P-S.start,M=c||S.force?1:ke.smoothstep(A,0,.189+.553*Math.abs(S.from-S.target)),C=ke.lerp(S.from,S.target,M);if(C!==S.value){if(!S.force&&ii(b.item,T,S.value,C,e,u)){S.start=P,S.from=S.value;continue}S.value=C,a.touch(b.parts[T]),si(b.parts[T],b.specs[T-1],C),a.touch(b.parts[T]),F=!0}}F&&(dn(b.root),B=!0),b.doors.slice(1).every(T=>!T.value&&!T.target)&&o.delete(z)}B&&p()}function w(P,B){const{item:z,point:b,region:F}=P,T=_a(z);if(!T)return;let S=Ud(z,b,F);if(!S||!T[S-1])return;const A=o.get(z.id)?.doors;z.kind==="Corner"&&A?.[3-S].target&&(S=3-S);const M=!!A?.[S]?.target,C={text:M?"关上":"打开",subject:T[S-1].name,help:"",run:()=>h(z,S,B)};return T[S-1].slide?(C.text=M?"推回":"拉开",M&&(C.help="对准小件按 X 拿起　 ·　 按住 F 俯身")):T[S-1].shift?C.text=M?"合上":"推开":z.kind==="WC"?(C.text=M?"放下":"掀开",M&&A[1].value>.98&&(C.help="E "+(A[2].target?"放下":"抬起")+"坐圈",C.extra=()=>h(z,2,B))):z.kind==="Fridge"&&M?C.help="对准食物按 X 拿起　 ·　 按住 F 俯身":z.kind==="GlassCabinet"&&M&&(C.help="对准餐具按 X 拿起"),C}function y(){for(const P of o.values())x(P);o.clear(),p()}return{arrange:v,update:m,clear:y,opened:o,request:h,intent:w,available:d,closed:g,drawn:f}}const xn={x:-3.102,z:-1.596},Hd=.616,ec=ke.smoothstep,tc=e=>-1.643*ec(e,.172,1),Pr=e=>-.307*ec(e,0,.207),ac=Symbol("Cast iron hatch");function Vd(e,t,a,n){const r=new Re,o=new Re;r.name="Stove hinge",r.position.set(xn.x,.42,xn.z),o.position.set(.588,.575,.02),t.add(r),r.add(o);const s=new Map;for(const[u,d]of[[r,"StoveHatch"],[o,"StoveLatch"]]){const f=t.getObjectByName(d);f.traverse(g=>{if(!g.isMesh)return;const p=g.material;if(!s.has(p)){const x=p.clone();x.envMap=e.environment,x.envMapIntensity=.42,n(x,!0),s.set(p,x)}g.material=s.get(p)}),u.attach(f)}r.attach(a);const i=a.material.uniforms.toStove.value,l=new Ne().makeTranslation(-.309,0,.356);function c(u){r.rotation.y=tc(u),o.rotation.z=Pr(u),r.updateWorldMatrix(!0,!0),i.copy(r.matrixWorld).invert().premultiply(l)}return c(0),{pivot:r,pose:c}}function nc(e){const t=tc(e),a={...xn,angle:t};function n(o,s,i,l,c,u){const d=Ee(a,o,s);return be(d.x,d.z,i,l,t,c,u,{id:ac})}const r=.064*Math.cos(Pr(e))-.206*Math.sin(Pr(e));return[n(.309,.003,.621,.053,.815,.552),n(.585+r*.5,.058,.065+r,.11,.964,.278)]}function li(e,t,a,n){const r=be(e.x,e.z,e.radius*2,e.radius*2,0,e.y,e.height,{round:!0}),o=n.filter(i=>Math.hypot(i.x-xn.x,i.z-xn.z)<2.861).map(We);for(const i of e.panels)i.id!==ac&&o.push(i);const s=Math.max(1,Math.ceil(Math.abs(a-t)*48));for(let i=0;i<=s;i++){const l=t+(a-t)*i/s;for(const c of nc(l)){if(Qe(r,c,.004))return"退半步，给炉门留点空间";if(o.some(u=>!u.flat&&u.y<c.y+c.h&&u.y+u.h>c.y&&Qe(u,c,.006)))return"先挪开炉门前的东西"}}return""}function Nd({home:e,body:t,solar:a,audio:n},r){const{pose:o,pivot:s}=e.hatch,i=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;let l=0,c=0,u=0,d="",f=!0;function g(h){a.touch(s),o(h),a.touch(s),l=h,t.setPanels("stove",h?nc(h):[])}function p(h,m,w=!1){const y=+h,P=li(t,l,y,e.layout);return P?(w||r(P),!1):(d="",f=w,c===y||(u=m,c=y,h&&!f&&n.latch(!0),i&&x(m)),!0)}function x(h){if(l===c)return;const m=i?1:Math.max(0,h-u)/Hd;if(u=h,!m)return;const w=l+Math.sign(c-l)*Math.min(m,Math.abs(c-l)),y=li(t,l,w,e.layout);if(y){!f&&d!==y&&r(y),d=y;return}d="",g(w),!l&&!f&&n.latch(!1)}function v(){c=u=0,d="",l&&g(0)}return{request:p,update:x,reset:v,reduced:i,get value(){return l},get target(){return c},get blocked(){return d}}}const ci=new de(-2.793,.42,-1.952);function Kd(){const t=new Uint8Array(221184),a=Jt(91327);for(let r=0;r<t.length;r++)t[r]=a()*256;const n=new Bc(t,48,48,48);return n.format=Fc,n.wrapS=n.wrapT=n.wrapR=go,n.magFilter=n.minFilter=Mn,n.needsUpdate=!0,n}const Yd=`
  varying vec3 world;
  void main(){
    world=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }`,ls=`
  uniform float seconds, heat;
  uniform highp sampler3D currents;
  uniform vec3 stoveCentre;
  vec2 noiseAt(vec3 p){return textureLod(currents,(p+.5)/48.,0.).rg;}
  float n3(vec3 p){return noiseAt(p).x;}
`,Xd=ls+`
  varying vec3 world;
  void main(){
    vec3 local=world-stoveCentre;
    float h=(local.y-.449)/.446;
    float x=local.x*3.94,z=(local.z-.118)/.19;
    float t=seconds;
    float speed=3.26*t;
    vec3 q=vec3(x*3.31, h*3.88-speed, z*2.34);
    vec2 bend=noiseAt(vec3(1.83*x,h*3.13-2.52*t,.984*z))-.5;
    vec2 wrinkle=noiseAt(q*2.24+vec3(.613,h,3.182))-.5;
    float height=smoothstep(.02,.84,h);
    q.xz+=(.547+height*1.42)*bend+.39*wrinkle;
    q.x+=.373*height*sin(t*3.23-7.47*h+z);
    vec2 stir=noiseAt(q);
    vec2 fine=noiseAt(2.69*q+vec3(stir.y,1.,stir.x));
    vec2 thin=noiseAt(6.06*q+vec3(fine.x,fine.y,9.86));
    vec2 roll=.538*stir+.221*fine+.108*thin+.133*noiseAt(q*13.);
    float lateral=x+.17*bend.x+.18*height*wrinkle.x;
    float centre=z+.276-.045*heat+.51*bend.y;
    float flare=n3(vec3(lateral*3.5+15.7,.58*t,1.93*t-1.83*h))-.5;
    float crown=h/(.829+.152*heat);
    float pressure=.173+.279*heat+.89*flare;
    float chute=.5+.5*cos(11.86*lateral-2.48*height+3.15*bend.x+.36*z);
    float pockets=1.-smoothstep(.036,.43,chute+.275*height);
    float foot=.42*max(.0,crown-.22);
    float mixture=(roll.x-.5)*2.16+.504+.283*pressure-.43*pockets
        -.373*lateral*lateral-.741*centre*centre-.447*crown-foot;
    float fade=(1.-smoothstep(.75,.997,h))*(1.-smoothstep(.74,.999,abs(x)))
                *smoothstep(.002,.124,h)*(1.-smoothstep(.807,1.208,abs(z)));
    float burns=smoothstep(-.044,.208,mixture);
    float inner=smoothstep(.024,.627,mixture);
    float edge=1.-smoothstep(.042,.198,abs(mixture-.155));
    float gap=smoothstep(.021,.187,abs(roll.y-.431)+.159*inner);
    float amount=burns*(.238+edge*.53+inner*.84)*fade*gap;
    // Keep most of the hot core behind the logs. Narrower fingers of
    // flame rise between them and lick the face of the front piece.
    amount*=1.-.846*smoothstep(.184,.303,local.z)*(1.-.38*height);
    vec3 colour=mix(vec3(.481,.036,.003),vec3(1.366,.311,.037),inner);
    colour=mix(colour,vec3(1.96,.94,.217),inner*inner*(.61+.37*roll.y));
    // Tiny suspended cinders. Time translates a fixed lattice upwards.
    vec3 tracks=vec3(18.*x+.587*sin(h*9.51-t*3.24+z),h*6.17-3.18*t,z*4.65);
    vec2 delta=fract(tracks.xy)-.5;
    float hot=n3(floor(tracks)+13.);
    float streak=(1.-smoothstep(.012,.094,length(delta*vec2(1.,.69))))*
                 smoothstep(.996,.999,hot)*smoothstep(.04,.24,h)*(1.-smoothstep(.76,.99,h));
    float path=min(1.71,length(cameraPosition-world)/max(.018,cameraPosition.z-world.z));
    vec3 emission=colour*amount*path*.473+streak*vec3(3.92,.847,.073)*(.124+.732*heat);
    gl_FragColor=vec4(emission,1.-exp(-1.13*emission.r));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,$d=ls+Vt+`
  uniform mat4 toStove;
  varying vec3 world;
  void main(){
    vec3 local=(toStove*vec4(world,1.)).xyz;
    vec3 n=(vec4(0.,0.,1.,0.)*toStove).xyz;
    vec2 p=vec2(local.x/.254,(local.y-.669)/.225);
    vec3 ray=normalize(world-cameraPosition);
    float cosine=clamp(abs(dot(ray,n)),0.,1.);
    float fresnel=.035+.57*pow(1.-cosine,4.);
    float brim=max(abs(p.x),abs(p.y));
    float smudge=n3(local*36.)*.55+n3(local*115.)*.27+n3(local*315.)*.18;
    float soot=smoothstep(.788,1.08,brim+.138*(smudge-.49));
    vec3 reflection=reflectedRoom(world,reflect(ray,n),1.55+smudge*.746);
    float density=fresnel+.034+.362*soot;
    float fireSide=gl_FrontFacing?0.:abs(dot(n,normalize(world-stoveCentre-vec3(0.,.672,.129))));
    vec3 tint=vec3(.58,.193,.049)*fireSide*(.047+.081*soot)*smudge;
    gl_FragColor=vec4((reflection*fresnel*.834+tint+vec3(.017,.014,.012)*soot)/density,density);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`,Jd=`
  vec2 offsetCell(vec2 p){
    vec3 a=fract(p.xyx*vec3(.1447,.1427,.18381));
    a+=dot(a,a.yzx+28.42);
    return fract((a.xx+a.yz)*a.zy);
  }
  // Irregular boundaries between the curled scales of char. Filter the
  // seam according to the projected width to avoid glitter at a distance.
  float fissure(vec2 p){
    vec2 c=floor(p),q=fract(p);
    float first=6.,second=6.;
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
      vec2 k=vec2(float(i),float(j)),v=k+.147+.706*offsetCell(k+c)-q;
      float d=dot(v,v);
      second=min(second,max(d,first));
      first=min(first,d);
    }
    float dist=sqrt(second)-sqrt(first);
    float w=max(fwidth(dist)*.44,.008);
    return 1.-smoothstep(.011-w,.045+w,dist);
  }
`;function Lr(e,t,a,n){xe(e,t,a,r=>{r.fragmentShader=ls+Jd+n.header+`
`+r.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 emberPoint=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
      ${n.paint}
      #include <opaque_fragment>`)})}function Zd(e,t,a){const n={seconds:{value:2.17},heat:{value:0},stoveCentre:{value:ci},currents:{value:Kd()}};function r(l,c,u,d){const f=t.getObjectByName(l).clone();return f.position.add(ci),f.castShadow=f.receiveShadow=!1,f.material=new Ge({name:l,transparent:!0,depthWrite:!1,blending:u,uniforms:{...n,roomProbe:{value:a}},vertexShader:Yd,fragmentShader:c}),f.renderOrder=d,e.add(f),f}const o=r("Combustion",Xd,Ii,-3);Object.assign(o.material,{blendSrc:dr,blendDst:dr,blendSrcAlpha:Tc,blendDstAlpha:Oi});const s=r("StoveGlass",$d,Ac,-2);s.material.side=Xt,s.material.forceSinglePass=!0,s.material.uniforms.toStove={value:new Ne};function i(l){l.name==="Clinker"&&Lr(l,"clinker",n,{header:"",paint:`
      vec3 p=emberPoint-stoveCentre;
      vec3 r=p*48.;
      float ash=n3(r*3.36);
      float c=fissure(vec2(r.x,r.y-.57*r.z)*1.07+.34*noiseAt(r*3.11));
      float deep=1.-smoothstep(.456,.499,p.y);
      float glow=.431*n3(r*.537+vec3(.0,-seconds*.34,0.))+.31*n3(r)+.214*deep+.107*heat;
      float pore=smoothstep(.4,.69,ash*.42+.58*n3(1.33*r));
      float crack=smoothstep(.311,.69,glow)*(.056+1.297*c)*(.06+1.35*pore);
      outgoingLight=outgoingLight*(.29+.53*ash)+vec3(.117,.076,.046)*smoothstep(.63,.85,ash);
      outgoingLight+=vec3(3.55,.384,.014)*crack+vec3(1.24,.06,.002)*smoothstep(.6,.89,glow)*(.269+.722*pore);
    `}),l.name==="Fireclay"&&Lr(l,"brick",n,{header:"",paint:`
      vec3 p=emberPoint-stoveCentre;
      float soot=1.-smoothstep(.553,.911,p.y);
      float fluctuation=n3(p*7.37-vec3(0.,1.102*seconds,0.));
      outgoingLight*=.48+.36*soot;
      outgoingLight+=vec3(.273,.042,.008)*soot*(.117+fluctuation)*(.336+.249*heat);
    `})}return{flame:o,lining:i,glass:s}}function Qd(e,t,a){const n=new Re,r=e.clone(),o={...t.material.uniforms,elapsed:{value:-1},variation:{value:a}};r.updateMatrixWorld(!0),r.traverse(i=>{if(!i.isMesh)return;i.castShadow=!1;const l=i.material=i.material.clone(),c=l.name==="BirchBark",u=l.name==="Cleft";xe(l,"fireRadius",{},d=>{const f="getPointLightInfo( pointLight, geometryPosition, directLight );",g=Ma.lights_fragment_begin.replace(f,f+`
        {
          vec3 delta=pointLight.position-geometryPosition;
          float d2=dot(delta,delta);
          directLight.color*=min(1.,max(.01,d2)/.1521);
        }
      `);d.fragmentShader=d.fragmentShader.replace("#include <lights_fragment_begin>",g)}),Lr(l,"birch"+l.name,o,{header:"uniform float elapsed, variation; uniform mat4 grainFrame;",paint:`
        vec3 p=(grainFrame*vec4(emberPoint,1.)).xyz;
        vec3 f=p+vec3(8.271,1.157,.931)*variation;
        float chip=n3(f*vec3(311.,106.,102.));
        float paper=n3(f*vec3(167.,26.,30.))*.667+.333*chip;
        ${c?`
          // Patches of pale paper interrupted by thin dark lenticels.
          float mark=n3(f*vec3(648.,49.,42.)+.074*chip);
          float flake=smoothstep(.269,.688,n3(f*vec3(12.,62.,53.))+.114*paper);
          float detail=1.-smoothstep(.002,.006,length(fwidth(p)));
          float scratch=1.-smoothstep(.171,.326,.58*mark+.42*paper);
          outgoingLight=(outgoingLight+vec3(.16,.131,.098)*flake)*
              mix(.131,1.15,smoothstep(.211,.362,paper));
          outgoingLight*=.72+.31*chip-.738*scratch*detail;
        `:u?`
          float fibre=n3(f*vec3(8.,472.,418.));
          float strip=n3(f*vec3(16.,176.,203.));
          float nearWood=1.-smoothstep(.002,.008,length(fwidth(p)));
          float check=1.-smoothstep(.071,.248,.33*strip+.67*fibre);
          outgoingLight*=1.+(.58*(fibre-.5)+.353*(strip-.5)-.42*check)*nearWood;
          outgoingLight+=vec3(.065,.038,.011)*fibre;
        `:`
          outgoingLight*=1.37;
          outgoingLight+=vec3(.033,.016,.007);
        `}
        float a=max(elapsed,0.);
        float deep=smoothstep(-.04,.045,-p.y);
        float textureGrain=n3(f*vec3(37.,263.,218.));
        // The bed chars the bottom and torn ends before the split face.
        float ends=smoothstep(.121,.198,abs(p.x)+.016*paper);
        float hotSeat=.32+.68*smoothstep(.18,2.56,a);
        float rot=.052*min(21.,a)+.583*deep+.187*ends+.54*n3(17.*f)+.11*textureGrain;
        float seated=smoothstep(-.557,.026,elapsed);
        outgoingLight*=mix(1.,.193+.21*paper+.145*textureGrain,seated);
        float carbon=smoothstep(.527,.978,rot)*hotSeat*seated;
        float seams=fissure(vec2(f.x*33.,(f.y-.78*f.z)*71.)+.48*noiseAt(f*154.));
        float cracks=seams*smoothstep(.537,1.034,rot)*smoothstep(.32,4.66,a)*smoothstep(.267,.612,textureGrain*.525+.475*n3(47.*f));
        float air=.276+.437*deep+.625*n3(f*23.-vec3(0.,.618*seconds,.57));
        float bright=(.67+.253*heat)*air+(smoothstep(12.,64.,a)*.44);
        vec3 scale=vec3(.021,.012,.009)*(.12+1.13*paper)+.058*outgoingLight;
        // Pale ash hangs together in long flakes on the upper fibres.
        // A fine isotropic field alone looks like flecks of paint.
        float ashEdge=n3(f*vec3(17.,84.,61.));
        float ashFilm=.31*ashEdge+.38*textureGrain+.152*chip+.159*paper;
        float mineral=smoothstep(.37,.768,ashFilm-.117*deep);
        scale+=vec3(.153,.121,.096)*mineral*smoothstep(9.,66.,a);
        scale*=.597+.739*textureGrain;
        outgoingLight=mix(outgoingLight,scale,carbon);
        outgoingLight+=vec3(1.91,.19,.007)*bright*bright*cracks;
        outgoingLight+=vec3(.132,.014,.002)*carbon*deep*bright;
      `})}),o.grainFrame={value:new Ne},n.add(r);function s(i){o.elapsed.value=i,n.updateWorldMatrix(!0,!1),o.grainFrame.value.copy(n.matrixWorld).invert()}return{holder:n,place:s}}function ar(e,t){const{origin:a,direction:n}=e,r=(t-a.y)/n.y;return{x:a.x+n.x*r,y:t,z:a.z+n.z*r}}function e1(e,t,a){if(t.ceiling){const n=ar(e,2.4);return ko(n.x,n.z)||{...n,angle:0,invalid:"请对准屋内的天花板"}}if(t.window){const n=ar(e,2.61),r=Tt.find(o=>{const s=n.x-o.x,i=n.z-o.z,l=Math.abs(Math.sin(o.angle))>.5;return Math.abs(l?s:i)<.37&&Math.abs(l?i:s)<o.w*.5+.12});return r?Cn(r):{...n,angle:0,invalid:"请把帘杆放在浅色窗框上"}}if(t.wall){const n=a?.y??Ie(1.99-t.h*.5,.546,2.918-t.h),r=ar(e,n+t.h*.5);let o=.441,s;for(const i of is){const l=i.side?r.z:r.x;if(l<i.from||l>i.to)continue;const c=((i.side?r.x:r.z)-i.axis)*(i.side?Math.sin(i.angle):Math.cos(i.angle));c<-.111||c>o||(s=Kl(i,Math.round(l*100)*.01,n,t.d),o=c)}return s||{...r,angle:0,invalid:"请靠着内墙摆放 · 在屋内可调高度"}}}function fi(e,t){return t.kind==="Parcel"&&["JulTree","OutdoorTree"].includes(e.kind)?{...e,w:.521,d:.521}:e}function oc(e,t){return e.kind==="Curtain"||t.kind==="Curtain"?e.kind===t.kind&&Lt(e)===Lt(t):!!e.flat!=!!t.flat||e.y+.006>=t.y+t.h||e.y+e.h-.006<=t.y?!1:Qe(fi(e,t),fi(t,e),.006)}function rc({layout:e,christmas:t}){const a=e.filter(o=>ce[o.kind].category===2);if(!a.length)return e;const n=new Set;if(t){const o=e.filter(s=>ce[s.kind].category!==2).map(s=>({box:We(s),parent:s.parent}));for(const s of a.reverse()){const i=We(s);o.some(l=>s.parent!==l.box.id&&s.id!==l.parent&&oc(i,l.box))?n.add(s.id):o.push({box:i,parent:s.parent})}}else for(const o of a)n.add(o.id);if(!n.size)return e;const r=new Map(e.map(o=>[o.id,o]));return e.filter(o=>{for(let s=o;s;s=s.parent&&r.get(s.parent))if(n.has(s.id))return!1;return!0})}const ho=e=>Zr(e)?e.kind==="Table"?.0021:.0034:0;function Tr(e,t=0){const a=rc(e);if(!t&&!a.some(Zr))return a;const n=new Map(a.map(r=>[r.id,r]));return a.map(r=>{let o=r,s=null;for(;o.parent&&n.has(o.parent);)s=o,o=n.get(o.parent);if(s&&ho(o)){const l=ho(o)+(Yt(o.x,o.z)?0:(ce[o.kind].snow||0)*t);return{...r,y:r.y+l,lift:l}}if(!t||Yt(o.x,o.z))return r;let i=0;return(!ce[o.kind].solid||o.kind==="Sled")&&(i=Xe(o.x,o.z,t)-Xe(o.x,o.z)),s&&s.hook==null&&ce[o.kind].snow&&(i=ce[o.kind].snow*t),i?{...r,y:r.y+i,lift:i}:r})}function ui(e,t){const a=new Set([t]),n=new Map;for(const r of e)n.has(r.parent)||n.set(r.parent,[]),n.get(r.parent).push(r.id);for(const r of a)for(const o of n.get(r)||[])a.add(o);return a}function sc(e,t=0){const a=[...fl,...ul],n=new Map(e.map(r=>[r.id,r]));for(const r of e)for(const[o,s,i,l=0,c=0,u=!1,d=1/0,f]of ce[r.kind].tops||[]){const g=Ee(r,l,c),p=ho(r)+(Yt(r.x,r.z)?0:(ce[r.kind].snow||0)*t),x=(r.lift||0)+p,v=r.y+o+p,h=Math.min(d,Nl(r,n)-v);a.push(be(g.x,g.z,s,i,r.angle,v,.02,{round:u,parent:r.id,kind:r.kind,level:o,lift:x,room:h,bay:f,ride:r.ride,shelf:!!ce[r.kind].shelf}))}return a}function ic(e,t){const a=tt(t,e.x,e.z);return t.round?Math.hypot(a.x,a.z)<t.w/2:Math.abs(a.x)<t.w/2&&Math.abs(a.z)<t.d/2}function t1(e,t,a,n=0,r=null,o=!1,s=null){const{origin:i,direction:l}=e;let c=5.35,u=null;function d(p){return{x:i.x+l.x*p,y:i.y+l.y*p,z:i.z+l.z*p}}if(a)for(const p of sc(t,n)){if(s&&!s(p))continue;const x=dd(e,r,p,c);if(x){u=x.point,c=x.distance;continue}if(Math.abs(l.y)<.002)continue;const v=(p.y-i.y)/l.y;if(v<.193||v>c||l.y>0&&!p.shelf&&!ce[p.kind]?.wall)continue;const h=d(v);if(ic(h,p)){if(p.round&&p.w<.68&&(h.x=p.x,p.round&&(h.z=p.z)),p.kind==="Vanity"||p.kind==="SinkUnit"){const m=tt(p,h.x,h.z);let w=m.x,y=m.z;p.w<.15&&(w=0),p.d<.118&&(y=0),p.w<.25&&r?.w>.123&&(w=0),Object.assign(h,Ee(p,w,y))}p.sill&&(p.angle?h.x=p.x:h.z=p.z),(p.shelf&&(Number.isFinite(p.room)||p.level>1.58)||ce[p.kind]?.wall)&&Object.assign(h,Ee(p,tt(p,h.x,h.z).x,0)),u={...h,y:p.y,surface:p},c=v}}if(l.y<-.021){let p=.193;for(let x=.205;x<c+.042;x+=.043){const v=d(x);if(v.y>Xe(v.x,v.z,n)){p=x;continue}let h=x;for(let m=0;m<8;m++){const w=(p+h)*.5,y=d(w);y.y<Xe(y.x,y.z,n)?h=w:p=w}if(h<c){const m=d(h);u={...m,y:Xe(m.x,m.z,n),surface:null}}break}}const f=!o&&ud(e,t,r,c);if(f)return f;if(u)return u;const g=d(3.32);return{...g,y:Xe(g.x,g.z,n),surface:null,invalid:"请指向近处的平面"}}function Tn(e,t){if(!kf(e,t))return!1;if(et(e.x,e.z)&&et(t.x,t.z)){if(mn(e.x,e.z)!==mn(t.x,t.z)){const n=(4.29-e.x)/(t.x-e.x);if(Math.abs(e.z+(t.z-e.z)*n-.467)>.872)return!1}if(e.z<-.62!=t.z<-.62){const n=(-.62-e.z)/(t.z-e.z),r=e.x+(t.x-e.x)*n;if(r>=4.29&&((e.slider??0)<.84||Math.abs(r-5.836)>.488))return!1}return!0}if(!et(e.x,e.z)&&!et(t.x,t.z))return!0;if(e.door!==void 0&&e.door<.78)return!1;const a=(3.18-e.z)/(t.z-e.z);return a>0&&a<1&&Math.abs(e.x+(t.x-e.x)*a)<.51}function a1(e,t,a,n,r=!1,o=0){const s=ce[e],i=a.surface,l={id:t,kind:e,x:a.x,y:a.y,z:a.z,angle:n,parent:i?.parent||null};if((s.window||s.wall)&&(l.angle=a.angle),i?.hook!=null?(l.hook=i.hook,l.angle=i.angle):!r&&a.snap&&(l.angle=i.angle),!i&&!s.wall&&o&&s.solid&&e!=="Sled"&&(l.y=Xe(a.x,a.z)),!r&&i&&s.drape&&i.kind===s.drape){const c=tt(i,a.x,a.z);e==="Throw"&&i.level===.52&&Object.assign(l,Ee(i,Ie(c.x,-.529,.529),-.147),{angle:i.angle,draped:!0}),e==="Blanket"&&Object.assign(l,Ee(i,0,Ie(c.z,-.391,.391)),{angle:i.angle,draped:!0})}return l}function di(e,t,a,n,r=!1){const o=ce[e.kind],s=We(e);if(t.invalid)return t.invalid;if(r&&!et(s.x,s.z))return"按 Q 回到第一人称布置院子";if(!vr(s)||!r&&!Tn(n,s))return"请靠近要摆放的位置";if(o.window){const c=Lt(s);return c?a.some(u=>u.kind==="Curtain"&&u.id!==e.id&&Lt(u)===c)?"这扇窗已有窗帘 · 按 F 改造":"":"请对准窗框"}if(zn(s.x,s.z)&&s.y+s.h>Ot+3.119)return"物件会碰到粮仓的木梁";if(!o.ceiling&&et(s.x,s.z)&&s.y+s.h>(mn(s.x,s.z)?2.943:3.05))return"这里不够高";const i=t.surface;if(o.ceiling){const c=rl(e,o);if(c)return c}else if(o.wall){const c=Yl(e,o);if(c)return c}else if(e.hook!=null){if(!t.carried&&!Vl(e,a.find(c=>c.id===e.parent)))return"请对准一个挂钩"}else if(i){if(!t.carried&&(!o.small||!Ef(s,i,o.key==="Blanket"?.07:.016)))return"超出了支撑面";if(s.h>i.room+.002)return"这层架子不够高";if(i.kind==="TeaTable"&&i.level<.3&&s.h>.212)return"这一层不够高"}else{const c=o.solid&&o.key!=="Sled"?0:n.winter;for(const u of[-s.w/2,s.w/2])for(const d of[-s.d/2,s.d/2]){const f=Ee(e,u,d);if(!vr(f)||Math.abs(Xe(f.x,f.z,c)-e.y)>.108)return"地面不够平整";if(Ia(e.x,e.z)!==Ia(f.x,f.z)&&!et(e.x,e.z))return"请避开台阶边缘"}}if(!o.wall&&!o.window&&s.y<1.291&&s.y+s.h>1.235){let c=o.foot&&o.round?{...s,w:o.foot,d:o.foot}:s;if(e.kind==="SinkUnit"&&(c={...s,...Ee(s,0,-.208),w:.262,d:.079}),e.kind==="Range"&&(c={...s,...Ee(s,0,-.02),w:.54,d:.512}),qf.some(u=>Qe(c,u,.003)))return"碰到窗台了"}if(!o.flat&&!o.wall&&!o.ceiling&&dl(s))return"给门口留一条路";if(o.solid&&Qe(s,be(n.x,n.z,n.radius*2,n.radius*2,0,n.y,n.height,{round:!0}),.035))return"离自己太近了";for(const c of n.statics)if(!(i?.sill&&cl.includes(c))&&!(s.y+.002>=c.y+c.h||s.y+s.h<c.y)&&Qe(s,c,.012))return"和建筑或树木重叠了";for(const c of n.panels||[])if(!(e.id===c.id||e.parent===c.id||t.carried)&&s.y+s.h>c.y&&s.y<c.y+c.h&&Qe(s,c,.004))return"请给打开的门留出位置";const l=new Set;for(let c=e.parent;c&&!l.has(c);c=a.find(u=>u.id===c)?.parent)l.add(c);for(const c of a)if(!(c.id===e.id||l.has(c.id))&&oc(s,We(c)))return"碰到了"+Je(c);return""}function pi(e,t){const a=e[0],n=t.angle-a.angle;return e.map(r=>{if(r.id===a.id)return t;const{x:o,z:s}=Ee({x:t.x,z:t.z,angle:n},r.x-a.x,r.z-a.z);return{...r,x:o,z:s,y:t.y+(r.y-a.y),angle:r.angle+n}})}const n1=()=>globalThis.crypto?.randomUUID?.()||"m"+Date.now().toString(36)+Math.random().toString(36).slice(2,9);function o1({scene:e,home:t,body:a,camera:n,state:r,notify:o,apply:s,ui:i,changed:l,studio:c,preview:u,previewRoom:d,plan:f,turn:g}){const p=new Vi;p.far=5.35;const x=new dt,v=[],h=[];let m,w="Chair",y=0,P=!1,B=!1,z=null,b=null,F=0,T=!1,S=null,A=null;const M=()=>f.active&&!f.placing&&!T&&!z,C=()=>{f.ray(p.ray);const X=p.ray;S&&(X.origin.x+=S.x,X.origin.z+=S.z)};let R=null,j=null,L="",k=null,O=null;const E=new Set,N=new Set,Y=new Map;function V(){return Object.values(ce).filter(X=>X.category===F)}function _(){if(b){e.remove(b);for(const X of Y.keys())X.dispose();b=null,Y.clear(),O=null}}function q(){return{kind:w,style:m}}function K(X=zt(z?.[0]||q())){_(),b=new Re,b.userData.visual=X;const fe=z?.[0];for(const we of z||[q()]){if(z&&!N.has(we.id))continue;const Ce=t.instance(we,we===fe||!fe?X:zt(we),!0);if(fe){const Be=Ee({x:0,z:0,angle:-fe.angle},we.x-fe.x,we.z-fe.z);Ce.position.set(Be.x,we.y-fe.y+(we===fe?0:ho(fe)),Be.z),Ce.rotation.y=we.angle-fe.angle}b.add(Ce)}b.traverse(we=>{if(!we.isMesh)return;const Ce=we.material;Ce.transparent=!0,Ce.depthWrite=!1,Ce.opacity=.55,Ce.side=Hi,Y.set(Ce,{diffuse:Ce.color.clone(),emissive:Ce.emissive.clone()}),we.material=Ce,we.castShadow=we.receiveShadow=!1,we.renderOrder=50}),e.add(b)}function I(X){T=X,i.brush(X),f.active&&f.tool(X||!!z),b&&X&&(b.visible=!1)}function U(){c.editing&&c.finish(!1),I(!1);for(const X of t.roots.values())X.visible=!0;z&&l(),z=null,E.clear(),N.clear(),S=null,A&&({current:w,chosenStyle:m,angle:y,manual:P,category:F}=A,A=null),f.active&&f.tool(),_()}function ae(X,fe=!0,we,Ce=0){const Be=ce[X];z||!Be||Be.category===2&&!r.christmas||(U(),m=gn({kind:X,style:we}).style,w=X,F=Be.category,y=Ce,P=!1,f.active&&f.tool(!0,Be.ceiling),B&&K(),fe&&ne())}function ne(){i.inventory(V(),w,F,z!==null,m),i.history(v.length,h.length)}function Z(){if(z||!Q())return;if(!k){o("指向想再摆一件的物品");return}const{kind:X,style:fe,angle:we}=k;ae(X,!0,fe,we),o("选好了同款 · "+Je({kind:X,style:fe})),Q()}function $(X){if(!z){if(X===2&&!r.christmas){o("开启圣诞后，可以摆放节日物件");return}Object.values(ce).some(fe=>fe.category===X)&&(F=X,ae(V()[0].key))}}function re(X){if(z){o("先放下手里的物件，或按 B 取消");return}const fe=V();ae(fe[(fe.findIndex(we=>we.key===w)+X+fe.length)%fe.length].key)}function Q(){if(!B&&!A||!b||c.editing)return;n.updateMatrixWorld(),p.setFromCamera(x,n),f.active&&C();const X=Tr(r,a.winter).filter(Ke=>!E.has(Ke.id)),fe=a.drawn?.(X)??X,we=z?[]:p.intersectObjects(f.active?t.items.children.filter(f.shown):t.items.children,!0);k=null;for(const Ke of we){if(Ke.object.userData.fx||!Ke.object.isMesh||Ke.object.material.name==="CaseGlass")continue;let Ue=Ke.object;for(;Ue&&!Ue.userData.id;)Ue=Ue.parent;if(Ue?.visible&&!Ue.userData.stowed&&!E.has(Ue.userData.id)&&(f.active||Tn(a,Ke.point))&&(k=r.layout.find(Ye=>Ye.id===Ue.userData.id),k))break}if(M()||T)return b.visible=!1,i.aim("",k?Je(k):null,!!qt[k?.kind],T,M()),{pointed:k?.id};R=f.active&&e1(p.ray,ce[w],z?.[0])||(ce[w].ceiling?Tf(p.ray):ce[w].window?tl(p.ray):ce[w].wall?pd(p.ray,ce[w]):t1(p.ray,fe,ce[w].small,a.winter,ce[w],P,a.accessible)),j=a1(w,z?.[0].id||"pending",R,y,P,a.winter);const Be=z?z[0].style:m;Be&&(j.style=Be),z?.[0].drawn!==void 0&&(j.drawn=z[0].drawn);const at=zt(j);b.userData.visual!==at&&K(at),L=di(j,R,fe,a,f.active),A&&a.closed?.(R?.surface,j)&&(L="先打开这边的柜门");const st=A&&n.position.distanceToSquared(j)>2.87**2;if(st&&(L="请靠近要放的位置"),z?.length>1&&!L){const Ke=pi(z,j),Ue=sc(Ke);for(const Ye of Ke.slice(1)){if(!N.has(Ye.id))continue;const yt=Ue.find(Bt=>Bt.parent===Ye.parent&&Math.abs(Bt.y-Ye.y)<.007&&ic(Ye,Bt));if(L=di(Ye,{surface:yt,carried:!0},fe,a,f.active),L)break}}if(b.position.set(j.x,j.y,j.z),b.rotation.y=j.angle,ce[w].window&&(b.scale.x=(Lt(j)?.w||1.39)/1.39),b.visible=!T&&!R.invalid&&!st&&(!!A||i.overWorld()),O!==!!L){for(const[Ke,Ue]of Y)L?(Ke.color.setHex(11746865),Ke.emissive.setRGB(.54,.028,.012)):(Ke.color.copy(Ue.diffuse),Ke.emissive.copy(Ue.emissive).multiplyScalar(.21).addScalar(.075));O=!!L}return A||i.aim(L,k&&!z?Je(k):null,!z&&!!qt[k?.kind],T),{candidate:j,problem:L,pointed:k?.id,preview:b.visible}}function ve(X,fe){x.set(X/innerWidth*2-1,1-fe/innerHeight*2)}const De=()=>({layout:r.layout,rooms:r.rooms});function me(X,fe=r.rooms,we=!0){h.length=0,v.push(De()),v.length>18&&v.shift(),r.layout=X,r.rooms=fe,U(),s(we),B&&(K(),ne())}function D(X=a,fe=()=>{}){if(!(!B||c.editing)){if(z)return o("先放下手里的物件，或按 E 放回原位");I(!1),_(),c.decorate(fd(X),d,we=>{d(null),me(r.layout,we),fe(),o("已保存搭配 · ⌘ Z 撤销")},()=>{d(null),B&&K(),fe()})}}function J(X=!1){if(!B||z||c.editing)return;if(!X){I(!T),Q();return}if(Q(),!k||!qt[k.kind]){k&&o("这件物品保留原有的样子"),I(!0);return}I(!1);const fe=k,we=Nl(fe,new Map(r.layout.map(at=>[at.id,at])));_();const Ce=f.active,Be=()=>Ce?g.close():u(null);c.open(fe,!Ce&&x.x>0?"left":"right",Ce?at=>g.show(at):u,at=>{Be(),me(r.layout.map(st=>st.id===at.id?at:st)),o("已保存改造 · ⌘ Z 撤销")},()=>{Be(),B&&K()},at=>fe.y+We({...fe,style:{form:at}}).h<=we+.002),Ce&&g.open(fe,!0)}function ie(){if(T){J(!0);return}if(M())return ee(!0);if(!Q())return;if(L)return o(L),!1;if(!z&&r.layout.length>=zr)return o("物品太多了，请先收起一些"),!1;const X={...j,y:ce[w].ceiling||ce[w].window||ce[w].wall?j.y:R.surface?j.y-(R.surface.lift||0):Xe(j.x,j.z)},fe=R.surface?.ride;fe&&(X.x-=fe.x,X.z-=fe.z);const we=z?pi(z,X):[{...X,id:n1()}];return me([...r.layout.filter(Ce=>!E.has(Ce.id)),...we]),o("已放好 · "+Je(X)),!0}function ee(X=!1){if(Q()){if(z){U(),K(),ne(),o("物件已回到原位");return}if(!k){X||o("请指向已经摆好的物件");return}if(I(!1),f.active){const fe=ce[k.kind];if(f.tool(!0,fe.ceiling),X&&!fe.small&&!fe.window&&!fe.wall&&!fe.ceiling){const{origin:we,direction:Ce}=p.ray,Be=(k.y-we.y)/Ce.y;S={x:k.x-we.x-Be*Ce.x,z:k.z-we.z-Be*Ce.z}}}return ge(X)}}function le(X){return B||z||!ce[X.kind]?.small||!t.roots.get(X.id)?.visible?!1:(A={current:w,chosenStyle:m,angle:y,manual:P,category:F},x.set(0,0),k=X,ge(!0))}function ge(X){const fe=ui(r.layout,k.id),we=[k,...r.layout.filter(Ce=>fe.has(Ce.id)&&Ce.id!==k.id)];for(const Ce of fe){E.add(Ce);const Be=t.roots.get(Ce);Be?.visible&&(N.add(Ce),Be.visible=!1)}return z=we,l(),m=k.style,w=k.kind,F=ce[w].category,y=k.angle,P=!1,K(),A||ne(),X||o("已拿起"+Je(k)+(N.size>1?"和上面的物件":"")),!0}function Le(){if(!Q())return;const X=z?.[0]||k;if(!X){o("请指向想收起的物件");return}const fe=ui(r.layout,X.id);me(r.layout.filter(we=>!fe.has(we.id))),o("已收起"+Je(X)+" · ⌘ Z 撤销")}function Me(X=!1){const fe=X?h:v,we=X?v:h;if(!fe.length)return o(X?"没有可重做的步骤":"没有可撤销的步骤");U(),we.push(De()),Object.assign(r,fe.pop()),s(),B&&(K(),ne()),o(X?"已重做":"已撤销上一步")}function je(X){U(),B=X,X&&(!r.christmas&&F===2&&(w="Chair",F=0,m=void 0),x.set(0,0),K(),ne())}function lt(X){if(!b?.visible)return X();const fe=b;fe.visible=!1;try{return X()}finally{fe.visible=!0}}function pt(X){b&&(b.visible=!M()&&!T&&!X&&(!!A||i.overWorld())&&!R?.invalid)}function ht(X){z||me(r.layout.map(fe=>fe.id===X.id?X:fe),r.rooms,X.kind!=="Curtain")}return{grab:le,withoutPreview:lt,changeItem:ht,get held(){return A?z?.[0]:null},repeat:Z,paint:J,renovate:D,get hand(){return M()},get picking(){return T},conceal:pt,choose:ae,tab:$,step:re,take:ee,put:ie,remove:Le,undo:Me,enable:je,aim:Q,pointer:ve,cancel:U,clearHistory:()=>{v.length=0,h.length=0,m=void 0,i.history(0,0)},rotate:(X=!1)=>{if(!(M()&&!ee())){if(ce[w].wall)return o("挂件会自动贴合墙面");if(ce[w].window)return o("帘杆自动贴合窗框");P=!0,y=((j?.angle??y)+Math.PI/(X?2:12))%(Math.PI*2),Q()}},get current(){return w},get category(){return F},get carrying(){return!!z}}}const hi=4,r1=new ft(new de(-3.176,.58,-2.227),new de(-2.414,1.518,-1.486)),s1=oa(wt).invert(),i1=new ft(new de(-1.22,.29,-.45),new de(1.22,1.414,.557)),Br=[2,4,1,3],l1=Br.map(()=>[0,0,0]),Ht=ke.smoothstep,Fr=[{x:-.014,z:.212,yaw:.082,roll:.149,tilt:.027,r:1},{x:.021,z:.083,yaw:-.163,roll:.381,tilt:-.046,r:.953},{x:.008,z:.151,yaw:.226,roll:-.209,tilt:-.018,r:1.06},{x:-.027,z:.164,yaw:-.423,roll:.537,tilt:.078,r:.911}];function c1(e,t,a){const n=Fr[e.slot];e.amount=1-.99*Ht(t,8,94),e.y=.469+.043*e.amount;for(const r of a){if(r===e)break;const o=Fr[r.slot],s=Math.max(0,Math.abs(n.z-o.z)-.152*Math.abs(n.yaw-o.yaw)),i=e.amount+r.amount,l=s/(.053*i);if(l>=1)continue;const c=.042*i*Math.sqrt(1-l*l),u=Math.max(e.y,r.y+c);e.y+=(u-e.y)*Ht(r.amount,.01,.137)*(1-Ht(l,.86,1))}}function f1({home:e,scene:t,body:a,audio:n,renderer:r,smoke:o,camera:s,jul:i,solar:l},c){const u=new de,d=new Dc,f=[],g=[];let p=null;const x=Nd({home:e,body:a,solar:l,audio:n},c);let v=!1,h=1/0,m=0;const w=q=>Qd(e.templates.get("Billet"),e.flame,q),y=new Re,P=e.flame.material.uniforms.stoveCentre.value;y.position.copy(P),y.visible=!1,t.add(y);const B=Br.map((q,K)=>{const I=w(.57+K*.913);return y.add(I.holder),I}),z=w(.22),b=z.holder;b.position.set(.023,.484,-.008).add(P),b.rotation.set(.607,.089,.041,"YXZ"),b.scale.set(.861,.643,.603),t.add(b),z.place(62);const F=w(1.258),T=F.holder;T.visible=!1,t.add(T);const S=new ct().setFromEuler(new _r(.438,.388,-.396,"YXZ"));function A(q){T.visible=q&&!!p,T.visible&&M()}function M(){const K=.405*Math.tan(s.fov*Math.PI/360),I=a.bob*Math.cos(a.step);T.position.set(K*s.aspect*.741-.012+.008*I,-.777*K+.0045*I,-.405),T.position.applyQuaternion(s.quaternion).add(s.position),T.quaternion.copy(s.quaternion).multiply(S),T.scale.setScalar(K*4.06),F.place(-1)}function C(q,K){return p?.id===q&&p.slot===K||f.some(I=>I.id===q&&I.slot===K)}function R(q){return Br.find(K=>!C(q,K))}function j(q,K){const I=e.roots.get(q.id);if(!I||I.name!=="Woodpile")return;const U=Ln(I,l1),ae=U[q.slot];ae.visible!==K&&(ae.visible=K,r.shadowMap.needsUpdate=!0);let ne=0;for(let Z=1;Z<=4;Z++)U[Z].visible||(ne|=1<<Z-1);i.settlePile(q.id,ne)}function L(q){if(p)return;const K=q?R(q):null;if(q&&!K){c("柴架空了，屋外的柴棚里还有");return}p={id:q,slot:K},q&&j(p,!1),n.wood(!1)}function k(){v&&(v=!1,h=0),p&&(p.id&&j(p,!0),p=null)}function O(q,K=!1){if(!(v||!p)){if(g.length>=hi){c("炉膛已经满了，等木柴烧一会儿吧");return}if(a.z<-1.133||a.x<-3.126){c("站到炉门前，从把手一侧添柴");return}x.request(!0,q,K)&&(v={silent:K},h=1/0)}}function E(q){if(!v||x.value<1)return;const{silent:K}=v;if(v=!1,a.z<-1.165||a.x<-3.126||s.position.distanceTo(P)>3.28){c("木柴还在手里，靠近炉门再试"),h=q;return}M();const I=x.reduced?null:{position:T.position.clone().sub(P),orientation:T.quaternion.clone(),size:T.scale.clone(),middle:new de(.032,.667,.669)},U=q+(I?.567:0);N(U,K,I),h=U+(I?.177:0)}function N(q,K=!1,I=null){if(!p)return;if(g.length>=hi){c("炉膛已经满了，等木柴烧一会儿吧");return}p.id&&f.push({...p,until:q+94});const U=B.findIndex((ae,ne)=>!g.some(Z=>Z.slot===ne));g.push({slot:U,start:q,y:0,amount:1,flight:I,sounded:K}),p=null}function Y(q){x.update(q),E(q),q>=h&&(h=1/0,x.request(!1,q));for(let I=f.length-1;I>=0;I--){const U=f[I];U.until<=q?(j(U,!0),f.splice(I,1)):j(U,!1)}for(p?.id&&j(p,!1);g.length&&q-g[0].start>=94;)g.shift();let K=0;y.visible=!!g.length;for(const I of B)I.holder.visible=!1;for(const I of g){const U=q-I.start;!I.sounded&&U>=.233&&(n.wood(!0),c("添了一块桦木"),I.sounded=!0),K+=Ht(U,0,.805)*(1-Ht(U,5.72,94));const ae=B[I.slot],ne=ae.holder;ne.visible=!0,c1(I,U,g);const{x:Z,z:$,yaw:re,roll:Q,tilt:ve,r:De}=Fr[I.slot],me=(1-Ht(U,.012,.323))*Math.min(1,(.797-I.y)/.073),D=U>.323&&U<.556?.008*Math.sin((U-.323)*Math.PI/.233):0;ne.position.set(Z,I.y+.073*me+D,$+me*.012),ne.rotation.set(Q-.212*me,re+.036*me,ve+.102*me,"YXZ");const J=I.amount;ne.scale.set(De*(1-.54*Ht(U,61,94)),J,J);const ie=I.flight;if(ie&&U<0){const ee=1-Ht(U,-.567,-.293),le=1-Ht(U,-.311,0);ne.position.lerp(ie.middle,le).lerp(ie.position,ee),ne.quaternion.slerp(ie.orientation,ee),ne.scale.lerp(ie.size,ee)}else ie&&(I.flight=null);ae.place(U)}m=1.32*(1-Math.exp(-K*1.139)),e.heat.value=m,o.material.uniforms.fireHeat.value=m}function V(q,K,I){const U=ne=>ne<q.far&&ne<(K?.distance??1/0)&&Tn(a,u);let ae=q.ray.intersectBox(r1,u)&&U(u.distanceTo(q.ray.origin));if(!ae&&x.value&&q.ray.origin.distanceToSquared(P)<14.45){const ne=q.intersectObject(e.hatch.pivot,!0)[0];ne&&(u.copy(ne.point),ae=U(ne.distance))}if(v)return{text:"开炉门",subject:"铸铁炉",help:(x.blocked||"准备添柴")+"　 ·　 E 放回",disabled:!0};if(p)return ae?{text:"添柴",subject:"铸铁炉",run:()=>O(I),help:"E 把木柴放回去"}:{text:"手中",subject:"桦木柴",help:"对准屋内的柴炉　 ·　 E 放回",disabled:!0};if(ae)return Number.isFinite(h)?{text:"添柴中",subject:"铸铁炉",disabled:!0}:{text:x.target?"合上炉门":"打开炉门",subject:"铸铁炉",run:()=>x.request(!x.target,I),help:x.blocked||(m>.52?"炉火正旺":"对准柴架按 X 取柴")};if(K?.item.kind==="Woodpile"){const ne=K.item.id;return R(ne)?{text:"取柴",subject:"桦木柴架",run:()=>L(ne)}:{text:"取柴",subject:"柴架已空",disabled:!0,help:"屋外的柴棚里还有"}}if(d.copy(q.ray).applyMatrix4(s1),d.origin.z>.521&&d.intersectBox(i1,u)){const ne=u.distanceTo(d.origin);if(q.ray.at(ne,u),U(ne))return{text:"取柴",subject:"柴棚",run:()=>L(null)}}return null}function _(){k(),h=1/0,x.reset();for(const q of f)j(q,!0);f.length=g.length=0,Y(0)}return{door:x,stoke:O,intent:V,cancel:k,clear:_,showHand:A,update:Y,take:L,feed:N,fuel:y,get holding(){return!!p},get heat(){return m}}}const nr=new WeakMap,Dt=145,Vn=72,Nn=72,Ba=e=>Math.min(Dt-1,Math.max(0,e));function mi(e,t="flat"){nr.has(e)||nr.set(e,new Map);const a=nr.get(e);if(a.has(t))return a.get(t);const n=new Float32Array(Dt*Dt);e.updateMatrixWorld(!0),e.traverse(o=>{if(!o.isMesh||!["Coverlet","Eider","Wool"].includes(o.material.name))return;const s=o.geometry.attributes.position,i=o.geometry.index,l=o.geometry.morphAttributes.position?.[o.morphTargetDictionary?.[t]],c=[],u=new de;for(let d=0;d<s.count;d++){const f=new de().fromBufferAttribute(s,d);l&&f.add(u.fromBufferAttribute(l,d)),f.applyMatrix4(o.matrixWorld),f.x=f.x*Vn+Nn,f.z=f.z*Vn+Nn,c.push(f)}for(let d=0;d<i.count;d+=3){const f=c[i.getX(d)],g=c[i.getX(d+1)],p=c[i.getX(d+2)],x=g.x-f.x,v=g.z-f.z,h=p.x-f.x,m=p.z-f.z,w=x*m-h*v;if(Math.abs(w)<1e-6)continue;const y=Ba(Math.ceil(Math.min(f.x,g.x,p.x))),P=Ba(Math.floor(Math.max(f.x,g.x,p.x))),B=Ba(Math.ceil(Math.min(f.z,g.z,p.z))),z=Ba(Math.floor(Math.max(f.z,g.z,p.z)));for(let b=B;b<=z;b++)for(let F=y;F<=P;F++){const T=((F-f.x)*m-(b-f.z)*h)/w,S=((b-f.z)*x-(F-f.x)*v)/w;if(T<-1e-4||S<-1e-4||T+S>1.0001)continue;const A=f.y+(g.y-f.y)*T+(p.y-f.y)*S;n[b*Dt+F]=Math.max(n[b*Dt+F],A)}}});function r(o,s){const i=Ba(o*Vn+Nn),l=Ba(s*Vn+Nn),c=Math.min(Math.floor(i),Dt-2),u=Math.min(Math.floor(l),Dt-2),d=u*Dt+c,f=ke.lerp(n[d],n[d+1],i-c),g=ke.lerp(n[d+Dt],n[d+Dt+1],i-c);return ke.lerp(f,g,l-u)}return a.set(t,r),r}const Zn=new WeakMap;function u1(e){e.userData.fitted&&e.children[0].traverse(t=>{Zn.has(t)&&t.geometry.dispose()})}function d1(e,t,a){const n=new Map(e.filter(o=>o.kind==="Bed").map(o=>[o.id,o]));if(!n.size)return;const r=new de;for(const o of e){const s=n.get(o.parent);if(!s)continue;const i=t.get(o.id),l=zt(s),c=mi(a.get(l)),u=tt(We(s),o.x,o.z);if(o.kind!=="Blanket"||!o.draped){if(["Bear","Pillow","Goose","Cat"].includes(o.kind)){const p=c(u.x,u.z),x=o.angle-s.angle,v=c(u.x+Math.sin(x)*.082,u.z+Math.cos(x)*.082);i.position.y+=ke.clamp(.56*p+.44*v-.659,-.029,.124),i.updateMatrixWorld()}continue}const d=[l,u.x.toFixed(4),u.z.toFixed(4),(o.angle-s.angle).toFixed(5),o.y-s.y].join("/");if(i.userData.fitted===d)continue;i.userData.fitted=d;const g=t.get(o.parent).matrixWorld.clone().invert();i.children[0].traverse(p=>{if(!p.isMesh)return;if(!Zn.has(p)){const y=p.geometry;Zn.set(p,y.attributes.position),p.geometry=y.clone(),p.geometry.setAttribute("position",new Nt(new Float32Array(3*y.attributes.position.count),3)),p.geometry.deleteAttribute("normal")}const x=Zn.get(p),v=new Ne().multiplyMatrices(g,p.matrixWorld),h=v.clone().invert(),{position:m}=p.geometry.attributes,w=["RestLeft","RestRight"].map(y=>{const P=p.morphTargetDictionary?.[y];if(P===void 0)return null;const B=new Nt(new Float32Array(3*x.count),3);return p.geometry.morphAttributes.position[P]=B,{attr:B,top:mi(a.get(l),y)}}).filter(Boolean);for(let y=0;y<x.count;y++){r.fromBufferAttribute(x,y).applyMatrix4(v);const{x:P,z:B}=r,z=1-ke.smoothstep(Math.abs(P),.648,.766);if(z>0){const b=Math.max(c(P,B),c(P-.012,B)-.002,c(P+.012,B)-.002,c(P,B-.014)-.002,c(P,B+.014)-.002);r.y+=z*ke.clamp(b-.65,-.032,.146);for(const{attr:F,top:T}of w){const S=z*Math.max(0,T(P,B)-c(P,B));F.setXYZ(y,S*h.elements[4],S*h.elements[5],S*h.elements[6])}}r.applyMatrix4(h),m.setXYZ(y,r.x,r.y,r.z)}m.needsUpdate=!0,p.geometry.computeVertexNormals(),p.geometry.computeBoundingBox(),p.geometry.computeBoundingSphere()})}}function p1(e,t,a){let n=null,r=-1,o=[],s=-1;function i(l,c=!0){for(const[u,d]of o)u.morphTargetInfluences[d]=l,c&&a.touch(u)}return l=>{const c=t.rest?.seat.kind==="Bed"?t.rest:null;if(!c&&!n)return;if(n!==c||r!==e.revision){if(i(0),o=[],s=-1,n=c,r=e.revision,!c)return;const f=c.seat.side<0?"RestLeft":"RestRight";for(const g of e.layout)g.id!==c.seat.id&&!(g.parent===c.seat.id&&g.kind==="Blanket"&&g.draped)||e.roots.get(g.id)?.traverse(p=>{const x=p.morphTargetDictionary?.[f];x!==void 0&&o.push([p,x])})}const u=ke.smoothstep(c.blend,.127,.996),d=u*(.987+.013*Math.sin(l*1.35));d!==s&&(i(d,s===-1||c.moving||u<.985),s=d)}}const cs=e=>e==="CafeCurtain",So=e=>e.drawn??cs(e.style?.form);function lc(e,t,a=0){e.traverse(n=>{const r=n.morphTargetInfluences;r?.length&&(r[0]=t),r?.length>1&&(r[1]=a)})}const or=new Map;function cc(e){e.traverse(t=>{if(!t.isMesh||!t.castShadow||!t.morphTargetInfluences?.length)return;const a=t.morphTargetInfluences.length+":"+!!t.material.map;or.has(a)||or.set(a,new Rc({depthPacking:_c})),t.customDepthMaterial=or.get(a)})}function h1(e,t){cc(e);const a=So(t);lc(e,+(a!==cs(t.style?.form)))}function gi(e,t,a){const n=tl(e.ray);if(n.invalid)return;const r=e.ray.origin,o=e.ray.direction,s=Math.sin(n.angle),i=Math.cos(n.angle);if(!(((n.x-r.x)*s+(n.z-r.z)*i)/(o.x*s+o.z*i)>e.far||!Tn(a,n)))return t.find(c=>c.kind==="Curtain"&&Math.hypot(c.x-n.x,c.z-n.z)<.01)}function vi(e,t,a){const n=So(e),r=e.style?.form==="Roman",o=r?"罗马帘":{CafeCurtain:"半帘",LooseLinen:"对开帘"}[e.style?.form]||"束带窗帘";return{text:r?n?"升起":"降下":n?"拉开":"拉上",subject:o,run:()=>{t.changeItem({...e,drawn:!n}),a.cloth(r)}}}function m1(e,t){const a=Math.cos(e.angle),n=Math.sin(e.angle);let r=0,o=0;for(const s of t){if(s===e||Math.abs(s.y-e.y)>.019||s.kind==="Curtain")continue;const i=s.x-e.x,l=s.z-e.z,c=Math.abs(i*a-l*n),u=i*n+l*a;if(c>.769||Math.abs(u)>.226)continue;const d=We(s),f=Math.abs(Math.cos(d.angle-e.angle)),g=Math.abs(Math.sin(d.angle-e.angle)),p=d.round?d.w/2:(d.w*g+d.d*f)/2,x=(d.round?d.w:d.w*f+d.d*g)/2,v=ke.clamp((u+p-.041)/.239,0,1);r=Math.max(r,v),c+x>.243&&(o=Math.max(o,v))}return{wide:r,edges:o}}function g1(){const e=new WeakMap,t=new de(1,1,1),a=[],n=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function r(s,i){a.length=0;for(const l of s){if(l.kind!=="Curtain")continue;const c=i.get(l.id),u=c.userData.visual,d=l.x<4.32?"x":l.z<-.62?"z":"y",f=+So(l);let g=e.get(c);g||(g={root:c,from:f,to:f,value:f,stamp:f,visual:u,area:d,start:0},e.set(c,g)),g.area=d,Object.assign(g,m1(l,s)),g.to!==f&&(g.from=g.value,g.to=f,g.start=null),a.push(g)}}function o(s,i,l=!1,c=0,u){t.set(1,1,1);for(const d of a){d.start===null&&(d.start=s);const f=d.visual==="Roman",g=cs(d.visual),p=Math.max(.23,Math.abs(d.from-d.to)*(f?1.117:g?.667:.936)),x=n||l?1:ke.smoothstep(s-d.start,0,p),v=ke.lerp(d.from,d.to,x),h=g?0:Math.max(d.edges,d.wide*ke.smoothstep(v,0,.35),c*.461*(f?v:1));if(v!==d.value||h!==d.lift){const m=v!==d.value;d.value=v,d.lift=h,lc(d.root,g?1-v:v,h),m&&(x===1||Math.abs(v-d.stamp)>.087)&&(d.stamp=v,u?.(d.root.children[0]))}if(d.root.visible){const m=(g?.39:1)*(1-.927*i)*v;t[d.area]-=m*{x:.063,y:.155,z:.279}[d.area]}}}return{dimmers:t,arrange:r,advance:o,panels:a}}const fc={Chair:{eye:.778,z:.043,pitch:-.247},Wing:{eye:.731,z:.096,pitch:-.119},Sofa:{eye:.716,z:.128,pitch:-.157,space:.394},Stool:{eye:.789,z:0,pitch:-.17},Bench:{eye:.77,z:.029,pitch:-.041,space:.342},WindowSeat:{eye:.762,z:.024,pitch:-.092,space:.357},Deckchair:{eye:.678,z:-.19,pitch:.047}},bi=e=>e==="Bed"||Object.hasOwn(fc,e),v1=e=>Math.atan2(Math.sin(e),Math.cos(e)),tn=(e,t,a)=>e+(t-e)*a,Kn=e=>e*e*(3-2*e);function uc(e){if(!(e.kind!=="Stool"||e.parent||Math.abs(e.y-.42)>.015))for(const t of Tt){const a=Math.cos(t.angle),n=Math.sin(t.angle),r=(e.x-t.x)*a-(e.z-t.z)*n,o=(e.x-t.x)*n+(e.z-t.z)*a;if(Math.abs(r)>t.w*.414||o<.392||o>1.34)continue;const s=r-Ie(r*.46,-.207,.207),i=Ee(t,s,o-.018);return{w:t,x:r,z:o,eye:i,facing:t.angle+Math.atan2(s+Ie(r*.412,-.176,.176),o+.165)}}}function wi(e,t,a=!1){let n;for(const r of t){const o=uc(r);if(!o)continue;const{w:s,x:i,z:l,facing:c}=o;if(!(a&&t.some(u=>u.kind==="Curtain"&&Lt(u)===s&&So(u))))for(const[u,d]of[[.23,.77],[0,.65],[-.29,.633],[.57,.38],[-.57,.38]]){const f=Ee(s,i+(i>0?-u:u),l+d),g=Object.assign(Object.create(e),f,{rest:null,yaw:c,pitch:0});if(g.move(0,0),Math.hypot(g.x-f.x,g.z-f.z,g.y-.42)>.045)continue;const p=Ar(g,t,r,r);if(!p||p.problem)continue;const x=(s.name==="view"?0:3)+l+Math.abs(i)*.18;(!n||x<n.rank)&&(n={seat:p,stand:{x:g.x,z:g.z,y:g.y,visualY:g.y,yaw:c,pitch:0},rank:x});break}}return n}function b1(e,t,a,n){if(e.rest||Math.abs(e.y-a.y)>.393||Math.hypot(e.x-a.x,e.z-a.z)>2.78)return null;const r=We(a),o=tt(r,n.x,n.z).x<0?-1:1;let s;for(const i of[o,-o]){const l=i*.326,c=t.find(f=>{if(f.parent!==a.id||f.draped||f.kind==="Pillow")return!1;const g=We(f),p=tt(r,g.x,g.z),x=.5*(Math.abs(Math.cos(g.angle-r.angle))*g.w+Math.abs(Math.sin(g.angle-r.angle))*g.d);return Math.abs(p.x-l)<.223+x&&p.z<.893});if(c){s??=c;continue}const u=a.y+.65;return{...Ee(a,l,-.656),id:a.id,kind:a.kind,side:i,base:u,snow:0,seatY:u+.297,facing:a.angle+Math.PI-.164*i,limit:1.463,pitch:.068}}return{problem:"先拿开"+Je(s)}}function Ar(e,t,a,n){if(a.kind==="Bed")return b1(e,t,a,n);const r=fc[a.kind],o=ce[a.kind];if(!r||e.rest)return null;const s=We(a),i=r.space?tt(s,n.x,n.z).x<0?-r.space:r.space:0,l=Ee(a,i,r.z),c=o.tops?.[0]?.[0]??.337,u=a.y+c;if(Math.hypot(e.x-l.x,e.z-l.z)>2.14||Math.abs(e.y-a.y)>.393)return null;const f=t.find(m=>{if(m.id===a.id||m.parent!==a.id||["Throw","Pillow","Blanket"].includes(m.kind))return!1;const w=We(m),y=tt(s,w.x,w.z);return Math.abs(i-y.x)<.243+w.w*.5&&Math.abs(y.z-r.z)<.26+w.d*.5&&w.y<u+.62});if(f)return{problem:"先拿开"+Je(f)};const g=a.kind==="Stool"?e.yaw:a.angle+Math.PI,p=a.kind==="Stool"?1/0:1.776,x=u+r.eye,v=a.kind==="Bench"?.063:a.kind==="Deckchair"?.048:0,h=uc(a);return{...h?.eye??l,seatY:x,snow:v,facing:h?.facing??g,limit:p,pitch:h?.021:r.pitch,id:a.id,kind:a.kind,base:u}}function dc(e,t,a=!1,n=!1){if(!t||t.problem||e.rest)return!1;const r={x:e.x,z:e.z,yaw:e.yaw,pitch:e.pitch,ground:e.visualY};e.duck=0,e.velX=e.velZ=e.speed=e.bob=0;const o=r.yaw+v1(t.facing-r.yaw),s=t.kind==="Bed";let i=o,l=t.pitch,c=!1,u=0,d=a||n?1:0;function f(){const h=Kn(d),m=Kn(Math.min(1,d*1.176)),w=Kn(Ie((d-.247)/.753,0,1)),y=Xe(r.x,r.z,e.winter);e.x=tn(r.x,t.x,m),e.z=tn(r.z,t.z,m),e.y=Xe(e.x,e.z,e.winter);const P=t.seatY+(s?0:e.seatedLift??0);e.visualY=tn(c?y:r.ground,P+e.winter*t.snow-il-(e.eyeLift??0),w),e.yaw=tn(r.yaw,i,h),e.pitch=tn(r.pitch,l,h)-(s?.146:.087)*Math.sin(d*Math.PI)}function g(){e.x=r.x,e.z=r.z,e.yaw=r.yaw,e.pitch=r.pitch,e.rest=null,e.move(0,0),e.visualY=e.y}function p(h=!1){c||(r.yaw=e.yaw,r.pitch=Ie(e.pitch,-.391,.43),i=e.yaw,l=e.pitch,c=!0),(h||a)&&g()}function x(h,m){i=Ie(i-h*.00224,o-t.limit,o+t.limit),l=Ie(l-m*.00216,s?-.784:-1.253,s?1.455:1.009),c&&(r.yaw=i,r.pitch=l),f()}function v(h,m){if(m&&p(),!!e.rest){if(d=Ie(d+(c?-h/(s?.81:.471):h/(s?1.171:.683)),0,1),c&&d===0)return g();f(),!c&&d===1&&(u+=h)}}return e.rest={seat:t,rise:p,update:v,look:x,get age(){return u},get moving(){return c||d<1},get blend(){return Kn(d)}},f(),!0}const w1=2.47,rr=new dt(0,0),gt=(e,t,a,n="")=>({text:e,subject:t,run:a,help:n});function sr(e,t){const{body:a,home:n,state:r}=e,o=[];for(const s of r.layout){const i=n.roots.get(s.id);if(!i?.visible||!i.children[0].visible)continue;const l=ce[s.kind],c=s.x-a.x,u=s.z-a.z;if(c*c+u*u>(t.far+.5*(l.w+l.d)+.31)**2)continue;const d=i.children[0];d.updateWorldMatrix(!0,!0),t.intersectObject(d,!0,o)}for(const s of o){if(!s.object.isMesh||s.object.userData.fx)continue;let i=s.object;for(;i&&i.visible&&!i.userData.id;)i=i.parent;if(!i?.visible||!i.userData.id)continue;if(!Tn(a,s.point))return null;const l=r.layout.find(u=>u.id===i.userData.id),c=s.object.userData.part??Math.round(s.object.geometry.attributes._part?.getX(s.face.a)||0);return{item:l,root:i,part:s.object,point:s.point,distance:s.distance,region:c}}return null}function x1(e,t){const{camera:a,editor:n,body:r}=e,o=new Vi;o.near=.042,o.far=w1;const s=S=>document.getElementById(S),i=s("action"),l=s("reticle"),c=s("cueKey"),u=s("verb"),d=s("subject"),f=s("actionHelp"),g=new Ne,p=s("heldThumb");let x=null,v=-1/0,h=null,m="";function w(S){h=S;const A=S?n.held:null;A!==x&&(e.editorUI.photos.release(i),p.hidden=!A,A&&(kn(p,A.style?.form||A.kind),e.editorUI.photos.bind(p,A)),x=A);const M=S?[S.text,S.subject,S.help,S.disabled,S.shortcut].join("|"):"";M!==m&&(m=M,i.hidden=!S,l.classList.toggle("near",!!S&&!S.disabled),l.classList.toggle("busy",!!S?.disabled),S&&(c.textContent=S.shortcut||"X",u.textContent=S.text,d.textContent=S.subject,f.textContent=S.help||"",i.classList.toggle("blocked",!!S.disabled)))}function y(){w(null),v=-1/0}function P(S){dc(r,S,matchMedia("(prefers-reduced-motion: reduce)").matches)}function B(S){o.setFromCamera(rr,a);const A=sr(e,o),M=e.hearth.intent(o,A,S);if(M)return M;if(!A){const k=gi(o,e.state.layout,r);return k?vi(k,n,e.audio):null}const{item:C}=A,R=e.cupboards.intent(A,S);if(C.kind==="Armoire"&&R)return!A.region&&A.point.y>C.y+.56&&["Flax","Knit","Oiled"].includes(A.part.material.name)?{...gt("试穿","衣橱",()=>e.openCloset("clothes"),"E "+R.text+R.subject),extra:R.run}:{...R,help:"E 捏脸 · 换衣",extra:e.openCloset};if(R)return R;const j=e.water.intent(A);if(j)return j;if(C.kind==="Mirror")return gt("打开衣橱","",e.openCloset,"捏脸 · 试穿　　按住 Z 拉近");if(C.kind==="Curtain")return vi(C,n,e.audio);const L=Je(C);if(C.kind==="Cat")return{...gt("摸摸",L,()=>e.pets.pat(A,S),"E 抱起"),carry:()=>{n.grab(C)&&e.audio.purr()}};if(!r.rest&&bi(C.kind)){const k=Ar(r,e.state.layout,C,A.point);if(!k)return null;const O=C.kind==="Bed"?"躺下":"坐下";return k.problem?{...gt(O,L,null,k.problem),disabled:!0}:gt(O,L,()=>P(k))}if($r(C.kind)){const k=!C.style?.dark,O=ce[C.kind].small,E=wl(C.kind),N=gt(E?k?"吹熄":"点燃":k?"熄灯":"开灯",L,()=>{const Y={...C.style};k?Y.dark=!0:delete Y.dark,n.changeItem(yl(C,Y)),e.audio.light(E,k),E&&e.home.wicks.switchAt(C,k,S)},O?"E 拿起":"");return O&&(N.carry=()=>n.grab(C)),N}if(ce[C.kind].small){const k=gt("拿起",L,()=>n.grab(C));if(k.help="G 找同款",C.parent&&e.home.roots.get(C.parent)?.name==="Fridge"&&!r.rest&&(k.help="按住 F 俯身查看"),!r.rest&&C.parent){const O=e.state.layout.find(E=>E.id===C.parent);if(O&&bi(O.kind)&&(O.kind==="Bed"||["Throw","Pillow","Blanket"].includes(C.kind))){const E=Ar(r,e.state.layout,O,A.point);E&&!E.problem&&(k.help=O.kind==="Bed"?"空格 躺下":"空格 坐下",k.alternate=()=>P(E))}}return k}return null}function z(S,A=!1){a.updateMatrixWorld();const M=n.held;if(r.rest?.moving)return w(null);if(!A&&S>=v&&S-v<(M?.016:.035)||!A&&!M&&S>=v&&S-v<.21&&g.equals(a.matrixWorld))return;if(v=S,g.copy(a.matrixWorld),M){o.setFromCamera(rr,a);const R=sr(e,o);if(ss(M.kind)&&R?.item.kind==="Mirror")return n.conceal(!0),e.sitter.current?w({...gt("合影",Je(M),null,"按住 Z 拉近　 E 放回原位"),shortcut:"P"}):w({...gt("手中",Je(M),null,"正在准备镜中人　 E 放回原位"),disabled:!0});const j=n.aim();if(!j)return y();const L=Je(M),k=R&&!r.rest&&R.item.kind!=="WC"&&e.cupboards.intent(R,S),O=(k?"空格 "+k.text+k.subject+"　 ·　 ":"")+"R 旋转　 E 放回原位",E=j.preview?j.problem:"对准近处的平面",N=j.problem?{...gt("手中",L,null,E+"　 ·　 "+O),disabled:!0}:gt("放下",L,()=>n.put(),O);return k&&(N.alternate=k.run),w(N)}const C=B(S);if(r.rest){if(C)C.help=[C.help,"空格起身"].filter(Boolean).join("　 ·　 ");else if(A==="press"||r.rest.age<3.3){const R=r.rest.seat.kind==="Stool"&&e.day.uniforms.weather.value.z>.169;return w(gt("起身","",()=>r.rest.rise(),R?"按住 Z 看雨滴　 ·　 空格起身":"空格或移动键也可以起身"))}}w(C)}function b(S){z(S,"press"),h&&(h.disabled||h.shortcut||(h.run(),v=-1/0,z(S,!0)))}function F(S,A,M){if(S==="Space"){if(r.rest)return r.rest.rise(),y(),!0;if(z(M,!0),h?.alternate)return h.alternate(),y(),!0}if(S==="KeyX")return b(M),!0;if(S==="KeyE"&&!n.held){if(e.hearth.holding)e.hearth.cancel(),t("木柴放回去了");else if(z(M,!0),h?.extra)h.extra();else if(h?.carry)h.carry();else return!1;return z(M,!0),!0}if(n.held){if(S==="KeyR")n.rotate(A);else if(S==="KeyE")n.cancel(),t("已放回原处");else return!1;return v=-1/0,z(M,!0),!0}return!1}function T(){return a.updateMatrixWorld(),o.setFromCamera(rr,a),sr(e,o)?.item||gi(o,e.state.layout,r)}return{reset:y,update:z,key:F,underCursor:T,get current(){return h},get location(){return zn(r.x,r.z)?"粮仓":""}}}const Yn=40,xi=2.814,yi=.42,ir={house:[1.65,0,12.52,6.89],living:[-2.06,.23,4.82,5.58],sleep:[2.051,-1.412,4.48,3.51],dining:[2.11,1.287,4.32,3.92],kitchen:[5.985,1.06,3.462,3.82],bath:[5.985,-1.72,3.493,2.495]};function y1(){const e={centre:{value:new dt},span:{value:new dt}},t=new rt(new $t(2,2),new Ge({uniforms:e,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v; void main(){v=vec2(position.x,-position.y); gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`
      uniform vec2 centre,span;
      varying vec2 v;
      float dist(vec2 p){
        vec2 d=min(abs(p)-vec2(4.33,3.19),abs(p-vec2(5.998,0.))-vec2(1.62,2.849));
        return length(max(d,0.))+min(max(d.x,d.y),0.);
      }
      void main(){
        vec2 p=centre+v*span;
        vec2 grid=abs(fract(2.*p+.5)-.5)/max(fwidth(2.*p),vec2(.0001));
        float lines=1.-smoothstep(.04,1.,min(grid.x,grid.y));
        float paper=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
        float d=dist(p-vec2(.127,.161));
        float s=1.-.52*exp(-3.3*max(d,0.))-.26*exp(-13.*max(dist(p),0.));
        vec3 felt=vec3(.132,.17,.148)*(.88-.13*dot(v,v)+.12*lines+.026*paper);
        gl_FragColor=vec4(s*felt,1.);
      }`}));return t.renderOrder=-100,t.frustumCulled=!1,t}async function M1({scene:e,camera:t,renderer:a,home:n,day:r,pivot:o},s){const i=await xt("cutaway"),l=y1();await Kt(i),i.traverse(L=>{L.isMesh&&(L.castShadow=!1)}),e.add(i,l),i.visible=l.visible=!1;const c=new Set([i,l,n.items,n.fixed,o,s,n.points]),u=[],d={x:1.65,z:0},f=W("you"),g=l.material.uniforms;let p=!1,x=!1,v=!1,h="house",m=1,w=0,y=0,P="house";function B(){const L=innerHeight,k=innerWidth,O=k<960?118:84,E=L<681?192:218;return y=Math.max(126,L-O-E),w=O+y*.5,Math.min((k-52)/ir.house[2],y/ir.house[3])}function z(){const L=innerHeight/m;t.near=Yn-xi,t.far=Yn+.37,t.fov=2*Math.atan(L/(2*(Yn-yi)))*180/Math.PI,t.position.set(d.x,Yn,d.z+(innerHeight*.5-w)/m),t.rotation.set(-Math.PI/2,0,0,"YXZ"),t.updateProjectionMatrix(),t.updateMatrixWorld(),g.centre.value.set(t.position.x,t.position.z),g.span.value.set(L*t.aspect*.5,L*.5);for(const k of document.querySelectorAll("[data-stop]"))k.setAttribute("aria-pressed",k.dataset.stop===P)}function b(L){const[k,O,E,N]=ir[L];B(),d.x=k,d.z=O,m=Math.min((innerWidth-52)/E,y/N),P=h=L,z()}function F(L,k){d.x=Ie(d.x-L/m,-4.06,7.405),d.z=Ie(d.z-k/m,-2.947,2.947),P=null,z()}function T(L,k=innerWidth/2,O=w){const E=m,N=B();m=Ie(E*L,N*.87,Math.max(5*N,y/1.23)),F((k-innerWidth*.5)*(1-m/E),(O-w)*(1-m/E))}function S(L,k=!1){if(p!==L){if(p=L,a.shadowMap.needsUpdate=!0,W("overlook").setAttribute("aria-pressed",L),W("overlook").querySelector("span").textContent=L?"回到原位":"俯视布置",!L){f.hidden=!0,delete document.body.dataset.plan,t.near=.045,t.far=580,t.fov=63,t.updateProjectionMatrix();return}document.body.dataset.plan="open",k?z():(A(!1),b("house"))}}function A(L){x=L,W("showLamps").setAttribute("aria-pressed",x)}function M(L=!1,k=!1){v=L,k&&A(!0),W("hand").setAttribute("aria-pressed",!L),p&&(document.body.dataset.plan=L?"place":"move")}function C(L){const{x:k,z:O}=L.position;return!L.userData.stowed&&et(k,O)&&(x||L.name!=="Pendant")}const R=new de;function j(L,k){const O=e.fog.density,E=r.hemi.intensity,N=r.sun.intensity,Y=n.points.count;function V(_){_.visible&&(u.push(_),_.visible=!1)}try{f.hidden=!et(k.x,k.z),f.hidden||(R.set(k.x,yi,k.z).project(t),f.style.left=(1+R.x)*innerWidth*.5+"px",f.style.top=(1-R.y)*innerHeight*.5+"px",f.style.transform="translate(-50%,-50%) rotate("+-k.yaw+"rad)"),n.silver.silverGain.value=0,n.points.count=n.points.userData.interior,n.section.value=!0,e.fog.density=0,r.hemi.intensity=.945,r.sun.intensity=.536;for(const _ of e.children)!_.isLight&&!c.has(_)&&!_.userData.visual&&V(_);for(const _ of n.roots.values()){if(!C(_)){V(_);continue}_.children[0].traverse(q=>{(q===_.children[0]||q.isMesh)&&(q.visible=!0),q.isMesh&&Ua(q,!1)})}i.visible=l.visible=!0,a.toneMappingExposure=.856,L.render()}finally{i.visible=l.visible=!1;for(const _ of u)_.visible=!0;u.length=0,n.points.count=Y,n.section.value=!1,e.fog.density=O,r.hemi.intensity=E,r.sun.intensity=N}}for(const L of document.querySelectorAll("[data-stop]"))L.onclick=()=>b(L.dataset.stop);return W("showLamps").onclick=()=>A(!x),W("further").onclick=()=>T(1/1.25),W("nearer").onclick=()=>T(1.25),{pan:F,zoom:T,toggle:S,tool:M,focus:b,render:j,shown:C,mid:d,resize(){p&&b(P||h)},ray(L){L.recast((xi-L.origin.y)/L.direction.y)},get active(){return p},get placing(){return v}}}const ha=28,k1=new Set(["JET","SPRAY","POND","Flint","BottleGreen","CaseGlass"]);function S1(e,t,a,n){const r=new Pt(1,1,{type:t.texture.type,depthTexture:new Ni(1,1,Ki),minFilter:vs,magFilter:vs,samples:a});r.texture.name="Reflected architecture";const o=new rt(new $t(2,2),new Ge({uniforms:{colorMap:{value:r.texture},zMap:{value:r.depthTexture}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
      uniform highp sampler2D colorMap,zMap;
      void main(){
        ivec2 p=ivec2(gl_FragCoord.xy);
        gl_FragColor=texelFetch(colorMap,p,0);
        gl_FragDepth=texelFetch(zMap,p,0).r;
      }`,depthFunc:Wc}));o.layers.set(ha),o.frustumCulled=!1,o.renderOrder=-500,o.visible=!1,e.add(o);const s=[];let i=-1/0,l=null;e.traverse(d=>{d.isLight&&d.layers.enable(ha)});function c(d,f,g,p){n.traverse(x=>p?x.layers.enable(ha):x.layers.disable(ha)),i=-1/0,r.setSize(t.width,t.height);try{e.traverseVisible(x=>{(p&&x===n||x.isSprite&&x.material.blending===vo||x.isMesh&&x.material.transparent&&k1.has(x.material.name))&&(x.visible=!1,x.layers.enable(ha),s.push(x))}),d.setRenderTarget(r),d.render(e,f),i=g}finally{for(const x of s)x.visible=!0;s.length=0}}function u(d,f,g){l!==g&&(l=g,l.root.traverse(x=>x.layers.enable(ha)));const p=f.layers.mask;f.layers.set(ha),o.visible=!0;try{d.setRenderTarget(t),d.render(e,f)}finally{f.layers.mask=p,o.visible=!1}}return{capture:c,draw:u,get active(){return Number.isFinite(i)},invalidate(){i=-1/0},fresh(d,f,g){return i<=d&&d-i<(g?.096:f?.043:.062)}}}function z1(e,t,a,n){const r=e.getAttribute("position"),o=new de,s=new Float32Array(3*r.count);for(let p=0;p<r.count;p++)o.fromBufferAttribute(r,p).applyMatrix4(t).toArray(s,3*p);const i=e.index.array,l=new Map,c=[];let u=null;for(let p=0;p<i.length;p+=3){const x=i[p]*3,v=(Math.floor(s[x]/a)*256+Math.floor(s[x+2]/a))*128+Math.floor(s[x+1]/a);let h=l.get(v);h||(h={box:new ft,keep:!1},l.set(v,h)),h!==u&&(c.push({cell:h,start:p}),u=h);for(let m=p;m<p+3;m++)h.box.expandByPoint(o.fromArray(s,3*i[m]))}const d=new Ea;for(const[p,x]of Object.entries(e.attributes))d.setAttribute(p,x);const f=new Nt(new i.constructor(i.length),1);d.setIndex(f.setUsage(Wa)),e.boundingSphere||e.computeBoundingSphere(),d.boundingSphere=e.boundingSphere;const g=Array.from(l.values());for(const p of g)p.box.expandByScalar(n);return d.setDrawRange(0,0),function(x){let v=!1;for(const h of g){const m=x(h.box);m!==h.keep&&(h.keep=m,v=!0)}if(v){let h=0,m=-1;for(let w=0;w<=c.length;w++){const y=c[w];if(y?.cell.keep)m<0&&(m=y.start);else if(m>=0){const P=y?.start??i.length;if(P-m>27)f.array.set(i.subarray(m,P),h),h+=P-m;else for(let B=m;B<P;B++)f.array[h++]=i[B];m=-1}}d.setDrawRange(0,h),h>0&&(f.clearUpdateRanges(),f.addUpdateRange(0,h),f.needsUpdate=!0)}return d}}function C1({house:e,land:t,jul:a,home:n}){const r=[],o=new WeakMap,s=[];function i(d,f,g){d.updateWorldMatrix(!0,!0),d.traverse(p=>{if(!(!p.isMesh||p.isInstancedMesh||!(p.geometry.index?.count>=540))){r.push(p);for(const x of df(p.geometry))o.set(x,z1(x,p.matrixWorld,f,g))}})}i(e.getObjectByName("House"),1.03,.228),i(t.field,1.646,.154),i(a.drifts,1.652,.179),i(a.snow.getObjectByName("HouseSnow"),1.157,.195);const l=r.length;i(n.fixed.getObjectByName("Interior"),.732,.038);function c(d,f=!1){for(let g=0;g<(f?r.length:l);g++){const p=r[g];if(!p.visible)continue;const x=p.geometry,v=o.get(x)(d);v.drawRange.count===0?p.visible=!1:p.geometry=v,s.push({o:p,source:x})}}function u(){for(const{o:d,source:f}of s)d.geometry=f,d.visible=!0;s.length=0}return{slice:c,release:u}}function P1(e){const t=e.angle===void 0,a=t||Math.abs(Math.sin(e.angle))<.5?"z":"x",n=a==="x"?"z":"x",r=Math.sign(e[a]),o=e[a]+.218*r,s=e[n]-e.w*.5-.089,i=e[n]+e.w*.5+.089,l=t?.36:1.184,c=2.717,u=new ft(new de,new de);return u.min[a]=o-.071,u.max[a]=o+.071,u.min[n]=s,u.max[n]=i,u.min.y=l,u.max.y=c,{box:u,n:a,u:n,sign:r,axis:o,lo:s,hi:i,sill:l,cap:c}}function L1(e,t,a){const{min:n,max:r}=a,{n:o,u:s,sign:i}=t,l=i*(t.axis-e[o]),c=i*((i>0?r:n)[o]-e[o]);if(c<l-.094||l<0)return!1;const u=Math.max(l-.094,i*((i>0?n:r)[o]-e[o])),d=t.lo-e[s],f=t.hi-e[s],g=t.sill-e.y,p=t.cap-e.y;return(r[s]-e[s])*l>=d*(d<0?c:u)&&(n[s]-e[s])*l<=f*(f<0?u:c)&&(r.y-e.y)*l>=g*(g<0?c:u)&&(n.y-e.y)*l<=p*(p<0?u:c)}const T1=e=>e.y>.5&&e.y<2.94&&(Math.abs(e.x)<4.014&&Math.abs(e.z)<2.911||e.x>4.521&&e.x<7.369&&Math.abs(e.z)<2.552||e.x>3.98&&e.x<4.64&&e.z>-.461&&e.z<1.367),pc=()=>[...Tt,{x:0,z:2.962,w:1.202}].map(P1);function B1({house:e,land:t,yard:a,jul:n,home:r,body:o}){const s=C1({house:e,land:t,jul:n,home:r}),i=pc(),l=[],c=[],u=[],d=[],f=new bo,g=new Ne,p=new Ne,x=new de;function v(b){if(!b.isInstancedMesh||!b.visible||b.userData.drifting||b.name==="Near sprigs"||/^(Votive|Advent)_/.test(b.name))return;b.computeBoundingSphere();const F=b.name.startsWith("Tuft")&&b.count<=750;if(b.count>750&&!b.userData.flowers){u.push({o:b,box:new ft().setFromObject(b).expandByScalar(.168)});return}const T=b.instanceMatrix.array.slice(),S=b.instanceColor?.array.slice();b.instanceMatrix.setUsage(Wa),b.instanceColor?.setUsage(Wa),b.geometry.boundingBox||b.geometry.computeBoundingBox();const A=[],M=F?new Map:null,C=new ft;for(let R=0;R<b.count;R++){if(b.getMatrixAt(R,p),p.premultiply(b.matrixWorld),C.copy(b.geometry.boundingBox).applyMatrix4(p).expandByScalar(.193),!F){A.push(C.clone());continue}const j=p.elements,L=Math.floor(j[12]/1.5)+256*Math.floor(j[14]/1.5);M.has(L)||M.set(L,{box:new ft,keep:!0});const k=M.get(L);k.box.union(C),A.push(k)}c.push({o:b,positions:T,colors:S,bounds:A,tiles:M&&[...M.values()],ids:Int32Array.from(A,(R,j)=>j)})}for(const b of[a.root,t.grass,t.roofs,n.group,n.snow])b.updateWorldMatrix(!0,!0),b.traverse(v);let h=!1;function m(b){if(!f.intersectsBox(b))return!1;if(!h)return!y||!_l(x,b,o);for(let F=0;F<l.length;F++)if(L1(x,l[F],b))return!0;return!1}const w=b=>{for(let F=b.parent;F&&!F.isScene;F=F.parent)if(!F.visible)return!1;return!0};let y=!1;function P(b,F=!1,T=!1,S=null){y=!1;const A=S||m,M=z.enabled&&T;if(!F&&!S&&(x.copy(b.position),b.updateMatrixWorld(),f.setFromProjectionMatrix(g.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse)),h=M||T1(x),y=z.enabled&&!h&&!T,y&&Bu(r.roots,x,o,d),l.length=0,h))for(const R of i)f.intersectsBox(R.box)&&l.push(R);!F&&z.enabled&&s.slice(A,y);for(const{o:R,box:j}of u)w(R)&&(R.visible=F||A(j));const C=b?Math.min(4,1.33/Math.tan(b.fov*Math.PI/360))**2:0;for(const{o:R,positions:j,colors:L,bounds:k,ids:O,tiles:E}of c){if(!w(R))continue;let N=0,Y=!1;const V=R.userData.flowers;if(E&&!F){let _=!1,q=!1;for(const K of E){const I=A(K.box);K.keep!==I&&(_=!0),K.keep=I,I&&(q=!0)}if(!_)continue;if(!q){R.visible=!1,R.count=0;continue}}else if(E)for(const _ of E)_.keep=!0;for(let _=0;_<k.length;_++)if(!(!F&&!(E?k[_].keep:A(k[_])))&&!(V&&V.detail!==V.anchors[_].distanceToSquared(x)<C)){if(O[N]!==_){O[N]=_;const q=R.instanceMatrix.array;for(let K=0;K<16;K++)q[N*16+K]=j[_*16+K];if(L){const K=R.instanceColor.array;for(let I=0;I<3;I++)K[N*3+I]=L[_*3+I]}Y=!0}N++}Y&&(R.instanceMatrix.needsUpdate=!0,L&&(R.instanceColor.needsUpdate=!0)),R.count=N,R.visible=N>0}}function B(){s.release();for(const b of d)b.visible=!0;d.length=0}const z={update:P,showAll:()=>P(null,!0),release:B,enabled:!0};return z}const Mi=.253,ki=.347,Si=new de,an=new de;function F1(){return{silverMap:{value:null},silverEye:{value:new Ne},silverCentre:{value:new de},silverGain:{value:0}}}function A1(e,t,a,n){const r=Si.subVectors(t,a).dot(n);if(r<=.036)return!1;e.position.copy(t).addScaledVector(n,-2*r),e.up.set(0,1,0),e.lookAt(Si.copy(e.position).add(n)),e.updateMatrixWorld(),an.copy(a).applyMatrix4(e.matrixWorldInverse);const o=r+.032,s=o/r;return e.near=o,e.far=580,e.projectionMatrix.makePerspective((an.x-Mi)*s,(an.x+Mi)*s,(an.y+ki)*s,(an.y-ki)*s,o,e.far),e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),!0}function D1({rain:e,scene:t,camera:a,renderer:n,state:r,house:o,land:s,home:i,yard:l,sitter:c,slider:u},d,f,g){const{silverMap:p,silverEye:x,silverCentre:v,silverGain:h}=i.silver,m=pc(),w=new ja,y=new bo,P=new Ne,B=new Wr(new de,.407),z=new de,b=new de,F=new de,T={position:new de},S=new de(1/0,0,0),A=n.extensions.has("EXT_color_buffer_half_float")||n.extensions.has("EXT_color_buffer_float"),M=new Pt(1,1,{type:A?qr:Or});M.texture.name="Reflected interior",M.texture.generateMipmaps=!0,M.texture.minFilter=jr;const C=Zc(n,M.texture.type),R=S1(t,M,C,u),j=[s.field,l.geometry,l.root,s.grass,s.roofs,d.drifts,d.snow.getObjectByName("BarnSnow"),d.snow.getObjectByName("ShedSnow"),d.snow.getObjectByName("HouseSnow"),o.getObjectByName("House"),d.flakes,e.drops],L=[],k=new ct;let O=-1/0,E="",N=null,Y=0;const V={draws:0,reused:0,triangles:0,current:null,person:!1};function _(q,K=!1){const I=r.quality==="high",U=r.quality==="low",ae=I?4.18:U?2.42:2.93,ne=a.position;if(h.value=0,V.current=null,V.person=!1,!et(ne.x,ne.z))return;a.updateMatrixWorld(),y.setFromProjectionMatrix(P.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse));let Z=ae,$=null;for(const ee of i.roots.values()){if(ee.name!=="Mirror"||!ee.visible||!ee.children[0].visible)continue;B.center.set(0,.391,.007).applyMatrix4(ee.matrixWorld);const le=ne.distanceTo(B.center);le<3.76&&c.approach(),y.intersectsSphere(B)&&(le>Z||(z.set(0,0,1).transformDirection(ee.matrixWorld),!(F.subVectors(ne,B.center).dot(z)<.084)&&(b.copy(z),v.value.copy(B.center),$=ee,Z=le)))}if(!$)return;const re=v.value,Q=f.slider>0&&f.slider<1,ve=!U&&Z<1.77&&a.fov<37,De=[ve,$.userData.id,re.x,re.y,re.z,b.x,b.z,r.quality,r.time,r.season,f.winter,r.christmas,Q||f.slider,f.door,i.revision,c.revision].join("/"),me=K&&!U&&!!c.current&&De===E&&ne.distanceToSquared(S)<1e-10,D=me&&Z>2.67&&f.slider!==Y,J=f.slider!==Y&&(!D||q-O>.029||!f.slider||f.slider===1);if(!me&&R.active||J||De!==E||q<O||q-O>(I?.057:U?.168:.093)||S.distanceToSquared(ne)>1e-7||k.angleTo(a.quaternion)>.0021){if(!A1(w,ne,re,b))return;M.samples=U?0:C,ve?M.setSize(I?864:570,I?1180:778):M.setSize(I?642:U?241:387,I?876:U?329:528),x.value.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse),y.setFromProjectionMatrix(x.value);const ee=m.some(Me=>y.intersectsBox(Me.box)),le=n.getRenderTarget(),ge=n.shadowMap.needsUpdate,Le=n.info.render.triangles;try{if(n.shadowMap.needsUpdate=!1,p.value=null,!me||!R.fresh(q,I,D)){if(!ee)for(const Me of j)Me?.visible&&(L.push(Me),Me.visible=!1);ee&&g.update(w,!1,!0),T.position.copy(re).addScaledVector(b,.051),uo(i.roots,T,f,!1),me?R.capture(n,w,q,Q):R.invalidate()}else V.reused++;c.reflect(q),me?R.draw(n,w,c.current):(n.setRenderTarget(M),n.render(t,w)),V.draws++,V.triangles=n.info.render.triangles-Le}finally{g.release(),c.hide();for(const Me of L)Me.visible=!0;L.length=0,n.setRenderTarget(le),n.shadowMap.needsUpdate=ge,uo(i.roots,a,f)}N=$,S.copy(ne),k.copy(a.quaternion),E=De,Y=f.slider,O=q}N===$&&(V.current=$.userData.id,V.person=!!c.current,p.value=M.texture,h.value=1-ke.smoothstep(Z,ae-.68,ae))}return{update:_,stats:V}}function R1({renderer:e,scene:t,home:a}){const o=new Map,s=new Map,i=new Pt(190,150,{samples:2}),l=new Uint8Array(28500*4),c=document.createElement("canvas");c.width=190,c.height=150;const u=c.getContext("2d"),d=u.createImageData(190,150),f=new ka,g=new jc(-1,1,1,-1,.01,26),p=new xa(16771795,1.96),x=new xa(15002366,1.3);p.position.set(-3,6.41,5.81),x.position.set(2.51,4.31,-5.9),f.add(p,x,new wo(16774372,14664615,.65));const v=new Pe,h=Uint8ClampedArray.from({length:256},(R,j)=>255*qc.workingToColorSpace(v.setRGB(j/255,0,0),mo).r),m=new de,w=new de,y=new Ne,P=new ft,B=new WeakMap;function z(R,j){P.setFromObject(R,!0),P.getCenter(w),g.position.set(4.6,3.5,8.84),["Rug","Mat","Blanket","Throw"].includes(j)&&g.position.set(3.58,8.2,5.52),g.position.add(w),g.lookAt(w),g.updateMatrixWorld(),P.makeEmpty(),R.traverse(N=>{if(!N.isMesh)return;y.multiplyMatrices(g.matrixWorldInverse,N.matrixWorld);const Y=N.geometry.attributes.position;for(let V=0;V<Y.count;V++)P.expandByPoint(m.fromBufferAttribute(Y,V).applyMatrix4(y))});const L=P.getSize(m),k=P.getCenter(w),O=Math.max(L.x*150/190,L.y)*.566,E=O*190/150;Object.assign(g,{left:k.x-E,right:k.x+E,top:k.y+O,bottom:k.y-O}),g.updateProjectionMatrix()}async function b(R){const j=a.instance(R,zt(R),!0);j.position.x=34,f.add(j),f.environment=t.environment,j.traverse(O=>{if(!O.isMesh)return;const E=O.material;E.envMapIntensity=.69,E.envMap=t.environment}),z(j,R.kind);const L=e.getClearAlpha(),k=e.shadowMap.enabled;e.getClearColor(v),e.shadowMap.enabled=!1,e.setRenderTarget(i),e.setClearColor(0,0);try{e.render(f,g)}finally{e.setRenderTarget(null),e.shadowMap.enabled=k,e.setClearColor(v,L),f.remove(j),j.traverse(O=>{O.isMesh&&O.material.dispose()})}await e.readRenderTargetPixelsAsync(i,0,0,190,150,l);for(let O=0;O<150;O++)for(let E=0;E<190;E++){const N=4*(O*190+E),Y=4*((149-O)*190+E),V=l[N+3];for(let _=0;_<3;_++)d.data[Y+_]=V?h[Math.min(255,Math.round(255*l[N+_]/V))]:0;d.data[Y+3]=V}return u.putImageData(d,0,0),c.toDataURL("image/webp",.92)}let F=!1;function T(){if(!F){for(const[R,{it:j,key:L}]of s)if(s.delete(R),!(!R.isConnected||!R.offsetWidth||B.get(R)!==L)){if(o.has(L)){R.src=o.get(L);continue}F=!0,b(j).then(k=>{o.size>=84&&o.delete(o.keys().next().value),o.set(L,k),B.get(R)===L&&(R.src=k)}).catch(()=>{}).finally(()=>{F=!1,requestAnimationFrame(T)});break}}}const S=new IntersectionObserver(R=>{for(const{target:j,isIntersecting:L}of R){if(!L)continue;const k=A.get(j);k&&(S.unobserve(j),s.set(j,k))}requestAnimationFrame(T)}),A=new WeakMap;function M(R,j){S.unobserve(R),s.delete(R);const L=co(j);if(B.set(R,L),!(!j.style?.dark&&!Object.values(j.style||{}).some(Array.isArray))){if(o.has(L)){R.src=o.get(L);return}A.set(R,{it:j,key:L}),S.observe(R)}}function C(R){for(const j of R.querySelectorAll("img"))S.unobserve(j),s.delete(j),B.delete(j),A.delete(j)}return{bind:M,release:C}}function _1({state:e,photos:t,studio:a,editor:n,turn:r,pressed:o,save:s,worldPointer:i}){const l=W("library"),c=W("query"),u=W("pieces"),d=W("pages");let f="all",g=0,p=null,x=!1,v=null;const h=A=>ce[A.kind].category===2&&!e.christmas,m=A=>A.style?.form||A.kind;function w(A=!0){l.hidden=!0,delete document.body.dataset.library,A&&W("browse").focus({preventScroll:!0}),o.clear()}function y(A){w(!1),r.active&&r.close(),n.choose(A.kind,!0,A.style),i(innerWidth/2,innerHeight/2,!1),Se("准备摆放 · "+Je(A))}function P(A,M){h(A)||(g=d.scrollTop,p=M,w(!1),a.open(A,"right",C=>r.show(C),y,()=>{r.close(),x||T(!0)},()=>!0,!0),r.open(A))}function B(A,M){const C=un(e.favorites,M)>=0;A.setAttribute("aria-pressed",String(C)),A.setAttribute("aria-label",(C?"取消收藏":"收藏")+Je(M)),A.title=C?"从收藏移除":"收藏这款"}function z(A,M){const C=Je(A),R=m(A),j=document.createElement("div");j.className="tile",v&&A===v&&j.classList.add("match"),j.setAttribute("role","listitem");const L=document.createElement("button");L.dataset.browse=R,L.className="previewItem",L.title="试搭 · "+C,L.setAttribute("aria-label",L.title),L.onclick=()=>P(A,M);const k=new Image;kn(k,R),k.draggable=!1,k.alt="";const O=document.createElement("span");O.textContent=C,L.append(k,O),t.bind(k,A);const E=Object.values(A.style||{}).filter(Array.isArray).map(V=>V[1]);if(E.length){const V=document.createElement("span");V.className="chips";for(const _ of new Set(E)){const q=document.createElement("i");q.style.backgroundColor=_,V.append(q)}L.append(V)}const N=document.createElement("button");N.className="heart",N.innerHTML=Ze("heart"),B(N,A),N.onclick=()=>{const V=un(e.favorites,A);if(V!==-1)e.favorites.splice(V,1);else if(e.favorites.length<Qr)e.favorites.unshift(gn(A));else return Se("收藏已满，先移除一款再试");s(),B(N,A),f==="stars"&&F(!1),b()};const Y=document.createElement("button");if(Y.className="quick",Y.title="直接摆放 · "+C,Y.dataset.quick=R,Y.setAttribute("aria-label",Y.title),Y.innerHTML=Ze("plus"),Y.onclick=()=>y(A),h(A)){j.classList.add("locked"),L.disabled=Y.disabled=!0,Y.hidden=N.hidden=!0,L.title="按 C 开启圣诞后可用";const V=document.createElement("span");V.className="seasonLock",V.innerHTML=Ze("fir")+"圣诞限定",j.append(V)}return j.append(L,N,Y),j}function b(){W("families").querySelector("[data-family=stars] small").textContent=e.favorites.length||""}function F(A=!0){const M=f==="stars"?e.favorites:f==="here"?Ml(rc(e)):ru;if(v&&f==="here"){const L=un(M,v);L>=0&&(M.splice(L,1),M.unshift(v))}W("searchAll").hidden=!c.value.trim()||f==="all";const C=su(M,f,c.value);for(const L of W("families").children)L.setAttribute("aria-pressed",String(L.dataset.family===f));W("familyTitle").textContent=xr.find(L=>L.key===f).label,W("matches").textContent=C.length+" 款",W("bookSeason").textContent=C.some(h)?"关掉图册，按 C 开启圣诞款式":"";const R=d.scrollTop;t.release(u),u.replaceChildren(...C.map(z));const j=W("empty");if(j.hidden=C.length>0,!C.length){const L=f==="stars"&&!e.favorites.length;j.querySelector("strong").textContent=L?"还没有收藏":"没找到匹配的款式",j.querySelector("span").textContent=L?"试搭时点一下心形，款式和配色会一起留下。":"可以换个关键词，或从全部款式里找找。"}d.scrollTop=A?0:R,b()}for(const A of xr){const M=document.createElement("button");M.dataset.family=A.key,M.innerHTML=Ze(A.icon)+A.label+"<small></small>",M.onclick=()=>{v=null,f=A.key,c.value="",F()},W("families").append(M)}W("searchAll").onclick=()=>{f="all",v=null,F(),c.focus()};function T(A=!1,M=null){n.carrying||a.editing||(A||(v=M&&gn(M)),M&&(f="here"),n.picking&&n.paint(),o.clear(),i(innerWidth*.5,innerHeight*.5,!1),n.conceal(!0),document.body.dataset.library="open",l.hidden=!1,A||(c.value=""),F(),A?(d.scrollTop=g,u.children[p]?.firstElementChild.focus({preventScroll:!0})):c.focus({preventScroll:!0}))}function S(A){if(!(A.isComposing||A.keyCode===229)){if(A.code==="Escape")A.preventDefault(),c.value?(c.value="",F(),c.focus()):w();else if(A.code==="Enter"&&A.target===c)A.preventDefault(),u.querySelector("[data-browse]:not([disabled])")?.click();else if(A.code==="Tab"){const M=[...l.querySelectorAll("input,button")].filter(R=>!R.disabled&&R.offsetParent),C=M.indexOf(document.activeElement);(C===-1||C===0&&A.shiftKey||C===M.length-1&&!A.shiftKey)&&(A.preventDefault(),M[A.shiftKey?M.length-1:0]?.focus())}}}return c.oninput=()=>F(),W("closeBrowse").onclick=()=>w(),W("browse").onclick=()=>T(),W("backToBook").onclick=()=>a.finish(!1),l.onclick=A=>{A.target===l&&w()},{open:T,leave:w,key:S,get active(){return!l.hidden},close(){x=!0,r.active&&a.finish(!1),l.hidden||w(!1),x=!1}}}function W1({renderer:e,scene:t,home:a}){const n=new ka,r=new ja(27,1,.01,80),o=new xa(16772566,1.93),s=new xa(16774379,1.69),i=new wo(15988223,15389369,.78),l=new de(35,0,6);o.position.set(-2.52,4.05,2.66).add(l),o.target.position.copy(l),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),Object.assign(o.shadow.camera,{left:-1.65,right:1.65,top:1.65,bottom:-1.65,near:.25,far:12}),o.shadow.camera.updateProjectionMatrix(),o.shadow.normalBias=.005,o.shadow.bias=-23e-5,s.position.set(2.1,2.75,-3.21).add(l),s.target=o.target,n.add(o,o.target,s,i);const c=new rt(new $t(2,2),new Ge({vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 st;
    void main(){
      vec2 v=st-vec2(.366,.648);
      float t=clamp(dot(v,v)*1.47,0.,1.);
      vec3 color=mix(vec3(.847,.803,.715),vec3(.497,.443,.357),t);
      color+=.036*(1.-smoothstep(.03,.39,st.y));
      gl_FragColor=vec4(color,1.);
      #include <colorspace_fragment>
    }`,depthWrite:!1,depthTest:!1}));c.renderOrder=-100,c.frustumCulled=!1,n.add(c);const u=Il(e,n,l),d=new Re;d.position.copy(l),n.add(d);const f=l.clone(),g=new de,p=new de,x=new de,v=e.domElement;let h=0,m=0,w=1,y=null,P=null,B=null,z=!1;function b(){B&&(B.removeFromParent(),B.traverse(C=>{C.isMesh&&C.material.dispose()}),B=null)}function F(C){b();const R=ce[C.kind];P=C;const j=zt(C);B=a.instance(C,j,!0),n.environment=t.environment,B.traverse(E=>{E.isMesh&&(E.material.envMapIntensity=.628,E.material.envMap=n.environment,E.receiveShadow=!0)});const L=new ft().setFromObject(B,!0);L.getSize(p),L.getCenter(x);const k=1.965/Math.max(p.x,p.y,p.z);B.position.set(-x.x,-L.min.y,-x.z),d.add(B),d.scale.setScalar(k),g.copy(p).multiplyScalar(k),f.y=g.y*.499,u.floor.visible=!(R.window||R.wall||R.ceiling);const O=W("sampleName");O.querySelector("h2").textContent=Je(C),W("sampleSize").textContent=R.window?"按窗宽自动调整":(R.ceiling?"天花板或横梁":R.wall?"贴墙摆放":"宽 × 深 × 高")+"   "+[p.x,p.z,p.y].map(E=>Math.round(E*100)).join(" × ")+" cm",e.shadowMap.needsUpdate=!0,z=!0}function T(){if(!P)return;const C=ce[P.kind];h=C.wall||C.window?.19:.51,m=C.ceiling?-.174:C.flat||C.drape?.896:C.wall||C.window?.124:.27,w=1,z=!0,e.shadowMap.needsUpdate=!0}function S(){if(!B||!z)return;d.rotation.y=-h;const C=innerWidth<=630,R=W("studio").getBoundingClientRect(),j=C?innerWidth:R.left,L=C?R.top:innerHeight,k=j/L,E=Math.max(1.24,Math.min(1.87,(g.y+.26*g.z)*.91),1.535/k)/Math.tan(r.fov*Math.PI/360)/w;r.position.set(0,E*Math.sin(m),E*Math.cos(m)).add(f),r.lookAt(f),r.setViewOffset(j,L,0,L*(C?-.01:-.015),innerWidth,innerHeight),r.updateProjectionMatrix();const N=e.toneMappingExposure;e.toneMappingExposure=.909,e.setRenderTarget(null),e.info.reset(),u.update(r,c),e.render(n,r),e.toneMappingExposure=N,z=!1}function A(C,R=!1){W("backToBook").lastChild.textContent=R?" 回到俯视":" 回到图册",document.body.dataset.sample="open",W("turntable").hidden=!1,F(C),T()}function M(){P=null,y=null,b(),W("turntable").hidden=!0,delete document.body.dataset.sample,e.shadowMap.needsUpdate=!0}W("recenter").onclick=T,v.addEventListener("pointerdown",C=>{P&&(y=[C.clientX,C.clientY],v.setPointerCapture?.(C.pointerId),C.preventDefault())}),v.addEventListener("pointermove",C=>{!P||!y||(h-=(C.clientX-y[0])*.009,m=ke.clamp(m+(C.clientY-y[1])*.008,.015,1.49),y=[C.clientX,C.clientY],e.shadowMap.needsUpdate=!0,z=!0)});for(const C of["pointerup","pointercancel","lostpointercapture"])v.addEventListener(C,()=>{y=null});return v.addEventListener("wheel",C=>{P&&(C.preventDefault(),w=ke.clamp(w*Math.exp(-C.deltaY*.0017),.61,1.79),z=!0)},{passive:!1}),{render:S,open:A,show:F,close:M,reset:T,invalidate:()=>{z=!0},get active(){return!!P}}}const zi={main:[[[.062,1.821,1.854],[-2.416,1.556,-1.154]],[[.058,1.647,-.248],[2.554,1.378,1.62]],[[.042,1.644,.242],[2.841,1.481,-2.068]],[[-.493,1.77,.791],[-2.919,1.407,2.446]]],kitchen:[[[4.867,1.789,-.039],[6.562,1.526,1.579]],[[5.38,1.917,1.697],[7.254,1.581,.805]],[[6.639,1.821,1.548],[5.373,1.549,-.442]]],bath:[[[5.785,1.837,-1.046],[5.952,1.489,-2.412]],[[5.287,1.723,-1.662],[6.832,1.561,-1.68]],[[6.354,1.948,-2.01],[4.633,1.383,-1.73]]]},Ci={north:[[.223,1.734,.182],[.223,1.721,-2.833]],south:[[.149,1.76,-.647],[.61,1.659,2.742]],east:[[1.043,1.632,-.07],[3.942,1.673,-1.798]],west:[[-.626,1.765,.116],[-3.976,1.633,.948]],door:[[5.709,1.897,-2.108],[5.786,1.821,-.63]]};function j1(e){let t=0,a;function n(s,i,l="all",c=!1){a||(a={position:e.position.clone(),rotation:e.rotation.clone()}),t=c?(t+1)%zi[s].length:0;const[u,d]=!c&&(i==="wall"&&Ci[l]||s==="bath"&&i==="door"&&Ci.door)||zi[s][t];e.position.fromArray(u),e.rotation.order="YXZ",e.lookAt(...d),i==="floor"&&(e.rotation.x=-.674),i==="panel"&&(e.rotation.x=-.328),(i==="beam"||i==="lid")&&(e.rotation.x=.49),e.rotation.y-=e.aspect>1?.185:.036,e.updateMatrixWorld()}function r(s,i){e.rotation.y-=s*.00224,e.rotation.x=Math.max(-1.427,Math.min(1.358,e.rotation.x-i*.00216))}function o(){a&&(e.position.copy(a.position),e.rotation.copy(a.rotation),e.updateMatrixWorld(),a=null)}return{focus:n,restore:o,drag:r}}const Dr=(e,t)=>{e.classList.toggle("selected",t),e.setAttribute("aria-pressed",String(t))};function ma(e,t,a,n){const r=document.createElement("button");return Object.assign(r.dataset,t),r.textContent=e,Dr(r,a),r.onclick=n,r}function q1(e,t,a){const n=W("studio"),r=W("paintSample");let o=null,s="",i,l,c,u,d,f=!1;const g=j1(a);let p=null,x="all",v,h=1;const m=()=>p?Gl(v):yl(o,i);function w(){const L=un(e.favorites,m())!==-1,k=W("keepPaint");Dr(k,L),k.title=L?"从收藏移除":"收藏这款配色",k.setAttribute("aria-label",k.title)}W("keepPaint").onclick=()=>{const L=gn(m()),k=un(e.favorites,L);if(k>=0)e.favorites.splice(k,1);else{if(e.favorites.length>=Qr)return Se("收藏已满，先移除一款再试");e.favorites.unshift(L)}t(),w(),Se(k<0?"已保存到图册 · 我的收藏":"已移出收藏")};const y=()=>p?bn[p]:qt[o.kind],P=()=>y().parts[s],B=()=>p?cd(p,s,x):[s];function z(){const L=vl(y(),i,B()[0]);return L||(o.kind==="Vase"&&i.form&&s==="pot"?["porcelain","#f3eee1"]:o.kind==="Rug"&&!i.form&&s==="cloth"?["selbu","#914b3a","#cfb796"]:o.kind==="Bed"&&s==="head"&&i.form==="CaneBed"?["cane","#e4c9a4"]:o.kind==="Chair"&&s==="seat"&&i.form==="LadderChair"?["cane","#d9b781"]:P().initial)}function b(L){for(const k of B())L?i[k]=L:delete i[k]}function F(L=!1){g.focus(p,s,x,L)}function T(L){p=L,i=v[p]??={},s="wall",x="all",h=1,F(),S()}function S(){const{kind:L}=o;W("zones").hidden=W("newAngle").hidden=!p,W("keepPaint").hidden=!!p,W("compass").hidden=!(p&&P()?.sides),p?(W("zones").replaceChildren(...Object.entries(bn).map(([I,U])=>ma(U.label,{zone:I},I===p,()=>T(I)))),P().sides&&W("compass").replaceChildren(...Object.entries({all:"整间",...El}).map(([I,U])=>{const ae=ma(U.split(" · ").at(-1),{wall:I},x===I,()=>{x=I,h=1,F(),S()});return ae.title=U,ae}))):w(),W("powerRow").hidden=!$r(L),W("power").setAttribute("aria-checked",String(!i.dark));const k=!!y();for(const I of["parts","materials","materialLabel","resetPaint"])W(I).hidden=!k;if(W("fixedSample").hidden=k,!k){W("shapeGroup").hidden=W("colourGroup").hidden=!0;return}const{forms:O={}}=y(),E=i.form||L,N=Object.entries(y().parts).filter(([I])=>Qf(E,I));N.some(([I])=>I===s)||(s=N[0][0],h=1);const[Y,V,_=ml(Y)]=z();rn(Y)||(h=1);const q=h===1?V:_;W("shapeGroup").hidden=Object.keys(O).length===0,W("shapes").replaceChildren(...Object.entries(O).map(([I,U])=>{const ae=ma(U,{form:I},I===E,()=>{I===L?delete i.form:i.form=I,C()});d(I)||(ae.disabled=!0,ae.title="这一层放不下，请先移到空旷处");const ne=new Image;return kn(ne,I),ne.alt="",ae.prepend(ne),ae})),W("parts").replaceChildren(...N.map(([I,U])=>ma(U.label,{part:I},I===s,()=>{s=I,h=1,p&&F(),S()})));const K=p&&B().some(I=>JSON.stringify(i[I])!==JSON.stringify(i[B()[0]]));W("materialLabel").querySelector("h3").textContent=K?"材质 · 已分墙配色":!p&&P().follows&&!i[s]?"材质 · 随主布":"材质",W("materials").replaceChildren(...P().options.map(([I,U,ae])=>{const ne=ma(U,{finish:I},Y===I&&!K,()=>{b(I==="none"?null:[I,ae]),h=1,C()});if(I!=="none"){const Z=document.createElement("span");Z.style.setProperty("--swatch",ae);const $={oil:"pine",oak:"grain",wear:"milk",linen:"linen",fleece:"fleece",plait:"plait",selbu:"runner",wool:"wool",cane:"cane",milk:"milk",pine:"pine"}[I];if($){const re=new URL(Sn("maps/"+$+".webp"),document.baseURI);Z.style.setProperty("--mat",'url("'+re.href+'")')}ne.prepend(Z)}return ne})),W("colourGroup").hidden=Y==="none",W("dye").hidden=!rn(Y),W("paintCaption").hidden=rn(Y),rn(Y)&&W("dye").replaceChildren(...[P().group==="tile"?"拼花":"花色","底色"].map((I,U)=>{const ae=ma(I,{dye:U+1},h===U+1,()=>{h=U+1,S()});return ae.style.setProperty("--colour",U===0?V:_),ae})),W("colours").replaceChildren(...gl.map(([I,U])=>{const ae=ma("",{swatch:U},q===U,()=>M(U));return ae.title=I,ae.setAttribute("aria-label",I),ae.style.setProperty("--swatch",U),ae})),A(q),W("resetSurface").disabled=!B().some(I=>i[I])}function A(L){r.value!==L&&(r.value=L),W("paintValue").textContent=L.toUpperCase(),W("dye").querySelector(".selected")?.style.setProperty("--colour",L),document.querySelectorAll("[data-swatch]").forEach(k=>Dr(k,k.dataset.swatch===L))}function M(L){if(!o)return;const k=[...z()];k[0]!=="none"&&(k[h]=L,b(k),A(L),W("materialLabel").querySelector("h3").textContent="材质",p||w(),W("resetSurface").disabled=!1,u(m()))}function C(){S(),u(m())}function R(L){if(!o)return;const k=m(),O=p?JSON.stringify(o)!==JSON.stringify(k):JSON.stringify(o.style||{})!==JSON.stringify(k.style||{});p&&g.restore(),o=null,p=null,v=null,n.hidden=!0,delete document.body.dataset.studio,L&&(O||f)?l(k):c()}W("power").onclick=()=>{i.dark?delete i.dark:i.dark=!0,C()},W("newAngle").onclick=()=>F(!0),W("savePaint").onclick=()=>R(!0),W("cancelPaint").onclick=W("closePaint").onclick=()=>R(!1),W("resetSurface").onclick=()=>{b(null),h=1,C()},W("resetPaint").onclick=()=>{i=p?v[p]={}:d(o.kind)?{}:{form:i.form},h=1,C()},r.oninput=()=>{o&&M(r.value)};function j(L,k=!1){W("studioTitle").textContent=L,W("resetPaint").textContent=p?"还原本间":"恢复原款",W("savePaint").querySelector("span").textContent=p?"保存搭配":f?"拿去摆放":"用这一款",W("cancelPaint").textContent=f?"返回":"取消",document.body.dataset.studio="open",n.classList.toggle("at-left",k),n.classList.toggle("room",!!p),n.hidden=!1,n.scrollTop=0,S(),W("closePaint").focus({preventScroll:!0})}return{open(L,k,O,E,N,Y=()=>!0,V=!1){f=V,d=Y,o=L,u=O,l=E,c=N,i={...L.style},h=1,s=Object.keys(y()?.parts||{})[0],j(es(L.kind),k==="left")},decorate(L,k,O,E){f=!1,o=e.rooms,v=structuredClone(o),u=k,l=O,c=E,T(L),j("墙面与地板")},finish:R,drag:g.drag,get viewing(){return!!p},get editing(){return!!o}}}function hc(e,t,a=!1){const n=new Wi;n.setAttribute("position",new wa([-.5,-.5,0,.5,-.5,0,-.5,.5,0,.5,.5,0],3)),n.setIndex([0,1,2,2,1,3]);const r=a?[[-.164,.083,.102],[.057,.083,-.11]]:[[0,0,0]],o=[],s=a?19:35;for(const[c,u,d]of r)for(let f=0;f<s;f++)o.push(c,u,d,f/s);n.setAttribute("source",new ji(new Float32Array(o),4)),n.instanceCount=o.length/4,n.boundingSphere=new Wr(new de(0,a?.17:1.5,0),a?.39:4.1);const i=new Ge({uniforms:{windGain:ia,seconds:e,night:t,fireHeat:{value:0}},defines:a?{COFFEE:1}:{},transparent:!0,depthWrite:!1,vertexShader:Ga+`
      attribute vec4 source;
      varying vec2 loc;
      varying float phase,intensity;
      uniform float seconds,fireHeat;
      void main(){
        vec3 p=source.xyz;
        float life=seconds+19.8*p.x;
        #ifdef COFFEE
          float t=fract(source.w+life*.407);
          float a=life*2.71-5.1*t;
          p+=vec3(.013*sin(a)+.016*sin(1.91*a),0.,.017*sin(2.1*a))*t;
          p.y+=.194*t;
          float scale=.021+.059*t+.017*sin(a);
          intensity=smoothstep(0.,.19,t)*(1.-smoothstep(.19,.97,t))*.091;
        #else
          float t=fract(source.w+life*.141);
          float a=life*.853-3.42*t;
          vec2 drift=gust(modelMatrix[3].xz,seconds-1.96*t);
          p.xz+=t*((.583*eastWind+1.116*drift)*t+vec2(.254*sin(a)+.223*sin(1.83*a),.231*sin(1.373*a)));
          p.y+=3.48*t;
          float scale=.45+1.55*t+.11*cos(a*3.52);
          intensity=smoothstep(0.,.09,t)*(1.-smoothstep(.091,1.,t))*.105*(1.+fireHeat*.67);
        #endif
        vec4 eye=modelViewMatrix*vec4(p,1.);
        #ifdef COFFEE
          intensity*=1.-smoothstep(2.4,4.61,-eye.z);
        #endif
        float theta=t*2.22+a;
        vec2 dir=vec2(cos(theta),sin(theta));
        eye.xy+=position.xy*scale;
        gl_Position=projectionMatrix*eye;
        loc=mat2(dir.x,dir.y,-dir.y,dir.x)*position.xy;
        phase=life*.379+t*5.;
      }`,fragmentShader:`
      varying vec2 loc;
      varying float phase,intensity;
      uniform float night;
      float hash(vec2 p){
        vec3 q=fract(p.xyx*vec3(.103,.102,.097));
        q+=dot(q,q.zyx+32.217);
        return fract((q.x+q.y)*q.z);
      }
      float noise(vec2 p){
        vec2 i=floor(p),u=fract(p); u=u*u*(3.-2.*u);
        return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),
                   mix(hash(i+vec2(0.,1.)),hash(i+1.),u.x),u.y);
      }
      void main(){
        float f=max(0.,1.-dot(loc,loc)*4.);
        vec2 p=loc*4.6+phase;
        float density=.18+.84*noise(p)+.51*noise(p*2.11);
        #ifdef COFFEE
          vec3 col=vec3(.737,.646,.538);
        #else
          vec3 col=mix(vec3(.828,.803,.782),vec3(.104,.142,.204),night);
        #endif
        gl_FragColor=vec4(col,intensity*density*f*f);
      }`}),l=new rt(n,i);return l.name=a?"Kaffe":"Chimney",l.userData.fx=!0,l}function O1(e,t){e.updateWorldMatrix(!0,!0),e.traverse(a=>{if(a.material?.name!=="Velvet")return;const n=a.geometry.attributes.position,r=new Float32Array(n.count),o=new de,s=1/a.matrixWorld.getMaxScaleOnAxis();for(let c=0;c<n.count;c++){if(a.geometry.attributes._part?.getX(c))continue;o.fromBufferAttribute(n,c).applyMatrix4(a.matrixWorld);const u=Math.exp(-(((o.x+.046)/.119)**2+((o.z+.029)/.116)**2));r[c]=u*ke.smoothstep(o.y,.089,.198)*s}a.geometry.setAttribute("rib",new Nt(r,1));const i=a.material.onBeforeCompile,l=a.material.customProgramCacheKey();a.material.customProgramCacheKey=()=>l+"#rest",a.material.onBeforeCompile=(c,u)=>{i(c,u),c.uniforms.seconds=t,c.vertexShader=`uniform float seconds;
attribute float rib;
`+c.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float air=sin(2.136*seconds+.15*cos(seconds*.751));
        transformed.y+=rib*(.0037*air+.0008*air*air);
      `)}})}const lr=ke.smoothstep;function I1(e,t,a,n,r){const{x:o,y:s,z:i,w:l}=t,c=.524*Math.cos(.071*e-.12)+.223*Math.cos(.143*e+1.27)+.137*Math.sin(.273*e),u=lr(c,-.209,.426),d=i*lr(c,-.037,.417)*(1-.57*r),f=i*Math.max(u,.71*lr(.5*Math.cos(.071*e-.721),-.27,.45)),g=o*(.467+.48*a-.194*n)+s*(.044+.071*a)+i*(.198+.297*u+.141*a)+l*(.349+.077*c),p=o*.348+s*.061+i*(.324+.565*u)+l*.664,x=o*.755+s+i*(1.063+.231*u)+l*.924;return{mist:g,overcast:p,rain:d,damp:f,breeze:x}}function E1(){const e=Jt(2708),t=Uint8Array.from({length:256*256},()=>Math.floor(e()*256)),a=new hn(t,256,256,Ui);return a.wrapS=a.wrapT=go,a.minFilter=a.magFilter=Mn,a.needsUpdate=!0,{vapour:{value:a},windGain:ia,snowfall:{value:0},front:{value:new Wt},weather:{value:new Wt(0,0,0,0)},waveScale:{value:1}}}function U1(e,t,a){const n=I1(t,e.year.value,e.dawn.value,e.daytime.value,e.night.value),r=a?a.sample(n,e.year.value,t):n;return e.snowfall.value=r.snowfall??e.year.value.w,e.front.value.set(r.fog||0,r.fair||0,r.downpour||0,r.override||0),e.weather.value.set(r.mist,r.overcast,r.rain,r.damp),e.windGain.value=r.breeze,e.waveScale.value=1+.563*(r.breeze-1),r}const G1=`
  uniform vec4 year,weather,front;
  uniform sampler2D vapour;
  uniform vec3 sunBearing;
  float layerNoise(vec2 p){
    vec2 a=fract(p);
    return textureLod(vapour,(floor(p)+.5+a*a*(3.-2.*a))/256.,0.).r;
  }
  float wisps(vec2 p){
    mat2 warp=mat2(1.71,1.28,-1.28,1.71);
    float a=layerNoise(p);
    p=warp*p;
    return .555*a+.275*layerNoise(p)+.123*layerNoise(warp*p)+.047*layerNoise(4.79*p);
  }
  vec3 driftColour(){
    vec3 glow=mix(vec3(.414,.343,.299),vec3(.476,.542,.596),daytime);
    glow=mix(glow,vec3(.422,.365,.379),dawn);
    glow=mix(glow,vec3(.376,.428,.503),.73*year.w+.181*year.x);
    return mix(glow,vec3(.017,.029,.054),night);
  }
  vec3 highClouds(vec3 d,vec3 clear){
    vec2 wind=vec2(.047,-.018)*seconds;
    vec2 sheet=d.xz*2.113/(max(d.y,.001)+.172);
    float large=wisps(sheet*vec2(.926,1.712)-wind);
    float broken=layerNoise(sheet*vec2(13.18,19.62)-wind*3.486);
    float density=large+.083*(broken-.5);
    float cover=smoothstep(.542-.391*weather.y,.849-.24*weather.y,density)*weather.y;
    float light=max(dot(d,normalize(sunBearing)),.0);
    vec3 grey=driftColour()*mix(1.16,.57,smoothstep(.266,.81,density));
    grey*=1.+.201*pow(light,3.);
    float low=1.-smoothstep(.008,.389,d.y);
    cover+=.24*weather.y*low*(1.-cover);
    // The skydome, its image in the fjord and the exterior window
    // reflection all sample the same slowly moving weather front.
    float bank=front.w*smoothstep(.55,.97,weather.y);
    cover=mix(cover,1.,bank*(.70+.24*weather.z));
    grey*=1.-.317*front.z;
    grey=mix(grey,driftColour(),front.x*.75);
    vec3 azure=mix(vec3(.64,.794,1.022),vec3(.127,.342,.654),smoothstep(.0,.76,d.y));
    clear=mix(clear,azure,front.y*(.138+.647*daytime)*(1.-night));
    vec3 sky=mix(clear,grey,cover*(1.-.388*night*(1.-bank)));
    float edge=pow(light,24.)+.453*pow(light,205.);
    vec3 amber=mix(vec3(.523,.263,.113),vec3(.352,.338,.254),daytime);
    return sky+amber*edge*(1.-.973*cover)*(1.-night)*(.404+.22*year.y);
  }
  float seaMist(vec3 d,float elevation){
    if(elevation>.524||elevation<-.057)return 0.;
    // Azimuth is a point on a circle. Advect the lower bank slowly,
    // letting a second thinner band run in front of the mountains.
    vec2 uv=d.xz*vec2(5.732,4.41)+elevation*vec2(-6.,38.);
    float waft=wisps(uv-vec2(.033,.007)*seconds);
    float vein=layerNoise(uv*1.57-vec2(.058,-.008)*seconds);
    float height=.008+.097*waft+.013*year.x+.023*(vein-.5);
    float low=1.-smoothstep(-.048,height+.077*waft,elevation);
    float stripe=1.-smoothstep(.001,.046,abs(elevation-height));
    float trail=stripe*smoothstep(.347,.854,.615*waft+.385*vein);
    float air=low*(.439+.632*waft)+.448*trail;
    float normal=min(.898,weather.x*air*(1.-.278*night));
    float bank=1.-smoothstep(.176+.097*waft,.515,elevation);
    float reveal=smoothstep(.042,.218,elevation-.092*waft);
    float curtain=front.z*.496+front.w*weather.z*.094;
    float rainMist=bank*curtain*(.736+.321*waft-.27*reveal);
    float fog=bank*(.841+.151*waft-.096*reveal);
    return mix(normal+(1.-normal)*rainMist,fog,front.x);
  }
`,mc=`
  uniform float waveClock,waveScale;
  vec3 longWave(vec2 p){
    vec2 k=vec2(.852,3.146),l=vec2(2.61,2.118),m=vec2(3.91,-.828);
    float a=dot(k,p)-4.166*waveClock;
    float b=dot(l,p)-4.51*waveClock;
    float c=dot(m,p)-5.21*waveClock;
    vec3 height=.0114*vec3(k*cos(a),sin(a))+.0073*vec3(l*cos(b),sin(b))
               +.0048*vec3(m*cos(c),sin(c));
    return height*waveScale;
  }
`,H1=Ga+mc+`
  uniform vec3 sunlight;
  uniform sampler2D waterline,bedMap,ledgeMap;
  vec3 shelfAt(vec2 p){
    vec2 uv=vec2(.5+p.x/38.4,(.5+(-15.1-p.y)/7.2)*.5);
    uv.y=clamp(uv.y,.001,.499);
    vec3 q=texture2D(waterline,uv).rgb;
    if(winter>0.)q=mix(q,texture2D(waterline,uv+vec2(0.,.5)).rgb,winter);
    q.x=(q.x-.5)*3.;
    return q;
  }
  float hsh(vec2 p){
    vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
    p3+=dot(p3,p3.yzx+33.33);
    return fract((p3.x+p3.y)*p3.z);
  }
  // Two rotated fields of impacts. Rings stop inside their cell, decay
  // before the next impulse and are filtered by the footprint of a pixel.
  vec2 ring(vec2 p,float t){
    vec2 id=floor(p),q=fract(p)-.5;
    float seed=hsh(id);
    float event=t*(.653+.329*seed)+seed*3.291;
    float age=fract(event);
    vec2 tap=id+floor(event)*vec2(7.,41.);
    q-=.274*(vec2(hsh(tap+4.05),hsh(tap-2.49))-.5);
    float r=length(q);
    float wavelet=r-.344*age;
    float raised=sin(54.*wavelet)*exp(-abs(wavelet)*23.);
    float gain=smoothstep(0.,.074,age)*(1.-smoothstep(.116,.946,age));
    return q/max(.027,r)*(raised*gain*(1.-smoothstep(.231,.351,r)));
  }
  float wave(vec2 v){
    vec2 i=floor(v),f=fract(v);
    f=f*f*(3.-2.*f);
    return mix(mix(hsh(i),hsh(i+vec2(1.,0.)),f.x),mix(hsh(i+vec2(0.,1.)),hsh(i+1.),f.x),f.y)-.5;
  }
  void main(){
    vec3 d=normalize(dir);
    vec2 point=(cameraPosition+dir).xz;
    float dist=length(dir);
    float nearWater=1.-smoothstep(31.,191.,dist);
    float across=max(length(dFdx(point)),length(dFdy(point)));
    float filterA=1.-smoothstep(.065,.283,across);
    float filterB=1.-smoothstep(.031,.139,across);
    float t=seconds;
    vec2 wind=gust(point,seconds);
    vec2 q=point+wind*.092;
    float A=wave(q*vec2(.937,3.52)-vec2(.311,.539)*t);
    float B=wave(q*vec2(3.951,1.28)-vec2(1.426,-.39)*t);
    float C=wave((q+vec2(B*.095,A*.119))*vec2(2.12,9.863)-vec2(.66,-1.044)*t);
    float D=wave((q+vec2(A*.065,B*.113))*vec2(8.7,3.32)-vec2(1.585,.528)*t);
    vec2 slope=longWave(point).xy*(.18+.37*filterA);
    vec2 creases=vec2(A*.026+B*.07,D*.013+A*.134)+vec2(D*.04,C*.072)*filterA;
    // Short ripples travel in small patches with a different orientation
    // and spacing. Two orthogonal sine waves read like a woven grid.
    vec2 distortion=vec2(A+.44*D,B+.38*C);
    float r=wave(mat2(4.68,1.515,-.576,17.975)*q+distortion*1.524-vec2(.84,1.368)*t);
    float s=wave(mat2(8.127,-4.7,3.27,12.47)*q-distortion*2.386-vec2(1.78,-.411)*t);
    vec2 ripples=vec2(.019*s+.017*r,.044*r-.021*s)*filterB;
    slope+=((.417+.492*filterA)*creases+ripples)*(.654+.61*length(wind));
    if(weather.z>.0&&across<.057){
      mat2 turnRing=mat2(.876,.482,-.482,.876);
      vec2 taps=ring(point*1.871,t)+ring(turnRing*point*2.653+vec2(8.34,.04),t*1.132)*turnRing;
      slope+=weather.z*.179*(1.-smoothstep(.013,.057,across))*taps;
    }
    slope*=nearWater;
    vec3 n=normalize(vec3(-slope.x,1.,-slope.y));
    vec3 reflected=reflect(d,n);
    reflected.y=max(.002,reflected.y);
    vec3 sky=panorama(normalize(reflected));
    float fresnel=pow(1.-clamp(dot(-d,n),0.,1.),3.7);
    float shallow=(1.-smoothstep(14.18,17.04,-point.y))*(1.-smoothstep(14.,21.,abs(point.x)));
    vec3 base=mix(vec3(.023,.077,.092),vec3(.052,.097,.086),shallow);
    base*=mix(vec3(1.),vec3(.918,1.106,1.036),year.y);
    base*=mix(vec3(1.),vec3(1.132,.94,.886),year.z);
    vec3 deep=base*(1.-night*.93);
    float spec=pow(clamp(dot(normalize(sunlight),reflected),0.,1.),1661.);
    vec3 v=mix(deep,sky,.272+fresnel*.59);
    v*=1.+(.079+.183*nearWater)*A+.023*r*filterB;
    v+=spec*(1.-.832*weather.y)*mix(vec3(1.34,1.165,.827),vec3(.307,.373,.49),night);
    float fogBand=layerNoise(point*.029-vec2(.021,.006)*seconds);
    float range=weather.x*(.403+.289*fogBand)*smoothstep(17.,125.,dist);
    range=mix(range,1.-exp(-dist*dist*.00276),front.x);
    range+=front.z*(1.-range)*smoothstep(19.,81.,dist)*.579;
    v=mix(v,driftColour()*(1.-.291*front.z),range);
    // Refract toward the shingle along a short, depth-corrected ray.
    // A shallow band remains visible under water while the small waves
    // change which grit and rock faces are exposed at the edge.
    if(point.y< -11.53&&point.y> -18.64&&abs(point.x)<19.1){
      vec3 surface=shelfAt(point);
      float h=cameraPosition.y+dir.y+1.561;
      float depth=max(0.,h-surface.x);
      float border=(1.-smoothstep(16.1,19.,abs(point.x)))*(1.-smoothstep(17.08,18.56,-point.y));
      vec3 ray=refract(d,n,.752);
      vec2 offset=ray.xz/max(.443,-ray.y);
      vec2 hit=point+offset*min(1.4,depth);
      vec3 bed=shelfAt(hit);
      float through=max(depth,h-bed.x);
      hit+=offset*min(.66,.59*(through-depth));
      vec3 stones=texture2D(bedMap,hit/1.73).rgb;
      vec3 slab=texture2D(ledgeMap,hit*.646).rgb;
      vec3 bottom=mix(stones,slab*.64,bed.y);
      float phase=sin(A*9.+C*7.+.57*seconds);
      bottom*=vec3(.484,.621,.638)*(.831+.203*phase*phase+.11*daytime);
      vec3 transmit=exp(-vec3(3.24,2.58,2.31)*through)*(.897-.834*fresnel);
      float bounce=0.;
      vec3 bank=vec3(0.);
      // Local reflections of the glacial rocks and snow. Test short
      // intervals first so a close rock wins over a higher one behind.
      float stepLen=.038;
      for(int i=0;i<7;i++){
        vec3 r=shelfAt(point+reflected.xz*stepLen);
        float occlusion=smoothstep(.016,.107,r.x-h-reflected.y*stepLen);
        float weight=(1.-bounce)*occlusion*(1.-smoothstep(.41,1.945,stepLen));
        bank+=mix(vec3(.066,.068,.058),vec3(.429,.479,.509),r.z)*weight;
        bounce+=weight;
        stepLen*=1.905;
      }
      vec3 lit=mix(vec3(.76,.704,.656),vec3(1.),daytime)*mix(vec3(1.),vec3(.117,.169,.247),night);
      vec3 local=mix(v,bottom*lit,transmit);
      local=local*(1.-.583*bounce)+bank*lit*.583;
      float wash=(1.-smoothstep(.007,.086,depth))*(.074+.691*smoothstep(-.051,.39,r+A+.214*C));
      float threads=1.-smoothstep(.005,.024,abs(depth-.017-.016*A-.027*C));
      local+=lit*vec3(.24,.269,.26)*wash*(.34+threads);
      v=mix(v,local,border);
    }
    gl_FragColor=vec4(v,1.);
`;function V1(e,t,a){const n=new $t(2,2,104,78),r=n.attributes.position,o=i=>i*8.37+i*i*i*347.12;for(let i=0;i<r.count;i++)r.setXYZ(i,o(r.getX(i)),0,o(-r.getY(i))-14.57);n.computeBoundingSphere();const s=new rt(n,new Ge({uniforms:{...e,waveClock:e.seconds},vertexShader:mc+`
    varying vec3 dir;
    void main(){
      vec4 world=modelMatrix*vec4(position,1.);
      float w=longWave(world.xz).z;
      world.y+=w*(1.-smoothstep(17.,36.,distance(world.xz,vec2(0.,-14.57))));
      dir=world.xyz-cameraPosition;
      gl_Position=projectionMatrix*viewMatrix*world;
    }`,fragmentShader:t+H1+a}));return s.name="Hjørundfjorden",s.position.y=-1.561,s.renderOrder=80,s}const N1=`
  uniform float t;
  varying vec4 ray;
  varying float curtain,elevation;
  float noise1(float p){
    float i=floor(p),f=fract(p);
    vec2 a=fract(vec2(i,i+1.)*.1031);
    a*=a+33.33;
    a=fract(2.*a*(a+a));
    return mix(a.x,a.y,smoothstep(0.,1.,f));
  }
  void main(){
    float u=position.x;
    float v=position.y;
    float id=position.z;
    float j=min(2.,id);
    float time=t*.169+9.1*j;
    float a=u+.121*sin(6.3*u+.48*time)+.029*sin(12.6*u-.38*time)
            +.004*sin(31.*u+.96*time)+.0018*sin(56.*u-.69*time);
    float p=u+.079*sin(3.67*u-.441*time)+.031*cos(9.*u+time*.55);
    // The lower fringe lies roughly 100 km above ground. In these units
    // the closest arc has a horizontal distance of about 160 km.
    float r=2.32+.679*sin(2.61*p+.402*time-.416)+.472*cos(5.23*p-time*.603+.73)
            +.312*sin(8.1*p+.6*time)+.082*sin(22.*p-.41*time)
            +.022*sin(61.*p+.21*time)+.018*(noise1(117.*p+.91*time)-.5);
    if(j>.5)r+=.801;
    if(j>1.5)r+=.93;
    float height=.495+v*2.65;
    float az=a+(height-1.)*(.097+.055*sin(a))+.057*sin(time*.762);
    if(id==2.)az+=3.14159265;
    if(id==3.)az-=3.14159265;
    float el=atan(height,r);
    float envelope=1.-smoothstep(1.36,2.46,abs(u));
    float drape=.415+.354*sin(2.89*u+time*.48+1.28)+.266*cos(5.*u-time*.66)
                  +.198*cos(11.4*u+.243*time-.742);
    float fold=1.+.68*cos(6.3*u+.48*time)+.542*cos(12.6*u-.38*time)
              +.341*cos(31.*u+.96*time)+.28*cos(56.*u-.69*time);
    float base=.044+.956*clamp(drape,0.,1.);
    float intensity=base*envelope*(.49+.51*smoothstep(.22,.87,abs(fold)));
    gl_Position=vec4(az/3.14159265,el*1.27323954-1.,0.,1.);
    ray=vec4(u+.048*sin(5.08*u+time*.477)+.024*time,r,intensity,j);
    elevation=el;
    curtain=time;
  }
`,K1=`
  varying vec4 ray;
  varying float curtain,elevation;
  float hash(float n){
    vec3 p=fract(vec3(n)*vec3(.1031,.11369,.13787));
    p+=dot(p,p.yzx+19.19);
    return fract((p.x+p.y)*p.z);
  }
  float n1(float p){
    float i=floor(p),f=fract(p);
    return mix(hash(i),hash(i+1.),f*f*(3.-2.*f));
  }
  void main(){
    float h=tan(elevation)*ray.y;
    float a=ray.x+.00063*sin(h*11.15+curtain);
    float k=ray.w;
    float folds=n1(a*13.49+curtain*.711);
    float cords=n1(a*66.04-curtain*.731);
    float fine=n1(a*167.3-.617*curtain);
    float f=.51*folds+.29*cords+.14*fine+.06*n1(a*357.);
    float bottom=.923+.057*folds+.025*cords;
    float z=h-bottom;
    float thin=.046+.096*(1.-f);
    float green=exp(-abs(z)*(z>0.?5.03:10.44));
    float shaft=exp(-abs(z-.13)*3.619);
    float fineRay=1.34*pow(.9*f+.1*fine,2.)+.152*fine+.067*cords;
    float fringe=exp(-z*z/(thin*thin));
    float crown=exp(-abs(z-.564)*3.47);
    vec3 v=vec3(.069,.527,.293)*green*(.364+.395*f);
    v+=vec3(.102,.588,.413)*shaft*fineRay*.66;
    v+=vec3(.141,.488,.233)*fringe*(.51+.49*f)*.46;
    v+=vec3(.219,.085,.149)*crown*fineRay*(.45+.61*folds);
    v+=vec3(.103,.081,.169)*exp(-abs(z-.461)*3.33)*fineRay;
    float clip=smoothstep(.495,.81,h)*(1.-smoothstep(2.03,3.112,h));
    float weight=mix(.662,.406,step(.5,k));
    gl_FragColor=vec4(v*ray.z*weight*clip,1.);
  }
`;function Y1(e){const t=new Pt(2688,544,{minFilter:jr,magFilter:Mn,wrapS:go,depthBuffer:!1,generateMipmaps:!0});t.texture.name="Nordlys";const a=new Ea,n=[],r=[],o=1360;for(let g=0;g<4;g++)for(let p=0;p<=o;p++){const x=n.length/3,v=(p/o-.5)*5;n.push(v,0,g,v,1,g),p&&r.push(x-2,x-1,x,x,x-1,x+1)}a.setAttribute("position",new wa(n,3)),a.setIndex(r);const s={value:0},i=new rt(a,new Ge({uniforms:{t:s},vertexShader:N1,fragmentShader:K1,blending:vo,transparent:!0,side:Xt,forceSinglePass:!0,depthTest:!1,depthWrite:!1}));i.frustumCulled=!1;const l=new Gi,c=new Pe,u={aurora:{value:t.texture},glowSky:{value:0}};let d=-1/0;function f(g,p,x){if(u.glowSky.value=x?ke.smoothstep(p,.34,1):0,g=Math.floor(g*24)/24,!u.glowSky.value||d===g)return;s.value=d=g;const v=e.getRenderTarget(),h=e.getClearAlpha();e.getClearColor(c);const m=e.shadowMap.needsUpdate;e.setRenderTarget(t),e.setClearColor(0,0),e.clear(),e.render(i,l),e.setRenderTarget(v),e.setClearColor(c,h),e.shadowMap.needsUpdate=m}return{uniforms:u,paint:f}}const cr=`
  varying vec3 dir;
  uniform sampler2D dusk,sunrise,cloud,fjord,snowline,aurora;
  uniform float glowSky;
  uniform float seconds,winter,daytime,night,dawn;
  ${G1}
  const float turn=6.28318530718;
  vec4 wrapSample(sampler2D tex,vec2 uv) {
    vec2 dx=dFdx(uv),dy=dFdy(uv);
    dx.x-=floor(dx.x+.5); dy.x-=floor(dy.x+.5);
    return textureGrad(tex,uv,dx,dy);
  }
  vec3 panorama(vec3 d) {
    float elevation=asin(clamp(d.y,-1.,1.));
    vec2 uv=vec2(atan(d.z,d.x)/turn+.16,.8888889-elevation/1.7671459);
    vec3 air=wrapSample(dusk,uv).rgb;
    vec3 clouds=wrapSample(cloud,uv+vec2(.000106*seconds,0.)).rgb;
    vec3 morning=wrapSample(sunrise,vec2(1.275-uv.x,uv.y)).rgb;
    air=mix(air,clouds*vec3(1.25,.90,.78),.54);
    air+=vec3(.24,.104,.044)*exp(-abs(d.y)*6.7);
    air=mix(air,clouds*1.48,daytime);
    air=mix(air,mix(morning*vec3(1.13,.908,.805),clouds*vec3(1.22,.864,.72),.461),dawn);
    air+=dawn*vec3(.11,.084,.05)*exp(-abs(d.y)*5.71);
    air=mix(air,clouds*vec3(.059,.114,.182),night);
    air=mix(air,vec3(dot(air,vec3(.26,.57,.17)))*vec3(.98,1.,1.08),winter*.45);
    air=highClouds(d,air);
    if(night>.01 && d.y>0.) {
      vec2 cell=d.xz/(d.y+1.1)*183.;
      vec2 k=floor(cell);
      vec3 seed=fract(vec3(k.xyx)*vec3(.16171,.15937,.17283));
      seed+=dot(seed,seed.yzx+33.33);
      seed=fract((seed.xxy+seed.yzz)*seed.zyx);
      float r=length(fract(cell)-.2-.6*seed.xy);
      float size=.086+min(.153,.472*length(fwidth(cell)));
      float pin=(1.-smoothstep(.004,size,r)) * smoothstep(.968,1.,seed.z)*min(1.,.0169/(size*size));
      float horizonClarity=1.-front.w*smoothstep(.49,.94,weather.y);
      air+=.424*pin*night*horizonClarity*smoothstep(.066,.47,d.y)*(1.-.44*winter);
      if(glowSky>0.){
        vec2 polar=vec2(.5+atan(d.x,-d.z)/turn,elevation*.63661977);
        vec3 rays=textureLod(aurora,polar,.995).rgb*.305+textureLod(aurora,polar,2.28).rgb*.384
                  +textureLod(aurora,polar,3.91).rgb*.202+textureLod(aurora,polar,5.51).rgb*.109;
        float veil=1.-.65*smoothstep(.17,.61,clouds.g)-.136*weather.z;
        air+=rays*glowSky*horizonClarity*smoothstep(.05,.31,d.y)*veil;
      }
    }
    vec2 uvM=vec2(atan(d.x,-d.z)/turn+.625,1.-(elevation+.046)/.867);
    vec4 land=wrapSample(fjord,uvM);
    vec4 further=wrapSample(fjord,vec2(uvM.x+.136,1.-(elevation*2.11+.046)/.867));
    vec3 ridge=land.rgb;
    float frost=wrapSample(snowline,uvM).r;
    float hillside=smoothstep(.021,.193,elevation);
    float newSnow=year.x*(.244+.526*hillside)+year.z*hillside*.182;
    ridge+=frost*(winter+newSnow)*vec3(.44,.5,.565);
    float nearTrees=(1.-hillside)*(1.-smoothstep(.143,.394,ridge.g));
    ridge*=mix(vec3(1.),vec3(1.273,1.017,.836),year.z*nearTrees);
    ridge*=mix(vec3(1.),vec3(1.048,1.132,1.043),year.x*nearTrees);
    ridge*=mix(vec3(.92,.968,1.11),vec3(1.19,1.29,1.34),daytime);
    ridge*=mix(vec3(1.),vec3(.141,.211,.32),night);
    vec3 haze=mix(air*1.146,further.rgb*mix(1.,.27,night),.54);
    vec3 vista=mix(mix(air*1.26,haze,further.a),ridge,land.a);
    vista*=1.-front.w*weather.y*.081-.198*front.z;
    return mix(vista,driftColour()*(1.-.291*front.z),seaMist(d,elevation));
  }`,Pi=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function X1(e,t,a){const n=new Gc(t),r=a.map(c=>{c.mapping=Hc;const u=n.fromEquirectangular(c);return c.dispose(),u});n.dispose();const o=r[0].clone();o.texture.mapping=Vc;const s={dusk:{value:r[0].texture},morning:{value:r[1].texture},noon:{value:r[2].texture},x:{value:0},y:{value:0},z:{value:0},tint:{value:new de(1,1,1)}},i=new Ir(new Ge({uniforms:s,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:`varying vec2 coord;
    void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 coord;
    uniform sampler2D dusk,morning,noon;
    uniform float x,y,z;
    uniform vec3 tint;
    void main(){
      vec3 base=texture2D(dusk,coord).rgb;
      vec3 gold=texture2D(morning,coord).rgb;
      vec3 sky=texture2D(noon,coord).rgb;
      vec3 result=base*(1.-.711*x-.822*y)+.711*x*gold+.822*y*sky;
      result*=mix(vec3(1.),vec3(.643,.812,1.17),z);
      gl_FragColor=vec4(result*tint,1.);
    }`}));let l=!0;return e.environment=o.texture,(c,u,d,f)=>{const g=f?.x??0,p=f?.z??0,x=f?.w??0,v=1-.041*g-.023*p-.122*x,h=1+.019*g-.064*p-.058*x,m=1+.043*g-.098*p+.086*x,w=s.tint.value;if(!l&&s.x.value===c&&s.y.value===u&&s.z.value===d&&w.x===v&&w.y===h&&w.z===m)return;w.set(v,h,m);const y=t.getRenderTarget();s.x.value=c,s.y.value=u,s.z.value=d,l=!1,t.setRenderTarget(o),i.render(t),t.setRenderTarget(y)}}async function $1(e,t){const a=m=>Er(()=>new Uc().loadAsync(Sn("maps/"+m+".hdr"))),[n,r,o,s,i,l,...c]=await Promise.all([_e("dusk"),_e("cloud"),_e("sunset"),_e("fjord"),_e("snowline",!1),_e("room-probe"),a("dusk"),a("sunset"),a("cloud")]),u=X1(e,t,c);u(0,0,0),e.environmentIntensity=.88;for(const m of[r,o,n,s,i,l])m.wrapT=ua;const d=Y1(t),f=new xa(16761739,2.34),g={...E1(),sunBearing:{value:f.position},...d.uniforms,dusk:{value:n},cloud:{value:r},sunrise:{value:o},fjord:{value:s},snowline:{value:i},seconds:{value:2.78},year:{value:new Wt(0,1,0,0)},festive:{value:0},winter:{value:0},daytime:{value:0},night:{value:0},dawn:{value:0}},p=new rt(new Oc(458,48,32),new Ge({side:Ic,depthWrite:!1,uniforms:g,vertexShader:`
      varying vec3 dir;
      void main(){ dir=position; gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.); }`,fragmentShader:cr+`
      void main(){
        vec3 d=normalize(dir);
        gl_FragColor=vec4(panorama(d),1.);
`+Pi}));p.frustumCulled=!1,p.renderOrder=90,e.add(p);const x=V1({...g,sunlight:{value:f.position}},cr,Pi);e.add(x),f.position.set(-18,9.5,11.5),f.castShadow=!0,f.shadow.mapSize.set(2048,2048),Object.assign(f.shadow.camera,{left:-17,right:17,bottom:-17,top:17,near:.13,far:64}),f.shadow.normalBias=.016,f.shadow.bias=-17e-5,f.shadow.radius=3.4,e.add(f);const v=new wo(12768255,10451286,.17);e.add(v),e.fog=new Ec(11968137,.009);const h=Ld(cr,{...g,roomProbe:{value:l}});return{dome:p,sea:x,sun:f,hemi:v,uniforms:g,adjust:u,glass:h,north:d}}const J1=`
  varying vec3 p,v,n;
  void main(){
    vec4 eye=modelViewMatrix*vec4(position,1.);
    v=eye.xyz;
    p=(modelMatrix*vec4(position,1.)).xyz;
    n=normalMatrix*normal;
    gl_Position=projectionMatrix*eye;
  }
`,Z1=Vt+`
  varying vec3 p,v,n;
  uniform sampler2D behind,opaqueDepth;
  uniform vec2 texel,focus;
  uniform vec3 tint;
  uniform float base,stem,night,flask;
  float pane(vec3 p,vec3 r,vec3 centre,bool side){
    vec3 d=centre-p;
    float t=side?d.x/r.x:d.z/r.z;
    if(t<=.01)return 0.;
    vec3 a=r*t-d;
    vec2 q=abs(vec2(side?a.z:a.x,a.y));
    vec2 border=1.-smoothstep(vec2(.55,.53),vec2(.69,.684),q);
    float bars=smoothstep(.003,.043,q.x)*smoothstep(.006,.056,abs(q.y-.203));
    return border.x*border.y*mix(.32,1.,bars);
  }
  void main(){
    vec2 st=gl_FragCoord.xy*texel;
    if(texture2D(opaqueDepth,st).x<gl_FragCoord.z)discard;
    vec3 I=normalize(v);
    vec3 N=normalize(n);
    float c=clamp(dot(-I,N),0.,1.);
    float f=.041+.959*pow(1.-c,4.86);
    float h=p.y-base;
    // A pressed stem and a thick rolled foot bend a ray further than the
    // thin bowl of the cup. Use the moulded surface, including the flutes.
    float solid=stem>.5?1.-smoothstep(.077,.085,h):1.-smoothstep(.012,.022,h);
    float thick=.0091+flask*.0016+.013*solid+.018*(1.-c);
    vec3 T=refract(I,N,.665);
    vec2 uv=st+focus*thick*(T.xy-I.xy)/max(.125,-v.z);
    vec2 bounds=smoothstep(vec2(.0),vec2(.025),min(uv,1.-uv));
    uv=mix(st,uv,bounds.x*bounds.y);
    if(texture2D(opaqueDepth,uv).r<gl_FragCoord.z)uv=st;
    vec3 image=texture2D(behind,uv).rgb;
    vec3 R=(vec4(reflect(I,N),0.)*viewMatrix).xyz;
    vec3 environment=reflectedRoom(p,R,.691);
    float glint=0.;
    if(p.x<4.29){
      glint=max(pane(p,R,vec3(2.5,1.93,3.14),false),pane(p,R,vec3(-2.5,1.93,3.14),false));
      glint=max(glint,pane(p,R,vec3(2.54,1.93,-3.14),false));
      glint=max(glint,pane(p,R,vec3(0.,1.93,-3.14),false));
      glint=max(glint,pane(p,R,vec3(-4.27,1.93,0.),true));
    }else{
      glint=pane(p,R,vec3(7.55,1.93,p.z<-.62?-1.565:1.025),true);
      if(p.z>-.62)glint=max(glint,pane(p,R,vec3(6.19,1.93,2.75),false));
    }
    environment+=vec3(.932,1.,1.065)*glint*(2.85-2.46*night);
    // The heavy rolled underside has a light caustic just above the
    // contact line. Filter it in screen space, even on a distant shelf.
    float spread=max(.0005,.66*fwidth(h));
    float lip=1.-smoothstep(.0006,spread+.001,abs(h-mix(.0086,.0031,stem)));
    float transmission=(1.-.739*flask);
    float absorption=.378+.312*solid+.51*(1.-c);
    vec3 dye=pow(max(tint,vec3(.019)),vec3(absorption));
    vec3 light=image*dye*mix(.968,.819,solid);
    float silver=lip*transmission*min(1.,.002/spread)*(.39+.61*(1.-c));
    vec3 roomLight=vec3(.9,.943,1.)*(.19-.158*night);
    light+=roomLight*transmission*(.16*solid+.79*silver);
    light=mix(light,environment,clamp(f*1.27+.028+.068*solid,0.,1.));
    float wall=smoothstep(.25,.87,1.-c);
    light+=roomLight*(.17+.39*transmission)*wall;
    light+=.044*transmission*glint*(1.-c);
    light+=.052*glint*vec3(.93,1.,1.06);
    gl_FragColor=vec4(light,1.);
  }
`;function Q1(e,t,a,n,r){const o=new ka,s=[],i=[],l=new bo,c=new Ne,u={behind:{value:null},opaqueDepth:{value:null},texel:{value:new dt},focus:{value:new dt},roomProbe:{value:a.probe},night:n.uniforms.night},d=zd(r,o,n.glass,u);let f=!1;function g(){const v=new Ge({vertexShader:J1,fragmentShader:Z1,uniforms:{...u,tint:{value:new Pe},stem:{value:0},base:{value:0},flask:{value:0}}}),h=new rt(void 0,v);return h.matrixAutoUpdate=!1,h.frustumCulled=!1,o.add(h),i.push(h),h}function p(v=!1){const h=t.position;if(h.y>5)return!1;const m=et(h.x,h.z);if(v&&(!m||n.uniforms.weather.value.w<=0))return!1;l.setFromProjectionMatrix(c.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));const w=m?1-ke.smoothstep(t.fov,27,57):0;if(f=d.start(l,w),v)return f;for(const y of a.roots.values())!y.visible||y.name!=="Bottle"&&y.name!=="Goblet"&&y.name!=="TeaGlass"||!et(y.position.x,y.position.z)||h.distanceToSquared(y.position)>11.56||y.children[0].traverseVisible(P=>{if(!P.isMesh||!["Flint","BottleGreen"].includes(P.material.name)||!l.intersectsObject(P))return;const B=i[s.length]||g(),z=B.material.uniforms;B.matrix.copy(P.matrixWorld),B.matrixWorldNeedsUpdate=!0,B.geometry=P.geometry,B.visible=!0,z.tint.value.copy(P.material.color),z.base.value=y.position.y,z.stem.value=+(y.userData.visual==="Goblet"),z.flask.value=+(y.name==="Bottle"),s.push(P),P.visible=!1})}function x(v,h){if(!s.length&&!f)return;const m=e.autoClear;try{u.behind.value=v.texture,u.opaqueDepth.value=v.depthTexture,u.texel.value.set(1/v.width,1/v.height);const w=t.projectionMatrix.elements;u.focus.value.set(.5*w[0],.5*w[5]),e.autoClear=!1,e.setRenderTarget(h),e.clearDepth(),e.render(o,t)}finally{e.autoClear=m;for(let w=0;w<s.length;w++)s[w].visible=!0,i[w].visible=!1;f&&(d.release(),f=!1),s.length=0}}return{start:p,render:x}}const nn=(e,t)=>new Ir(new Ge({depthTest:!1,depthWrite:!1,uniforms:t,vertexShader:"varying vec2 st; void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 st;
`+e})),ep=`
uniform sampler2D image;
uniform vec2 stepUV;
uniform bool threshold;
vec3 tap(float a){
  vec3 c=texture2D(image,st+a*stepUV).rgb;
  if(any(isnan(c))||any(isinf(c)))return vec3(0.);
  float l=dot(c,vec3(.27,.63,.10));
  if(threshold)c*=smoothstep(1.09,2.18,l);
  return min(c,vec3(4.));
}
void main(){
  gl_FragColor=vec4(.227*tap(0.)+.316*(tap(1.3846)+tap(-1.3846))+.0705*(tap(3.23)+tap(-3.23)),1.);
}`,tp=`
uniform sampler2D image,highlights;
uniform float glow;
uniform vec2 pixel;
void main(){
  vec3 base=texture2D(image,st).rgb;
  // Small edge-aware resolve for vegetation, rails and window muntins.
  vec3 a=texture2D(image,st+vec2(pixel.x,0.)*.66).rgb;
  vec3 b=texture2D(image,st-vec2(pixel.x,0.)*.66).rgb;
  vec3 c=texture2D(image,st+vec2(0.,pixel.y)*.66).rgb;
  vec3 d=texture2D(image,st-vec2(0.,pixel.y)*.66).rgb;
  vec3 mean=(a+b+c+d)*.25;
  float amount=smoothstep(.09,.34,length(mean-base));
  base=mix(base,mean,amount*.36);
  vec3 raw=base;
  if(glow>0.) raw+=texture2D(highlights,st).rgb*glow;
  float l=dot(raw,vec3(.2126,.7152,.0722));
  raw=mix(vec3(l),raw,.895);
  raw*=mix(vec3(.96,1.01,1.066),vec3(1.03,1.003,.985),smoothstep(.035,.31,l));
  vec2 v=(st-.5);
  raw*=1.-.388*dot(v,v);
  gl_FragColor=vec4(raw,1.);
  #include <tonemapping_fragment>
  gl_FragColor.rgb=gl_FragColor.rgb*.992+.003;
  #include <colorspace_fragment>
  #include <dithering_fragment>
}`;function ap(e,t,a,n,r){const o=n&&Q1(e,a,n,r,t),s=e.extensions.has("EXT_color_buffer_float")||e.extensions.has("EXT_color_buffer_half_float"),i=(z=!1)=>new Pt(1,1,{type:s?qr:Or,depthBuffer:z}),l=i(!0),c=i(),u=i(),d=Qc(a,nn,i),f=nn(ep,{image:{value:null},stepUV:{value:new dt},threshold:{value:!1}}),g=nn(tp,{image:{value:l.texture},highlights:{value:u.texture},glow:{value:.118},pixel:{value:new dt}});let p,x="high";const v=nn("uniform sampler2D source;void main(){gl_FragColor=texture2D(source,st);}",{source:{value:null}});let h=!1;const m=()=>x==="medium"&&p&&!h?p.beautyRenderTarget:l;e.info.autoReset=!1;function w(z,b,F="high"){d.forget(),h=!1,x=F,l.setSize(z,b),c.setSize(Math.ceil(z/4),Math.ceil(b/4)),u.setSize(c.width,c.height),g.material.uniforms.pixel.value.set(1/z,1/b),s&&x!=="low"&&!p&&(p=ef(e,t,a,l.texture.type,nn)),p?.setSize(z,b)}function y(z=!1){if(h=!1,p&&x==="high")o?.start(),p.render(e,l),o?.render(p.beautyRenderTarget,l);else{const S=m();h=x==="medium"&&!!p&&!!o?.start(!0),e.setRenderTarget(S),e.render(t,a),h&&(v.material.uniforms.source.value=S.texture,e.setRenderTarget(l),v.render(e),o.render(S,l))}const b=z&&x!=="low"&&p,F=b?d.render(e,m(),p.beautyRenderTarget.depthTexture):m().texture;b||d.forget(),g.material.uniforms.image.value=F;const T=s&&x!=="low";if(g.material.uniforms.glow.value=T?.118:0,T){const S=f.material.uniforms;S.image.value=F,S.stepUV.value.set(1/c.width,0),S.threshold.value=!0,e.setRenderTarget(c),f.render(e),S.image.value=c.texture,S.stepUV.value.set(0,1/c.height),S.threshold.value=!1,e.setRenderTarget(u),f.render(e)}e.setRenderTarget(null),g.render(e)}async function P(){const z=e.getRenderTarget(),b=e.shadowMap.needsUpdate;try{e.setRenderTarget(l);const F=e.compileAsync(t,a);if(e.setRenderTarget(z),await F,!n)return;const T=new ja(82,2,.16,15);T.position.set(1.09,1.85,7.92),T.lookAt(.94,1.43,0);const S=p?.beautyRenderTarget.samples;for(const A of S?[S,0]:[0]){const M=new Pt(48,24,{type:l.texture.type,samples:A,depthTexture:A?new Ni(48,24,Ki):null});try{e.setRenderTarget(M),e.render(t,T)}finally{e.setRenderTarget(z),M.dispose()}}}finally{e.setRenderTarget(z),e.shadowMap.needsUpdate=b}}return{render:y,size:w,prepare:P}}function np(e){for(const t of[!0,!1]){Ua(e,t);const a=e.geometry;if(a.hasAttribute("wickHeight"))continue;a.computeBoundingBox();const n=a.boundingBox.min.y,r=Math.max(1e-5,a.boundingBox.max.y-n),o=a.getAttribute("position"),s=new Float32Array(o.count);for(let i=0;i<s.length;i++)s[i]=Math.max(0,Math.min(1,(o.getY(i)-n)/r));a.setAttribute("wickHeight",new Nt(s,1))}}function op(e,t){const a=e.name==="flame";e.name==="beeswax"&&e.emissive.setHex(16748602).multiplyScalar(2.58),xe(e,a?"wick":"honeyWax",{wickTime:t},n=>{n.vertexShader=`uniform float wickTime; attribute float wickHeight; varying float tip;
`+n.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      tip=wickHeight;
      ${a?`
        float phase=dot(vec2(4.11,5.2),modelMatrix[3].xz);
        float t=wickTime+phase;
        float wag=sin(5.8*t)+.52*sin(12.9*t)+.14*sin(18.1*t);
        float bend=tip*tip/max(.071,length(modelMatrix[1].xyz));
        transformed.x+=.0023*wag*bend;
        transformed.z+=.0012*sin(7.41*t+.64)*bend;
        transformed.y+=.0017*cos(10.24*t)*bend;
      `:""}
    `),n.fragmentShader=`varying float tip;
`+n.fragmentShader.replace("#include <emissivemap_fragment>",`
      #include <emissivemap_fragment>
      float h=clamp(tip,0.,1.);
      ${a?`
        totalEmissiveRadiance*=mix(vec3(.181,.399,.89),vec3(1.,.916,.746),smoothstep(.02,.36,h));
        totalEmissiveRadiance*=mix(vec3(1.),vec3(.728,.265,.081),smoothstep(.5,1.,h));
      `:`
        totalEmissiveRadiance*=.018+.251*pow(h,4.5);
      `}
    `)})}function rp(e){const t=[],a=[],n=matchMedia("(prefers-reduced-motion: reduce)").matches;function r(){const l=new Ge({uniforms:{age:{value:0}},transparent:!0,depthWrite:!1,side:Xt,forceSinglePass:!0,vertexShader:`
        uniform float age;
        varying vec2 f;
        void main(){
          f=uv;
          float v=uv.y;
          float t=age-v;
          float h=max(0.,.268*t-.012*t*t);
          float drift=.091*h+.064*t*sin(6.3*h+age*2.8)+.051*t*sin(2.68*age-24.73*h);
          vec4 p=modelViewMatrix*vec4(drift,h,.049*h*sin(6.4*t),1.);
          p.x+=(uv.x-.5)*(.016+.087*t+.071*t*t);
          gl_Position=projectionMatrix*p;
        }`,fragmentShader:`
        uniform float age;
        varying vec2 f;
        void main(){
          float t=age-f.y;
          if(t<=0.)discard;
          float x=2.*f.x-1.;
          float fade=smoothstep(0.,.26,f.y)*(1.-smoothstep(.631,1.,f.y));
          float softness=exp(-5.7*x*x)*fade*(1.-smoothstep(.19,1.29,t));
          gl_FragColor=vec4(.42,.416,.401,.423*softness/(1.+t*2.58));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}),c=new rt(new $t(1,1,1,46),l);return c.visible=!1,c.name="Wisp",e.add(c),a.push(c),c}function o(l,c,u){const d=a.find(g=>g.visible&&g.userData.id===l.id);if(d&&(d.visible=!1),!c||n)return;const f=a.find(g=>!g.visible)||(a.length<3?r():a.reduce((g,p)=>g.userData.at<p.userData.at?g:p));f.position.set(l.x,l.y+(l.kind==="Lantern"?.338:.214),l.z),f.visible=!0,f.userData={at:u,id:l.id}}function s(l,c,u){for(const f of a)if(f.visible){const g=l-f.userData.at;f.material.uniforms.age.value=g,(g>2.32||g<0)&&(f.visible=!1)}u.intensity=0;let d=9;for(const{root:f,x:g,y:p,z:x,lantern:v,glow:h}of t){const m=f.visible&&!f.userData.stowed;if(h&&(h.visible=m),!m)continue;const w=l+g*.82+x,y=n?1:1+.047*Math.cos(w*8.18)+.023*Math.sin(w*12.47);h&&(h.material.opacity=y*(v?.157:.118)),!v&&!u.intensity?(u.position.set(g,p,x),u.intensity=.209*y):d<c.length&&c[d++].set(g,p,x,(v?.106:.071)*y)}for(;d<c.length;)c[d++].w=0}function i(l,c){const u=c.kind==="Lantern";t.push({root:l,x:c.x,y:c.y+(u?.188:.228),z:c.z,lantern:u,glow:l.children.find(d=>d.isSprite)})}return{animate:s,add:i,switchAt:o,reset:()=>{t.length=0}}}async function sp(){const e={},t={},[a]=await Promise.all([_e("kurbits"),...["pine","grain","milk","linen","wool","fleece","plait","cane","square","mosaic"].map(async v=>e[v]=await ra(v)),...["check","stripe","bud","dobby","bell","briar","plaid","tick","selbu"].map(async v=>t[v]=await _e("print-"+v,!1))]),n=new Pe,r=new Pe;function o(v,h){n.set(h),v.r/=n.r,v.g/=n.g,v.b/=n.b}function s(v,h,m,w){const y=h==="mosaic";Object.assign(v,e[y?"mosaic":"square"]),v.normalScale.set(.856,-.856),v.color.set(16777215),v.roughness=1.022,xe(v,"tile-"+h,{motif:{value:new Pe(m)},bodyGlaze:{value:new Pe(w)}},P=>{const B=y?`
        float dark=1.-smoothstep(.119,.181,tileLight);
        float grout=smoothstep(.124,.21,tileLight)*(1.-smoothstep(.231,.406,tileLight));
        float variation=mix(tileLight/.721,tileLight/.099,dark);
      `:`
        float dark=${h==="stone"?"1.":"abs(mod(dot(floor(vMapUv*4.),vec2(1.)),2.))"};
        vec2 groove=abs(fract(vMapUv*4.)-.5);
        float edge=max(groove.x,groove.y);
        float grout=max(1.-smoothstep(.266,.476,tileLight),smoothstep(.478,.495,edge));
        float variation=tileLight/.724;
      `;P.fragmentShader=`uniform vec3 motif; uniform vec3 bodyGlaze;
`+P.fragmentShader.replace("#include <map_fragment>",`
        vec3 tileRGB=texture2D(map,vMapUv).rgb;
        float tileLight=dot(tileRGB,vec3(.2126,.7152,.0722));
        ${B}
        vec3 clay=mix(bodyGlaze,motif,dark)*clamp(variation,.74,1.23);
        diffuseColor.rgb*=mix(clay,vec3(.228,.195,.169),grout);
      `)})}function i(v,[h,m,w=ml(h)],y){if(y==="tile")return s(v,h,m,w);if(["crystal","petal","soap","band","basket","icing","berry"].includes(y)){v.color.set(m);return}const P=y==="paint"&&t[h],B=y==="wood"||y==="paint"&&!P,z=y==="metal",b=y==="pottery",F={oil:"pine",oak:"grain",wear:"milk"}[h]||h,T=P?e.milk:e[F]||e.linen,S=t[h];if(!z&&!b){Object.assign(v,T);const A=v.name==="Horse"?.226:.66;v.normalScale.set(A,-A)}if(v.color.set(m),h==="selbu"){const A=v.name==="Runner"?1:.114;Object.assign(v,e.wool),v.color.set(16777215),v.roughness=1,xe(v,"eightPetal",{loom:{value:t.selbu},motif:{value:new Pe(m)},bodyWool:{value:new Pe(w)},loomScale:{value:A}},M=>{M.fragmentShader=`uniform sampler2D loom; uniform vec3 motif; uniform vec3 bodyWool; uniform float loomScale;
`+M.fragmentShader.replace("#include <map_fragment>",`
          vec2 thread=vMapUv*loomScale;
          if(loomScale<.5)thread+=vec2(.5);
          vec3 printMask=texture2D(loom,thread).rgb;
          vec3 strand=mix(bodyWool,motif,printMask.r);
          strand=mix(strand,vec3(.052,.075,.094),printMask.g);
          strand=mix(strand,vec3(.418,.266,.116),printMask.b);
          vec3 lint=texture2D(map,thread*vec2(4.8,3.5)).rgb;
          diffuseColor.rgb*=strand*pow(lint,vec3(1.61))*1.32;
        `)});return}if(B)o(v.color,F==="pine"?13346683:F==="grain"?14208449:15657699),v.roughness={pine:1.02,oil:.73,oak:.94,milk:.94,wear:1.11}[h],h==="wear"&&xe(v,"worn",{},A=>{A.fragmentShader=A.fragmentShader.replace("#include <map_fragment>",`
          #include <map_fragment>
          float patina=1.-smoothstep(.398,.59,sampledDiffuseColor.r);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.256,.139,.066),patina*.69);
        `)});else if(z)v.metalness=h==="iron"?.61:.86,v.roughness={iron:.53,brass:.338,steel:.244}[h];else if(b)v.metalness=h==="enamel"?.125:0,v.roughness={clay:.84,enamel:.256,porcelain:.2}[h];else if(v.roughness=h==="cane"?.91:1.04,h==="cane"&&o(v.color,14268289),S){const A=r.copy(v.color).clone(),M={Coverlet:1.028,Eider:3.75,Runner:3.9,BenchPad:1.09,BackLinen:1.09,SeatLinen:1.69,Boucle:1.493,LooseSeat:1.53,CurtainPrint:1.22,Drape:1.27}[v.name]||1,C=new Pe(w);v.color.set(16777215);const R=P?`
          vec3 board=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
          vec2 patternUv=vec2(board.x+board.z,-board.y)*printScale;
        `:"vec2 patternUv=vMapUv*printScale;";xe(v,P?"printedWall":"print",{inkMask:{value:S},inkColor:{value:A},paper:{value:C},printScale:{value:P?h==="bell"?.928:1.17:h==="briar"?M*.637:M}},j=>{j.fragmentShader=`uniform sampler2D inkMask; uniform vec3 inkColor; uniform vec3 paper; uniform float printScale;
`+j.fragmentShader.replace("#include <map_fragment>",`
            #include <map_fragment>
            ${R}
            vec3 printMask=texture2D(inkMask,patternUv).rgb;
            vec3 dye=mix(paper,inkColor,printMask.r);
            dye=mix(dye,vec3(.163,.231,.12),printMask.g);
            dye=mix(dye,vec3(.72,.409,.127),printMask.b);
            diffuseColor.rgb*=dye;
          `)})}}function l(v){const h=v.clone(),m=v.customProgramCacheKey();return h.customProgramCacheKey=()=>m,h.onBeforeCompile=v.onBeforeCompile,h}function c(v,h){const m=new Map(Ul.map(P=>[P.name,P])),w=[];v.traverse(P=>{if(!P.isMesh)return;const B=m.get(P.material.name);B&&w.push({...B,o:P,original:P.material,last:void 0})});function y(P){let B=!1;for(const z of w){const{area:b,slot:F,o:T,original:S,part:A}=z,M=P[b]?.[F],C=M?.join();if(C===z.last)continue;if(B=!0,z.last=C,T.material!==S&&(h.delete(T.material),T.material.dispose()),!M){T.material=S;continue}const R=l(S);i(R,M,A.group),R.lightMap&&h.add(R),T.material=R}return B}return y}const u=new Map;function d(v){v.traverse(h=>{u.has(h.material)&&(u.delete(h.material),h.material.dispose())})}function f(v,h,m,w=!1){const y=qt[h.kind];let P;Zr(h)&&v.add(m.get(h.kind==="FarmTable"?"LongRunner":"TableLinen").clone()),v.traverse(B=>{if(!B.isMesh)return;const z=B.material,b=y&&Object.entries(y.parts).find(([,M])=>M.names.includes(z.name)),F=b&&vl(y,h.style,b[0]),T=z.name==="BlueSprig"&&h.style?.edge?.[1];if(h.style?.dark&&z.name==="flame"){P=B;return}const S=h.style?.dark&&["Opal","Tulip","Pleat","LanternCore","beeswax"].includes(z.name);if(!F&&!T&&!w&&!S)return;const A=l(z);F&&i(A,F,b[1].group),T&&xe(A,"inkOverride",{},M=>{M.uniforms.flowBlue={value:new Pe(T)}}),S&&A.emissive.setScalar(0),w||u.set(A,z),B.material=A}),P?.removeFromParent()}function g(){for(const[v,h]of u)v.envMapIntensity=h.envMapIntensity,v.envMap=h.envMap}function p(v){xe(v,"transfer",{flowerInk:{value:t.briar},flowBlue:{value:new Pe(4745093)}},h=>{h.vertexShader=`varying vec2 wareUv;
`+h.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
wareUv=uv;`),h.fragmentShader=`varying vec2 wareUv; uniform sampler2D flowerInk; uniform vec3 flowBlue;
`+h.fragmentShader.replace("#include <color_fragment>",`
        vec3 ceramicMark=texture2D(flowerInk,wareUv).rgb;
        float underglaze=clamp(dot(ceramicMark,vec3(1.485,1.17,.88)),0.,1.);
        diffuseColor.rgb=mix(diffuseColor.rgb,flowBlue,underglaze);
        #include <color_fragment>
      `)})}function x(v){i(v,qt.Dala.parts.frame.initial,"wood"),xe(v,"kurbits",{brushPlate:{value:a}},h=>{h.fragmentShader=`uniform sampler2D brushPlate;
`+h.fragmentShader.replace("#include <color_fragment>",`
        vec4 brush=texture2D(brushPlate,vMapUv);
        float wear=clamp(sampledDiffuseColor.g*1.094,.61,1.12);
        diffuseColor.rgb=mix(diffuseColor.rgb,brush.rgb*wear,brush.a*.966);
        #include <color_fragment>
      `)})}return{furnish:f,release:d,adjust:g,interior:c,transfer:p,kurbits:x}}async function ip(e){const[t,a,n,r,o,s]=await Promise.all([xt("interior"),xt("furniture"),_e("room-ao",!1),_e("room-light"),_e("room-probe"),sp()]);await Promise.all([Kt(t),Kt(a)]),n.channel=r.channel=1;for(const Z of[n,r])Z.wrapS=Z.wrapT=ua;const i=t.getObjectByName("Interior"),l=new Set,c=Array.from({length:12},()=>new Wt),u=new Wt(0,0,0,0),d=new Wt(0,0,0,0),f=new de,g=g1(),p={value:!1},x={value:0};function v(Z,$=!1,re=!1){$&&xe(Z,"dimCeiling",{roomFill:{value:f},section:p},Q=>{const ve=Ma.lights_fragment_maps.replace("irradiance += lightMapIrradiance;",`
        vec3 place=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
        if(section&&place.y>2.51)discard;
        float fill=place.x<4.32?roomFill.x:place.z<-.62?roomFill.z:roomFill.y;
        irradiance+=lightMapIrradiance*fill;
      `);Q.fragmentShader=`uniform bool section; uniform vec3 roomFill;
`+Q.fragmentShader.replace("#include <lights_fragment_maps>",ve)}),xe(Z,$?"lampBounceWall":re?"lampBouncePerson":"lampBounce",{portraitBounce:{value:f},lamplight:{value:c},daylight:{value:g.dimmers},coldBox:{value:u},coldDoors:{value:d}},Q=>{Q.fragmentShader=`uniform vec3 portraitBounce;uniform vec4 coldBox,coldDoors; uniform vec3 daylight; uniform vec4 lamplight[12];
`+Q.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 local=(vec4(vViewPosition,0.)*viewMatrix).xyz-cameraPosition;
        vec3 facing=(vec4(normal,0.)*viewMatrix).xyz;
        float wing=step(4.32,-local.x);
        float roomIndex=wing*(1.+step(.62,local.z));
        ${re?"float inside=step(abs(local.x),12.);float pantry=0.;":""}
        float linenFill=roomIndex<.5?daylight.x:roomIndex<1.5?daylight.y:daylight.z;
        outgoingLight-=reflectedLight.indirectDiffuse*(1.-linenFill)*${$?"1.":"inside*(1.-pantry)"};
        vec3 pool=vec3(0.);
        ${$?"":`
          if(pantry>0.){
            vec3 fromLamp=vec3(-8.662,3.169,.327)+local;
            float radius2=dot(fromLamp,fromLamp);
            float tilt=max(0.,dot(facing,fromLamp)*inversesqrt(.019+radius2));
            pool+=pantry*vec3(.914,.554,.293)*(.116+1.12*tilt/(.478+radius2));
          }
        `}
        for(int i=0;i<12;i++){
          vec4 lamp=lamplight[i];
          if(lamp.w==0.)continue;
          vec3 dLamp=lamp.xyz+local;
          float q=dot(dLamp,dLamp);
          float incidence=max(.045,dot(facing,dLamp)*inversesqrt(.03+q));
          if(i<5){
            if(q>12.96)continue;
            float match=step(4.32,lamp.x)*(1.+step(lamp.z,-.62));
            float side=abs(match-roomIndex)<.5?1.:.067;
            float shield=mix(.086,1.,smoothstep(-.28,.53,dLamp.y));
            float energy=lamp.w*side*shield*(1.-smoothstep(5.2,12.96,q))*incidence/(.67+q);
            pool+=vec3(1.,.681,.416)*energy*${$?".662":"1."};
          }else if(i>=9){
            if(q>.985)continue;
            float energy=lamp.w*(1.-smoothstep(.196,.983,q))*incidence/(.029+q);
            pool+=vec3(1.,.451,.163)*energy;
          }else{
            float energy=lamp.w*(1.-smoothstep(.39,1.74,q))*incidence/(.144+q);
            pool+=vec3(1.,.539,.234)*energy;
          }
        }
        if(coldDoors.w>0.){
          vec3 localShelf=-local-coldBox.xyz;
          float freeze=step(1.17,localShelf.y);
          vec3 lampOffset=vec3(coldDoors.x,.0,coldBox.w);
          vec2 insideBox=vec2(dot(localShelf.xz,vec2(coldBox.w,-coldDoors.x)),dot(localShelf,lampOffset));
          float strength=mix(coldDoors.y,coldDoors.z,freeze);
          if(strength>.0&&abs(insideBox.x)<.583&&insideBox.y>-.269&&insideBox.y<1.043){
            vec3 rayLamp=-lampOffset*.131-localShelf;
            rayLamp.y+=mix(1.096,1.628,freeze);
            float range2=dot(rayLamp,rayLamp);
            float across=1.-smoothstep(.278,.576,abs(insideBox.x));
            float fade=(1.-smoothstep(.109,.837,range2))*across;
            float lightDot=max(0.,dot(facing,rayLamp)*inversesqrt(range2+.003));
            float occlusion=.59+.41*smoothstep(-.212,.117,insideBox.y);
            float lower=1.-smoothstep(.19,.671,abs(rayLamp.y));
            pool+=vec3(.817,.933,1.)*(.054+.129*lightDot)*occlusion*fade*strength*lower/(.097+range2);
          }
        }
        ${re?`
          // Warm ceiling light bounced by the white planks and mirror wall.
          float fill=roomIndex<.5?portraitBounce.x:roomIndex<1.5?portraitBounce.y:portraitBounce.z;
          vec3 toPane=normalize(cameraPosition+local);
          vec3 windowLight=normalize(toPane+.68*vec3(toPane.z,.957,-toPane.x));
          float soft=clamp(.18+dot(facing,windowLight)*.779,.02,1.);
          pool+=vec3(1.,.786,.623)*(.055+.31*soft)*max(.099,fill-.18)*inside;
        `:""}
        outgoingLight+=diffuseColor.rgb*pool*(1.-metalnessFactor*.83);
        #include <opaque_fragment>
      `)})}const{flame:h,lining:m,glass:w}=Zd(e,a,o),y=Vd(e,t,w,v);i.traverse(Z=>{if(!Z.isMesh||!Z.geometry.attributes.uv1)return;const $=Z.material;$.aoMap=n,$.aoMapIntensity=.522,$.lightMap=r,$.lightMapIntensity=6.75,["Floorboard","KFloorboard"].includes($.name)&&$.color.setHex(16049620),["MilkPaint","MainLid","MainEast","MainWest","MainSouth","MainPanel"].includes($.name)&&$.color.multiplyScalar(1.196),["Hewn","WingBeam","BathBeam"].includes($.name)&&$.color.setHex(11835257),l.has($)||(v($,!0),m($),$.name==="Mosaic"&&Cd($,o)),l.add($)});let P=0;const B=s.interior(t,l);function z(Z){B(Z)&&P++}e.add(t);const b=Xn(16744497,1.32,.22);b.position.set(-2.793,1.045,-1.465),e.add(b);const F=new eo(16744497,2.52,3.68);F.position.set(-2.79,1.153,-1.279),e.add(F);const T=F1(),{seconds:S,heat:A}=h.material.uniforms,M=rp(e),C=new Set;a.traverse(Z=>{if(!Z.isMesh)return;const $=Z.material,re=$.name==="flame"||$.name==="LanternCore"||$.name==="beeswax";if(re&&np(Z),!C.has($)){if(re&&op($,S),C.add($),$.envMap=e.environment,$.envMapIntensity=.473,xe($,"indoorFrame",{},Q=>{Q.fragmentShader=Q.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        diffuseColor.rgb=clamp(diffuseColor.rgb,0.,1.);
      `),Q.fragmentShader=Q.fragmentShader.replace("#include <lights_fragment_end>",`
          #include <lights_fragment_end>
          vec3 ws = cameraPosition - (vec4(vViewPosition,0.)*viewMatrix).xyz;
          vec3 wn = (vec4(normal,0.)*viewMatrix).xyz;
          float rangeRoom=max(abs(ws.z),abs(ws.x)-1.15);
          float rangeWing=max(abs(ws.z)+.35,abs(ws.x-5.8)+1.29);
          float inside=1.-smoothstep(3.03,3.3,min(rangeRoom,rangeWing));
          vec2 barnSpace=mat2(.9669,.2552,-.2552,.9669)*(ws.xz-vec2(-8.433,.34));
          float pantry=1.-smoothstep(1.232,1.427,max(abs(barnSpace.x),abs(barnSpace.y)+.116));
          inside=max(inside,pantry);
      `)}),$.name==="Hazel"&&($.visible=!1),$.name==="ChillBulb"&&$.emissive.setRGB(1.393,1.187,.983),$.name==="ColdLiner"&&$.emissive.setRGB(.037,.038,.033),$.name==="Opal"&&xe($,"opalLamp",{},Q=>{Q.fragmentShader=Q.fragmentShader.replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        float depth=clamp(dot(normal,normalize(vViewPosition)),0.,1.);
        totalEmissiveRadiance*=vec3(.241,.216,.172)+1.36*pow(depth,1.614);
      `)}),["Pleat","Tulip"].includes($.name)&&xe($,"lampWeave",{},Q=>{Q.fragmentShader=Q.fragmentShader.replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        totalEmissiveRadiance*=.126+diffuseColor.rgb*.948;
      `)}),["CurtainPrint","Hem","Skirt"].includes($.name)){const Q=$.name==="CurtainPrint",ve=$.customProgramCacheKey();$.customProgramCacheKey=()=>ve+(Q?"glow":"thread");const De=$.onBeforeCompile;$.onBeforeCompile=(me,D)=>{De(me,D),me.fragmentShader=me.fragmentShader.replace("#include <opaque_fragment>",`
          outgoingLight+=diffuseColor.rgb*${Q?"vec3(.513,.47,.392)":"vec3(.246,.205,.153)"}*envMapIntensity;
          #include <opaque_fragment>
        `)}}["Teddy","Paw"].includes($.name)&&xe($,"felt",{},Q=>{Q.fragmentShader=Q.fragmentShader.replace("#include <opaque_fragment>",`
          vec3 woolEye=normalize(cameraPosition-ws);
          float nap=pow(1.-clamp(dot(wn,woolEye),0.,1.),2.12);
          float window=.38+.45*max(dot(wn,normalize(vec3(-.41,.62,-.65))),0.);
          outgoingLight+=sqrt(max(diffuseColor.rgb,vec3(0.)))*nap*window*envMapIntensity*.72;
          #include <opaque_fragment>
        `)}),$.name==="BlueSprig"&&s.transfer($),$.name==="Horse"&&s.kurbits($),Pd($,o,T),$.name!=="Silvering"&&v($),["Leaf","Brush","MeadowFlowers"].includes($.name)&&xe($,"snowDust",{snowDust:x},Q=>{Q.fragmentShader=`uniform float snowDust;
`+Q.fragmentShader.replace("#include <opaque_fragment>",`
          float ice=(1.-inside)*snowDust*clamp((wn.y+.38)*.61,.065,.751);
          outgoingLight=mix(outgoingLight,vec3(.62,.697,.831)*envMapIntensity,ice);
          #include <opaque_fragment>
        `)})}}),O1(a.getObjectByName("Cat"),S),_u(a.getObjectByName("Cat"));const R=new Re;R.name="Furniture",e.add(R);const j=new Map;for(const Z of a.children)j.set(Z.name,Z);const L=new eo(16756562,.29,1.52);e.add(L);const k=Z=>JSON.stringify(Z.style||null);function O(Z,$=zt(Z),re=!1){const Q=new Re;return Q.add(j.get($).clone()),s.furnish(Q,Z,j,re),Z.kind==="Curtain"&&h1(Q,Z),(Z.kind==="Bed"||Z.kind==="Blanket"&&Z.draped)&&cc(Q),Q}function E(Z,$=zt(Z)){const re=Z.kind,Q=ce[re],ve=new Re,De=O(Z,$);if(ve.userData.style=k(Z),ve.userData.visual=$,ve.name=re,ve.add(De),re==="Coffee"&&ve.add(hc(S,{value:0},!0)),!(re==="Blanket"&&Z.draped)&&!Q.flat&&!Q.ceiling&&!Q.window&&!Q.wall&&Z.hook==null){const me=re===$&&Q.drape,D=hr((me?re==="Throw"?.548:1.433:Q.w)*1.83,(me?.517:Q.d)*1.84,re==="Goblet"||re==="TeaGlass"?.338:Q.small?.61:.74);me&&re==="Throw"&&(D.position.z=.21),D.position.y=me?-.006:.0025,Q.small&&(D.material.polygonOffsetFactor=0),me&&(D.material.polygonOffset=!1),D.userData.fx=!0,D.userData.footprint=!0,ve.add(D)}if(Q.wall){const me=hr(Q.w*1.47,Q.h*1.47,.533);me.position.set(.008,Q.h*.451,-Q.d*.5+.003),me.rotation.x=0,me.userData.fx=!0,ve.add(me)}if(Z.style?.dark)return ve;if(Q.ceiling||re==="Sconce"){const me=Xn(16759666,Q.ceiling?1.112:.514,Q.ceiling?.168:.219);me.position.set(0,Q.ceiling?.023:$==="SwanNeck"?.115:.227,Q.ceiling?0:.056),me.userData.fx=!0,ve.add(me)}if(re==="Candle"||re==="Lamp"||re==="CornerLamp"||re==="Lantern"){const me=Xn(16757595,re==="Lamp"?.89:re==="CornerLamp"?.55:re==="Lantern"?.372:.193,re==="Lamp"||re==="CornerLamp"?.19:.36,re==="Lantern"?.074:re==="Candle"?.087:0);me.position.y=re==="Lamp"?1.297:re==="CornerLamp"?.371:re==="Lantern"?.181:.221,me.userData.fx=!0,ve.add(me)}return ve}const N=new yn(new $t(1,1),new Ei({map:Hr(),transparent:!0,color:1445385,depthWrite:!1,opacity:.72,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-3}),1024);N.userData.fx=!0,N.frustumCulled=!1,e.add(N);function Y(Z,$){const re={Potting:[.554,.235],Ladder:[.306,.333],Wing:[.304,.312],WindowSeat:[.698,.171],Console:[.497,.174],Bedside:[.186,.158],FarmTable:[.657,.309],Chest:[.389,.168],Armoire:[.34,.192],Bathtub:[.234,.524],Fridge:[.279,.253],Sofa:[.89,.335],Table:[.35,.35],Chair:[.213,.207],Bed:[.736,.998],TeaTable:[.451,.242],Bench:[.6,.23],Shelf:[.5,.14]}[$],Q=(ve,De,me=.26,D=.003)=>{if(N.count>=1024)return;const J=new Ne().makeRotationX(-Math.PI/2);J.scale(new de(me,me,1)),J.setPosition(ve,D,De),N.setMatrixAt(N.count++,J.premultiply(Z.matrixWorld))};if(Z.userData.visual==="Trestle")for(let ve=0;ve<3;ve++)Q(.48*Math.cos(ve*Math.PI*2/3+Math.PI/2),-.48*Math.sin(ve*Math.PI*2/3+Math.PI/2),.29);else if(Z.userData.visual==="SquareStool")for(const ve of[-1,1])for(const De of[-1,1])Q(ve*.142,De*.142,.16);else if(re)for(const ve of[-1,1])for(const De of[-1,1])Q(ve*re[0],De*re[1]);if(Z.userData.visual==="Stool")for(let ve=0;ve<3;ve++)Q(Math.cos(Math.PI*2*ve/3)*.179,-Math.sin(Math.PI*2*ve/3)*.179,.177);if($==="Coffee"&&(Q(-.158,-.065,.27),Q(-.164,.102,.177),Q(.057,-.11,.177),Q(.121,.083,.254)),$==="Lamp"&&Q(0,0,.72),$==="TeaTable")for(const ve of[-1,1])for(const De of[-1,1])Q(.451*ve,.242*De,.192,.018)}const V=new Map,_=new Map;function q(Z,$){return $&&Z&&zt($)===Z.userData.visual&&k($)===Z.userData.style}function K(Z){const $=new Re;for(const re of Z){if(ce[re.kind].category!==2||V.has(re.id))continue;const Q=E(re);_.set(re.id,Q),$.add(Q)}return $}function I(Z){u1(Z),s.release(Z),Z.children.filter($=>$.userData.fx).forEach($=>{$.isMesh&&$.geometry.dispose(),$.material.dispose()})}let U=[];function ae(Z,$=Z){U=Z,P++;const re=new Map(Z.map(D=>[D.id,D])),Q=$===Z?re:new Map($.map(D=>[D.id,D]));for(const[D,J]of _)q(J,Q.get(D))||(_.delete(D),I(J));for(const[D,J]of V)q(J,re.get(D))||(J.removeFromParent(),ce[J.name].category===2&&q(J,Q.get(D))?_.set(D,J):I(J),V.delete(D));M.reset();for(const D of c)D.w=0;f.set(.42,.397,.448);let ve=0,De=7;for(const D of Z){let J=V.get(D.id);if(!J){const ee=_.get(D.id);q(ee,D)?(_.delete(D.id),ee.removeFromParent(),ee.visible=!0,ee.traverse(le=>{le.isMesh&&(le.visible=!0)}),ee.children[0].visible=!0,J=ee):J=E(D),J.userData.id=D.id,V.set(D.id,J),R.add(J)}J.position.set(D.x,D.y,D.z),J.rotation.y=D.angle;const ie=J.children.find(ee=>ee.userData.footprint);if(ie&&(ie.visible=!!D.parent||Yt(D.x,D.z)),ce[D.kind].window&&(J.scale.x=(Lt(D)?.w||1.39)/1.39),!D.style?.dark){if(J.visible&&D.kind==="Pendant"){const ee=D.x<4.32?"x":D.z<-.62?"z":"y";f[ee]=Math.min(1.12,f[ee]+{x:.29,y:.603,z:.552}[ee])}if(J.visible&&D.kind==="Pendant"&&ve<5){const ee=zt(D);c[ve++].set(D.x,D.y+.032,D.z,ee==="RushPendant"?.628:ee==="PorcelainLamp"?.694:.819)}if(J.visible&&D.kind==="Sconce"&&De<9&&c[De++].set(D.x+.074*Math.sin(D.angle),D.y+(zt(D)==="Sconce"?.246:.107),D.z+.074*Math.cos(D.angle),.168),J.visible&&(D.kind==="CornerLamp"||D.kind==="Lamp")){const ee=D.kind==="Lamp",le=c[5+ +ee];le.w||le.set(D.x,D.y+(ee?1.308:.357),D.z,ee?.244:.153)}(D.kind==="Candle"||D.kind==="Lantern")&&M.add(J,D)}}R.updateMatrixWorld(),d1(Z,V,j),g.arrange(Z,V),N.count=0;const me=[];for(const D of V.values())D.visible&&(dn(D),et(D.position.x,D.position.z)?Y(D,D.name):me.push(D));N.userData.interior=N.count;for(const D of me)Y(D,D.name);N.instanceMatrix.needsUpdate=!0}ae(Sa().filter(Z=>ce[Z.kind].category!==2));function ne(Z){h.material.uniforms.seconds.value=Z,F.intensity=(2.27+.24*Math.sin(Z*4.1)+.077*Math.cos(Z*13.8))*(1+A.value*.718),b.material.opacity=.057+Math.sin(Z*5.1)*.009+.033*A.value,M.animate(Z,c,L)}return{get layout(){return U},wicks:M,hatch:y,fixed:t,softLight:v,coldBox:u,coldDoors:d,curtains:g,probe:o,section:p,points:N,silver:T,get revision(){return P},refinish:z,frost:x,items:R,place:ae,winterStock:K,make:E,instance:O,studio:s,roots:V,templates:j,animate:ne,warmSurfaces:l,candleLight:L,heat:A,flame:h,glow:b,fire:F}}const lp=e=>Math.pow(Math.min(100,Math.max(0,e))*.02,2.3);function cp(e,t,a,n){let r=0,o=0,s=0;if(t>.001&&n>.005){const l=Math.cos(e.yaw||0),c=Math.sin(e.yaw||0);for(const u of Tt){if(u.x>4.3!=e.x>4.3||u.x>4.3&&u.z<-.62!=e.z<-.62)continue;const d=u.x-e.x,f=u.z-e.z,g=d*d+f*f;if(g>=14)continue;const p=.86/(.78+g);r=Math.max(r,p);const x=(d*l-f*c)/Math.sqrt(.143+g);o+=p*p*(1-x),s+=p*p*(1+x)}}const i=t*Math.min(1,r);return{near:i,pan:.773*(s-o)/(.003+o+s),bead:i*a,runoff:i*Math.max(0,n-a*.723)}}function Li(e,t=!1){const a=new Float32Array(Math.round(e*(t?.243:.147))),n=Math.random(),r=.72+.58*n,o=t?.072:.031,s=(t?645:1660)/r,i=(t?.012:.0063)*r;for(const[l,c]of[[0,1],[o*.234,.214],[o*(.78+n*.353),t?.594:.071]]){const u=Math.round(e*l),d=2*Math.PI*s;let f=0;for(let g=u;g<a.length;g++){const p=(g-u)/e,x=Math.exp(-p/i)*Math.min(1,p*7e3),v=Math.random()*2-1;f=f*.554+v*.446;const h=.36*v+.827*f,m=Math.sin(d*p*(1.04-1.556*p))*.173+Math.sin(d*p*.413)*.129,w=Math.exp(-p*503)*h*.914;a[g]+=(m+h*.621+w)*x*c}}return a}const fr=e=>Math.min(1,Math.max(0,e)),Te=(e,t)=>e+(t-e)*Math.random(),gc=2*Math.PI;function fp(e,t,a,n){const{x:r,y:o,z:s,w:i}=a.year.value,{z:l,w:c}=a.weather.value,u=a.night.value,d=a.daytime.value,f=a.dawn.value,g=1-.866*t,p=fr((-e.z-4.1)/7.7),x=(.715+.173*Math.cos(.552*n)+.112*Math.sin(1.394*n))*g*a.windGain.value,v=.49+.197*Math.sin(2.36*n)+.217*Math.sin(n*.93)+.093*Math.cos(n*3.28),h=fr(.43+.377*Math.sin(n*1.813+.667*Math.sin(n*.421))+.293*Math.sin(n*3.11-.436)),m=(1-.783*l)*(1-.811*(a.snowfall?.value||0)),w=(r*.713+o*.911+s*1.276)*(1-.576*c);return{low:.115*x*(1+.187*i),cut:171+x*113-i*38,air:.009*x*(1+i*.283),frost:i*x*(.025+.012*Math.cos(n*.794)),leaves:.0165*x*v*w*(1-.38*u),foam:g*p*(.014+.048*h)*a.waveScale.value,wash:g*p*(.046+.068*h),shower:l*(1-.739*t),eaves:l*(.233+.622*t+.145*fr((7.72-Math.max(Math.abs(e.x),Math.abs(e.z)))/2.813)),song:m*r*(1-u)*(.724+.461*f-.173*d)*g,insects:m*o*(.421-.285*f-.231*d+.438*u)*g,crackle:s*g*(1-.738*c)}}function Ti(e,t){const a=new Float32Array(Math.ceil(e*(t?1.014:1.464))),n=Math.floor(t?Te(2,6):Te(9,26)),r=t?Te(2173,3053):Te(3870,5120),o=Te(.025,.044),s=Te(-.47,.43);let i=0;for(let l=0;l<n;l++){const c=t?Te(.038,.127):o*Te(.328,.779),u=Math.ceil(e*c),d=i,f=r*(t?Te(.873,1.183):Te(.991,1.009)),g=t?f*(s+Te(-.248,.34)):f*.027,p=t?f*Te(-.192,.387):f*.021,x=Te(.51,.997)*(t?1:Math.sin((l+.5)*Math.PI/n)**.53);let v=0,h=0;for(let m=0;m<u;m++){const w=m/u,y=m/e;h=h*.973+Te(-1,1);const P=f+(w-.5)*g+p*Math.sin(w*3.29)+h*(t?4.26:17.16);v+=gc*P/e;const B=Math.sin(w*Math.PI)**(t?1.29:.72),z=t?.036:.381,F=(1-z+z*Te(-.13,1))*(Math.sin(v)+.103*Math.sin(v*1.982+.35)+.121*Math.sin(v*1.053));a[d+m]+=x*B*F*(.89+.11*Math.sin(y*131.7))}i+=t?u+Math.round(e*Te(.006,.047)):Math.round(e*o*Te(.82,1.2))}for(const[l,c]of[[.032,.119],[.064,.064],[.107,.046]]){const u=Math.round(e*l);for(let d=u;d<a.length;d++)a[d]+=c*a[d-u]}return a}function up(e){const t=new Float32Array(Math.ceil(e*.568));for(let a=0;a<29;a++){const n=Math.floor(Te(0,.463)*e),r=Te(494,2156),o=Te(.005,.016),s=Te(.038,.451)**1.152;for(let i=0;i<o*e*5;i++){const l=i/e/o,c=Te(-1,1),u=Math.sin(gc*r*i/e*(.79+.034*l));t[n+i]+=(.716*c+.284*u)*Math.exp(-l)*s*Math.min(1,23*l)}}return t}function dp(e,t,a,n,r){const o=a("lowpass",391,0),s=a("bandpass",1249,0),i=a("bandpass",1892,0);function l(T,S,A,M,C){const R=(e.createStereoPanner?[-1,1]:[0]).map(j=>{const L=j?e.createStereoPanner():null;L&&(L.pan.value=A*j,L.connect(r));const k=a(T,S,0,!0,L||r);return k.tone.Q.value=.527,k.source.playbackRate.value=M+j*.0273,k.source.start(0,C+j*.732),{...k,pan:L,s:j}});return(j,L,k)=>{for(const{tone:O,gain:E,pan:N,s:Y}of R)n(E,j,.19),N&&n(N.pan,Math.max(-1,Math.min(1,Y*A+L)),.17),k&&n(O.frequency,k,.216)}}const c=l("bandpass",2626,.706,.956,2.89),u=l("lowpass",1067,.412,1.015,3.973),d=a("bandpass",437,0);d.tone.Q.value=8.764,d.source.start(0,2.146);const f=e.createGain(),g=e.createGain(),p=e.createBiquadFilter();p.type="lowpass",p.frequency.value=4688,f.gain.value=g.gain.value=0,f.connect(p).connect(r),g.connect(p);const x=e.createGain(),v=e.createGain(),h=e.createGain(),m=e.createBiquadFilter();m.type="lowpass",m.frequency.value=7840,h.gain.value=0,h.connect(m).connect(r);for(const T of[x,v])T.gain.value=0,T.connect(t);for(const[T,S]of[o,s,i].entries())S.tone.Q.value=T===1?1.21:T===2?.784:.527,S.source.playbackRate.value=.779+.059*T,S.source.start(0,.537+T*.916);function w(T,S,A,M){const C=e.createBufferSource(),R=e.createGain(),j=e.createBuffer(1,T.length,e.sampleRate);if(j.getChannelData(0).set(T),C.buffer=j,C.connect(R),R.gain.value=S,e.createStereoPanner){const L=e.createStereoPanner();L.pan.value=A,R.connect(L).connect(M)}else R.connect(M);C.start()}let y=0,P=0,B=0,z=0,b=0;function F(T,S,A,M){const C=fp(T,S,A,M);n(o.gain,C.wash,.421),n(d.gain,C.frost,.336),n(d.tone.frequency,419+178*C.low+19*Math.sin(M*.732)+17*Math.sin(M*1.07),.326),n(s.gain,C.foam,.294),n(i.gain,C.leaves,.229);const R=A.weather.value.z,j=cp(T,S,R,A.weather.value.w),L=.966+.087*Math.sin(M*1.343+Math.cos(M*.31))+.055*Math.sin(M*2.926),k=j.pan*j.near;if(c(.031*C.shower,.391*k),u((.054+.012*R)*C.eaves*L,.479*k,1267-581*S+86*L),n(f.gain,.304*j.bead,.086),n(g.gain,.256*j.runoff,.173),n(p.frequency,2122+j.near*3120,.246),j.bead>.021&&M>=y){const O=Math.max(-1,Math.min(1,j.pan+Te(-.291,.291)));w(Li(e.sampleRate),Te(.042,.116),O,f),y=M+Te(.067,.413)/(.215+R)}if(j.runoff>.041&&M>=P&&(w(Li(e.sampleRate,!0),Te(.04,.084),j.pan*.684,g),P=M+Te(.836,2.717)/(.653+R)),n(m.frequency,7840-6652*S+664*j.near,.146),n(x.gain,C.song,.123),n(v.gain,C.insects,.132),n(h.gain,(.516*C.shower+.391*C.eaves)*L,.145),C.song>.046){if(B||(B=M+.76),M>B){const E=(Math.random()>.547?-1:1)*6.1-T.x,N=5.2-T.z,Y=(E*Math.cos(T.yaw)-N*Math.sin(T.yaw))/Math.max(1,Math.hypot(E,N));w(Ti(e.sampleRate,!0),Te(.014,.027),.687*Y,x),B=M+Te(2.35,5.87)/(1+.58*A.dawn.value)}}else B=0;return C.insects>.053?(z||(z=M+.531),M>z&&(w(Ti(e.sampleRate,!1),Te(.009,.019),Te(-.537,.676),v),z=M+Te(1.27,3.144)/(1+.483*A.night.value))):z=0,C.shower>.028&&M>=b&&(w(up(e.sampleRate),Te(.131,.206),Te(-.641,.731),h),b=M+Te(.276,.428)),C}return F}function pp(){let e,t,a,n,r,o,s,i,l,c,u=0,d=0,f=0,g,p,x,v=0,h=0,m=0;const w=(k,O,E=.12)=>k.setTargetAtTime(O,e.currentTime,E);function y(k,O,E,N=!0,Y=t){const V=e.createBufferSource(),_=e.createBiquadFilter(),q=e.createGain();return V.buffer=n,V.loop=N,_.type=k,_.frequency.value=O,q.gain.value=E,V.connect(_).connect(q).connect(Y),{source:V,tone:_,gain:q.gain}}function P(){const k=window.AudioContext||window.webkitAudioContext;if(!k)return;e=new k,t=e.createGain(),t.gain.value=0,t.connect(e.destination),n=e.createBuffer(1,e.sampleRate*5,e.sampleRate);const O=n.getChannelData(0);for(let V=0;V<O.length;V++)O[V]=Math.random()*2-1;const E=y("lowpass",248,.09);o=E.gain,i=E.tone.frequency,E.source.start();const N=y("bandpass",780,.009);r=N.gain,N.source.start(0,1.42);const Y=y("lowpass",657,0);s=Y.gain,Y.source.start(0,2.6),g=y("bandpass",1772,0),g.tone.Q.value=1.53,g.source.start(0,3.66),p=y("bandpass",387,0),p.tone.Q.value=3.2,p.source.start(0,1.04),x=y("highpass",3821,0),x.source.start(0,.23),a=e.createGain(),a.connect(t),l=dp(e,t,y,w,a)}function B(k,O){if(!e&&!k)try{P()}catch{e=null}e&&(!k&&e.state==="suspended"&&e.resume().catch(()=>{}),O!==void 0&&w(a.gain,lp(O),.087),w(t.gain,k?0:.42,.062))}function z(k,O,E,N=0){const{source:Y,gain:V,tone:_}=y("lowpass",k,0,!1),q=e.currentTime+N;_.frequency.exponentialRampToValueAtTime(k*.37,q+E),V.setValueAtTime(0,q),V.linearRampToValueAtTime(O,q+Math.min(.012,E*.19)),V.exponentialRampToValueAtTime(4e-5,q+E),Y.start(q,Math.random()*4),Y.stop(q+E+.015)}const b=()=>e?.state==="running"&&t.gain.value>1e-4;function F(){if(!b())return;const{source:k,gain:O,tone:E}=y("lowpass",199,0,!1),N=e.currentTime,Y=new Float32Array(1200);for(let V=0;V<Y.length;V++){const _=2.762*V/Y.length,q=.51+.49*Math.cos(_*149.64+1.72*Math.sin(_*4.82)),K=Math.abs(Math.sin(3.157*_+.354));Y[V]=.55*(.138+.862*q*q)*(.231+.769*K)*Math.min(1,_*4,(2.762-_)*1.57)}O.setValueCurveAtTime(Y,N,2.762),E.Q.value=2.96,k.start(N,.77),k.stop(N+2.762)}function T(k){b()&&(z(k?491:245,.185,.153),z(k?963:677,.089,.092,.054),k||z(134,.161,.166,.022))}function S(k,O){if(b()){if(O==="runner"){const{source:E,gain:N}=y("bandpass",k?430:367,0,!1),Y=e.currentTime;N.setValueAtTime(0,Y),N.linearRampToValueAtTime(.045,Y+.176),N.linearRampToValueAtTime(.027,Y+.54),N.linearRampToValueAtTime(0,Y+.686),E.start(Y,Math.random()*2),E.stop(Y+.71),z(280,.143,.116,.672);return}if(O==="WC"){z(831,.059,.096,.029),z(k?530:324,k?.084:.143,.136,.657),k||z(1386,.029,.112,.69);return}if(O&&O!=="Fridge"){const E=k?.022:.637;z(633,.128,.103,E),z(316,.158,.173,E+.031),O==="GlassCabinet"&&z(1727,.024,.136,E+.047);return}k?(z(345,.28,.21),z(1231,.076,.237,.023)):(z(213,.37,.24,.534),z(718,.085,.12,.592))}}function A(k){if(!b())return;const{source:O,gain:E}=y("bandpass",k?654:881,0,!1),N=e.currentTime,Y=k?.91:.736;E.setValueAtTime(0,N),E.linearRampToValueAtTime(.051,N+.21),E.linearRampToValueAtTime(.039,N+Y*.67),E.linearRampToValueAtTime(0,N+Y),O.start(N,1.372),O.stop(N+Y);for(let V=0;V<4;V++)z(1491+194*V,.035,.079,Y*.154*(V+1)+Math.random()*.045)}function M(k){if(b()&&(z(k?247:355,.359,.157),z(1024,.107,.088,.061),k))for(let O=0;O<6;O++)z(1126+Math.random()*2240,.086,.072,.14+Math.random()*.831)}function C(k,O){if(b())if(!k)z(O?1512:2037,.159,.061),z(679,.091,.044,.031);else if(O){const{source:E,tone:N,gain:Y}=y("bandpass",1052,0,!1),V=e.currentTime;N.Q.value=.63,Y.linearRampToValueAtTime(.083,V+.078),Y.exponentialRampToValueAtTime(4e-5,V+.422),N.frequency.exponentialRampToValueAtTime(514,V+.343),E.start(V,1.373),E.stop(V+.435)}else z(3324,.065,.124),z(1429,.089,.363,.041)}function R(k){b()&&(z(k?679:394,.126,.093),z(k?1589:835,.073,.104,k?.126:.027))}function j(k,O){if(!e||e.state!=="running")return;const E=e.currentTime;E<m&&Math.abs(k-v)+Math.abs(O-h)<.093||!k&&!v&&!O&&!h||(m=E+.094,v=k,h=O,w(g.gain,.061*k,.07),w(x.gain,.012*k*(.835+.26*Math.random()),.06),w(p.gain,(.219+.142*Math.sin(E*16.183))*O,.067),w(p.tone.frequency,276+Math.random()*162,.14),b()&&k>.1&&Math.random()<.63&&z(1627+1236*Math.random(),.044*k,.046))}function L(k,O,E,N,Y,V){if(!e||e.state!=="running"||t.gain.value<1e-4)return;const _=e.currentTime;_>=u&&(u=_+.096,c=l(k,O,Y,_),w(o,c.low,.344),w(i,c.cut,.223),w(r,c.air,.322));const q=Math.max(0,1-Math.hypot(k.x+2.79,k.z+1.7)*.145)*O;_>=f&&(f=_+(.14+Math.random()*.229)/(1+.53*N),w(s,(.053+Math.random()*.027)*q*(1+.437*N)),q>.06&&Math.random()>.29&&z(2500+Math.random()*1900,.114*q,.012+Math.random()*.067));const K=Math.floor(k.step/Math.PI);if(K!==d&&E&&k.speed>.27){const I=O>.51||k.y>.241&&Math.abs(k.x)<1.7&&k.z<5.52,U=!I&&k.winter>.3;if(z(I?159:277,I?.32:.198,.128),z((I?426:U?2495:1446)*(.88+Math.random()*.23),U?.123:I?.057:.093,U?.211:.146,.025),U&&z(3850,.046,.116,.067),!I&&!U&&c.crackle>.01){const ae=c.crackle*V(k.x,k.z);if(ae>.01){z(3564,.116*ae,.167,.012);for(let ne=0;ne<4;ne++)z(2865+Math.random()*1923,.072*ae,.039,.024+ne*.037+Math.random()*.022)}}}d=K}return{gesture:B,frame:L,purr:F,wood:M,cloth:A,hinge:S,latch:T,valve:R,faucet:j,light:C}}const Qn=e=>e*e*(3-2*e),Bi=(e,t,a)=>e+(t-e)*a,Fi=[[17,8,5,16763810,1.88,.35,.755,11906736,.0127,.79,.215],[-6,24,10,16773084,2.28,.395,.959,12174800,.0087,.728,.121],[-18,9.5,11.5,16761739,2.34,.17,.88,11968137,.009,.766,.28],[-8,17,-15,11127039,.471,.08,.206,4807541,.0149,.871,.508]],Ai=new Pe(10337521),Di=new Pe(12833243);function hp({scene:e,day:t,surfaces:a,porch:n,home:r,renderer:o,forecast:s}){const i=t.uniforms,l=new Pe,c=new Pe;let u=.766,d=0,f=0,g=0,p=0;const x=new Set;for(const w of r.templates.values())w.traverse(y=>{y.isMesh&&y.material.envMap&&x.add(y.material)});function v(w,y=0,P=!0){const B=Math.min(Math.floor(w),2),z=Fi[B],b=Fi[B+1],F=Qn(w-B),T=L=>Bi(z[L],b[L],F),S=L=>B===L?1-F:B+1===L?F:0,A=S(3),M=S(1);t.adjust(S(0),M,A,i.year.value),i.daytime.value=M,i.dawn.value=S(0),i.night.value=A,i.winter.value=y;const{x:C,z:R}=i.year.value,j=1-(.091*C+.296*R+.421*y)*(.61+.39*M)*(1-A);P&&t.sun.position.set(T(0),T(1)*j,T(2)),t.sun.color.setHex(z[3]).lerp(new Pe(b[3]),F).lerp(Ai,.193*y).lerp(new Pe(16772312),C*.183*(1-A)).lerp(new Pe(16758390),R*.253*(1-A)),d=T(4)*(1-y*.34-.092*C-.159*R),f=T(5)+y*(.085-.03*A)+.023*C+.017*R,t.hemi.groundColor.setHex(10451286).lerp(Di,.55*y),t.hemi.color.setHex(12768255).lerp(Ai,A*.58),p=T(6)*(1-.139*y),e.fog.color.setHex(z[7]).lerp(new Pe(b[7]),F).lerp(Di,y*(.36-A*.323)),e.fog.color.lerp(new Pe(12833746),C*.254*(1-A)).lerp(new Pe(11774616),R*.28*(1-A)),l.copy(e.fog.color),c.setHex(11582403).lerp(new Pe(4280165),A),g=T(8)+y*.0065+C*(.0018+.0035*S(0))+R*.0024,h(i.seconds.value),u=T(9)*(1-.046*y);for(const L of["Juniper","Balsam"])for(const k of a.get(L)||[])k.emissive.setRGB(.019,.017,.011).multiplyScalar(.114+.86*A);for(const L of a.get("LanternCore")||[])L.emissiveIntensity=.53+T(10)*1.85;for(const L of n)L.material.opacity=T(10);for(const L of a.values())for(const k of L)k.lightMap&&(k.lightMapIntensity=.402+T(10)*4.79);for(const L of x)L.envMapIntensity=.473+M*.041-A*.231;r.frost.value=y,r.studio.adjust();for(const L of r.warmSurfaces)L.lightMapIntensity=6.75-.562*M+.062*A;P&&(o.shadowMap.needsUpdate=!0)}function h(w){const y=U1(i,w,s),P=y.override*ke.smoothstep(y.overcast,.44,.96),B=(1-.056*y.overcast-.341*y.rain)*(1-.817*P);t.sun.intensity=d*(B+.121*y.fair),t.hemi.intensity=f+.058*y.rain+.076*P,e.environmentIntensity=p*(1-.138*P-.118*y.downpour),e.fog.color.copy(l).lerp(c,P*.854),e.fog.density=g+.0047*y.mist+.007*y.rain+.0035*P+.008*y.downpour+.043*y.fog}function m(w){const y=ca(w.x,w.z),P=Math.max(Math.min(1.391-Math.abs(y.x),1.331-Math.abs(y.z),3.67+Ot-w.y),Math.min(4.34-Math.abs(w.x),3.18-Math.abs(w.z),3.45-w.y),Math.min(w.x-3.67,7.62-w.x,2.826-Math.abs(w.z),3.19-w.y)),B=ke.smoothstep(P,-.416,.419);return o.toneMappingExposure=Bi(u,.768,B),B}return{set:v,adapt:m,weather:h}}const vc=56,ur=252,Ra=256,Ri=Ra/32,_i=(e,t)=>!Yt(e,t)&&Math.abs(e)<15.6&&Math.abs(t)<15.6,Fa=e=>Math.floor(e/Math.PI);class mp{constructor(){this.cells=new Uint8Array(Ra*Ra*4),this.rows=new Float32Array(ur*8),this.list=[],this.colour=new hn(this.cells,Ra,Ra),this.index=new hn(this.rows,2,ur,Nc,Kc),this.clock={value:0},this.rebuild()}rebuild(){const t=this.cells;t.fill(0),this.list.forEach(({x:a,y:n,z:r,fx:o,fz:s,hand:i,birth:l,force:c},u)=>{this.rows.set([a,r,o,s,l,i,n,c],u*8);const d=(16+a)*Ri,f=(16+r)*Ri;for(let g=Math.floor(f-1.8);g<=Math.floor(f+1.8);g++)for(let p=Math.floor(d-1.8);p<=Math.floor(d+1.8);p++){const x=(g*Ra+p)*4;t[x+3]=t[x+2],t[x+2]=t[x+1],t[x+1]=t[x],t[x]=u+1}}),this.colour.needsUpdate=this.index.needsUpdate=!0}clear(){this.list.length&&(this.list.length=0,this.rebuild()),this.clock.value=0}advance(t){if(!this.list.length)return;this.clock.value+=Math.max(0,t);let a=!1;for(;this.list.length&&this.clock.value-this.list[0].birth>=vc;)this.list.shift(),a=!0;a&&this.rebuild()}imprint(t,a,n,r,o,s,i=1){const l=Math.hypot(r,o);if(l<1e-4||!_i(t,n))return!1;const c=this.clock.value;return this.list.push({x:t,y:a,z:n,fx:r/l,fz:o/l,hand:s,birth:c,force:i}),this.list.length>ur&&this.list.shift(),this.rebuild(),!0}walk(t,a,n,r){if(t.winter<.55||Fa(r)===Fa(t.step)||r>=t.step||t.speed<.24)return;const o=t.x-a,s=t.z-n,i=Math.hypot(o,s);if(i<1e-4||i>.45||!_i(t.x,t.z))return;const l=Fa(t.step)%2?1:-1,c=-Math.sin(t.yaw),u=-Math.cos(t.yaw),d=o*u-s*c,f=t.yaw+.31*d/i-l*(.079+.027*Math.sin(Fa(t.step)*2.04)),g=(Math.PI*Fa(t.step)-r)/(t.step-r),p=.071+.012*t.speed,x=l*(.103+.013*Math.cos(Fa(t.step)*1.39));this.imprint(a+o*(g+p/i)-u*x,t.y,n+s*(g+p/i)+c*x,-Math.sin(f),-Math.cos(f),l,.93+Math.min(1,t.speed*.24)*.14)}}const gp=`
uniform sampler2D nearbySteps,stepRows,bootRelief;
uniform float snowTime;
vec3 pressedSnow(vec3 p,vec3 eye){
  float lod=clamp(log2(max(.001,max(length(dFdx(p.xz)),length(dFdy(p.xz)))*489.)),0.,5.);
  if(max(abs(p.x),abs(p.z))>=15.8||p.y>1.14||eye.y<0.01)return vec3(0.);
  ivec4 ids=ivec4(floor(texture2D(nearbySteps,p.xz/32.+.5)*255.+.5));
  vec3 strongest=vec3(0.);
  for(int i=0;i<4;i++){
    int k=ids[i]-1;
    if(k<0)break;
    vec4 dir=texelFetch(stepRows,ivec2(0,k),0);
    vec4 data=texelFetch(stepRows,ivec2(1,k),0);
    float age=snowTime-data.x;
    float weight=(1.-smoothstep(7.,${vc.toFixed(1)},age))*data.w;
    if(weight<=0.||abs(p.y-data.z)>.127)continue;
    vec2 f=dir.zw,r=vec2(-f.y,f.x)*data.y;
    mat2 basis=mat2(r,f);
    vec2 q=(p.xz-dir.xy)*basis;
    vec2 uv=.5+q/vec2(.236,.39);
    if(any(greaterThan(abs(uv-.5),vec2(.497))))continue;
    // The point visible at the bottom is further along the eye ray.
    // Use two short relief steps, clamped at grazing angles.
    vec2 ray=(eye.xz*basis)/max(eye.y,.65)/vec2(.236,.39)*.0492*weight;
    vec3 m=textureLod(bootRelief,uv,lod).rgb;
    float h=m.b-.231;
    m=textureLod(bootRelief,clamp(uv-ray*h*.55,.002,.998),lod).rgb;
    m=textureLod(bootRelief,clamp(uv-ray*(.34*h+.66*(m.b-.231)),.002,.998),lod).rgb;
    // Newly settled powder softens the tread and fills the shallow arch first.
    float visibility=smoothstep(.006,.069,abs(m.b-.231));
    float fill=clamp(1.-weight,0.,1.);
    weight*=visibility*(1.-fill*(1.-smoothstep(.04,.535,m.b-.231))*.67);
    float pit=(m.b-.231)*weight;
    if(abs(pit)>abs(strongest.z))strongest=vec3(basis*((m.rg-.5)*1.64)*weight,pit);
  }
  return strongest;
}`;function vp(e,t){t.wrapS=t.wrapT=ua;const a=new mp,n=new Set;for(const r of e)r.traverse(o=>{!o.isMesh||n.has(o.material)||(n.add(o.material),xe(o.material,"bootSteps",{nearbySteps:{value:a.colour},stepRows:{value:a.index},snowTime:a.clock,bootRelief:{value:t}},s=>{s.fragmentShader=gp+`
`+s.fragmentShader.replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        vec3 footprintRay=(vec4(vViewPosition,0.)*viewMatrix).xyz;
        vec3 footprintPoint=cameraPosition-footprintRay;
        vec3 trace=pressedSnow(footprintPoint,normalize(footprintRay));
        trace*=1.-smoothstep(5.,10.,length(footprintRay));
        normal=normalize(normal+mat3(viewMatrix)*vec3(trace.x,0.,trace.y));
        float pressure=clamp(trace.z,0.,.85);
        diffuseColor.rgb*=1.-pressure*vec3(.711,.615,.515)+max(-trace.z,0.)*.516;
      `)}))});return a}const bp={Festoon:[.324,.851],Advent:[1.06,.625],Votive:[.458,.786],StandingStar:[.72,.48],JulTree:[.315,.973],OutdoorTree:[.325,1.017]};function wp(){return Promise.all([xt("jul"),xt("winter"),qa("drifts-ao"),_e("boot",!1)])}async function xp({scene:e,day:t,house:a,pivot:n,land:r,yard:o,home:s,renderer:i},[l,c,u,d]){const{winter:f,festive:g}=t.uniforms,p=new Set(c.children.map(D=>D.name)),x=new Map;for(const D of[...l.children,...c.children])x.set(D.name,D),(ce[D.name]||D.name==="RoundParcel")&&s.templates.set(D.name,D);const v=x.get("OutdoorTree");v.traverse(D=>{D.material?.name==="Needles"&&(D.material=D.material.clone())}),await Promise.all([Kt(l),Kt(c)]);const h=await ra("grain");x.get("Snowman").traverse(D=>{D.material?.name==="Powder"&&(D.material=D.material.clone(),xe(D.material,"carved",{frost:f,wood:{value:h.map},woodN:{value:h.normalMap},woodR:{value:h.roughnessMap}},J=>{J.fragmentShader=`uniform float frost;
        uniform sampler2D wood,woodN,woodR;
      `+J.fragmentShader.replace("#include <map_fragment>",`
        vec2 grainUV=vMapUv*vec2(2.,1.3);
        vec3 grain=texture2D(wood,grainUV).rgb;
        vec3 chalk=mix(vec3(.28,.142,.057),vec3(.875,.797,.664),smoothstep(.12,.77,grain.g));
        diffuseColor*=mix(vec4(chalk*(.65+.35*grain),1.),texture2D(map,vMapUv),frost);
      `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=mix(.94*texture2D(woodR,grainUV).g,roughnessFactor,frost);
      `).replace("#include <normal_fragment_maps>",Ma.normal_fragment_maps.replaceAll("texture2D( normalMap, vNormalMapUv )","mix(texture2D(woodN,grainUV),texture2D(normalMap,vNormalMapUv),frost)"))}))});const m=[0,1,2,3].map(D=>"PebbleSnow"+D),w=["StoneSnow",...m,"HouseSnow","BarnSnow"].map(D=>x.get(D));for(const D of w)D.traverse(J=>{J.isMesh&&(J.material=J.material.clone())});x.get("Drifts").traverse(D=>{!D.isMesh||!D.geometry.attributes.uv1||(D.material=D.material.clone(),D.material.aoMap=u,D.material.aoMapIntensity=.699)}),await mr(l,o.time),await Promise.all([bs(o.root,f),bs(v,f)]);const y=new Set;for(const D of[r.grass,r.roofs])va(D,f,"grass",y);for(const D of[a,o.barn])va(D,f,"turf",y);va(c,f,"winter",y),va(l,g,"jul",y);const P={value:0},B=new Set,z=[r.field,...[0,1,2,3].map(D=>o.groups["Rock"+D])];for(const D of[c,...z,a,o.groups.Picket,o.groups.Pier,o.groups.Rail])D.traverse(J=>{if(!J.isMesh||B.has(J.material))return;const ie=J.material;!z.includes(D)&&!["Powder","Linen","Falu","Ochre","Steps","Juniper","Balsam","Earth"].includes(ie.name)||(B.add(ie),xe(ie,"lamplight",{pool:P},ee=>{ee.fragmentShader=`uniform float pool;
`+ee.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        if(pool>.0) {
          vec3 p=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
          vec2 q=abs(p.xz);
          vec2 side=vec2(q.x-11.54,max(0.,max(p.z-9.4,-6.1-p.z)));
          vec2 front=vec2(p.z-9.4,max(0.,max(q.x-11.54,1.28-q.x)));
          float rail=min(dot(side,side),dot(front,front));
          float lit=.094*exp(-rail*1.1-1.25*(p.y-.77)*(p.y-.77));
          vec3 porch=vec3(q.x-.92,p.y-1.773,p.z-3.85);
          vec3 pane=vec3(q.x-2.47,p.y-1.161,p.z-3.788);
          float edge=1.-smoothstep(4.713,5.51,q.x);
          lit+=.141*exp(-.733*dot(porch,porch))+.107*exp(-1.14*dot(pane,pane));
          lit+=.137*edge*exp(-1.47*(p.y-2.811)*(p.y-2.811)-1.76*(q.y-3.749)*(q.y-3.749));
          reflectedLight.indirectDiffuse+=diffuseColor.rgb*lit*pool*vec3(1.,.509,.214);
        }
      `)}))});x.get("JulTree").traverse(D=>{D.material?.name==="Needles"&&(D.material.emissiveMap=D.material.map,D.material.emissive.setRGB(.226,.216,.149))});const b=new Map;l.traverse(D=>{if(!D.isMesh)return;const J=D.material;if(["StarPaper","Perforations","Pear","JulFlame"].includes(J.name)){D.castShadow=!1;const ie={StarPaper:16756053,Perforations:16772261,Pear:16767379,JulFlame:16767372};J.emissive.setHex(ie[J.name]),b.set(J,J.name),J.name==="StarPaper"&&!J.userData.folded&&(J.userData.folded=!0,xe(J,"pleats",{},ee=>{ee.fragmentShader=ee.fragmentShader.replace("#include <emissivemap_fragment>",`
            #include <emissivemap_fragment>
            #ifdef USE_COLOR
              totalEmissiveRadiance*=vColor.rgb*vColor.rgb;
            #endif
          `)}))}(J.name==="Cable"||J.name==="Ribbon")&&(D.castShadow=!1)}),c.traverse(D=>{D.isMesh&&(D.castShadow=!1,D.receiveShadow=!0,D.material.normalScale.set(.37,-.37))});const F=new Re,T=new Re;F.name="Jul",T.name="Winter",e.add(F,T);const S=D=>p.has(D)?T:F,A=[],M=new Map,C=wf(g),R=bf(t.uniforms.snowfall);F.add(C.points),e.add(R);for(const[D,J]of x)J.userData.spots&&M.set(D,JSON.parse(J.userData.spots).map(ie=>new de(...ie)));function j(D,J,ie=A){if(M.has(D))for(const ee of M.get(D))ie.push([...ee.clone().applyMatrix4(J).toArray(),...bp[D]])}function L(D,J=new Ne,ie=S(D)){const ee=new Re;return ee.name=D,ee.applyMatrix4(J),ee.add(x.get(D).clone()),ie.add(ee),j(D,J),ee}function k(D,J){const ie=ya(x.get(D),J,S(D));if(ie.name=D,D==="Festoon")for(const ee of J)j(D,ee);for(const ee of ie.children)ee.castShadow=!1;return ie}const O=Vf([...z,x.get("Drifts"),x.get("StoneSnow")]),E=vp([x.get("Drifts"),...w],d),N=L("Drifts");L("HouseSnow"),L("BarnSnow",oa(la)),L("ShedSnow",oa(wt)),k("PierSnow",o.transforms.Pier),k("RailSnow",o.transforms.Rail),k("PicketSnow",o.transforms.Picket);const Y=m.map((D,J)=>k(D,o.transforms["Rock"+J].filter(ie=>ie.elements[14]<-10.22)));k("StoneSnow",o.stones.map(D=>Ve(D.x,D.y-.014,D.z,D.yaw,D.w,.876,D.d))),L("Julenek",Ve(-1.428,1.179,4.799,.21));const V=L("Wreath",Ve(.524,1.427,.132,0,.943),n);L("Stockings",Ve(-2.793,2.867,-2.256,0,1.073));const _=[],q=[];for(const D of fl){const J=D.angle!==0,ie=D.z<0?1:-1,ee=J?D.x-.109*Math.sign(D.x):D.x,le=J?D.z:D.z+.114*ie,ge=J?.339:D.x<0?.396:-.391;_.push(Ve(D.x,2.182,D.z,D.angle)),q.push(Ve(ee+(J?0:ge),1.293,le+(J?ge:0),D.angle))}for(const[D,J]of[["Advent",_],["Votive",q]]){k(D,J);for(const ie of J)j(D,ie)}const K=[];function I(D,J,ie,ee=1){const le=new de(...D),ge=new de(...J).sub(le).divideScalar(ie),Le=new ct().setFromUnitVectors(new de(1,0,0),ge.clone().normalize()),Me=new de(ge.length(),ee,1);for(let je=0;je<ie;je++)K.push(new Ne().compose(le.clone().addScaledVector(ge,je),Le,Me))}function U(D,J,ie,ee,le,ge){const Le=Math.abs(D-ee)<.01,Me=Le?.116*Math.sign(D):0,je=Le?0:.106;I([D+Me,J+1.042,ie+je],[ee+Me,le+1.042,ge+je],1,.871)}for(const[D,J,ie,ee]of Vr){const le=Math.round(Math.hypot(ie-D,ee-J)/1.74);let ge=D,Le=J;for(let Me=1;Me<=le;Me++){const je=D+(ie-D)*Me/le,lt=J+(ee-J)*Me/le;U(ge,Fe(ge,Le),Le,je,Fe(je,lt),lt),ge=je,Le=lt}}for(const D of[-1,1])I([1.741*D,3.028,3.987],[4.871*D,3.028,3.987],2,.897),I([0,3.641,5.247],[1.831*D,2.789,5.247],1,1.151),I([4.983*D,5.248,0],[4.983*D,3.081,3.972],3,.916),I([4.983*D,5.248,0],[4.983*D,3.081,-3.972],3,.916);for(const D of[-1,1])I([4.851,3.072,3.349*D],[8.047,3.072,3.349*D],2,.902),I([8.151,4.485,0],[8.151,3.094,3.343*D],2,.913);I([-4.868,3.021,-3.991],[4.868,3.021,-3.991],6),k("Festoon",K);const ae=new eo(16760168,0,3.61),ne=new eo(16757349,0,3.04);ne.position.set(2.427,1.729,2.807),e.add(ae,ne);const Z=[r.grass,r.roofs],$=new Map,re=[];function Q(D,J){const ie=$.get(D);if(!ie||ie.name!=="PileSnow"||ie.userData.gaps===J)return;const ee=ie.children[0];if(ee.isMesh){if(ie.userData.gaps=J,re[0]||(re[0]=ee.geometry),!re[J]){const le=re[0].clone(),ge=le.attributes.position,Le=new wa(new Float32Array(3*ge.count),3);for(let Me=0;Me<ge.count;Me++){const je=ge.getX(Me)*ee.scale.x+ee.position.x;let lt=Math.abs(je)>.258?1:0;for(let ht=0;ht<4;ht++)if(!(J&1<<ht)){const X=Math.abs(je-.103*(ht-1.5));lt=Math.max(lt,1-ke.smoothstep(X,.033,.119))}const pt=1-lt;Le.setXYZ(Me,ge.getX(Me),ge.getY(Me)-.089*Math.min(1,pt)/ee.scale.y,ge.getZ(Me))}le.setAttribute("position",Le),le.deleteAttribute("normal"),le.computeVertexNormals(),le.computeBoundingSphere(),le.computeBoundingBox(),re[J]=le}ee.geometry=re[J]}}let ve=!1;function De(D){O(D,s.roots);const J=[],ie=new Set;ve=!1;for(const ee of D){const{id:le,kind:ge,x:Le,y:Me,z:je,angle:lt}=ee;if(s.roots.get(le)?.visible){if(ce[ge].cap){if(Yt(Le,je))continue;const pt=ce[ge].cap;$.get(le)?.name!==pt&&($.get(le)?.removeFromParent(),$.set(le,L(pt)));const ht=$.get(le);ht.position.set(Le,Me,je),ht.rotation.y=lt,ie.add(le)}M.has(ge)&&(j(ge,Ve(Le,Me,je,lt),J),!ve&&ge==="JulTree"&&(ae.position.set(Le+.367,Me+1.879,je+1.091),ve=!0))}}for(const[ee,le]of $)ie.has(ee)||(le.removeFromParent(),$.delete(ee));C.reset([...A,...J])}function me(D){const J=f.value,ie=g.value,ee=ie>0;(F.visible!==ee||T.visible!==J>0)&&(i.shadowMap.needsUpdate=!0),F.visible=V.visible=ee,T.visible=J>0;for(const Me of Z)Me.visible=J<1;const le=t.uniforms.night.value;if(R.visible=t.uniforms.snowfall.value>.001,R.visible&&(R.material.uniforms.height.value=i.domElement.height,R.material.uniforms.seconds.value=D,R.material.uniforms.lightness.value=1.162-le*.528),!ee){for(const Me of b.keys())Me.emissiveIntensity=0;C.uniforms.brightness.value=0,ae.intensity=ne.intensity=P.value=0;return}const ge=t.uniforms.daytime.value,Le=.844+.664*le-.473*ge;for(const[Me,je]of b)Me.emissiveIntensity=ie*Le*{StarPaper:1.235,Perforations:4.31,Pear:5.53,JulFlame:7.42}[je];P.value=Le*ie,ae.intensity=ve?.849*Le*ie:0,ne.intensity=.826*Le*ie,C.uniforms.height.value=i.domElement.height,C.uniforms.brightness.value=Le}return{tracks:E,bankCaps:Y,group:F,snow:T,wreath:V,settlePile:Q,drifts:N,position:De,update:me,flakes:R,halos:C,summer:Z,treeLamp:ae,cottageLamp:ne}}new URLSearchParams(location.search);const Aa=!1,$e=W("world"),he=xd(Se),Da=pp();async function yp(){Yc.onProgress=(H,ue,ze)=>Ta(3+80*ue/Math.max(ze,1)),Ta(3);const e=new Xc({canvas:$e,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});e.setSize(innerWidth,innerHeight,!1),e.shadowMap.enabled=!0,e.shadowMap.type=$c,e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0,e.toneMapping=Jc,e.outputColorSpace=mo;const t=new ka,a=new ja(59,innerWidth/innerHeight,.045,580),[n,r,o,s,i,l,c,u,d,f]=await Promise.all([xt("house"),$1(t,e),yf(t),ip(t),Cf(t),qa("house-ao"),qa("house-light",!0),wp(),ra("shingle"),Yf(),gf(),zf()]),g=await Kt(n);for(const H of s.templates.values())H.traverse(ue=>{ue.isMesh&&(ue.material.envMap=t.environment)});n.getObjectByName("House").traverse(H=>{!H.isMesh||!H.geometry.attributes.uv1||(H.material.aoMap=l,H.material.aoMapIntensity=.64,H.material.lightMap=c,H.material.lightMapIntensity=1.329)}),n.getObjectByName("Panes").traverse(H=>{H.isMesh&&(H.castShadow=H.receiveShadow=!1,H.material.dispose(),H.material=r.glass)}),i.storeGlass.traverse(H=>{H.isMesh&&(H.castShadow=H.receiveShadow=!1,H.material=r.glass)}),t.add(n);const p=hc(r.uniforms.seconds,r.uniforms.night);p.position.set(-2.81,6.745,-.57),t.add(p);const x=new Re;x.position.set(-.524,.456,3.211),x.add(n.getObjectByName("Door")),t.add(x);const v=new Re;v.add(s.fixed.getObjectByName("Pocket")),t.add(v);const h=[];for(const H of[-1,1]){const ue=Xn(16760173,.89,.28);ue.position.set(.922*H,2,3.48),t.add(ue),h.push(ue)}Ta(85);const m={renderer:e,smoke:p,audio:Da,scene:t,camera:a,house:n,land:o,yard:i,day:r,surfaces:g,home:s,pivot:x,slider:v,porch:h,state:he,sync:b,editorUI:In},w=await xp(m,u);pu(m,w,d);const y=m.flora=Jf(m,f),P=m.rain=vf(m);let B=null;const z=()=>B?"rain":he.weather;function b(H){cu(H,z())}const F=m.forecast=rf({get season(){return he.season},get weather(){return z()}}),T=hp(m),S=new Uf(Xr(i));Ho(S,he.appearance);const A=Zf(he,r.uniforms);S.winter=r.uniforms.year.value.w,S.reset();const M=B1({house:n,land:o,yard:i,jul:w,home:s,body:S}),C=m.solar=mu(m,M),R=p1(s,S,C);m.sitter=id({...m,body:S},Se);const j=D1(m,w,S,M),L=ap(e,t,a,s,r);let k="loading",O="start",E=2.78,N=performance.now(),Y=0,V=!1,_=!1,q=0,K=0,I=null;const U=new Set,ae=matchMedia("(prefers-reduced-motion: reduce)");let ne=!1,Z=0;function $(){Z=E+3.56,document.body.hasAttribute("data-quiet")&&document.body.removeAttribute("data-quiet")}function re(H){Object.assign(S,H.stand),dc(S,H.seat,ae.matches,!0),S.pose(a)}function Q(){B&&(B=null,b(he))}function ve(){const H=wi(S,he.layout);if(!H)return Se("在窗前留一张空的桦木凳，旁边留出起身的地方");S.rest?.rise(!0),Ft("walk"),I=null,re(H),ae.matches||$e.animate([{opacity:.37},{opacity:1}],{duration:480,easing:"ease-out"}),he.muted&&Se("当前已静音，按 M 听窗外的声音")}function De(H,ue){H!==ne&&(ne=H,document.body.toggleAttribute("data-inspect",H));const ze=H?Math.min(56,Math.max(27,24/a.aspect)):63;a.fov!==ze&&(a.fov=ke.damp(a.fov,ze,22,ue),(ae.matches||Math.abs(a.fov-ze)<.07)&&(a.fov=ze),a.updateProjectionMatrix())}function me(H,ue){const ze=a.fov===63?1:Math.tan(a.fov*Math.PI/360)/Math.tan(63*Math.PI/360);S.look(H*ze,ue*ze)}const D=()=>{const H=yd(he,Se);W("saved").textContent=H?"已自动保存到这台设备":"请手动导出存档"},J=In.photos=R1(m),ie=q1(he,D,a),ee=W1(m),le=await M1(m,v);let ge=null,Le=!1,Me=null,je=null;function lt(){const H=Me?he.layout.map(ue=>ue.id===Me.id?Me:ue):he.layout;return Tr({...he,layout:H,christmas:he.christmas||r.uniforms.festive.value>0},S.winter)}function pt(H=!0){s.refinish(je||he.rooms);const ue=lt();s.place(ue,he.layout),S.updateItems(ue.filter(ze=>s.roots.get(ze.id)?.visible)),fe.arrange(ue),we.arrange(ue),w.position(ue),H&&(e.shadowMap.needsUpdate=!0)}function ht(H=!0){pt(H),D()}const X=o1({scene:t,home:s,camera:a,body:S,state:he,notify:Se,apply:ht,ui:In,studio:ie,plan:le,turn:ee,previewRoom:H=>{je=H,s.refinish(H||he.rooms)},preview:H=>{Me=H,pt()},changed:()=>pt()}),fe=Gd({...m,body:S},Se);S.accessible=fe.available,S.closed=fe.closed,S.drawn=fe.drawn;const we=Id(m,Se),Ce=Ru(m),Be=f1({...m,body:S,jul:w},Se);let at="walk";const st=Sd(m,{save:D,leave(H){H&&(Ho(S,he.appearance),m.incoming&&location.hash.startsWith("#look=")&&(W("tryLook").hidden=!0,history.replaceState(history.state,"",location.pathname+location.search))),at==="walk"&&!Aa?Ft("walk"):Zt(at),at==="pause"&&W("menuCloset").focus({preventScroll:!0}),H&&Se("已换好，去镜子前看看吧")}});function Ke(H){if(st.active||!["walk","start","pause"].includes(k))return;at=k,Zt("wardrobe"),Da.faucet(0,0);const ue=H==="gift"?m.incoming:null;return st.start(ue||H==="clothes"?"clothes":"face",ue)}const Ue=x1({...m,openCloset:Ke,editor:X,body:S,water:we,pets:Ce,hearth:Be,cupboards:fe},Se),Ye=_1({state:he,photos:J,studio:ie,editor:X,turn:ee,pressed:U,save:D,worldPointer:It});pt();const yt=()=>k==="walk"||k==="build";function Bt(){if(W("rainLetter").open){S.pose(a),a.fov=63,a.updateProjectionMatrix();return}const H=a.aspect<1.12,ue=H?-1.31:-2.978;a.position.set(-3.657,1.69,H?14.97:14.472),a.lookAt(ue,H?2.15:2.46,.418),a.fov=H?64:54,a.updateProjectionMatrix()}function Va(){st.invalidate(),ee.invalidate(),le.resize();const H=he.quality,ue=Math.min(devicePixelRatio,Math.sqrt({high:164e4,medium:111e4,low:612e3}[H]/(innerWidth*innerHeight))),ze=Math.max(2,Math.floor(innerWidth*ue)),it=Math.max(2,Math.floor(innerHeight*ue));e.setSize(ze,it,!1),a.aspect=innerWidth/innerHeight,k==="start"&&Bt(),a.updateProjectionMatrix(),L.size(ze,it,H);const At={high:2048,medium:1536,low:768}[H],ot=r.sun.shadow;ot.mapSize.width!==At&&(ot.mapSize.set(At,At),ot.map?.dispose(),ot.map=null,e.shadowMap.needsUpdate=!0)}function It(H,ue,ze){In.cursor(H,ue,ze),X.pointer(H,ue)}function za(H,ue=!1){k!=="build"||Ye.active||ie.editing||(ge=null,U.clear(),V=!1,le.toggle(H,ue),H||S.pose(a),X.enable(!0),It(innerWidth*.5,innerHeight*.5,!1))}function fs(){if(U.clear(),!le.active||X.carrying)return X.renovate();za(!1),X.renovate(le.mid,()=>za(!0,!0))}function Zt(H){$();const ue=k;H!=="pause"&&H!=="walk"&&H!=="wardrobe"&&S.rest?.rise(!0),Be.cancel(),Ue.reset(),Ye.close(),ge=null,ie.editing&&ie.finish(!1),H==="pause"&&ue!=="wardrobe"&&(Le=le.active),le.active&&(le.toggle(!1),S.pose(a)),H==="pause"&&ue!=="pause"&&ue!=="wardrobe"&&(O=ue),I=null,H==="walk"&&ue==="start"&&!S.rest&&!Aa&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(I={position:a.position.clone(),rotation:a.quaternion.clone(),fov:a.fov,start:performance.now()}),ne&&(ne=!1,document.body.removeAttribute("data-inspect")),k=H,U.clear(),V=!1,document.body.dataset.mode=H,W("menu").hidden=H!=="pause",W("confirmation").hidden=!0,W("reticle").removeAttribute("style"),W("reticle").hidden=!1,W("reticle").classList.remove("bad"),X.enable(H==="build"),m.sitter.hold(null),H!=="walk"&&document.pointerLockElement&&document.exitPointerLock?.(),H==="start"&&Bt(),yt()&&(a.fov=63,a.updateProjectionMatrix(),S.pose(a),H==="build"&&(ue==="pause"&&Le?za(!0,!0):It(innerWidth/2,innerHeight/2,!0)),Le=!1),H==="pause"&&(W("resume").firstChild.nodeValue=O==="build"?"继续布置":O==="start"?"返回首页":"继续散步",W("menu").querySelector(".panel").scrollTop=0,W("close").focus({preventScroll:!0})),H!=="pause"&&document.activeElement instanceof HTMLElement&&document.activeElement.blur()}function Mt(){Da.gesture(he.muted,he.rainLevel)}function us(){if(!(!$e.requestPointerLock||document.pointerLockElement))try{$e.requestPointerLock()?.catch(()=>{})}catch{}}function Ft(H){Zt(H),Mt(),H==="walk"&&us()}function zo(){k==="pause"?Ft(O):Zt("pause")}function Na(H=E,ue=!0,ze=ue&&k==="walk"&&!I){if(st.active)return st.render(H,!ue),e.info.render;s.curtains.advance(H,r.uniforms.night.value,!1,r.uniforms.festive.value,C.touch),fe.update(H),R(H),we.update(H),Ce.update(H),Be.update(H),T.weather(H);const it=r.uniforms;if(lu(z(),F.target!=="auto"?F.target:it.snowfall.value>.53?"snow":it.weather.value.z>.67?"rain":it.weather.value.z>.08?"drizzle":it.weather.value.x>.66?"fog":it.weather.value.y>.33?"cloud":"clear",!!B),P.update(le.active||ee.active),w.update(H),y.update(H),ee.active)return ee.render(),e.info.render;if(le.active)return s.animate(H),ue&&Da.frame(S,T.adapt(S),yt(),Be.heat,r.uniforms,y.october.leafCover),(ue||Aa)&&!Ye.active&&X.aim(),e.info.reset(),le.render(L,S),e.info.render;const At=T.adapt(a.position);if(S.winter<1&&o.around(a),s.animate(H),r.north.paint(H,r.uniforms.night.value,he.aurora),i.burden.value=S.winter,o.wind.value=i.time.value=r.uniforms.seconds.value=H,ue&&Da.frame(S,At,yt(),Be.heat,r.uniforms,y.october.leafCover),k==="build"&&(ue||Aa)&&!Ye.active&&X.aim(),uo(s.roots,a,S),k==="walk"&&(ue||Aa)&&!I){Ue.update(H,!1),W("area").textContent!==Ue.location&&(W("area").textContent=Ue.location),W("seatKey").hidden=!S.rest;const ot=!!S.rest&&!S.rest.moving&&S.rest.age>3.45&&E>Z&&!X.held&&!Be.holding;document.body.hasAttribute("data-quiet")!==ot&&document.body.toggleAttribute("data-quiet",ot)}if(S.winter){const{x:ot,z:qe}=a.position,G=Math.hypot(ot,Math.max(0,5.3-qe,qe-15.53))>5.08;w.drifts.traverse(pe=>{pe.isMesh&&Ua(pe,G)})}e.info.reset(),C.refresh()&&uo(s.roots,a,S),m.sitter.hold(X.held),X.held?X.withoutPreview(()=>j.update(H,ze)):j.update(H,ze),M.update(a),Be.showHand((ue||Aa)&&k==="walk"&&!I);try{L.render(ue&&k==="walk"&&!I)}finally{M.release(),Be.showHand(!1)}return e.info.render}function Co(){const H=S.swing*Qn(S.door)*Math.PI*.5,ue=S.slider*1.106,ze=Qn(S.store)*Math.PI*.507;x.rotation.y!==H&&(C.touch(x),x.rotation.y=H,C.touch(x)),v.position.x!==ue&&(C.touch(v),v.position.x=ue,C.touch(v)),i.storeDoor.rotation.y!==ze&&(C.touch(i.storeDoor),i.storeDoor.rotation.y=ze,C.touch(i.storeDoor))}function ds(H){if(requestAnimationFrame(ds),document.hidden||(!yt()||Ye.active)&&H-Y<1e3/28)return;const ue=(H-N)*.001,ze=Math.min(.068,ue);if(N=Y=H,E+=ze,st.active){Na();return}B&&S.rest!==B&&Q(),F.advance(Math.min(.145,ue)),S.winter&&w.tracks.advance(ue*(.32+.68*r.uniforms.snowfall.value));const it=r.uniforms.festive.value,At=r.uniforms.year.value.x,ot=r.uniforms.year.value.z;if(A.advance(Math.min(.145,ue))){const{year:{value:qe},festive:{value:G}}=r.uniforms;if(S.winter!==qe.w||At!==qe.x||ot!==qe.z){const pe=Math.max(Math.abs(Fn.x-qe.x),Math.abs(Fn.z-qe.z),Math.abs(Fn.w-qe.w)),Ae=qe.lengthSq()===1||pe>.028&&E-ps>.087;Ae&&(ps=E),hs(Ae)}it>0!=G>0&&pt()}if(yt()&&!ee.active&&!Ye.active&&!ie.viewing){const qe=pe=>+U.has(pe),G=qe("ShiftLeft")||qe("ShiftRight");if(le.active){const pe=qe("KeyA")-qe("KeyD"),Ae=qe("KeyW")-qe("KeyS"),mt=(G?800:440)*ze;(pe||Ae)&&le.pan(pe*mt,Ae*mt)}else{const{x:pe,z:Ae,step:mt}=S;S.update(ze,qe("KeyD")-qe("KeyA"),qe("KeyW")-qe("KeyS"),G,k==="walk"&&!!qe("KeyF"))&&Co(),w.tracks.walk(S,pe,Ae,mt),o.trail.settle(ze),Yt(S.x,S.z)||o.trail.walk(S,pe,Ae,mt),S.pose(a)}if(I){const pe=Math.min(1,Math.max(0,(H-I.start)/811)),Ae=1-Qn(pe);a.position.lerp(I.position,Ae),a.quaternion.slerp(I.rotation,Ae),a.fov=63+Ae*(I.fov-63),a.updateProjectionMatrix(),pe>=1&&(I=null)}else k==="walk"&&De(!!qe("KeyZ"),ze)}Na()}function Bn(H){he.time=H,T.set(H,S.winter),b(he),D()}function Po(){he.muted=!he.muted,Mt(),b(he),D(),Se(he.muted?"已静音":"环境声已开启")}const Fn=r.uniforms.year.value.clone();let ps=0;function hs(H,ue=!1){H&&Fn.copy(r.uniforms.year.value);const ze=r.uniforms.year.value.w,it=S.winter!==ze;S.winter=ze,(it||ue)&&((!ze||ue)&&w.tracks.clear(),(ze===1||ue)&&o.trail.clear(),pt(H)),T.set(he.time,ze,H)}function ms(H,ue=he.christmas){he.season=H,he.christmas=ue,A.reset(),F.reset(),hs(!0,!0)}function Lo(H=hl(he.season)){he.season!==H&&(he.season=H,D(),b(he))}function To(H=Yi(z())){!B&&H===he.weather||(B=null,he.weather=H,Mt(),b(he),D(),k!=="pause"&&Se(H==="auto"?"天气随季节随机变化":fn[H]+"　·　Y 切换天气"))}function Bo(){if(Be.cancel(),Ue.reset(),he.christmas=!he.christmas,he.christmas){const H=he.layout.length-Tr(he).length;H>0&&Se(H+" 件节日摆件的位置被占用，腾空后会自动放回",3710)}X.enable(k==="build"),ge=null,k==="build"&&It(innerWidth/2,innerHeight/2,!le.active),D(),b(he)}function Fo(){X.withoutPreview(()=>Na(E,!1)),$e.toBlob(H=>{if(!H)return Se("照片保存失败，请再试一次");po(H,"Fjordly-"+new Date().toISOString().slice(0,19).replaceAll(":","-")+".png"),Se("照片已保存")},"image/png")}function Ao(){o.trail.clear(),S.reset(),Co(),S.pose(a),a.fov=63,a.updateProjectionMatrix()}function gs(H){Q(),we.clear(),Be.clear(),fe.clear(),X.cancel(),X.clearHistory(),Object.assign(he,H),Ho(S,he.appearance),ms(he.season),D(),Va(),b(he),Mt(),O==="start"?Bt():Ao()}function bc(){const H=W("rainLetter");function ue(G){H.open&&(H.close(),document.body.removeAttribute("data-letter"),location.hash==="#rain"&&history.replaceState(history.state,"",location.pathname+location.search),G?ze():(Q(),F.reset(),S.rest?.rise(!0),Ao(),Bt(),W("start").focus({preventScroll:!0})))}W("stay").onclick=()=>ue(!0),W("gate").onclick=()=>ue(!1),H.oncancel=G=>{G.preventDefault(),ue(!1)};function ze(){Ft("walk"),he.muted&&Se("当前已静音，按 M 听窗外的声音")}function it(G=!1){const pe=wi(S,he.layout,!0);if(!pe){Se("窗边没空位了。拉开窗帘，留张空的桦木凳，就能坐下听雨。");return}if(re(pe),B=S.rest,F.reset(),b(he),G){location.hash==="#rain"&&history.replaceState(history.state,"",location.pathname+location.search),ze();return}document.body.setAttribute("data-letter",""),H.showModal(),Bt()}const At=()=>{H.open&&location.hash!=="#rain"&&ue(!1),m.incoming=null;try{m.incoming=Cu(location.hash)}catch{Se("造型链接不完整，小屋可以照常游玩")}W("tryLook").hidden=!m.incoming,location.hash==="#rain"&&k==="start"&&!H.open&&it()};At(),window.addEventListener("hashchange",At),W("tryLook").onclick=()=>Ke("gift"),W("listenHere").onclick=()=>it(!0);const ot=fu(()=>O);window.addEventListener("resize",Va),document.addEventListener("visibilitychange",()=>{U.clear(),document.hidden&&yt()&&Zt("pause"),document.hidden?Da.gesture(!0):k!=="start"&&Mt()}),window.addEventListener("blur",()=>{U.clear(),V=!1,ge=null}),document.addEventListener("pointerlockchange",()=>{k==="walk"&&!document.pointerLockElement&&Zt("pause"),k!=="walk"&&document.pointerLockElement&&document.exitPointerLock()}),document.addEventListener("pointerlockerror",()=>{k==="walk"&&Se("按住鼠标拖动环顾，点击画面可重新锁定")}),$e.addEventListener("contextmenu",G=>G.preventDefault()),$e.addEventListener("pointerdown",G=>{ee.active||(k==="build"&&G.button===0&&!ie.editing?(It(G.clientX,G.clientY,!0),le.active&&X.hand?X.take(!0)?(ge={x:G.clientX,y:G.clientY,id:G.pointerId},$e.setPointerCapture?.(G.pointerId)):(V=!0,_=!1,q=G.clientX,K=G.clientY,$e.setPointerCapture?.(G.pointerId)):X.put()):(k==="walk"&&!document.pointerLockElement||k==="build"&&(G.button===2||ie.editing&&G.button===0))&&(V=!0,_=!1,q=G.clientX,K=G.clientY,$e.setPointerCapture?.(G.pointerId),G.preventDefault()))}),$e.addEventListener("pointerup",G=>{if(ge?.id===G.pointerId){const pe=Math.hypot(ge.x-G.clientX,ge.y-G.clientY);if(ge=null,X.carrying&&pe>=4){const Ae=document.elementFromPoint(G.clientX,G.clientY)===$e;It(G.clientX,G.clientY,Ae),Ae?X.put():X.enable(!0)}}k==="walk"&&V&&!_&&us(),V=!1}),$e.addEventListener("lostpointercapture",G=>{ge?.id===G.pointerId&&(ge=null),V=!1,k==="build"&&It(G.clientX,G.clientY,document.elementFromPoint(G.clientX,G.clientY)===$e)});for(const G of["keydown","pointerdown","pointermove"])document.addEventListener(G,()=>{S.rest&&$()},{passive:!0});document.addEventListener("mousemove",G=>{k==="walk"&&document.pointerLockElement===$e&&me(G.movementX,G.movementY)}),document.addEventListener("pointermove",G=>{Ye.active||ee.active||(V&&yt()&&(ie.viewing?ie.drag(G.clientX-q,G.clientY-K):le.active?le.pan(G.clientX-q,G.clientY-K):me(G.clientX-q,G.clientY-K),Math.abs(G.clientX-q)+Math.abs(G.clientY-K)>1&&(_=!0),q=G.clientX,K=G.clientY),k==="build"&&It(G.clientX,G.clientY,G.target===$e&&!V))});let qe=-1/0;document.addEventListener("wheel",G=>{if(k!=="build"||ie.editing||Ye.active)return;if(le.active&&G.target===$e){G.preventDefault();const Ae=G.deltaY*(G.deltaMode===1?16:1);le.zoom(Math.exp(-Ae*(G.ctrlKey?.012:.002)),G.clientX,G.clientY);return}if(G.ctrlKey||(G.preventDefault(),performance.now()-qe<119))return;qe=performance.now();const pe=Math.abs(G.deltaY)>Math.abs(G.deltaX)?G.deltaY:G.deltaX;pe&&X.step(Math.sign(pe))},{passive:!1}),document.addEventListener("keyup",G=>U.delete(G.code)),document.addEventListener("keydown",G=>{const pe=G.code;if(H.open){pe==="KeyM"&&!G.repeat&&!G.metaKey&&!G.ctrlKey&&!G.altKey&&Po();return}if(st.active){st.keys(G);return}if(Ye.active){Ye.key(G);return}if(ie.editing){if(pe==="Escape"||pe===(ie.viewing?"KeyH":"KeyF")||pe==="Enter"&&G.target===document.body)G.preventDefault(),G.repeat||ie.finish(pe!=="Escape");else if(pe==="KeyP"&&!G.metaKey&&!G.ctrlKey&&!ee.active)Fo();else if(pe==="Tab"){const Ae=[...W("studio").querySelectorAll("button,input")].filter(An=>!An.disabled&&An.offsetParent),mt=Ae.indexOf(document.activeElement);(mt<0||G.shiftKey&&mt===0||!G.shiftKey&&mt===Ae.length-1)&&(G.preventDefault(),Ae[G.shiftKey?Ae.length-1:0]?.focus())}else!ee.active&&!ie.viewing&&!G.ctrlKey&&!G.metaKey&&!G.altKey&&U.add(pe);return}if(k==="pause"&&ot.active()&&pe!=="Tab"){pe==="Escape"&&!G.repeat&&(G.preventDefault(),ot.back());return}if(pe==="Escape"&&le.active&&!X.hand){ge=null,X.enable(!0);return}if(pe==="Escape"&&X.picking){X.paint();return}if(pe==="Tab"&&k==="pause"){const Ae=[...W("menu").querySelectorAll("button,input,a[href],[tabindex]")].filter(Do=>Do.tabIndex>=0&&Do.offsetParent&&!Do.disabled),mt=Ae.indexOf(document.activeElement),An=mt<0?G.shiftKey?Ae.length-1:0:(mt+(G.shiftKey?-1:1)+Ae.length)%Ae.length;G.preventDefault(),Ae[An]?.focus();return}if((G.metaKey||G.ctrlKey)&&pe==="KeyZ"&&yt()){G.preventDefault(),G.repeat||(Be.holding?Be.cancel():X.held?X.cancel():(S.rest?.rise(!0),X.undo(G.shiftKey)),Ue.reset());return}if(!(G.altKey||G.metaKey||G.ctrlKey||G.isComposing)&&(yt()&&U.add(pe),!G.repeat)){if(pe==="Escape"){if(!W("confirmation").hidden){W("confirmation").hidden=!0;return}document.pointerLockElement===$e?document.exitPointerLock():zo()}if(k==="walk"&&Ue.key(pe,G.shiftKey,E)){G.preventDefault();return}if(pe==="KeyG"&&k==="walk"){if(G.preventDefault(),X.held||Be.holding){Se("先放下手里的东西");return}const Ae=Ue.underCursor();Ft("build"),Ye.open(!1,Ae);return}pe==="KeyI"&&Ke(),pe==="KeyM"&&Po(),pe==="KeyP"&&Fo(),pe==="KeyC"&&(Mt(),Bo()),pe==="KeyT"&&(Mt(),Lo()),pe==="KeyY"&&To(),pe==="KeyB"&&k!=="pause"&&Ft(k==="build"?"walk":"build"),pe==="KeyQ"&&k==="walk"&&Ft("build"),k==="build"&&(pe==="KeyQ"&&za(!le.active),pe==="KeyV"&&X.repeat(),pe==="KeyH"&&fs(),pe==="KeyG"&&(G.preventDefault(),Ye.open()),pe==="KeyF"&&X.paint(!0),pe==="KeyR"&&X.rotate(G.shiftKey),pe==="KeyX"&&X.remove(),pe==="KeyE"&&X.take(),(pe==="Digit1"||pe==="Digit2"||pe==="Digit3")&&X.tab(+pe.at(-1)-1))}}),W("menuCloset").onclick=Ke,W("toWindow").onclick=ve,W("start").onclick=()=>Ft("walk"),W("overlook").onclick=()=>za(!le.active),W("hand").onclick=()=>{ge=null,X.enable(!0)},W("decorateRoom").onclick=fs,W("undo").onclick=()=>X.undo(),W("redo").onclick=()=>X.undo(!0),W("paint").onclick=()=>X.paint(),W("leaveBuild").onclick=()=>Ft("walk");for(const G of["pause","close","resume"])W(G).onclick=zo;W("menu").onclick=G=>{G.target===W("menu")&&(ot.active()?ot.back():zo())},W("sound").onclick=W("menuSound").onclick=Po,W("rainLevel").oninput=G=>{he.rainLevel=G.target.valueAsNumber,Mt(),b(he),D()},W("jul").onclick=W("menuJul").onclick=()=>{Mt(),Bo()},W("weather").onclick=()=>To();for(const G of document.querySelectorAll("[data-weather]"))G.onclick=()=>To(G.dataset.weather);W("season").onclick=()=>{Mt(),Lo()};for(const G of document.querySelectorAll("[data-season]"))G.onclick=()=>{Mt(),Lo(G.dataset.season)};W("photo").onclick=W("menuPhoto").onclick=Fo;for(const G of document.querySelectorAll("[data-sky]"))G.onclick=()=>{he.aurora=G.dataset.sky==="lights",Bn(3)};W("time").oninput=G=>Bn(+G.target.value);for(const G of document.querySelectorAll("[data-time]"))G.onclick=()=>Bn(+G.dataset.time);for(const G of document.querySelectorAll("[data-quality]"))G.onclick=()=>{he.quality=G.dataset.quality,Va(),b(he),D()};for(const G of document.querySelectorAll("[data-cat]"))G.onclick=()=>X.tab(+G.dataset.cat);for(const G of document.querySelectorAll("[data-step]"))G.onclick=()=>X.step(+G.dataset.step);W("stock").onclick=G=>{const pe=G.target.closest("[data-kind]");pe&&!pe.disabled&&X.choose(pe.dataset.kind)},W("backToGate").onclick=()=>{Ao(),Ft("walk")},W("reset").onclick=()=>Os("恢复最初的墙地、家具和摆件吗？收藏会保留。",()=>{gs({...he,rooms:{},layout:Sa()}),Se("已恢复最初的布置")}),W("saveOut").onclick=()=>Md(he),W("saveIn").onclick=()=>W("file").click(),W("file").onchange=async G=>{const pe=G.target.files?.[0];if(G.target.value="",!!pe){if(pe.size>512*1024)return Se("文件太大，请选择小屋的 JSON 存档");try{const Ae=$l(JSON.parse(await pe.text()));Os("用这个存档替换当前布置和设置吗？",()=>{gs(Ae),Se("已导入存档")})}catch{Se("存档格式或物件信息有误，当前布置已保留")}}},$e.addEventListener("webglcontextlost",G=>{G.preventDefault(),zl("图形连接已中断，布置仍保存在本机")})}Object.assign(m,{openCloset:Ke,closet:st,water:we,cupboards:fe,pets:Ce,hearth:Be,action:Ue,plan:le,overlook:za,mirror:j,outside:M,turn:ee,library:Ye,studio:ie,jul:w,setWeather:ms,body:S,editor:X,render:Na,light:T,hero:Bt,mode:Zt,worldPointer:It,post:L,size:Va,apply:ht,toggleChristmas:Bo,door:Co,time:Bn}),Va(),T.set(he.time,S.winter),b(he),Zt("start"),Ta(92);{w.update(E);const H=s.winterStock(he.layout),ue=w.group.visible,ze=w.snow.visible;t.add(H),w.group.visible=w.snow.visible=!0;try{await L.prepare()}finally{H.removeFromParent(),H.clear(),w.group.visible=ue,w.snow.visible=ze,P.update()}Ta(97)}bc(),Na(),requestAnimationFrame(ds),Ta(100),W("loading").hidden=!0}yp().catch(e=>{console.error(e),zl("小屋没有加载完整，请检查网络与 WebGL")});
