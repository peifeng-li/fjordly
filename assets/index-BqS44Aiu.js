import{G as ml,b as gl,T as vl,C as Qt,S as Wa,N as bl,c as ja,d as Re,I as Yn,M as Ve,e as Ys,F as ln,f as Xs,V as st,g as He,h as at,B as Cn,A as Ia,P as Js,i as yn,j as Kt,k as ke,a as ue,O as Zo,l as wl,m as To,n as Zs,o as xl,p as $s,q as jt,r as Te,s as On,t as Ea,u as yl,v as Ml,w as Nn,L as Xn,x as Qs,y as It,Q as Pt,E as $o,z as Oa,J as ot,R as ei,W as xt,K as Pn,X as ti,Y as kl,Z as Qo,_ as er,$ as Mn,a0 as cn,a1 as Na,H as tr,a2 as nr,a3 as ar,a4 as ni,a5 as Sl,a6 as zl,a7 as Cl,a8 as Pl,a9 as Bl,aa as ai,ab as Ll,ac as Tl,ad as Rl,ae as Rr,D as oi,U as ri,af as Fl,ag as Dl,ah as Al,ai as _l,aj as ql,ak as Wl,al as jl,am as Il,an as El,ao as Ol,ap as ka,aq as Nl,ar as Gl,as as Ul,at as Vl,au as Hl,av as Kl}from"./three-DXiyvji-.js";import{v as Yl,m as Xl,s as Jl}from"./ambient-D36_kbcW.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&a(s)}).observe(document,{childList:!0,subtree:!0});function n(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function a(r){if(r.ep)return;r.ep=!0;const o=n(r);fetch(r.href,o)}})();var Zl={"maps/betula-snow.webp":"c9889e9a46e3","maps/betula.webp":"1a1427607826","maps/birch.webp":"6544ec898bde","maps/boot.webp":"e1a4fb163e32","maps/botany.webp":"0104138d3fdf","maps/bough-snow.webp":"a2bf34601913","maps/bough.webp":"663a5f891bdd","maps/cane-n.webp":"a613ec205553","maps/cane-r.webp":"ff3889dc222a","maps/cane.webp":"7c782ab297f1","maps/checks.webp":"0c17aa464228","maps/cloud.hdr":"d582f1123d13","maps/cloud.webp":"c9071d624b5f","maps/drifts-ao.webp":"cb1a0492daf8","maps/dusk.hdr":"9a78457c8de3","maps/dusk.webp":"88ea1730a536","maps/eider-n.webp":"69d3a9018908","maps/eider-r.webp":"8812fff027ff","maps/eider.webp":"b38dc46eaa67","maps/field-ao.webp":"93ffbab7a440","maps/fjord.webp":"6ab4ae12500b","maps/fleece-n.webp":"85e281dca131","maps/fleece-r.webp":"3bc1f9cf56c6","maps/fleece.webp":"c2c0ed8ae770","maps/gneiss-n.webp":"39963fbfcc37","maps/gneiss-r.webp":"0c44c06f65a4","maps/gneiss.webp":"a9caaafca699","maps/grain-n.webp":"f78d8fcaf252","maps/grain-r.webp":"58238166ea08","maps/grain.webp":"1a375f8556ab","maps/house-ao.webp":"9c66b0443114","maps/house-light.webp":"b057bf40924a","maps/iris.webp":"f8a142d8cddb","maps/knit-n.webp":"1a62f08404c9","maps/knit-r.webp":"c76ba9bc80be","maps/knit.webp":"f0153af6b3aa","maps/leaf-plate.webp":"7da0cbefa1d1","maps/linen-n.webp":"bc037c80ac6e","maps/linen-r.webp":"3db6e15a78a7","maps/linen.webp":"b05720ce5672","maps/meadow-n.webp":"8f4fb5e553be","maps/meadow-r.webp":"93d136f52fa7","maps/meadow.webp":"06b404519f93","maps/milk-n.webp":"c687335a6a83","maps/milk-r.webp":"f373d466a881","maps/milk.webp":"3d8a1684d3a8","maps/mosaic-n.webp":"af5fbfd674a3","maps/mosaic-r.webp":"37d1d1adea5c","maps/mosaic.webp":"2e43d557a122","maps/norge.webp":"8ad1a877980f","maps/painting.webp":"5fd0e28a98f6","maps/pine-n.webp":"58fe969dafce","maps/pine-r.webp":"25db69a9ad4e","maps/pine.webp":"7f97f7b404cf","maps/plait-n.webp":"95cd704b3c23","maps/plait-r.webp":"18c9cc1371a3","maps/plait.webp":"eab349bdb64b","maps/portrait.webp":"58a9d3b8c934","maps/print-bell.webp":"cf8e9ffec7c3","maps/print-briar.webp":"7e45504b182a","maps/print-bud.webp":"5998813b0114","maps/print-check.webp":"f3c02b80e512","maps/print-dobby.webp":"02db4307dc41","maps/print-plaid.webp":"0ec6dbbb2802","maps/print-selbu.webp":"71686c7e1060","maps/print-stripe.webp":"dcca5c43d2d4","maps/print-tick.webp":"8e9b14a1d95f","maps/rime-n.webp":"58d8fc2a8baf","maps/rime-r.webp":"f6403cac7d9a","maps/rime.webp":"2b4d58cc5d32","maps/rings.webp":"18a8d40443b6","maps/room-ao.webp":"290e94594aa5","maps/room-light.webp":"f6e93323f342","maps/room-probe.webp":"87ea7d06d67b","maps/rose.webp":"fb8e0f1caaf4","maps/runner.webp":"1a4c3cf09c89","maps/selbu.webp":"31943fb48c9b","maps/shingle-n.webp":"85b02ec621a2","maps/shingle-r.webp":"d306dde206c6","maps/shingle.webp":"07dedf6ffc29","maps/snowline.webp":"f280b22e16ea","maps/sod-n.webp":"89d2877d3c50","maps/sod-r.webp":"08a4aea65ba2","maps/sod.webp":"edb4ff60de9c","maps/sorbus-snow.webp":"a8e4c3ffb707","maps/sorbus.webp":"ae47193b09f7","maps/spruce-bark.webp":"81d24b85a16b","maps/square-n.webp":"8f2e753859aa","maps/square-r.webp":"654a1dabd04d","maps/square.webp":"a0c98ea0ab01","maps/store-ao.webp":"8e08d57b643f","maps/store-light.webp":"e7a8ee0b7994","maps/sunset.hdr":"d320f900cde0","maps/sunset.webp":"2cac1571d898","maps/tabby.webp":"aac96b70019d","maps/tresses.webp":"3a09d25561d0","maps/tuft.webp":"1e1279f9198d","maps/wool-n.webp":"0607b28cdf9a","maps/wool-r.webp":"15bc7e8076f6","maps/wool.webp":"a5d6b20515f9","maps/yeast-n.webp":"bac5b353402f","maps/yeast-r.webp":"29326b2c6aa5","maps/yeast.webp":"08358490546f","models/almanac.glb":"075853306638","models/blades.glb":"ae19b600d931","models/cutaway.glb":"bdd936c9000c","models/furniture.glb":"3f861ec5a4e7","models/house.glb":"4b2defa241c3","models/interior.glb":"a8b6930af292","models/jul.glb":"ecdfca9c1091","models/land.glb":"2a51c5afc83d","models/trees.glb":"e24dad61a8df","models/wardrobe.glb":"505918971337","models/winter.glb":"dacf5ad093a6","models/yard.glb":"8186a9fd90da","thumbs/ArchedGlass.webp":"f2fab0b98bfc","thumbs/Balm.webp":"274dd0729a9e","thumbs/Barrel.webp":"c07ecae145d5","thumbs/Basket.webp":"c8a9a1201927","thumbs/Bathtub.webp":"5f253e481ed0","thumbs/Bear.webp":"5b82920c297e","thumbs/Bed.webp":"2c9dae7e3dc0","thumbs/Bedside.webp":"74cc6185c89b","thumbs/Bench.webp":"f8bce3aded7e","thumbs/Biscuit.webp":"c809b3213879","thumbs/Blanket.webp":"e1299e75c467","thumbs/Bottle.webp":"5c05e11f696b","thumbs/BrushCup.webp":"f56bfd815674","thumbs/Bun.webp":"30bb785dd137","thumbs/CafeChair.webp":"ec0eb25cc30c","thumbs/CafeCurtain.webp":"d3038b6d6aa8","thumbs/Candle.webp":"2093c334934c","thumbs/CaneBed.webp":"9808ec02199f","thumbs/Cat.webp":"8b31418072c8","thumbs/Chair.webp":"e1f1dc6c823c","thumbs/ChairTuft.webp":"2ab8e3564b6a","thumbs/Chest.webp":"62eff1bcdbdb","thumbs/Club.webp":"a515e54af27e","thumbs/Coffee.webp":"5e7db41d2e10","thumbs/Console.webp":"80c703faa777","thumbs/Corner.webp":"bc040065556e","thumbs/CornerLamp.webp":"41d2df4cde89","thumbs/CottageBed.webp":"1c74360f1ff3","thumbs/Counter.webp":"635a12703741","thumbs/Crock.webp":"4afb06599bf6","thumbs/Curtain.webp":"a6e60662f5e8","thumbs/Dala.webp":"5cb9f793b5e0","thumbs/Darwin.webp":"9425d38823b4","thumbs/Deckchair.webp":"685d779ff0aa","thumbs/Dispenser.webp":"32600181e79f","thumbs/Drawers.webp":"34fc27231f1d","thumbs/Eggs.webp":"e4734ba23812","thumbs/FarmTable.webp":"67f21d6677fd","thumbs/FlowerTub.webp":"c7bad037b244","thumbs/FlowersPrint.webp":"209f3f65f608","thumbs/Fridge.webp":"860e71735895","thumbs/Fruit.webp":"bb343278f9d2","thumbs/GableRack.webp":"3ac40aed33f2","thumbs/GardenTable.webp":"d5f6f7663910","thumbs/GlassCabinet.webp":"67cdb6152499","thumbs/Goblet.webp":"6ad280bcf5a9","thumbs/Goose.webp":"14f91de15c60","thumbs/HearthMat.webp":"aed1cb139acb","thumbs/Hytte.webp":"98a9408cbef0","thumbs/IceTray.webp":"50959381b133","thumbs/Jam.webp":"3c0d37e61fef","thumbs/JulTree.webp":"2a6598765659","thumbs/Julekurv.webp":"0e1523f31ab3","thumbs/Korn.webp":"a9e6f888f319","thumbs/Ladder.webp":"08033c9dc02c","thumbs/LadderChair.webp":"bead0b61be6c","thumbs/Lamp.webp":"af0c4a5d6f29","thumbs/Lantern.webp":"2936f89e944b","thumbs/Lavender.webp":"ad1feab3a83c","thumbs/Loaf.webp":"982a11854d70","thumbs/LooseLinen.webp":"b218510f1f44","thumbs/LowShelf.webp":"b09abf0606ce","thumbs/Lyre.webp":"a079ddd7bb95","thumbs/Market.webp":"fbfaddfcf692","thumbs/Mat.webp":"899b66126589","thumbs/Milk.webp":"51b5de1f0f4b","thumbs/Mirror.webp":"bd9d4cdb05a2","thumbs/Mug.webp":"af3bd46aef8f","thumbs/MugRack.webp":"722a36443e06","thumbs/Nisse.webp":"7113251e1bb3","thumbs/OpenCase.webp":"ce43264df676","thumbs/OutdoorTree.webp":"88519e36e6d6","thumbs/OvalRug.webp":"5e3111b8d252","thumbs/Parcel.webp":"396cd43eda2e","thumbs/PegRail.webp":"b72dc93bdb5f","thumbs/Pendant.webp":"76098b4b3218","thumbs/Pillow.webp":"36824fc2d125","thumbs/Pitcher.webp":"88c38e41f681","thumbs/PlaitRug.webp":"85a2582c0df5","thumbs/Plant.webp":"ad7fcf334a12","thumbs/Plate.webp":"505e0a9c4bae","thumbs/PlateStack.webp":"e7a89c9e0dae","thumbs/PorcelainLamp.webp":"0328f939baea","thumbs/Portrait.webp":"32bc91a08d76","thumbs/Postcard.webp":"9414b823748a","thumbs/Posy.webp":"6b1c41434e8d","thumbs/Pot.webp":"f6ef28fa4540","thumbs/Potting.webp":"6ed896869cd3","thumbs/Print.webp":"0c2e8d1f4a01","thumbs/Range.webp":"a73e9354ff8c","thumbs/ReadingLamp.webp":"1701b37e57db","thumbs/RollSofa.webp":"b52413a0038a","thumbs/Roman.webp":"c3e10f706d58","thumbs/RoundParcel.webp":"e8c0808e5934","thumbs/Rug.webp":"957ef607ce9c","thumbs/RushPendant.webp":"7205ed01b385","thumbs/Sconce.webp":"f4f10f2ef44b","thumbs/Serviette.webp":"8c359a965e01","thumbs/Settle.webp":"13f838f986a7","thumbs/Sewing.webp":"501dfde42ab0","thumbs/Shelf.webp":"d17ac81dc1ed","thumbs/SinkUnit.webp":"5cc3213b0795","thumbs/Sled.webp":"35046c858dca","thumbs/SlimVolumes.webp":"0c5752a93576","thumbs/Smor.webp":"cda97e929b6c","thumbs/Snowman.webp":"aeb79551251c","thumbs/SoapDish.webp":"f0640923a550","thumbs/Sofa.webp":"796ccb57046d","thumbs/SquareStool.webp":"e43f5e12477b","thumbs/Stack.webp":"b81d66db12a9","thumbs/StandingStar.webp":"da3df0c4fb96","thumbs/Stool.webp":"ca84ee4d309d","thumbs/Sunday.webp":"780497bc2a98","thumbs/Supper.webp":"7766dd147fd1","thumbs/SwanNeck.webp":"599dfd68a8f0","thumbs/Table.webp":"ca421eefaf3d","thumbs/TeaTable.webp":"cb60a9d93bbc","thumbs/Throw.webp":"aa8025dd270a","thumbs/TowelRail.webp":"ac97830785cc","thumbs/Trestle.webp":"6778a15afd51","thumbs/Tumbler.webp":"9c6b15690d8b","thumbs/Vanity.webp":"f4995cb388fc","thumbs/Vase.webp":"2b91b8eeb642","thumbs/VelvetPillow.webp":"2100e7c478da","thumbs/Volumes.webp":"956665b4177c","thumbs/WC.webp":"23daeae9b14c","thumbs/WallFlowers.webp":"87083d0de8f1","thumbs/WaterCan.webp":"e5de658111b9","thumbs/WindowSeat.webp":"9f3b02b74159","thumbs/Wing.webp":"d93c6e89509f","thumbs/Woodpile.webp":"4b507fc04b57"};function Bt(e){const t=Zl[e];return"./"+e+(t?"?v="+t:"")}const $l=new ml().setMeshoptDecoder(gl),sn=new WeakMap;function Ql(e){const t=sn.get(e);return t?[t.near,t.far]:[e]}function Bn(e,t){const n=sn.get(e.geometry);n&&(e.geometry=t?n.far:n.near)}function ec(e,t,n){const a=sn.get(e);if(!a)return null;const r=n(a.far);for(const[o,s]of t){const i=r.get(o);if(!i||i===s)continue;const l={near:s,far:i};sn.set(s,l),sn.set(i,l)}return r}function tc(e){const t=e.scenes[1];if(!t||t.name!=="Distance")return;const n=a=>{const r=[];return a.traverse(o=>{o.isMesh&&r.push(o.geometry)}),r};for(const a of t.children){const r=e.scene.getObjectByName(a.name.slice(4));if(!r)continue;const o=n(a);for(const[s,i]of n(r).entries()){const l=o[s];if(!l||i.index===l.index)continue;const c={near:i,far:l};sn.set(i,c),sn.set(l,c)}}}async function pt(e,t){const n=await $l.loadAsync(Bt("models/"+e+".glb"),t);return tc(n),n.scene}const nc=new vl,Za=new Map;function Fe(e,t=!0){return Za.has(e)||Za.set(e,nc.loadAsync(Bt("maps/"+e+".webp")).then(n=>(n.name=e,n.colorSpace=t?Wa:bl,n.flipY=!1,n.anisotropy=4,n.wrapT=n.wrapS=ja,n))),Za.get(e)}async function kn(e,t=!1){const n=await Fe(e,t);return n.channel=1,n.wrapT=n.wrapS=Qt,n}const si={grain:"Falu Ochre Linen Tar Birch Steps Juniper Balsam Earth MilkPaint MainLid MainEast MainWest MainSouth MainPanel Skirting Hewn WingBeam BathBeam Cedar Ash Oxide BirchBark",gneiss:"Stone Lime Slate Fireclay Clinker",sod:"Sod",meadow:"Ground",pine:"FruitWood Sawn Cleft Oiled Birchwood Floorboard KFloorboard Sage TopWood MouldedOak Spool Miniature MiniTrim",cane:"Caning",milk:"ChalkPaint PaintedBoards WingLid BathLid KPanel PeaGreen Moulding Wainscot Larder Limewash",mosaic:"Mosaic",yeast:"Crust Rye Dough",eider:"Eider",fleece:"Teddy Paw",plait:"Jute WovenEdge WovenStripe",wool:"Wool DuskBlue Rust Runner Velvet Down Upholstery SeatLinen Boucle LooseSeat BenchPad BackLinen",knit:"Knit Vadmel WinterFlax",rime:"Powder",linen:"PreserveLinen CrispLinen FrenchSeam Flax HeadCloth Coverlet DustRuffle Bedlinen Ticking BearBow Gingham Pleat Nest CurtainPrint Drape Hem Skirt RibbonWeave Clothbound Doll Bias Bolster ThreadBox Tulip Awning SilkBinding"};async function Yt(e){const[t,n,a]=await Promise.all([Fe(e),Fe(e+"-n",!1),Fe(e+"-r",!1)]);return{map:t,normalMap:n,roughnessMap:a}}const ii={SplitEnd:"rings",PreserveLinen:"checks",FjordPainting:"painting",Botany:"botany",Gingham:"checks",Rose:"rose",Runner:"runner",Velvet:"tabby"};function ac(){return Promise.all([...Object.keys(si).map(Yt),...Object.values(ii).map(e=>Fe(e))])}async function qt(e){const t=new Map;e.traverse(n=>{if(!n.isMesh)return;n.castShadow=n.receiveShadow=!0;const a=n.material;t.has(a.name)||t.set(a.name,new Set),t.get(a.name).add(a),["Flint","BottleGreen"].includes(a.name)&&(n.castShadow=!1,a.transparent=!0,a.depthWrite=!1,a.opacity=.32),a.name==="CaseGlass"&&(a.transparent=!0,a.depthWrite=!1,a.opacity=.166,n.castShadow=!1),["Opal","Tulip","Pleat","flame"].includes(a.name)&&(n.castShadow=!1,a.emissive.setHex(16759662).multiplyScalar({Opal:2.6,Tulip:.43,Pleat:.57,flame:9}[a.name])),a.name==="Heather"&&(n.castShadow=!1),a.name==="LanternCore"&&(n.castShadow=!1,a.emissive.setHex(16755796).multiplyScalar(4.6))}),await Promise.all(Object.entries(si).map(async([n,a])=>{const r=a.split(" ").flatMap(s=>Array.from(t.get(s)||[]));if(!r.length)return;const o=await Yt(n);for(const s of r)Object.assign(s,o),s.normalScale.set(.77,-.77),s.roughness=Math.min(1.08,.43+s.roughness*.76),s.name==="Dough"&&s.normalScale.set(.46,-.46),s.name==="Rye"&&s.normalScale.set(1.14,-1.14),(s.name==="Velvet"||s.name==="Down")&&s.normalScale.set(.19,-.19),s.name==="Falu"&&s.color.setHex(9849669),(s.name==="Ground"||s.name==="Sod")&&s.normalScale.set(.46,-.46)}));for(const[n,a]of Object.entries(ii))if(t.has(n)){const r=await Fe(a);for(const o of t.get(n))o.map=r}return t}function Et(e){return()=>(e=Math.imul(1664525,e)+1013904223>>>0)/4294967296}function fn(e,t,n,a=null,r=0){e.updateWorldMatrix(!0,!0);const o=new Re,s=new Map;for(let i=0;i<t.length;i++){const l=t[i].elements,c=r?Math.floor(l[12]/r)+Math.floor(l[14]/r)*256:0;s.has(c)||s.set(c,[]),s.get(c).push(i)}return e.traverse(i=>{if(i.isMesh)for(const l of s.values()){const c=new Yn(i.geometry,i.material,l.length),f=new Ve;for(let p=0;p<l.length;p++){const d=l[p];c.setMatrixAt(p,f.multiplyMatrices(t[d],i.matrixWorld)),a&&c.setColorAt(p,a[d])}c.name=e.name+"_"+i.material.name,c.castShadow=i.castShadow,c.receiveShadow=i.receiveShadow,o.add(c)}}),n.add(o),o}const Jt={value:1},Ln=`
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
`,Sa=Ln+`
  #ifdef USE_INSTANCING
    vec3 inBladeFrame(vec2 v){
      mat3 m=mat3(instanceMatrix);
      vec3 inverseScale=1./max(vec3(.0001),vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2])));
      return (vec3(v.x,0.,v.y)*m)*inverseScale;
    }
  #endif
`;function $a(e,t,n,a=!1,r=!1){e.uniforms.windGain=Jt,e.uniforms.breeze=t,e.uniforms.burden=n,e.vertexShader=Sa+`uniform float breeze,burden;
`+e.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    #ifdef USE_INSTANCING
      vec3 tip=(instanceMatrix*vec4(transformed,1.)).xyz;
      vec2 base=instanceMatrix[3].xz;
      float h=max(0.,tip.y);
      float wave=breeze-h*.093;
      vec2 push=gust(base,wave);
      vec2 movement=push*${a?"min(.039,.184*h*h)":"min(.107,.00149*h*h)"};
      ${r?`
        float tremble=sin(dot(tip.xz,vec2(4.032,2.28))+.813*h-5.09*breeze);
        movement+=vec2(.0084,-.0046)*(1.-uv.y)*tremble*(.29+length(push));
      `:""}
      transformed+=inBladeFrame(movement*(1.-.45*burden));
      ${a?"":`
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
  `)}const or=`
  bool underRoof(vec3 p){
    vec2 store=mat2(.9669,.2552,-.2552,.9669)*(p.xz-vec2(-8.433,.34));
    vec2 logs=mat2(.69527,-.71875,.71875,.69527)*(p.xz-vec2(9.619,-2.533));
    return (abs(p.x)<4.92&&abs(p.z)<3.93&&p.y<5.52-.557*abs(p.z))
        || (abs(p.x-6.14)<1.98&&abs(p.z)<3.32&&p.y<4.76-.427*abs(p.z))
        || (abs(p.x)<1.88&&p.z>2.92&&p.z<5.26&&p.y<3.96-.463*abs(p.x))
        || (abs(store.x)<2.067&&abs(store.y)<1.967&&p.y<4.55-.512*abs(store.x))
        || (abs(logs.x)<1.79&&abs(logs.y)<.93&&p.y<2.32+.266*logs.y);
  }
`;function oc({scene:e,day:t,renderer:n}){const a=Et(3251),r=3194,o=new Ys;o.setAttribute("position",new ln([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),o.setIndex([0,1,2,0,2,3]),o.setAttribute("drop",new Xs(Float32Array.from({length:r*4},a),4)),o.instanceCount=r;const{seconds:s,night:i,weather:l,windGain:c}=t.uniforms,f={value:new st(1280,800)},p=new He({uniforms:{seconds:s,night:i,weather:l,windGain:c,screen:f},transparent:!0,depthWrite:!1,vertexShader:Ln+or+`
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
        vec2 wind=eastWind*.69+gust(p,seconds-age*.58)*.59;
        p+=wind*((age-.5)*10.6/speed);
        vec3 centre=vec3(p.x,9.-10.6*age,p.y);
        vec3 trail=vec3(wind.x,-speed,wind.y)*(.0068+.0041*drop.w);
        vec4 head=projectionMatrix*viewMatrix*vec4(centre+trail,1.);
        vec4 tail=projectionMatrix*viewMatrix*vec4(centre-trail,1.);
        vec2 delta=(head.xy/max(.01,head.w)-tail.xy/max(.01,tail.w))*screen;
        vec2 side=vec2(delta.y,-delta.x)/max(.01,length(delta));
        vec4 clip=mix(tail,head,position.y*.5+.5);
        float fade=smoothstep(.56,1.711,clip.w)*(1.-smoothstep(5.89,9.1,length(centre-cameraPosition)));
        float width=clamp(.62+drop.w*.243+.451/max(.27,clip.w),.84,2.1);
        clip.xy+=side*position.x*width*2.*clip.w/screen;
        gl_Position=clip;
        float density=smoothstep(.0,.411,weather.z-fract(dot(drop.xz,vec2(56.31,71.16)))*.53);
        opacity=density*fade*(.134+.127*drop.w*drop.w)*sqrt(weather.z);
        if(underRoof(centre+trail)||underRoof(centre-trail))opacity=0.;
      }`,fragmentShader:`
      varying vec2 card;
      varying float opacity;
      uniform float night;
      void main(){
        float a=opacity*(1.-smoothstep(.08,1.,abs(card.x)))*(1.-smoothstep(.13,1.,abs(card.y)));
        if(a<.009)discard;
        gl_FragColor=vec4(mix(vec3(.722,.759,.781),vec3(.117,.146,.196),night),a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),d=new at(o,p);d.name="Regn",d.frustumCulled=!1,d.renderOrder=75,e.add(d);function g(u=!1){d.visible=!u&&l.value.z>.002,d.visible&&n.getDrawingBufferSize(f.value)}return{drops:d,update:g}}function Se(e,t,n,a){const r=e.onBeforeCompile.bind(e),o=e.customProgramCacheKey();e.customProgramCacheKey=()=>o+"#"+t,e.onBeforeCompile=(s,i)=>{r(s,i),Object.assign(s.uniforms,n),a(s)}}function rn(e,t,n,a=new Set){e.traverse(r=>{if(!r.isMesh||a.has(r.material))return;const o=r.material;if(n==="turf"&&o.name!=="Heather")return;a.add(o);const s=n==="grass"||n==="turf";Se(o,s?"grass":"frost",{jul:t},i=>{i.fragmentShader=`uniform float jul;
`+i.fragmentShader.replace("#include <clipping_planes_fragment>",`
        #include <clipping_planes_fragment>
        if(jul>0. && jul<1.){
          float noise = fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
          if(`+(s?"noise < jul":"noise >= jul")+`)discard;
        }
      `),s&&(i.fragmentShader=i.fragmentShader.replace("#include <clipping_planes_fragment>",`
          #include <clipping_planes_fragment>
          if(jul>=.99998)discard;
        `))})})}async function Fr(e,t,n=new Set){const a=[];e.traverse(r=>{if(!r.isMesh||n.has(r.material))return;const o=r.material;["Needles","Leaves","RowanLeaf"].includes(o.name)&&(n.add(o),a.push(Fe(o.map.name+"-snow").then(s=>{s.wrapS=s.wrapT=Qt,Se(o,"snowyTwigs",{frostAtlas:{value:s},branchWeight:t},i=>{i.fragmentShader=`uniform sampler2D frostAtlas; uniform float branchWeight;
`+i.fragmentShader.replace("#include <map_fragment>",`
          vec4 twig = texture2D(map,vMapUv);
          if(branchWeight>0.){
            vec4 pale=texture2D(frostAtlas,vMapUv);
            pale.a=min(1.,pale.a*1.36);
            twig=mix(twig,pale,branchWeight);
          }
          diffuseColor*=twig;
        `)})})))}),await Promise.all(a)}function rc(e){const t=Et(1221),n=[],a=[];for(let l=0;l<1540;l++)n.push(t()*27,t()*12,t()*27),a.push(t(),t(),t());const r=new Cn;r.setAttribute("position",new ln(n,3)),r.setAttribute("seed",new ln(a,3));const o={windGain:Jt,jul:e,seconds:{value:0},height:{value:800},lightness:{value:1}},s=new He({uniforms:o,transparent:!0,depthWrite:!1,vertexShader:Ln+or+`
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
      }`}),i=new Js(r,s);return i.name="Snø",i.frustumCulled=!1,i.renderOrder=76,i}function sc(e){const t=new Cn,n={jul:e,brightness:{value:1},height:{value:800}},a=new He({uniforms:n,transparent:!0,depthWrite:!1,blending:Ia,vertexShader:`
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
      }`}),r=new Js(t,a);r.name="Levende lys",r.frustumCulled=!1,r.renderOrder=74;const o=6144,s=new yn(new Float32Array(3*o),3),i=new yn(new Float32Array(2*o),2);t.setAttribute("position",s),t.setAttribute("magnitude",i);function l(c){let f=0;for(const[p,d,g,u,h]of c){if(f===o)break;s.setXYZ(f,p,d,g),i.setXY(f++,u,h)}s.needsUpdate=i.needsUpdate=!0,t.setDrawRange(0,f)}return{points:r,uniforms:n,reset:l}}class ic{feet=Array.from({length:6},()=>new Kt(0,0,0,0));direction=Array.from({length:6},()=>new st);count=0;uniforms={stepsInGrass:{value:this.feet},stride:{value:this.direction},brushing:{value:!1}};get active(){return this.uniforms.brushing.value}clear(){for(const t of this.feet)t.set(0,0,0,0);for(const t of this.direction)t.set(0,0);this.count=0,this.uniforms.brushing.value=!1}press(t,n,a=0,r=0,o=-1){const s=this.count++%this.feet.length;this.direction[s].set(r,o).normalize(),this.feet[s].set(t,n,1,a),this.uniforms.brushing.value=!0}settle(t){if(!this.active)return;let n=!1;for(const a of this.feet)a.z<=0||(a.w+=t,a.z=1-ke.smoothstep(a.w,.15,1.934),a.z>0&&(n=!0));this.uniforms.brushing.value=n}walk(t,n,a,r){const o=Math.floor(t.step/Math.PI);if(t.rest||t.winter>=.55||o===Math.floor(r/Math.PI)||t.step<=r||t.speed<.24)return;const s=t.x-n,i=t.z-a,l=Math.hypot(s,i);if(l<1e-4||l>.45)return;const c=(o*Math.PI-r)/(t.step-r),f=o%2?.105:-.105,p=c+(.071+.012*t.speed)/l;this.press(n+s*p+Math.cos(t.yaw)*f,a+i*p-Math.sin(t.yaw)*f,0,s,i)}}const Ro=`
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
`;function Ce(e,t){const n=Math.max(Math.abs(e)-5.25,Math.abs(t)-5.75,0);return-.018+Math.min(n*.19,1)*(.173*Math.sin(.68*e+.15*t)*Math.cos(.53*t)+.09*Math.sin(e*1.13+.73*t)+.044*Math.cos(t*1.84))-.52*Math.max(0,-t-11.5)-.29*Math.max(0,Math.abs(e)-15)-.022*Math.max(0,t-17)}async function lc(e){const[t,n,a,r]=await Promise.all([pt("land"),Fe("tuft"),kn("field-ao"),pt("blades")]);n.wrapT=Qt;const o=t.getObjectByName("Field");await qt(o),o.castShadow=!1,o.material.aoMap=a,o.material.aoMapIntensity=.613,o.material.color.setHex(13030089),e.add(o),o.material.normalScale.set(.805,-.805);const s=new ue(0,1,0),i=new ue;function l(b,P,q,I,E=0){i.set(Ce(P-.142,q)-Ce(P+.142,q),2*.142,Ce(P,q-.142)-Ce(P,q+.142)).normalize(),b.position.set(P,Ce(P,q)+E,q),b.quaternion.setFromUnitVectors(s,i),b.rotateY(I)}const c={value:1.47},f=new ic,p=Et(1407),d=new Zo,g=new Re;g.name="Meadow",e.add(g);const u=new wl({name:"Blades",color:13553846,map:n,side:jt,roughness:.95,vertexColors:!0,blending:$s,blendSrc:xl,blendDst:Zs,blendSrcAlpha:To});u.onBeforeRender=b=>{u.depthWrite=(b.getRenderTarget()?.samples??0)>1},u.onBeforeCompile=b=>{b.uniforms.windGain=Jt,b.uniforms.breeze=c,Object.assign(b.uniforms,f.uniforms),b.vertexShader=Sa+Ro+`uniform float breeze;
`+b.vertexShader.replace("#include <begin_vertex>",`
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
    `),b.fragmentShader=b.fragmentShader.replace("#include <alphatest_fragment>",`
      float tilt=abs(dot(normalize(vViewPosition),mat3(viewMatrix)*vec3(0.,1.,0.)));
      float overhead=smoothstep(.164,.714,tilt)*(1.-smoothstep(1.901,4.49,length(vViewPosition)));
      diffuseColor.a*=1.-overhead*(.564+.152*smoothstep(.58,.916,vMapUv.y));
      diffuseColor.a=smoothstep(.135,.83,diffuseColor.a);
      if(diffuseColor.a<.134)discard;
    `).replace("#include <normal_fragment_begin>",`
      #include <normal_fragment_begin>
      normal *= faceDirection;
    `)};for(let b=0;b<3;b++){const P=[],q=[];for(let E=0;E<6300;E++){const U=(p()-.5)*35,Y=(p()-.5)*33;if(Math.abs(U-6)<1.69&&Math.abs(Y)<2.91||Math.abs(U)<4.39&&Math.abs(Y)<3.22||Math.abs(U)<1.63&&Y>3.1&&Y<4.98)continue;const Z=Math.abs(U-.27*Math.sin(.738*(Y-5.46))+.151*Math.sin(.449*(Y-5.46)))<.776+p()*.313&&Y>4.65;if(Z&&(p()>.11||Math.abs(U)<.71))continue;const J=Math.max(Math.abs(U)-4.35,Math.abs(Y)-3.2),V=Math.sin(U*.67+Y*.43)*.16+Math.sin(-U*.51+Y*.71)*.16,O=Math.max(.531,.483+p()*.625+V)*(Z?.49:1);l(d,U,Y,p()*6.283,-.006),d.scale.set(.47+p()*.513,Math.min(O,1.33),.596+p()*.462),d.updateMatrix();const $=(.973+p()*.344+V*.31)*Math.min(1,.49+J*.57),de=new Te($*.98,$,$*(.83+p()*.27));Y<-11.5&&d.position.y<-.666-.183*Math.sin(U*3.04)||(P.push(d.matrix.clone()),q.push(de))}const I=t.getObjectByName("Tuft"+b);I.material=u,I.receiveShadow=!0,fn(I,P,g,q,6).renderOrder=4}const h=new Re;h.name="Turf",e.add(h);const m=[],x=[];for(let b=0;b<2216;b++){const P=b<176,q=b>=1840,I=q?4.65+p()*3.392:(p()*2-1)*(P?1.746:4.864),E=q?(p()*2-1)*3.19:P?3.34+p()*1.68:(p()*2-1)*3.784,U=q?4.46-.427*Math.abs(E)+.138:P?3.602-.463*Math.abs(I)+.127:5.18-Math.abs(E)*.56+.196,Y=p()*.77+.34+.105*Math.sin(I*6-E);d.position.set(I,U,E),d.rotation.set(P?0:Math.sign(E)*.501,0,P?-Math.sign(I)*.434:0),d.rotateY(p()*Math.PI*2),d.scale.set(.74,Y,.59+p()*.55),d.updateMatrix(),m.push(d.matrix.clone());const Z=.83+p()*.42;x.push(new Te(Z*1.03,Z*.96,Z*.93))}fn(t.getObjectByName("Tuft1"),m,h,x).renderOrder=4;const w=r.getObjectByName("Sprigs");w.updateWorldMatrix(!0,!1);const v={value:new st(w.matrixWorld.elements[5],w.matrixWorld.elements[13])},S=new Yn(w.geometry,w.material,668);S.frustumCulled=!1,S.receiveShadow=!0,S.name="Near sprigs",S.instanceMatrix.setUsage(On),S.material.onBeforeCompile=b=>{b.uniforms.windGain=Jt,b.uniforms.meadowTime=c,Object.assign(b.uniforms,f.uniforms,{patchY:v}),b.vertexShader=Sa+Ro+`uniform vec2 patchY; uniform float meadowTime;
`+b.vertexShader.replace("#include <begin_vertex>",`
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
    `),b.fragmentShader=b.fragmentShader.replace("#include <normal_fragment_begin>",`
      #include <normal_fragment_begin>
      normal=normalize(normal*.348+mat3(viewMatrix)*vec3(0.,.794,0.));
    `)},g.add(S);const z=.237,k=new Map;w.geometry.boundingBox||w.geometry.computeBoundingBox();const M=new ue(.223,.077,.223);for(let b=-78;b<=78;b++)for(let P=-66;P<=79;P++){const q=(b+p()-.5)*z,I=(P+p()-.5)*z;if(Math.abs(q-6)<1.72&&Math.abs(I)<2.95||Math.abs(q)<4.432&&Math.abs(I)<3.293||Math.abs(q)<1.72&&I>3.15&&I<5.37||Math.abs(q-.27*Math.sin(.738*(I-5.46))+.151*Math.sin(.449*(I-5.46)))<.832&&I>4.956||I<-13.22)continue;l(d,q,I,p()*Math.PI*2,-.006);const U=.586+.477*p();if(d.scale.set(.651*U,U,.651*U),d.updateMatrix(),I<-11.5&&d.position.y<-.694-.139*Math.sin(q*3.04))continue;const Y=d.matrix.clone().multiply(w.matrixWorld),Z=w.geometry.boundingBox.clone().applyMatrix4(Y).expandByVector(M);k.set(b*256+P,{transform:Y,bounds:Z})}const y=new Ea,R=new Ve,C=new ue,T=new ue,j=new ue;let L,_,B;function D(b){const{position:P,fov:q,aspect:I}=b,E=Math.round(P.x/z),U=Math.round(P.z/z),Y=E*256+U;if(b.getWorldDirection(T),!(Y===L&&q===_&&I===B&&j.distanceToSquared(T)<81e-6&&C.distanceToSquared(P)<.001)){L=Y,_=q,B=I,C.copy(P),j.copy(T),y.setFromProjectionMatrix(R.multiplyMatrices(b.projectionMatrix,b.matrixWorldInverse)),S.count=0;for(let Z=-14;Z<=14;Z++)for(let J=-14;J<=14;J++){if(Z*Z+J*J>204)continue;const V=k.get(Y+Z*256+J);V&&y.intersectsBox(V.bounds)&&S.setMatrixAt(S.count++,V.transform)}S.instanceMatrix.needsUpdate=!0}}return{field:o,grass:g,roofs:h,wind:c,around:D,trail:f}}const Zt={x:-8.433,z:.34,angle:.258},{x:Ct,z:Sn,angle:rr}=Zt,za=Math.cos(rr),Ca=Math.sin(rr),Lt=Ce(Ct,Sn),cc=Lt+.98;function Ga(e,t){return{x:Ct+e*za+t*Ca,z:Sn+t*za-e*Ca}}function $t(e,t){return{x:(e-Ct)*za-(t-Sn)*Ca,z:(t-Sn)*za+(e-Ct)*Ca}}function Jn(e,t){if(Math.abs(e-Ct)>2||Math.abs(t-Sn)>2)return!1;const n=$t(e,t);return Math.abs(n.x)<1.438&&n.z>=-1.298&&n.z<=1.49}function li(e,t,n=0){if(Math.abs(e-Ct)>2.531||Math.abs(t-Sn)>3.33)return null;const a=$t(e,t);return a.z<=1.49&&a.z>=-1.298&&Math.abs(a.x)<1.438?cc:Math.abs(a.x)>.594||a.z<1.49||a.z>2.99?null:Lt+.111+.155*Math.min(5,Math.floor((2.99-a.z)/.25))+.051*n}function fc(e,t){if(e.x>Ct+2&&t.x>Ct+2||e.x<Ct-2&&t.x<Ct-2)return!0;const n=$t(e.x,e.z),a=$t(t.x,t.z);for(const r of[-1.338,1.338]){const o=(r-n.x)/(a.x-n.x);if(o>0&&o<1&&Math.abs(n.z+o*(a.z-n.z))<1.405)return!1}for(const r of[-1.207,1.355]){const o=(r-n.z)/(a.z-n.z);if(o>0&&o<1){const s=Math.abs(n.x+o*(a.x-n.x));if(s<1.361&&(r<0||s>.47||(e.store??1)<.825))return!1}}return!0}const uc=[[0,-.921,2.336,.429,1.7685,1.338],[1.1065,.142,.42,1.553,1.777,.419],[1.1745,.142,.284,1.553,2.248,.363],[1.181,.142,.271,1.553,2.665,.497]];function ci(){const e=[];function t(n,a,r,o,s=0,i=.98,l,c=null){const f={id:"store_"+n,kind:a,...Ga(r,o),angle:rr+s,y:Lt+i,parent:c};f.x=Math.round(f.x*1e9)/1e9,f.z=Math.round(f.z*1e9)/1e9,l&&(f.style=l),e.push(f)}return t("grain","Barrel",-1.009,-.363,.061),t("malt","Barrel",-1.011,.221,-.171),t("sack","Korn",-1.015,.752,-.237),t("oats","Korn",-.472,-.402,.337),t("bottle","Bottle",-.848,-.942,.232,1.7685),t("pot","Pot",.779,-.907,-.241,1.7685),t("loaf","Loaf",-.38,-.89,.263,1.7685),t("plum","Jam",-.028,-.921,.04,1.7685,{cloth:["plaid","#676f55","#ebe2ce"]}),t("churn","Pitcher",1.1,.478,-1.463,1.777),t("kitchen","Crock",1.084,-.217,-1.12,1.777),t("cup","Mug",1.106,.212,-1.831,1.777),t("red","Jam",1.148,.336,-1.492,2.248),t("blue","Jam",1.156,.148,-1.431,2.248,{cloth:["check","#556c7e"]}),t("apple","Jam",1.143,-.019,-1.691,2.248,{cloth:["tick","#8d5639","#ebdfc9"]}),t("ceramic","Plate",1.18,-.322,-1.544,2.248),t("wine","Bottle",1.169,.489,-1.469,2.665),t("press","Bottle",1.178,.343,-1.561,2.665),e}let un;function sr(){if(un)return un;const e=128,t=new Uint8Array(e*e*4);for(let n=0;n<e*e;n++){let a=((n%e+.5)/e-.5)**2+((Math.floor(n/e)+.5)/e-.5)**2;t.set([255,255,255,Math.round(255*Math.max(0,1-4*a)**3)],4*n)}return un=new Nn(t,e,e),un.magFilter=Xn,un.needsUpdate=!0,un}function wa(e,t,n,a=0){const r=new yl({map:sr(),color:e,transparent:!0,opacity:n,depthWrite:!1,blending:Ia,fog:!1});a&&(r.customProgramCacheKey=()=>"wickAura",r.onBeforeCompile=s=>{s.uniforms.wickClearance={value:a},s.vertexShader=`uniform float wickClearance;
`+s.vertexShader.replace("gl_Position = projectionMatrix * mvPosition;",`
        vec4 front=mvPosition;
        front.z+=min(wickClearance,max(0.,-front.z-.085));
        gl_Position=projectionMatrix*mvPosition;
        vec4 cap=projectionMatrix*front;
        gl_Position.z=cap.z*gl_Position.w/max(.0001,cap.w);
      `)});const o=new Ml(r);return o.scale.set(t,t,1),o}function Fo(e,t,n){const a=new Qs({map:sr(),color:1314311,transparent:!0,opacity:n,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),r=new at(new It(e,t),a);return r.rotation.x=-Math.PI/2,r}const ir=[[-11.54,9.4,-1.28,9.4],[1.28,9.4,11.54,9.4],[11.54,9.4,11.54,-6.2],[-11.54,9.4,-11.54,-5.88]],dt={x:9.619,z:-2.533,angle:-.802},Pa={x:6.92,z:4.675},Ua=[["BirchTree",-5.667,5.132,.884],["BirchTree",6.411,-5.822,.81],["BirchTree",-9.761,-6.672,1.013],["BirchTree",11.361,9.922,.857],["BirchTree",-12.64,6.632,.976],["Rowan",10.41,3.259,.727],["Rowan",-6.816,-6.451,.813],["Rowan",-8.125,7.947,.69],["Spruce",11.068,-6.824,.88],["Spruce",-10.298,6.766,.971],["Spruce",14.318,2.458,1.185],["Spruce",9.873,7.719,.78],["Spruce",-12.657,-2.697,1.112],["Spruce",7.993,-6.973,1.238],["Spruce",-10.297,-8.868,.819],["Spruce",-11.714,-7.15,.554]];function Xt(e){return .27*Math.sin(.738*(e-5.46))-.151*Math.sin(.449*(e-5.46))}const dn=Math.PI;function Ge(e,t,n,a=0,r=1,o=r,s=r,i=0,l=0){return new Ve().compose(new ue(e,t,n),new Pt().setFromEuler(new $o(i,a,l,"YXZ")),new ue(r,o,s))}function Ht({x:e,z:t,angle:n=0},a=0){return Ge(e,Ce(e,t)+a,t,n)}const jn={Endgrain:"rings",PaperBark:"birch",Needles:"bough",Leaves:"betula",RowanLeaf:"sorbus",Norge:"norge"};function dc(){const e=[jn.Needles,jn.Leaves,jn.RowanLeaf].map(t=>t+"-snow");return Promise.all([Fe("spruce-bark",!1),...[...Object.values(jn),...e].map(t=>Fe(t))])}async function Do(e,t,n={value:0},a=!1){const r=new Set;e.traverse(o=>{o.isMesh&&r.add(o.material)}),await Promise.all([...r].map(async o=>{const s=jn[o.name],i=o.name==="GrassStem"||o.name==="Petals";if(a&&(i||["PaperBark","Cedar","Twigs","RowanFruit"].includes(o.name))&&(o.customProgramCacheKey=()=>i?"wildflower":"bark",o.onBeforeCompile=l=>$a(l,t,n,i),o.name==="Cedar")){const l=await Fe("spruce-bark",!1);o.customProgramCacheKey=()=>"barkScales",o.onBeforeCompile=c=>{$a(c,t,n),c.uniforms.barkRelief={value:l};const f=Oa.normal_fragment_maps.replace("mapN.xy *= normalScale;",`
            mapN.xy=mapN.xy*normalScale+vec2(1.694,-1.694)*(scales.rb-.5)*barkRange;
          `);c.fragmentShader=`uniform sampler2D barkRelief;
`+c.fragmentShader.replace("#include <map_fragment>",`
            #include <map_fragment>
            vec3 scales=texture2D(barkRelief,vMapUv*vec2(2.,1.987)).rgb;
            float barkRange=1.-smoothstep(1.41,7.36,dot(vViewPosition,vViewPosition));
            diffuseColor.rgb*=mix(vec3(1.),vec3(.76,.997,1.136)*(.253+2.117*scales.g*scales.g),barkRange);
          `).replace("#include <normal_fragment_maps>",f)}}if(s&&(o.map=await Fe(s),s!=="rings")){if(s==="birch"){o.color.setHex(13814715);return}if(o.map.wrapS=o.map.wrapT=Qt,s==="norge"){o.onBeforeCompile=l=>{l.uniforms.windGain=Jt,l.uniforms.clothTime=t,l.vertexShader=Ln+`uniform float clothTime;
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
        `)};return}o.alphaTest=.392,o.side=jt,o.roughness=.934,o.onBeforeCompile=l=>{$a(l,t,n,!1,!0),l.fragmentShader=l.fragmentShader.replace("#include <alphatest_fragment>",`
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
      `)}}}))}function fi(){const e={},t=[],n=[],a=[],r=Et(77),o=(l,c)=>l+(c-l)*r();function s(l,c){(e[l]??=[]).push(c)}for(const[l,c,f,p]of ir){const d=Math.hypot(f-l,p-c),g=-Math.atan2(p-c,f-l),u=Math.cos(g),h=-Math.sin(g),m=Math.round(d/1.74),x=Math.round(d/m/.188);for(let w=0;w<=m;w++){const v=l+w*d/m*u,S=c+w*d/m*h,z=Ce(v,S);if(t.push([v,z,S]),s("Pier",Ge(v,z,S,g)),w===m)break;const k=d/m,M=Ce(v+k*u,S+k*h)-z;for(const y of[.219,.649])s("Rail",Ge(v+u*k*.5+h*.049,z+y+M/2,S+h*k*.5-u*.049,g,k,1,1,0,Math.atan2(M,k)));for(let y=1;y<x;y++){const R=k*y/x,C=v+R*u,T=S+R*h;s("Picket",Ge(C,z+M*R/k,T,g,o(.938,1.05),o(.93,1.04),1,0,o(-.021,.021)))}}}const i=Ht(dt);for(let l=0;l<11;l++)for(let c=0;c<15-l%2;c++)for(let f=0;f<2;f++){if(l>Math.floor(8.67+1.17*Math.sin(c*.85))||l===10&&f===1)continue;const p=Ge((c-7+.5*(l%2))*.162,.336+l*.108,(f-.5)*.542+o(-.05,.05),o(-.022,.022),o(.97,1.14),o(1.031,1.21),o(.94,1.16),o(-.062,.072),o(-.169,.193));s("Split"+(c+l+f)%3,p.premultiply(i))}for(let l=0;l<23;l++){const c=5.899+l*.566,f=Xt(c)+o(-.16,.16),p=o(.963,1.315),d=o(.469,.56),g=o(-.178,.19),u=Ce(f,c)-.028;s("Rock"+l%4,Ge(f,u,c,g,p,.868,d)),n.push({x:f,y:u,z:c,w:p,d,yaw:g});for(let h=0;h<9;h++){const m=f+o(-1.027,1.021),x=c+o(-.4,.4),w=o(.029,.154);s("Gravel",Ge(m,Ce(m,x),x,r()*dn,w,w*2.87,w*.71))}}for(let l=0;l<49;l++){const c=o(-15,15),f=o(-14.661,-12.218),p=o(.336,1.992),d=Ce(c,f);s("Rock"+l%4,Ge(c,d,f,r()*dn,p,o(1.115,5.68),p*.734)),p>1.1&&a.push({x:c,z:f,w:p*.84,d:p*.81})}for(const[l,c,f,p]of Ua)s(l,Ge(c,Ce(c,f),f,r()*dn*2,p));for(let l=0;l<45;l++){const c=(l%2?1:-1)*o(12.51,18.225),f=o(-10.896,22.93);s("FirLine",Ge(c,Ce(c,f)-.123,f,r()*dn,o(.629,1.302)))}for(let l=0;l<27;l++){const c=o(-18,18),f=o(14.311,21.664);Math.abs(c)<1.4||s("FirLine",Ge(c,Ce(c,f),f,r()*dn,o(.736,1.38)))}for(let l=0;l<182;l++){const c=l%2===0?1:-1,f=l<86?o(4.242,10.292):o(-9.911,10.433),p=l<86?Xt(f)+c*o(1.21,4.13):c*o(4.799,10.808);if(Math.abs(p)<2.06&&f<5.147||p<-6.72&&f<3.694&&f>-2.49)continue;const d=Ge(p,Ce(p,f)-.009,f,r()*dn*2,o(.48,1.021));p>4.2&&p<7.73&&Math.abs(f)<2.95||s(l%4===0?"Lupin":"Daisy",d)}return{transforms:e,posts:t,stones:n,hedges:a,range:o}}async function pc(e){const[t,n,a,r]=await Promise.all([pt("yard"),pt("trees"),kn("store-ao"),kn("store-light",!0)]),o={value:2.77},s={value:0};await Promise.all([qt(t),qt(n)]),await Promise.all([Do(t,o),Do(n,o,s,!0)]);const{transforms:i,posts:l,stones:c,hedges:f,range:p}=fi(),d=new Re,g=new Re;e.add(d,g);const u=new Map;for(const y of[...t.children,...n.children])u.set(y.name,y);function h(y,R,C=g){const T=new Re;return T.name=y,T.applyMatrix4(R),T.add(u.get(y).clone()),C.add(T),T}const m=h("Stabbur",Ht(Zt));m.traverse(y=>{!y.isMesh||!y.geometry.attributes.uv1||(y.material=y.material.clone(),y.material.aoMap=a,y.material.aoMapIntensity=.526,y.material.lightMap=r,y.material.lightMapIntensity=16.4)});const x=h("StoreDoor",Ge(-.487,0,1.374),m),w=Ga(.838,1.743),v={value:new ue(w.x,Lt+2.381,w.z)};x.traverse(y=>{if(!y.isMesh)return;const R=y.material=y.material.clone();R.onBeforeCompile=C=>{C.uniforms.entryLight=v,C.fragmentShader=`uniform vec3 entryLight;
`+C.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 l=entryLight-cameraPosition+(vec4(vViewPosition,0.)*viewMatrix).xyz;
        float falloff=1./(.49+dot(l,l));
        float facing=max(0.,dot(mat3(viewMatrix)*l,normal))*sqrt(falloff);
        outgoingLight+=diffuseColor.rgb*vec3(1.,.56,.264)*(.049+.511*falloff*(.26+facing));
        #include <opaque_fragment>
      `)}});const S=h("StoreGlass",new Ve,m),z=h("Skjul",Ht(dt));h("Pole",Ht(Pa));const k=h("Norge",Ht(Pa,0));for(const[y,R,C]of[[m,5.415,4.559],[z,4.619,2.614]]){const T=Fo(R,C,.97);T.position.y=.049,y.add(T)}const M={};for(const[y,R]of Object.entries(i)){let C;["Picket","Pier","Rail"].includes(y)||(C=R.map(()=>{const j=p(.69,1.05);return new Te(j*p(.917,1.099),j,j*p(.921,1.051))}));const T=fn(u.get(y),R,d,C,y==="FirLine"?19:0);if(M[y]=T,["Daisy","Lupin","FirLine"].includes(y))for(const j of T.children)j.castShadow=!1}return{root:d,geometry:g,barn:m,storeDoor:x,storeGlass:S,shelter:z,bunting:k,posts:l,stones:c,transforms:i,hedges:f,meshes:u,groups:M,time:o,burden:s}}const Qa=Math.PI*.5,Ot=[["porchWest",-2.5,2.946,Math.PI,1.39,"Curtain","check","#974341"],["porchEast",2.5,2.946,Math.PI,1.39,"CafeCurtain","check","#9e4941"],["sleep",2.54,-2.946,0,1.39,"LooseLinen","bud","#a97160"],["view",0,-2.946,0,1.39,"Curtain","stripe","#536f82"],["garden",-4.088,0,Qa,1.25,"Roman","bud","#b6635c"],["dining",7.401,1.025,-Qa,1.25,"Roman","stripe","#678069"],["larder",6.19,2.601,Math.PI,1.25,"CafeCurtain","linen","#efe9d7"],["bedside",7.401,-1.565,-Qa,1.25,"CafeCurtain","linen","#f1e9da"]].map(([e,t,n,a,r,o,s,i])=>({name:e,x:t,z:n,angle:a,w:r,form:o,fabric:s,color:i,y:1.292}));function Zn({x:e,y:t,z:n,angle:a}){return{x:e,y:t,z:n,angle:a}}function ui(){return Ot.map(e=>{const t={cloth:[e.fabric,e.color]};return e.form!=="Curtain"&&(t.form=e.form),{kind:"Curtain",id:"linen-"+e.name,...Zn(e),parent:null,style:t}})}const Tt=e=>Ot.find(t=>Math.hypot(t.x-e.x,t.z-e.z)<.01);function di(e){const{origin:t,direction:n}=e;let a=5.35,r;for(const o of Ot){const s=Math.cos(o.angle),i=Math.sin(o.angle),l=n.x*i+n.z*s;if(l>-.015)continue;const c=((o.x-t.x)*i+(o.z-t.z)*s)/l;if(c<=.06||c>=a)continue;const f=t.y+c*n.y-o.y,p=(t.x+c*n.x-o.x)*s-(t.z+c*n.z-o.z)*i;f<-.14||f>1.65||Math.abs(p)>o.w/2+.21||(a=c,r=Zn(o))}return r||{x:t.x,y:t.y,z:t.z,angle:0,invalid:"从室内指向一扇窗"}}const pi=[[.187,.256],[.476,.353],[.861,.249],[1.229,.189],[1.451,.183]].map(([e,t])=>[e,.543,.324,0,-.043,!1,t]),eo=e=>e>=1.177?2:1;function hi(e){const t=Math.cos(e.angle),n=Math.sin(e.angle),a=[];function r(o,s,i,l,c=0,f){const d={id:"cold_"+o,kind:s,x:e.x+t*i+n*-.043,z:e.z+t*-.043-n*i,angle:e.angle+c,y:e.y+pi[l][0],parent:e.id};f&&(d.style=f),a.push(d)}return r("fruit","Fruit",-.098,0,.073),r("lingon","Jam",.157,0,.216,{cloth:["check","#903f34"]}),r("milk","Milk",.091,1,-.118),r("milk2","Milk",.207,1,.196,{edge:["enamel","#876050"]}),r("jug","Pitcher",-.119,1,-.267),r("eggs","Eggs",-.102,2,-.116),r("butter","Smor",.152,2,.047),r("tray","IceTray",.002,3,-.005),r("preserve","Jam",-.143,4,.284,{cloth:["bud","#435a70"]}),r("preserve2","Jam",.024,4,-.118,{cloth:["stripe","#778469"]}),a}const hc=[{x0:-4.13,x1:4.13,z0:-2.966,z1:2.974,roof:3.303,low:3.063,centre:0,pitch:1.323,beam:.083},{x0:4.552,x1:7.409,z0:-.477,z1:2.623,roof:3.044,low:2.928,centre:6,pitch:1.36,beam:.0615},{x0:4.552,x1:7.409,z0:-2.623,z1:-.763,roof:3.044,low:2.928,centre:6,pitch:1.36,beam:.0615}],mi=.702,Ba=(e,t)=>hc.find(n=>e>n.x0&&e<n.x1&&t>n.z0&&t<n.z1),lr=(e,t)=>e.centre+Math.round((t-e.centre)/e.pitch)*e.pitch,Dr=e=>Math.round(e*100)/100;function Va(e,t){const n=Ba(e,t);if(!n)return;e=Dr(e);const a=lr(n,e),r=Math.abs(a-e)<n.beam+.083;return{x:r?a:e,z:Dr(t),y:(r?n.low:n.roof)-mi}}function gi(e,t){const n=Ba(e.x,e.z),a=Va(e.x,e.z);return!a||e.parent||Math.abs(e.y-a.y)>.002||Math.abs(e.x-a.x)>.002?"请仰头对准室内天花板或横梁":Math.min(e.x-n.x0,n.x1-e.x,e.z-n.z0,n.z1-e.z)<t.w/2+.05?"吊灯太靠近墙面了":n.centre===0&&Math.abs(e.z)>2.52&&Math.abs(lr(n,e.x)-e.x)<.335?"请避开屋梁的斜撑":""}function mc({origin:e,direction:t}){const n=Ba(e.x,e.z);if(n&&t.y>.075)for(const a of[n.low,n.roof]){const r=(a-e.y)/t.y;if(r<.05||r>5.35)continue;const o=e.x+r*t.x,s=e.z+r*t.z;if(Ba(o,s)===n&&!(a===n.low&&Math.abs(lr(n,o)-o)>n.beam+.018))return Va(o,s)}return{x:e.x+2*t.x,z:e.z+2*t.z,y:e.y+2*t.y,invalid:"请仰头对准室内天花板或横梁"}}function gc(){return[["hearthLight",-1.323,-.31,{form:"RushPendant"}],["diningLight",2.22,1.34,{cloth:["bud","#a2574a"],edge:["linen","#914d40"]}],["kitchenLight",6,.77,{form:"PorcelainLamp"}],["bathLight",6,-1.64,{form:"PorcelainLamp",pot:["porcelain","#ebe1c8"],metal:["steel","#cecabb"]}]].map(([e,t,n,a])=>({id:e,kind:"Pendant",...Va(t,n),angle:0,parent:null,style:a}))}function vc(e){e("Potting","园艺工作台",1,1.262,.604,1.431,{snow:.048,cap:"PottingSnow",hooks:[5,.207,1.263,-.141],shelf:!0,tops:[[.826,1.232,.45,0,.068,!1,.512],[1.431,1.243,.248,0,-.173],[.225,1.017,.291,0,0,!1,.47]]}),e("Ladder","阶梯花架",1,.663,.737,1.042,{snow:.041,cap:"LadderSnow",tops:[0,1,2].map(t=>[.27+.32*t,.546,.245,0,.229*(1-t)])}),e("WaterCan","长嘴洒水壶",1,.568,.24,.332,{small:!0,solid:!1}),e("FlowerTub","花草盆栽",1,.355,.355,.51,{small:!0,solid:!1,round:!0,foot:.187}),e("Deckchair","帆布躺椅",1,.662,.936,1.016,{cap:"DeckchairSnow"}),e("GardenTable","铁艺小圆桌",1,.811,.811,.706,{snow:.074,cap:"GardenTableSnow",round:!0,tops:[[.706,.792,.792,0,0,!0]]})}function bc({put:e,atop:t}){const n=(a,r,o,s,i,l)=>e(a,r,o,s,i,Ce(o,s),l);n("potter","Potting",5.677,3.329,-.055,{frame:["wear","#728375"],top:["oak","#b18764"]}),t("potter","can","WaterCan",-.308,.068,.826,-.063),t("potter","daisy","FlowerTub",.337,.075,.826,.214),t("potter","twigs","Market",-.207,-.141,1.061,0,void 0,1),t("potter","parsley","Plant",.257,-.166,1.431,.834,{pot:["porcelain","#d9cdb9"]}),n("steps","Ladder",-2.891,3.869,.221,{frame:["milk","#e2d8be"],top:["oak","#ac764b"]}),t("steps","jasmine","FlowerTub",-.102,.229,.27,-.635,{pot:["clay","#bb7452"]}),t("steps","lavender","FlowerTub",.087,-.229,.91,.064,{form:"Lavender",pot:["porcelain","#d7d7bf"]}),n("terrace","GardenTable",-.198,-8.888,.25,{frame:["iron","#435244"],top:["wear","#e2d2b8"]}),t("terrace","skyTea","Mug",-.136,-.112,.706,-.242,{pot:["enamel","#586d77"]}),n("daybed","Deckchair",-1.239,-8.598,2.536,{cloth:["stripe","#6c8798"],frame:["pine","#bf8e65"]})}function wc(e){e("Wing","拉扣扶手椅",0,.874,.841,1.125,{tops:[[.501,.545,.513,0,.123]]}),e("WindowSeat","窗边软榻",0,1.531,.492,.511,{tops:[[.511,1.424,.433]]}),e("FarmTable","长餐桌",0,1.527,.87,.754,{tops:[[.754,1.52,.865]]}),e("Console","花边书桌",0,1.111,.51,.798,{shelf:!0,tops:[[.798,1.11,.5],[.2025,.91,.327,0,-.011,!1,.34]]}),e("GlassCabinet","玻璃餐柜",0,.795,.455,1.371,{shelf:!0,tops:[[1.371,.79,.42],[.143,.655,.286,0,-.017,!1,.344],[.532,.655,.286,0,-.017,!1,.344],[.923,.655,.286,0,-.017,!1,.282]]}),e("Chest","五斗橱",0,.934,.5,.8795,{tops:[[.8795,.934,.47]]}),e("Bedside","床头柜",0,.478,.431,.5715,{shelf:!0,tops:[[.5715,.478,.421],[.1515,.332,.312,0,0,!1,.233]]}),e("CornerLamp","小台灯",0,.354,.404,.51,{small:!0,solid:!1,foot:.181,round:!0}),e("Sewing","针线木盒",0,.35,.282,.277,{small:!0,solid:!1})}function xc({put:e,atop:t}){e("bedSconce","Sconce",3.973,-2.148,-Math.PI/2,1.841,{cloth:["stripe","#9f665e"],edge:["linen","#875345"]}),e("reading","Wing",-3.459,1.786,2.064,.42,{cloth:["check","#70838b"],seat:["linen","#919e9e"],edge:["linen","#596f7c"],frame:["oil","#8d654f"]}),e("hutch","GlassCabinet",-1.224,2.703,Math.PI,.42,{frame:["wear","#818e72"],top:["oil","#a37d55"]}),t("hutch","pans","Basket",-.141,-.017,.143,.009),t("hutch","cups","PlateStack",-.153,-.008,.532,-.041),t("hutch","jug","Pitcher",.142,-.009,.532,.303),t("hutch","flowerCup","Mug",-.108,-.032,.923,.191,{pot:["porcelain","#e9c49d"]}),t("hutch","platter","Hytte",.129,-.018,.923,-.075,{frame:["milk","#d7bc83"]}),t("hutch","lampShade","CornerLamp",-.128,.011,1.371,.16,{frame:["oil","#92573b"],cloth:["linen","#ebdbb5"]})}function yc(e){const t={wall:!0,solid:!1},n={small:!0,solid:!1};e("GableRack","小屋壁挂架",0,.948,.237,1.011,{...t,solid:!0,shelf:!0,tops:[[.059,.376,.191,-.203,.014,!1,.257],[.059,.376,.191,.203,.014,!1,.257],[.348,.292,.191,-.236,.014,!1,.257],[.348,.445,.191,.165,.014,!1,.257],[.637,.274,.186,0,.016,!1,.183]]}),e("PegRail","木钩挂板",0,1.048,.156,.245,{...t,tops:[[.245,1.046,.147]],hooks:[6,.163,.156,.034]}),e("LowShelf","窗下矮柜",0,1.512,.39,.701,{shelf:!0,tops:[[.7,1.499,.38],...[.098,.39].flatMap(a=>[-.457,0,.457].map(r=>[a,.421,.289,r,.024,!1,a<.2?.252:.236]))]}),e("Print","木框挂画",0,.468,.068,.375,t),e("WallFlowers","挂篮野花",0,.317,.184,.438,t),e("Portrait","小相框",0,.216,.114,.174,n),e("Hytte","红屋模型",0,.217,.158,.204,n),e("Goose","丝带布鹅",0,.228,.117,.202,n),e("Basket","柳编收纳筐",0,.353,.264,.229,{...n}),e("Market","提篮",0,.264,.177,.302,{...n,hanging:{model:"HookBasket",w:.181,d:.122,h:.21,drop:.202}}),e("Mug","手绘马克杯",0,.124,.096,.089,{...n,hanging:{model:"HangingMug",w:.133,d:.097,h:.141,drop:.113}}),e("PlateStack","蓝边杯碟",0,.215,.215,.114,{...n,round:!0}),e("Stack","平放的书",0,.314,.25,.12,{...n,tops:[[.12,.242,.177,0,.006]]}),e("Volumes","精装藏书",0,.352,.223,.281,n),e("Posy","小瓶蔷薇",0,.184,.184,.375,{...n,round:!0,foot:.136})}function Mc(e){const t=-Math.PI/2,n=(r,o,s,i,l=0,c=.42,f)=>{const p={id:r,kind:o,x:s,y:c,z:i,angle:l,parent:null};return f&&(p.style=f),e.push(p),p},a=(r,o,s,i,l,c,f=0,p,d)=>{const g=e.find(x=>x.id===r),u=Math.cos(g.angle),h=Math.sin(g.angle),m=n(o,s,g.x+i*u+l*h,g.z+l*u-i*h,g.angle+f,g.y+c,p);m.parent=r,d!==void 0&&(m.hook=d)};n("gable","GableRack",4.0145,2.191,t,1.376,{frame:["oak","#9d744a"],top:["oil","#855d45"],panel:["milk","#f5edd9"]}),a("gable","goose","Goose",-.203,.02,.059,-.102),a("gable","mini","Hytte",.202,.017,.059,.013),a("gable","pic","Portrait",-.228,.025,.348,.047,{form:"Postcard"}),a("gable","mug","Mug",.169,.028,.348,-.33,{pot:["enamel","#839284"]}),a("gable","pearl","Mug",.007,.037,.637,.087,{pot:["enamel","#bd7a66"]}),a("books","bag","Basket",.211,0,.1,-.024),a("books","titles","Volumes",-.208,.011,.1,.061),a("books","scores","Stack",-.257,.006,.462,.053),a("scores","chinaCup","Mug",.015,.01,.12,.331),a("books","editions","Volumes",.173,.011,.462,.006,{form:"SlimVolumes"}),a("books","picnic","Market",-.239,.012,1.168,-.027),a("books","poetry","Volumes",.153,.018,1.168,-.047),a("books","collector","Hytte",.129,.011,1.521,.035,{frame:["milk","#dedacb"],top:["wear","#576c78"]}),a("books","northprint","Portrait",-.18,.011,1.521,.122),n("fieldNotes","Print",5.049,-2.589,0,1.892,{form:"FlowersPrint",frame:["oil","#95633f"]}),a("washstand","pump","Dispenser",-.328,.011,.811,.34),a("washstand","soap","SoapDish",-.241,-.166,.811,.04),a("washstand","brush","BrushCup",.311,-.144,.811,-.18),a("washstand","salve","Balm",.334,.062,.811,-.13),n("sprig","WallFlowers",6.689,-2.531,0,1.819),n("rosebud","Posy",7.336,-1.342,0,1.292),n("skerry","Print",4.907,-.443,0,1.786,{frame:["oil","#886445"]});for(const[r,o]of[[0,"#728073"],[1,"#f4e0c1"],[2,"#c38b71"]])a("coffeeRail","railCup"+r,"Mug",(r-2)*.149,.026,.104,0,{pot:["enamel",o]},r);return a("coffeeRail","railBasket","Market",.298,.026,.015,0,void 0,4),a("coffeeRail","tumbler","Pitcher",-.242,.006,.53,.126),a("coffeeRail","blue","PlateStack",.217,.003,.53),a("coffeeRail","enameled","Mug",-.018,.017,.53,.285,{pot:["enamel","#547060"]}),n("lowShelf","LowShelf",-2.602,2.708,Math.PI,.42,{frame:["milk","#e1dfcc"],top:["milk","#e8e2cf"]}),a("lowShelf","chest","Basket",-.46,.031,.098,-.032),a("lowShelf","pictureBooks","Volumes",.455,.018,.098,.014,{form:"SlimVolumes"}),a("lowShelf","clothGoose","Goose",-.458,.024,.39,.183,{edge:["stripe","#7f9379"]}),a("lowShelf","church","Hytte",.465,.028,.39,.062,{frame:["wear","#e7d5b1"]}),a("lowShelf","tier","Stack",.002,.022,.39,-.012),a("lowShelf","viewPrint","Portrait",.339,.021,.7,.147),a("lowShelf","bowl","PlateStack",-.445,.025,.7,.042),{put:n,atop:a}}const cr=.42,se={};function ie(e,t,n,a,r,o,s={}){se[e]={key:e,label:t,category:n,w:a,d:r,h:o,solid:!0,...s}}ie("Sofa","鼠尾草沙发",0,2.121,.89,.97,{tops:[[.52,1.69,.54,0,.147],[.79,.214,.73,-.96,.06],[.79,.214,.73,.96,.06]]});ie("Table","桦木圆桌",0,1.422,1.422,.754,{tops:[[.754,1.403,1.403,0,0,!0]],round:!0});ie("Chair","弯背餐椅",0,.496,.52,.96,{tops:[[.511,.424,.38,0,.025]]});ie("TeaTable","矮茶几",0,1.078,.61,.445,{tops:[[.445,1.064,.603],[.186,.87,.426]]});ie("Bed","松木双人床",0,1.59,2.08,.991,{tops:[[.65,1.452,1.38,0,.23]]});ie("Shelf","藏书架",0,1.13,.391,1.91,{shelf:!0,tops:[[1.907,1.13,.39],...[.1,.462,.81,1.168,1.521].map((e,t)=>[e,.936,.292,0,.009,!1,[.316,.303,.316,.308,.32][t]])]});ie("Stool","三脚桦木凳",0,.4,.4,.456,{tops:[[.456,.39,.39,0,0,!0]],round:!0});ie("Lamp","黄铜落地灯",0,.47,.47,1.66);ie("Pendant","吊灯",0,.53,.53,mi,{ceiling:!0,solid:!1,round:!0});ie("Sconce","壁灯",0,.225,.32,.36,{wall:!0,solid:!1});ie("Rug","八瓣花地毯",0,2.6,1.86,.022,{solid:!1,flat:!0});ie("Mat","编织小垫",0,1.24,.64,.022,{solid:!1,flat:!0});ie("Throw","针织披毯",0,.472,.303,.113,{small:!0,solid:!1,fold:"KnitFold",drape:"Sofa"});ie("Blanket","灰蓝羊毛毯",0,.58,.366,.13,{small:!0,solid:!1,fold:"WoolFold",drape:"Bed"});ie("Bear","缝线小熊",0,.27,.221,.298,{small:!0,solid:!1});ie("Cat","打盹的猫",0,.471,.36,.252,{small:!0,solid:!1});ie("Candle","蜂蜡烛台",0,.167,.141,.234,{small:!0,solid:!1});ie("Dala","达拉木马",0,.243,.12,.24,{small:!0,solid:!1});ie("Plate","玫瑰彩绘盘",0,.294,.153,.307,{small:!0,solid:!1});ie("Coffee","咖啡与肉桂卷",0,.593,.42,.265,{small:!0,solid:!1});ie("Vase","陶瓶干花",0,.198,.198,.554,{small:!0,solid:!1});ie("Pillow","包边抱枕",0,.435,.24,.423,{small:!0,solid:!1});ie("Curtain","窗帘",0,1.73,.18,1.511,{window:!0,solid:!1});ie("Fridge","搪瓷冰箱",0,.72,.747,1.759,{room:"厨",shelf:!0,tops:[[1.759,.596,.455,0,-.064],...pi]});ie("Range","铸铁烤炉",0,.64,.752,.819,{room:"厨",tops:[[.819,.613,.578,0,-.02]]});ie("Counter","双门备餐柜",0,.786,.663,.804,{room:"厨",tops:[[.804,.786,.63]]});ie("Corner","转角工作台",0,1.06,.615,.804,{room:"厨",tops:[[.804,1.06,.582]]});ie("Drawers","橡木抽屉柜",0,.803,.663,.804,{room:"厨",tops:[[.804,.803,.63]]});ie("SinkUnit","裙帘洗涤池",0,.993,.694,1.13,{room:"厨",tops:[[.804,.127,.499,.428,.067],[.804,.127,.499,-.428,.067]]});const yt={small:!0,room:"厨",solid:!1};ie("Milk","花环牛奶瓶",0,.098,.098,.252,{...yt,round:!0});ie("Eggs","橡木鸡蛋托",0,.234,.152,.086,yt);ie("IceTray","搪瓷制冰格",0,.351,.142,.074,yt);ie("Smor","条纹黄油盅",0,.209,.126,.106,yt);ie("Jam","越橘果酱",0,.134,.134,.109,{...yt,round:!0,foot:.096});ie("Goblet","高脚玻璃杯",0,.093,.093,.159,{...yt,round:!0,foot:.066});ie("Bottle","瓷塞饮料瓶",0,.084,.084,.326,{...yt,round:!0});ie("Crock","木勺与瓷罐",0,.181,.181,.375,{...yt,round:!0,foot:.118});ie("Supper","花边盘与刀叉",0,.33,.247,.03,{...yt,tops:[[.009,.144,.144,0,0,!0]]});ie("Serviette","亚麻餐垫",0,.455,.318,.009,{...yt,tops:[[.004,.431,.315]]});ie("Bun","肉桂卷",0,.099,.099,.058,{...yt,round:!0});ie("Pitcher","蓝花瓷壶",0,.251,.173,.261,{room:"厨",small:!0,solid:!1});ie("Fruit","青苹果果盘",0,.303,.303,.223,{room:"厨",round:!0,small:!0,solid:!1});ie("Pot","带盖铜锅",0,.291,.225,.178,{room:"厨",small:!0,solid:!1});ie("Loaf","黑麦面包板",0,.384,.222,.138,{room:"厨",small:!0,solid:!1});ie("Vanity","帘裙洗手台",0,.79,.574,1.054,{room:"浴",tops:[[.811,.103,.212,-.331,.034],[.811,.103,.212,.331,.034],[.811,.22,.091,-.237,-.168],[.811,.22,.091,.237,-.168]]});ie("Dispenser","琥珀按压瓶",0,.067,.074,.167,{small:!0,round:!0,room:"浴",solid:!1});ie("Balm","蓝花瓷罐",0,.076,.076,.081,{small:!0,round:!0,room:"浴",solid:!1});ie("BrushCup","瓷杯与牙刷",0,.087,.079,.203,{small:!0,round:!0,foot:.067,room:"浴",solid:!1});ie("SoapDish","手工皂与瓷碟",0,.146,.084,.043,{small:!0,room:"浴",solid:!1});ie("Bathtub","铜脚浴缸",0,.772,1.64,.941,{room:"浴"});ie("WC","白瓷坐便器",0,.427,.711,.789,{room:"浴"});ie("Mirror","椭圆梳妆镜",0,.574,.084,.782,{room:"浴",wall:!0,solid:!1});ie("TowelRail","黄铜巾架",0,.545,.138,.57,{room:"浴",wall:!0,solid:!1});ie("MugRack","花边杯架",0,.87,.235,.53,{room:"厨",wall:!0,solid:!0,tops:[[.53,.862,.223]],hooks:[5,.149,.217,.026]});yc(ie);wc(ie);ie("Plant","陶土花盆",1,.32,.32,.527,{small:!0,solid:!1,round:!0,foot:.209});ie("Lantern","提灯",1,.254,.256,.447,{small:!0,solid:!1});ie("Bench","花园长椅",1,1.597,.61,.885,{cap:"BenchSnow",snow:.086,tops:[[.46,1.58,.44,0,.028]]});ie("Barrel","铁箍橡木桶",1,.518,.518,.642,{round:!0,tops:[[.63,.356,.356,0,0,!0]]});ie("Korn","条纹燕麦袋",1,.421,.375,.542,{round:!0});ie("Woodpile","桦木柴架",1,.692,.479,.518,{cap:"PileSnow"});vc(ie);ie("JulTree","烛光云杉",2,1.24,1.24,2.46,{round:!0});ie("Nisse","小精灵",2,.208,.194,.336,{small:!0,solid:!1});ie("Biscuit","糖霜姜饼屋",2,.324,.324,.294,{small:!0,solid:!1,round:!0});ie("Julekurv","编织心篮",2,.218,.044,.254,{small:!0,solid:!1});ie("StandingStar","纸星台灯",2,.304,.135,.454,{small:!0,solid:!1});ie("Parcel","松枝礼盒",2,.319,.261,.289,{small:!0,solid:!1});ie("OutdoorTree","庭院圣诞树",2,1.677,1.677,3.34,{round:!0});ie("Sled","白蜡木雪橇",2,.556,1.335,.432,{tops:[[.33,.484,.885]]});ie("Snowman","雪人",2,.917,.917,1.815,{round:!0});function vt(e){return e.hook!=null?se[e.kind].hanging.model:e.style?.form||(e.draped?e.kind:se[e.kind].fold||e.kind)}function vi(){const e=Math.PI,t=-e/2,n={frame:["wear","#93a088"],top:["pine","#bf966e"]},a={frame:["milk","#e3dfcb"],top:["pine","#bd8f66"]},r=[];function o(s,i,l,c,f=0,p=null,d=cr,g=null){const u={id:s,kind:i,x:l,z:c,angle:f,y:d,parent:g};p&&(u.style=structuredClone(p)),r.push(u)}return o("ice","Fridge",4.968,2.237,e,{pot:["enamel","#e7e3cc"]}),o("baker","Range",5.661,2.166,e,{pot:["enamel","#566660"],cloth:["stripe","#7d3831"]}),o("breadboard","Counter",6.386,2.279,e,n),o("sideboard","Corner",7.096,2.053,t,n),o("stepMat","Mat",6.214,1.032,t,{form:"HearthMat",edge:["plait","#576e67"],stripe:["plait","#e4d7bc"]}),o("scullery","SinkUnit",7.001,1.011,t,{...a,cloth:["check","#a34e48"]}),o("prep","Drawers",7.045,.099,t,a),o("copper","Pot",5.815,2.042,.053,null,1.239,"baker"),o("rye","Loaf",6.31,2.177,e-.152,null,1.224,"breadboard"),o("apples","Fruit",7.027,.126,t,null,1.224,"prep"),o("ewer","Pitcher",6.967,2.061,-1.09,null,1.224,"sideboard"),o("herbs","Plant",7.078,2.431,-.384,null,1.224,"sideboard"),o("whisk","Crock",6.627,2.351,-.375,null,1.224,"breadboard"),o("cordial","Bottle",7.241,2.131,-.083,null,1.224,"sideboard"),o("tub","Bathtub",4.973,-1.697,0,{pot:["enamel","#858f7b"],cloth:["stripe","#546f84"]}),o("washstand","Vanity",5.928,-2.303,0,{frame:["milk","#eae2cf"],cloth:["check","#456888"]}),o("wc","WC",7.031,-1.558,t,{frame:["oil","#a67550"]}),o("mirror","Mirror",5.928,-2.581,0,{frame:["oil","#976e51"]},1.523),o("towels","TowelRail",4.621,-1.348,e/2,{cloth:["stripe","#697b8e"]},1.479),o("coffeeRail","MugRack",6.936,-.3595,0,{frame:["wear","#8a997e"]},1.652),r}function Tn(){const e=[];function t(o,s,i,l,c=0,f=cr,p=null){const d={id:o,kind:s,x:i,y:f,z:l,angle:c,parent:p};se[s].drape&&(d.draped=!0),e.push(d)}const n=Math.PI;t("sofa","Sofa",-1.823,.773,n),t("table","Table",2.221,1.343),t("seatL","Chair",1.202,1.327,n/2+.07),t("seatR","Chair",3.219,1.33,-n/2-.035),t("seatN","Chair",2.236,2.386,n+.082),t("rug","Rug",-1.714,-.143,.041),t("low","TeaTable",-1.667,-.532,-.07),t("light","Lamp",-3.413,.392),t("bed","Bed",3.004,-1.712),t("books","Shelf",1.273,-2.499),t("stool","Stool",1.864,-1.963),t("log","Woodpile",-3.843,-1.389,1.524),t("coffee","Coffee",2.123,1.451,-.126,1.174,"table"),t("tableVase","Vase",2.427,1.046,.03,1.174,"table"),t("glass","Goblet",2.173,1.036,.035,1.174,"table"),t("light1","Candle",2.557,1.494,-.118,1.174,"table"),t("bedLight","Candle",1.842,-1.963,.233,.876,"stool"),t("horse","Dala",-1.403,-.479,.47,.865,"low"),t("light2","Candle",-1.956,-.614,.113,.865,"low"),t("plate","Plate",1.306,-2.492,.06,1.23,"books"),t("dried","Vase",1.492,-2.49,-.173,2.327,"books"),t("cushionLeft","Pillow",-2.434,.687,n-.186,.94,"sofa"),t("cushionRight","Pillow",-1.205,.713,n+.207,.94,"sofa"),t("seatKnit","Throw",-1.783,.767,n,.94,"sofa"),t("blueWool","Blanket",3.004,-1.197,.008,1.073,"bed"),t("bear","Bear",2.788,-1.998,-.209,1.07,"bed"),t("cat","Cat",-.882,-1.026,.774,.437),t("sillFlowers","Plant",-2.607,2.927,.33,1.292),t("horse2","Dala",-.263,-2.922,-.081,1.292),t("bench","Bench",1.353,-8.864,-2.77,Ce(1.353,-8.864)),t("porchLamp","Lantern",1.165,4.451,.217),t("porchFlowers","Plant",-1.096,4.013,.27),t("gardenFlowers","Plant",1.535,5.309,-.076,Ce(1.535,5.309)),t("porchWood","Woodpile",3.402,3.638,-.08,Ce(3.402,3.638)),t("jul","JulTree",-1.087,-2.165,.14),t("little","Nisse",-1.656,-.433,.313,.865,"low"),t("ginger","Biscuit",1.917,1.025,-.825,1.174,"table"),t("heart","Julekurv",.324,-2.936,.132,1.292),t("gift1","Parcel",-.607,-1.599,.377),t("gift2","Parcel",-1.659,-1.619,-.331),t("gardenTree","OutdoorTree",4.267,6.413,-.137,Ce(4.267,6.413)),t("runners","Sled",2.716,5.706,-.511,Ce(2.716,5.706)),t("friend","Snowman",-3.143,6.163,.37,Ce(-3.143,6.163));const a={gift2:{form:"RoundParcel",paper:["bud","#a04341","#e7d3ad"],band:["silk","#8d302e"]},tableVase:{form:"Sunday"},seatL:{frame:["wear","#7f927b"],seat:["check","#b78c68"]},seatR:{form:"LadderChair",frame:["oil","#996747"]},seatN:{form:"CafeChair",frame:["milk","#ebdcc0"],seat:["cane","#dfbd83"]},cushionLeft:{cloth:["bud","#a34d47"],edge:["linen","#8f4440"]},cushionRight:{cloth:["stripe","#546d82"],edge:["linen","#ece1cb"]},rug:{cloth:["selbu","#884b3c","#c5ac87"]},sofa:{form:"RollSofa",cloth:["wool","#a4b49c"],frame:["oil","#83593c"],edge:["linen","#c9c09d"]},bed:{form:"CottageBed",frame:["oil","#866247"],head:["linen","#d2bf9e"],cloth:["briar","#a4535e","#f8efde"],pillows:["bud","#7e8d73"],sham:["stripe","#bd7775"],skirt:["bud","#e8cdbc","#ab8677"]},stool:{form:"SquareStool",frame:["milk","#9ca486"]}};for(const o of e)a[o.id]&&(o.style=a[o.id]);e.push(...ui(),...vi(),...gc());const r=Mc(e);return xc(r),bc(r),e.push(...ci(),...hi(e.find(o=>o.id==="ice"))),e}const Ee=(e,t,n)=>Math.max(t,Math.min(e,n)),Gn=(e,t)=>e>=4.29&&e<7.607&&Math.abs(t)<2.818,Qe=(e,t)=>Math.abs(e)<4.29&&Math.abs(t)<3.16||Gn(e,t),zn=(e,t)=>Math.abs(e)<=1.682&&t>3.13&&t<=4.894,Wt=(e,t)=>Qe(e,t)||zn(e,t)||Jn(e,t),ft={left:-14.4,right:14.4,north:-12.58,south:14.58},La={x:0,z:11.51},xa=1.598,to=.21;function Dn(e,t,n){const a=Ee((n-e)/(t-e),0,1);return a*a*(3-2*a)}function kc(e,t){const n=(1-Dn(.548,1.34,Math.abs(e-Xt(t))))*Dn(4.92,5.67,t),a=.093+.009*Math.sin(t*5.176+e*4.395)+.006*Math.cos(9.844*e-t*7.22),r=.172+.034*Math.sin(e*2.14+t*1.87)*Math.cos(t*3.88)+.026*Math.cos(e*4.77-t*1.96)+.011*Math.sin(e*7.24+t*5.34),o=Math.min(Math.max(Math.abs(e)-4.471,Math.abs(t)-3.393,0),Math.max(Math.abs(e)-1.671,Math.abs(t-4.035)-.838,0),Math.max(Math.abs(e-6)-1.76,Math.abs(t)-3,0)),s=Math.min(Math.max(Math.abs(Math.abs(t-9.4)-.064),1.269-Math.abs(e),Math.abs(e)-11.54),Math.max(Math.abs(Math.abs(e)-11.54),-t-5.9,t-9.4)),i=(.089*(1-Dn(0,.677,o))+.063*(1-Dn(0,.391,s)))*(Math.abs(e)<1.21&&t>4.831&&t<5.91?Dn(.72,1.27,Math.abs(e)):1);return a*n+r*(1-n)+i}function Ye(e,t,n=0){if(Qe(e,t)||zn(e,t))return cr;const a=li(e,t,n);if(a!==null)return a;if(Math.abs(e)<1.143&&t>=4.89&&t<5.557)return t>5.199?.138+n*.03:.277+n*.015;const o=Math.abs(e)<1.05&&t>4.84?.032:0;return Ce(e,t)+o+(n?(kc(e,t)-o)*n:0)}function ge(e,t,n,a,r=0,o=-.75,s=5,i={}){return{x:e,z:t,w:n,d:a,angle:r,y:o,h:s,c:Math.cos(r),s:Math.sin(r),...i}}function Ke(e){const t=se[e.kind],n={id:e.id,kind:e.kind,round:t.round,flat:t.flat};if(e.hook!=null){const a=t.hanging;return ge(e.x,e.z,a.w,a.d,e.angle,e.y,a.h,n)}if(e.style?.form==="Tumbler")return ge(e.x,e.z,.082,.082,e.angle,e.y,.096,n);if(e.style?.form==="SlimVolumes")return ge(e.x,e.z,t.w,t.d,e.angle,e.y,.229,n);if(e.draped&&e.kind==="Throw"){const a=Ue(e,0,.232);return ge(a.x,a.z,.562,.366,e.angle,e.y,.075,n)}return e.draped&&e.kind==="Blanket"?ge(e.x,e.z,1.413,.543,e.angle,e.y,.078,n):ge(e.x,e.z,t.w,t.d,e.angle,e.y,t.h,n)}function Ue(e,t,n){const a=Math.cos(e.angle),r=Math.sin(e.angle);return{x:e.x+a*t+r*n,z:e.z+a*n-r*t}}function it(e,t,n){const a=t-e.x,r=n-e.z;return{x:a*e.c-r*e.s,z:a*e.s+r*e.c}}function bi(e,t,n,a,r){const o=Ue(e,t,n);return ge(o.x,o.z,a,r,e.angle)}function oa(e,t,n,a,r){const o=s=>.5*(s.w*Math.abs(s.c*n-s.s*a)+s.d*Math.abs(s.s*n+s.c*a));return Math.abs((t.x-e.x)*n+(t.z-e.z)*a)<o(e)+o(t)+r}function Ar(e,t,n){const a=it(t,e.x,e.z);return Math.hypot(Math.max(0,Math.abs(a.x)-t.w/2),Math.max(0,Math.abs(a.z)-t.d/2))<e.w/2+n}function $e(e,t,n=0){return e.round&&t.round?Math.hypot(e.x-t.x,e.z-t.z)<(e.w+t.w)/2+n:e.round||t.round?e.round?Ar(e,t,n):Ar(t,e,n):oa(e,t,e.c,-e.s,n)&&oa(e,t,e.s,e.c,n)&&oa(e,t,t.c,-t.s,n)&&oa(e,t,t.s,t.c,n)}const wi=[ge(-4.298,0,.305,6.596),ge(4.342,-1.865,.381,2.871),ge(4.342,2.317,.381,1.962),ge(7.561,0,.266,5.92),ge(6,-2.783,3.431,.282),ge(6,2.783,3.431,.282),ge(4.836,-.62,1.02,.249),ge(6.978,-.62,1.336,.249),ge(0,-3.129,8.824,.289),ge(-2.485,3.139,3.93,.293),ge(2.485,3.139,3.93,.293)],xi=Ot.map(e=>ge(e.x,e.z,e.w,.302,Math.abs(Math.sin(e.angle))>.5?Math.PI/2:0,e.y,.064,{sill:!0})),Sc=Ot.map(e=>{const t=Math.abs(Math.sin(e.angle))>.5,n=e.x>4.29,a=n?t?7.459:2.659:t?-4.164:Math.sign(e.z)*3.014;return ge(t?a:e.x,t?e.z:a,e.w+(n?.272:.283),n?.409:.421,t?Math.PI/2:0,1.234,.058)}),yi=uc.map(([e,t,n,a,r,o],s)=>{const i=Ga(e,t);return ge(i.x,i.z,s?a:n,s?n:a,Zt.angle-(s?Math.PI/2:0),r+Lt,.045,{shelf:!0,room:o,level:r,store:!0})}),Ft=(...e)=>bi(Zt,...e),zc=e=>{const t=e*e*(3-2*e)*Math.PI*.507,n=Ga(-.487+.49*Math.cos(t),1.374-.49*Math.sin(t));return ge(n.x,n.z,.986,.083,Zt.angle+t,Lt+.955,2)};function fr(e={}){return[...wi,ge(-2.793,-1.952,.918,.931,0,.42,2.61),ge(-2.793,-2.775,1.345,.521),ge(-2.793,-1.952,1.51,1.61,0,.42,.072,{placeOnly:!0}),ge(1.418,3.933,.177,1.47,0,-.2,1.44),ge(-1.418,3.933,.177,1.47,0,-.2,1.44),ge(Pa.x,Pa.z,.28,.28,0,-.5,8,{round:!0}),Ft(-1.441,0,.254,2.864),Ft(1.441,0,.254,2.864),Ft(0,-1.288,3.178,.314),Ft(.998,1.334,1.048,.407),Ft(-.998,1.334,1.048,.407),...yi.map((n,a)=>ge(n.x,n.z,n.w,n.d,n.angle,a<2?Lt+.9:n.y-.053,a<2?n.y-Lt-.9:.053)),{...Ft(0,2.29,1.217,1.573),placeOnly:!0},...[-1,1].map(n=>({...Ft(.652*n,2.009,.119,1.236),h:1.563})),bi(dt,0,0,2.983,1.291),...Ua.map(([n,a,r,o])=>ge(a,r,(n==="Spruce"?.83:.43)*o,(n==="Spruce"?.83:.43)*o,0,-.6,8,{round:!0})),...(e.hedges||[]).map(n=>ge(n.x,n.z,n.w,n.d,0,Ce(n.x,n.z),.448,{round:!0})),...ir.map(([n,a,r,o])=>ge((n+r)/2,(a+o)/2,Math.abs(n-r)+.113,Math.abs(a-o)+.113,0,-.42,1.629))]}const Cc=[Ft(0,1.731,.878,3.112),Ft(-.123,.816,1.037,1.239),ge(4.709,.223,1.898,.812),ge(5.836,-.597,.871,1.729),ge(0,3.539,1.357,3.765),ge(0,9.427,1.28,1.132),ge(La.x,La.z,1.22,1.22)],Mi=e=>Cc.some(t=>$e(t,e,.03));function Pc(e,t,n=.014){if(e.round){const a=it(t,e.x,e.z),r=(se[e.kind]?.foot||e.w)/2;return t.round?Math.hypot(a.x,a.z)+r<=t.w/2+n:Math.abs(a.x)+r<=t.w/2+n&&Math.abs(a.z)+r<=t.d/2+n}for(const a of[-e.w/2,e.w/2])for(const r of[-e.d/2,e.d/2]){const o=Ue(e,a,r),s=it(t,o.x,o.z);if(t.round){if(Math.hypot(s.x,s.z)>t.w/2+n)return!1}else if(Math.abs(s.x)>t.w/2+n||Math.abs(s.z)>t.d/2+n)return!1}return!0}function Ao(e){return e.x>=ft.left&&e.x<=ft.right&&e.z>=ft.north&&e.z<=ft.south}function tn(e,t){if(t.placeOnly)return;const n=e.radius,a=Math.max(0,t.y-(e.y+e.height-n),e.y+n-(t.y+t.h));if(a>=n)return;const r=Math.sqrt(n*n-a*a);if(Math.abs(e.x-t.x)+Math.abs(e.z-t.z)>t.w+t.d+2*r)return;const o=it(t,e.x,e.z);let s=o.x-Ee(o.x,-t.w/2,t.w/2),i=o.z-Ee(o.z,-t.d/2,t.d/2),l=Math.hypot(s,i),c=r-l;if(t.round&&(s=o.x,i=o.z,l=Math.hypot(s,i),c=r+t.w/2-l,l<1e-6&&(s=1,i=0,l=1)),!(c<=0)){if(l<1e-6){const f=t.w/2-Math.abs(o.x),p=t.d/2-Math.abs(o.z);s=f<p?Math.sign(o.x)||1:0,i=f>=p?Math.sign(o.z)||1:0,c=r+Math.min(f,p),l=1}e.x+=(s*t.c+i*t.s)*c/l,e.z+=(i*t.c-s*t.s)*c/l}}class Bc{constructor(t=fr()){this.statics=t,this.radius=.223,this.height=1.723,this.winter=0,this.items=[],this.panels=[],this.swinging=new Map,this.reset()}reset(){this.x=La.x,this.z=La.z,this.y=Ye(this.x,this.z,this.winter),this.yaw=0,this.pitch=.037,this.visualY=this.y,this.step=0,this.bob=0,this.duck=0,this.velX=this.velZ=this.speed=0,this.door=0,this.slider=0,this.swing=1,this.store=0,this.rest=null}updateItems(t){this.items=t.filter(n=>se[n.kind].solid).map(Ke)}setPanels(t,n){n.length?this.swinging.set(t,n):this.swinging.delete(t),this.panels=Array.from(this.swinging.values()).flat()}move(t,n){const a=Math.max(1,Math.ceil(Math.hypot(t,n)/.069)),r=3.2;for(let o=0;o<a;o++){const s=this.x,i=this.z,l=Ye(s,i,this.winter);this.x=Ee(s+t/a,ft.left,ft.right),this.z=Ee(i+n/a,ft.north,ft.south),Ye(this.x,this.z,this.winter)-l>to&&(Ye(s,this.z,this.winter)-l>to&&(this.z=i),Ye(this.x,this.z,this.winter)-l>to&&(this.x=s)),this.y=Ye(this.x,this.z,this.winter);for(let c=0;c<3;c++){for(const f of this.statics)tn(this,f);for(const f of this.items)tn(this,f);for(const f of this.panels)tn(this,f);Math.abs(this.x-Zt.x)<2.14&&Math.abs(this.z-Zt.z)<2.62&&tn(this,zc(this.store)),this.slider<.999&&tn(this,ge(5.836+this.slider*1.106,-.62,1.095,.071)),this.door<.86?tn(this,ge(0,r,1.06,.086)):tn(this,ge(-.51,r-.5*this.swing,.081,1.012))}this.x=Ee(this.x,ft.left,ft.right),this.z=Ee(this.z,ft.north,ft.south)}this.y=Ye(this.x,this.z,this.winter)}update(t,n,a,r=!1,o=!1){const s=this.door,i=this.slider,l=this.store,c=$t(this.x,this.z),f=c.z>.022&&c.z<(l>0?3.366:3.02)&&Math.abs(c.x)<.837||Jn(this.x,this.z);this.store=Ee(l+(f?t*3.345:-t*1.916),0,1);const p=Math.hypot(this.x-5.836,this.z+.62);this.slider=Ee(this.slider+(p<(i>.02?1.494:1.265)?t*3.35:-t*2.45),0,1);const g=Math.hypot(this.x,this.z-3.21)<(this.door>.1?1.989:1.769);if(!this.door&&g&&(this.swing=this.z>3.2?1:-1),this.door=Ee(this.door+(g?t*3.29:-t*2.15),0,1),this.rest)return this.rest.update(t,!!(n||a)),s!==this.door||i!==this.slider||l!==this.store;this.duck+=(Number(o)-this.duck)*(1-Math.exp(-t*10.6));const u=(o?1.04:r?4.32:2.217)/Math.max(1,Math.hypot(n,a)),h=Math.cos(this.yaw),m=Math.sin(this.yaw),x=1-Math.exp(-t*15.3);this.velX+=((n*h-a*m)*u-this.velX)*x,this.velZ+=((-n*m-a*h)*u-this.velZ)*x;const w=this.x,v=this.z;this.move(this.velX*t,this.velZ*t),this.visualY+=(this.y-this.visualY)*(1-Math.exp(-t*16));const S=Math.hypot(this.x-w,this.z-v);return this.speed=S/Math.max(.001,t),this.bob+=(Math.min(1,this.speed*.48)-this.bob)*x,this.step+=S*4.66,s!==this.door||i!==this.slider||l!==this.store}pose(t){t.position.set(this.x,this.visualY+xa-.674*this.duck+this.bob*.018*Math.sin(this.step*2),this.z),t.rotation.set(this.pitch,this.yaw,.00295*this.bob*Math.sin(this.step),"YXZ")}look(t,n){if(this.rest)return this.rest.look(t,n);this.yaw-=t*.00224,this.pitch=Ee(this.pitch-n*.00216,-1.427,1.358)}}function _o(e,t,n=0){if(t<-11.49||Math.abs(e)>14.88||t>15.22||Wt(e,t)||li(e,t)!=null||Math.abs(e)<4.99+n&&Math.abs(t)<4.02+n||e>4.18-n&&e<8.179+n&&Math.abs(t)<3.399+n||Math.abs(e)<1.88+n&&t>3&&t<5.62+n)return!1;const a=$t(e,t);if(Math.abs(a.x)<2.16+n&&Math.abs(a.z)<2.013+n)return!1;const r=e-dt.x,o=t-dt.z,s=Math.cos(dt.angle),i=Math.sin(dt.angle);return Math.abs(s*r-i*o)>2.05+n||Math.abs(s*o+i*r)>1.18+n}function Lc(e,t){const n=new Map,a=new Ve,r=new ue,o=r.clone(),s=r.clone(),i=new ot,l=(d,g)=>d*128+g,c=d=>Math.floor(d*2);function f(d,g){const u=d.attributes.position,h=d.index.array;for(let m=0;m<h.length;m+=3){if(r.fromBufferAttribute(u,h[m]).applyMatrix4(g),o.fromBufferAttribute(u,h[m+1]).applyMatrix4(g),s.fromBufferAttribute(u,h[m+2]).applyMatrix4(g),i.setFromPoints([r,o,s]),i.max.z<-11.6||i.min.z>15.32||i.min.x>15||i.max.x<-15)continue;const x=o.x-r.x,w=o.z-r.z,v=s.x-r.x,S=s.z-r.z,z=x*S-v*w;if(Math.abs(z)<1e-9)continue;const k={x:r.x,y:r.y,z:r.z,ux:S/z,uz:-v/z,vx:-w/z,vz:x/z,uy:o.y-r.y,vy:s.y-r.y};for(let M=c(i.min.x);M<=c(i.max.x);M++)for(let y=c(i.min.z);y<=c(i.max.z);y++){const R=l(M,y);n.has(R)||n.set(R,[]),n.get(R).push(k)}}}e.field.updateWorldMatrix(!0,!1),f(e.field.geometry,e.field.matrixWorld);for(const d of["Rock0","Rock1","Rock2","Rock3","Gravel"])for(const g of t.groups[d].children)for(let u=0;u<g.count;u++)g.getMatrixAt(u,a),a.elements[14]>4&&f(g.geometry,a);function p(d,g){let u=-1/0;for(const h of n.get(l(c(d),c(g)))||[]){const m=d-h.x,x=g-h.z,w=m*h.ux+x*h.uz,v=m*h.vx+x*h.vz;w>=-1e-5&&v>=-1e-5&&w+v<=1.00001&&(u=Math.max(u,h.y+w*h.uy+v*h.vy))}return u}return p}function Tc({land:e,yard:t},n,a){const r=new Re,o={value:0};r.name="May";const s=Et(1605),i=Math.PI*2,l=new Zo,c=[[],[],[]],f=[[],[],[]],p=["Anemone","Hepatica","Buttercup"],d=new Set,g=new ue(0,1,0),u=new ue;function h(v,S,z,k){if(!_o(v,S)||S>13.41||S<-10.92||Math.abs(v)>12.44||Math.abs(v-Xt(S))<1.073&&S>4.32)return;const M=Math.round(v*11)*512+Math.round(S*11);if(d.has(M))return;const y=a(v,S);if(!Number.isFinite(y))return;d.add(M);const R=k*(.779+s()*.487);l.position.set(v,y,S),u.set(a(v-.09,S)-a(v+.09,S),.18,a(v,S-.09)-a(v,S+.09)).normalize(),l.quaternion.setFromUnitVectors(g,u),l.rotateY(s()*i),l.rotateX(s()*.29-.145),l.scale.set(R,R*(.91+s()*.184),R),l.updateMatrix(),c[z].push(l.matrix.clone());const C=s(),T=s();f[z].push(new Te(.824+.263*C,.839+.186*T,.793+.237*(1-C)))}function m(v,S,z,k,M,y=1){const R=.49+s()*.34,C=s()*i,T=Math.cos(C),j=Math.sin(C);for(let L=0;L<k;L++){const _=L*2.396+s()*1.136,B=M*Math.sqrt(s()),D=Math.cos(_)*B,b=Math.sin(_)*B*R;h(v+T*D+j*b,S+T*b-j*D,s()<.905?z:Math.floor(s()*3),y)}}for(const v of[[-1.338,6.33,0,23,.516],[-1.609,6.507,1,11,.312],[-1.537,5.711,2,8,.258],[1.747,6.952,0,19,.544],[1.43,7.243,2,8,.297],[-1.723,8.461,0,21,.545],[-1.26,8.87,1,19,.462],[1.343,8.647,1,13,.344],[1.759,8.954,0,13,.472],[-4.519,5.933,1,19,.472],[-5.422,5.578,0,16,.519],[3.761,-8.83,0,23,.557]])m(...v);for(let v=0;v<26;v++){const S=4.79+s()*6.535,z=v%2?1:-1;m(Xt(S)+z*(1.163+s()**1.64*3.421),S,s()<.65?0:2,6+s()*7,.323+s()*.53)}for(const[v,S,z]of Ua)if(v!=="Spruce")for(let k=0;k<5;k++){const M=s()*i,y=.431+s()*1.397;m(S+Math.cos(M)*y,z+Math.sin(M)*y,s()<.529?1:0,7+s()*8,.41+s()*.426,.936)}for(let v=0;v<39;v++){const S=s()*21.72-10.86,z=v%2?-4.654-s()*5.887:s()*19.681-9.773;m(S,z,s()<.473?2:0,5+s()*7,.55+s()*.715)}const x=new Set;for(const[v,S]of p.entries()){const z=c[v].map(k=>new ue().setFromMatrixPosition(k));for(const k of[!1,!0]){const M=n.getObjectByName(S+(k?"Detail":""));w(M,v,z,k)}}function w(v,S,z,k){const M=v.material;v.receiveShadow=!0,x.has(M)||(Se(M,"nodding",{windGain:Jt,breeze:t.time,...e.trail.uniforms},R=>{R.vertexShader=Sa+Ro+`varying vec3 petal; uniform float breeze;
`+R.vertexShader.replace("#include <begin_vertex>",`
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
        `),R.fragmentShader=`varying vec3 petal;
`+R.fragmentShader.replace("#include <color_fragment>",`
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
        `)}),rn(v,o,"spring",x));const y=fn(v,c[S],r,f[S]);y.name=v.name;for(const R of y.children)R.userData.flowers={anchors:z,detail:k}}return t.root.add(r),{layer:r,counts:c.map(v=>v.length),update(v){o.value=v,r.visible=v>0}}}function ki(e){const t=e/32,n=new Uint8Array(e*e),a=new Nn(n,e,e,ei);a.minFilter=a.magFilter=Xn;function r(o,s,i,l,c=0,f=0){const p=Math.cos(o.angle),d=Math.sin(o.angle),g=(o.x+c*p+f*d)*t+e*.5-.5,u=(o.z+f*p-c*d)*t+e*.5-.5,h=Math.max(2.38,s*t),m=Math.max(2.38,i*t),x=Math.ceil(Math.abs(p)*h+Math.abs(d)*m),w=Math.ceil(Math.abs(p)*m+Math.abs(d)*h);for(let v=Math.max(0,Math.floor(u-w));v<=Math.min(e-1,u+w);v++)for(let S=Math.max(0,Math.floor(g-x));S<=Math.min(e-1,g+x);S++){const z=S-g,k=v-u,M=(z*p-k*d)/h,y=(z*d+k*p)/m,R=1-M*M-y*y;if(R<=0)continue;const C=v*e+S;n[C]+=Math.round((255-n[C])*R*R*R*l)}}return{map:a,pixels:n,shadow:r}}function Rc(e){const{map:t,pixels:n,shadow:a}=ki(1024),r=new Set;for(const s of e)s.traverse(i=>{!i.isMesh||r.has(i.material)||(r.add(i.material),Se(i.material,"gardenShade",{gardenAO:{value:t}},l=>{l.fragmentShader=`uniform sampler2D gardenAO;
`+l.fragmentShader.replace("#include <aomap_fragment>",`
        #include <aomap_fragment>
        vec3 lawnPoint=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
        float shelter=texture2D(gardenAO,lawnPoint.xz/32.+.5).r;
        reflectedLight.indirectDiffuse*=1.-.74*shelter;
        reflectedLight.directDiffuse*=1.-.24*shelter;
        reflectedLight.indirectSpecular*=1.-.48*shelter;
      `)}))});let o;return(s,i)=>{const l=s.filter(f=>!f.parent&&!Wt(f.x,f.z)&&i.get(f.id)?.visible),c=l.map(f=>[f.kind,f.x,f.z,f.angle].join()).join("|");if(c!==o){o=c,n.fill(0);for(const f of l){const p=se[f.kind];if(a(f,p.w*.94,p.d*.96,p.small?.74:.59),f.kind==="Sled")for(const d of[-1,1])a(f,.113,.899,.93,.236*d,-.021);(f.kind==="Snowman"||f.kind==="OutdoorTree")&&a(f,.63,.63,.95)}t.needsUpdate=!0}}}const ra=Math.PI*2,_r=new ue(0,1,0),qr=["#c99739","#d4a547","#ebb75a","#a87836","#e0b85e","#bb8645","#b0a04a"],Wr=["#bb643f","#ad5434","#d58943","#d5995e","#b97e37","#a86a39"],jr=(e,t)=>e[Math.floor(t()*e.length)],sa=e=>ke.smoothstep(e,0,1),Fc=Ua.filter(([e])=>e!=="Spruce");function Dc({yard:e,land:t},n,a,r){const o=Et(7773),s=new Re,i={value:0};s.name="October";const l=ki(2048),c=new Uint8Array(16384),f=(y,R)=>Math.floor((R+16)*4)*128+Math.floor((y+16)*4),p=(y,R)=>Math.min(1,c[f(y,R)]/5),d=[[],[]],g=[[],[]],u=[[],[]],h=[],m=new Zo;a.wrapS=a.wrapT=Qt;const x=(y,R)=>{if(!_o(y,R))return null;const C=r(y,R),T=.035,j=r(y-T,R),L=r(y+T,R),_=r(y,R-T),B=r(y,R+T);if(!Number.isFinite(C+j+L+_+B)||Math.max(j,L,_,B)-Math.min(j,L,_,B)>.039)return null;const b=R>5.54&&Math.abs(y-Xt(R))<.92||C>Ce(y,R)+.013?.0019:.003+o()**1.83*.019,P=new ue(j-L,T*2,_-B).normalize();return{x:y,y:C+b,z:R,normal:P}},w=new ue;function v(y,R){for(const[C,T]of[[0,-.439],[-.33,-.204],[.33,-.204],[-.453,.037],[.453,.037],[0,.383]]){w.set(C*y,0,T*R).applyMatrix4(m.matrix);const j=w.y-r(w.x,w.z);if(j<-.0016||j>.0132)return!1}return!0}function S(y,R,C){const T=x(y,R);if(!T)return;m.position.set(y,T.y,R),m.quaternion.setFromUnitVectors(_r,T.normal);const j=o()*ra;m.rotateY(j),m.rotateZ((o()-.5)*.285);const L=.628+o()*.696;m.scale.set(L*(.806+o()*.338),L*(.408+o()*1.63),L);const _=new Te(jr(C?Wr:qr,o)).multiplyScalar(.724+.604*o());if(m.updateMatrix(),!(R>5.488&&Math.abs(y-Xt(R))<1.24&&!v(C?.034:.059,C?.096:.102))){l.shadow({x:y,z:R,angle:j},(C?.036:.053)*m.scale.x,.079*L,.966,-.002,-.006),c[f(y,R)]+=2;for(const[B,D]of[[.187,0],[-.187,0],[0,.187],[0,-.187]])c[f(y+B,R+D)]++;d[C].push(m.matrix.clone()),g[C].push(_)}}for(const[y,R,C,T]of Fc){const j=+(y==="Rowan");for(let L=0;L<73;L++){const _=o()*ra,B=(.33+3.64*o()**1.44)*T,D=R+B*Math.cos(_)+o()*.93,b=C+B*Math.sin(_)-.14,P=2+o()*6;for(let q=0;q<P;q++)S(D+(o()-.5)*.952,b+(o()-.5)*.586,j)}for(let L=0;L<9;L++){const _=o()*ra,B=.61+o()*.968,D=R+Math.cos(_)*B,b=C+Math.sin(_)*B,P=Ce(R,C)+T*((j?2.093:2.579)+o()*(j?2.416:4.613)),q=x(D+.614+o()*1.634,b-.38+o()*.91);q&&[0,.25,.5,.75,1].every(I=>_o(D+(q.x-D)*I,b+(q.z-b)*I,.364))&&u[j].push({sx:D,sy:P,sz:b,...q,duration:P*(1.97+o()*.761)+3.3,phase:o(),size:.947+o()*.362,angle:o()*ra,spin:(.65+o())*(o()>.5?1:-1)})}}for(let y=0;y<76;y++){const R=5.775+o()*8.144,C=o()<.74?-1:1,T=Xt(R)+C*(.951-.916*o()**3);for(let j=0;j<1+o()*3;j++)S(T+.39*(o()-.5),R+.24*(o()-.5),+(o()<.162))}for(let y=0;y<184;y++)S((y%2?-1:1)*(1.31+o()*9.91),9.486+.443*(o()-.5),+(o()<.348));const z=new Set;for(const[y,R]of["Betula","Sorbus"].entries()){const C=n.getObjectByName(R),T=C.material;T.map=a,T.bumpMap=a,T.bumpScale=23e-5,T.alphaTest=.411,T.side=jt,Se(T,"vena",{},_=>{_.vertexShader=_.vertexShader.replace("#include <uv_vertex>",`
        #include <uv_vertex>
        if(instanceColor.g>.29){
          vMapUv.x=1.-vMapUv.x;
          vBumpMapUv.x=1.-vBumpMapUv.x;
        }
      `)}),C.receiveShadow=!0,rn(C,i,"fall",z);const j=fn(C,d[y],s,g[y],2.66);j.name=R+" litter";const L=new Yn(C.geometry,T,u[y].length);L.name=R+" flight",L.userData.drifting=!0,L.instanceMatrix.setUsage(On),L.frustumCulled=!1,L.receiveShadow=!0;for(let _=0;_<u[y].length;_++)L.setColorAt(_,new Te(jr(y?Wr:qr,o)).multiplyScalar(1.417));s.add(L),h.push({src:C,mesh:L,paths:u[y]})}l.map.needsUpdate=!0;const k=[t.field,e.groups.Gravel,...[0,1,2,3].map(y=>e.groups["Rock"+y])];for(const y of k)y.traverse(R=>{!R.isMesh||z.has(R.material)||(z.add(R.material),Se(R.material,"belowLeaf",{leafAO:{value:l.map},october:i},C=>{C.fragmentShader=`uniform sampler2D leafAO; uniform float october;
`+C.fragmentShader.replace("#include <aomap_fragment>",`
        #include <aomap_fragment>
        if(october>0.){
          vec3 earth=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
          float occlusion=texture2D(leafAO,earth.xz/32.+.5).r*october;
          reflectedLight.indirectDiffuse*=1.-.831*occlusion;
          reflectedLight.directDiffuse*=1.-.758*occlusion;
          reflectedLight.indirectSpecular*=1.-.517*occlusion;
        }
      `)}))});e.root.add(s);function M(y,R){if(i.value=R,s.visible=R>0,!!s.visible)for(const{mesh:C,src:T,paths:j}of h){for(let L=0;L<j.length;L++){const _=j[L],B=(y/_.duration+_.phase)%1,D=Math.min(1,B/.678),b=sa(D*6)*(1-sa((D-.804)*5.11)),P=D*_.duration*_.spin,q=P*1.88+_.angle,I=.33*_.sx+.944*_.sz,E=.944*_.sx-.33*_.sz-.22*I-2.86*y,U=.53+.325*Math.sin(.576*E+.674*Math.sin(I*.729-y*.47)),Y=(.173+.046*Math.sin(q*.54)+U*.069)*b,Z=D*(1-.361*(1-D)**6);m.position.set(_.sx+(_.x-_.sx)*Z+Y*(Math.sin(q)+.28*(U-.53)),_.sy+(_.y-_.sy)*Z+.069*b*Math.sin(2.03*q)-sa((B-.923)*13)*.079,_.sz+(_.z-_.sz)*Z+.911*Y*(Math.cos(.92*q)-.27)),m.quaternion.setFromUnitVectors(_r,_.normal),m.rotateY(_.angle+P),m.rotateX(b*(.694+1.12*Math.sin(1.437*q))),m.rotateZ(b*.872*Math.cos(q*.857)),m.scale.setScalar(_.size*sa(B*16)),m.updateMatrix(),C.setMatrixAt(L,m.matrix.multiply(T.matrixWorld))}C.instanceMatrix.needsUpdate=!0}}return{layer:s,update:M,leafCover:p,counts:{floor:d.map(y=>y.length),air:u.map(y=>y.length)}}}const Ac=()=>Promise.all([pt("almanac"),Fe("leaf-plate")]);function _c(e,t){const n=e.name==="RowanLeaf";Se(e,n?"russet":"ochre",{year:t},a=>{a.vertexShader=`varying float treeColour;
`+a.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec3 crown=(instanceMatrix*vec4(position,1.)).xyz;
      treeColour=clamp(.48+.296*sin(crown.y*1.89+crown.x*1.04-crown.z*.86)
        +.183*sin(4.262*crown.x+2.64*crown.z)+.172*sin(3.426*crown.y+crown.z*1.731),0.,1.);
    `),a.fragmentShader=`uniform vec4 year; varying float treeColour;
`+a.fragmentShader.replace("#include <color_fragment>",`
      float fresh=smoothstep(-.012,.042,diffuseColor.g-diffuseColor.r);
      float curl=clamp(treeColour+.27*(diffuseColor.g-.255),0.,1.);
      vec3 pigment=${n?"mix(vec3(2.38,.579,.423),vec3(3.17,1.322,.652),curl)":"mix(vec3(2.71,.926,.473),vec3(3.625,1.845,.806),curl)"};
      pigment=mix(vec3(1.27,1.029,.88),pigment,smoothstep(.009,.276,curl));
      diffuseColor.rgb*=mix(vec3(1.),pigment,year.z*fresh);
      diffuseColor.rgb*=mix(vec3(1.),mix(vec3(1.142,1.315,1.17),vec3(1.545,1.543,1.389),curl),year.x*fresh);
      diffuseColor.a*=1.-year.x*(.154+.132*treeColour)*fresh;
      #include <color_fragment>
    `)})}function qc(e,t){const{name:n}=e,a=n==="Ground"||n==="Sod";Se(e,"drySward",{year:t},r=>{if(r.vertexShader=`uniform vec4 year; varying float sward;
`+r.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vec4 seed=vec4(position,1.);
      #ifdef USE_INSTANCING
        seed=instanceMatrix*seed;
      #endif
      vec3 plot=(modelMatrix*seed).xyz;
      sward=.536+.256*sin(plot.x*.941+plot.z*1.67)+.177*sin(1.317*plot.z-2.59*plot.x);
    `),n==="Blades"||n==="Sprig"){const o=n==="Blades"?".426*h":".403*h/patchY.x";r.vertexShader=r.vertexShader.replace("#include <project_vertex>","transformed.y-=year.x*"+o+`;
#include <project_vertex>`)}r.fragmentShader=`uniform vec4 year; varying float sward;
`+r.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec3 straw=mix(vec3(1.163,.901,.733),vec3(1.893,1.019,.864),sward);
      vec3 green=mix(vec3(.971,1.188,1.139),vec3(1.084,1.361,1.171),sward);
      diffuseColor.rgb*=mix(vec3(1.),green,year.x);
      diffuseColor.rgb*=mix(vec3(1.),straw,year.z*${a?".893":"1."});
    `)})}function Wc({yard:e,land:t,house:n,day:a},[r,o]){const s=a.uniforms.year,i=new Set,l={value:1},c=[e.groups.Daisy,e.groups.Lupin];for(const u of c)rn(u,l,"summer",i);for(const u of[e.groups.BirchTree,e.groups.Rowan,t.grass,t.field,t.roofs,n,e.barn])u.traverse(h=>{const m=h.material;!h.isMesh||i.has(m)||(i.add(m),m.name==="Leaves"||m.name==="RowanLeaf"?_c(m,s):m.name==="RowanFruit"?Se(m,"panicle",{year:s},x=>{x.fragmentShader=`uniform vec4 year;
`+x.fragmentShader.replace("#include <color_fragment>",`
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.904,.829,.652),year.x);
        #include <color_fragment>
      `)}):(u===t.grass||u===t.roofs||["Ground","Heather","Sod"].includes(m.name))&&qc(m,s))});const f=Lc(t,e),p=Dc({yard:e,land:t},r,o,f),d=Tc({land:t,yard:e},r,f);function g(u){const h=s.value;l.value=h.y,d.update(h.x);for(const m of c)m.visible=l.value>0;p.update(u,h.z)}return{october:p,may:d,update:g}}const Ta=["spring","summer","autumn","winter"],no={spring:"春天",summer:"夏天",autumn:"秋天",winter:"冬天"},Si=e=>Ta[(Ta.indexOf(e)+1)%4],Ir=e=>new Kt(0,0,0,0).setComponent(Ta.indexOf(e),1),Er=e=>e*e*(3-2*e);function jc(e,{year:t,festive:n}){const a=t.value,r=a.clone(),o=a.clone();let s,i,l;function c(){s=e.season,a.copy(Ir(s)),o.copy(a),i=1,l=n.value=+e.christmas}c();function f(p){return s!==e.season&&(r.copy(a),s=e.season,o.copy(Ir(s)),i=0),i===1&&l===+e.christmas?!1:(i<1&&(i=Math.min(1,i+p/1.48),i===1?a.copy(o):a.lerpVectors(r,o,Er(i))),l!==+e.christmas&&(l=ke.clamp(l+(e.christmas?p:-p)/1.016,0,1),n.value=Er(l)),!0)}return{advance:f,reset:c}}const rt={wood:[["pine","桦木","#d4ae80"],["oil","胡桃木","#895a3d"],["oak","旧橡木","#ac8256"],["milk","哑光漆","#e2dcc9"],["wear","磨旧漆","#91a18b"]],cloth:[["linen","亚麻","#eee5d1"],["wool","羊毛","#a7ad95"],["check","小格","#a04742"],["stripe","细条","#5a7486"],["bud","野蔷薇","#af5759"],["dobby","菱织","#637961"],["bell","风铃草","#5b728b"],["briar","庭园玫瑰","#a35459"],["fleece","短卷绒","#bd8b57"],["plaid","双线格","#974943"],["tick","细竖纹","#637487"],["plait","编绳","#cca875"]],seat:[],cover:[],paint:[],crystal:[["clear","水晶白","#e4eff1"],["spring","青玻璃","#8cb5a9"],["smoke","烟灰玻璃","#99a1ad"],["honey","琥珀玻璃","#ba7f4d"]],petal:[["silk","花瓣","#e5ba59"]],band:[["silk","缎带","#98322c"]],basket:[["reed","纸编","#f5dbac"]],icing:[["sugar","糖霜","#fff3d6"]],berry:[["fruit","糖果","#9f3527"]],soap:[["soap","乳霜皂","#e6cfb0"]],tile:[["mosaic","八角砖","#4a5c54"],["chequer","方格砖","#627786"],["stone","素面砖","#c9bca5"]],metal:[["brass","旧黄铜","#b49457"],["steel","银色","#ced2ce"],["iron","铸铁","#393631"]],pottery:[["porcelain","釉陶","#ebe4d3"],["clay","粗陶","#b47853"],["enamel","搪瓷","#3a605b"]]};rt.paper=[["paper","手工纸","#bc9466"],...rt.cloth.filter(([e])=>["tick","check","bud","stripe","plaid","bell","briar","dobby"].includes(e))];rt.rug=[["selbu","八瓣花","#985345"],...rt.cloth.filter(([e])=>e!=="tick")];rt.paint=[...rt.wood.filter(([e])=>["milk","wear","oak"].includes(e)),...rt.cloth.filter(([e])=>["stripe","bell","bud","briar"].includes(e))];const In=e=>["bud","bell","briar","selbu","plaid","tick","check","stripe","dobby","mosaic","chequer"].includes(e),zi=e=>e==="selbu"?"#d8c6a2":["mosaic","chequer"].includes(e)?"#e2ddca":"#fffcf6";rt.seat=[...rt.cloth,["cane","藤编","#d9b781"]];rt.cover=[["none","不铺","#c6a784"],...rt.cloth];const Ci=[["暖白","#f1eada"],["燕麦","#d9c7ab"],["奶油黄","#e7c680"],["陶土","#bb7962"],["法伦红","#963f36"],["莓果","#733c47"],["烟粉","#d39792"],["灰紫","#948692"],["鼠尾草","#93a089"],["豆绿","#b3bea3"],["橄榄","#6b704c"],["松针","#395849"],["峡湾蓝","#516e80"],["雾蓝","#9bb2bc"],["靛蓝","#364359"],["炭黑","#373532"]],oe=(e,t,n,a)=>({label:e,group:t,names:n.split(" "),options:rt[t],initial:a||rt[t][0].slice(0,1).concat(rt[t][0][2])}),Ne=oe("木架","wood","Birchwood Oiled Sawn Steps Cedar Sage"),gt=oe("台面","wood","TopWood"),ao=oe("五金","metal","brass Iron"),we=(e,t,n)=>oe(e,"cloth",t,n),qe=(e,t,n)=>oe(e,"pottery",t,n),ee=(e,t={})=>({parts:e,forms:t}),Vt=oe("把手","metal","Handles Nickel"),Or=we("布裙","Skirt"),pn=qe("瓷面","Vitreous"),oo=qe("搪瓷","Lacquer",["enamel","#e7e2cd"]),Nt=ee({frame:Ne,top:gt,metal:Vt}),Nr=oe("木框","wood","MouldedOak"),ia=qe("花纹","Cornflower",["enamel","#516b78"]),ro={pot:qe("瓷面","Ivory BlueSprig",["porcelain","#f3eee1"]),edge:qe("钴彩","FlowBlue",["enamel","#486785"])},Gr=oe("木柄","wood","FruitWood",["pine","#e7c79c"]),so=qe("釉面","Glaze"),Ur=qe("边线","DuskBlue",["enamel","#5a7392"]),la=oe("编藤","seat","Caning Rush",["cane","#d4b17f"]),io=we("滚边","Bias"),lo=we("坐垫","LooseSeat",["wool","#bbc0a9"]),Vr={cloth:we("灯罩","Tulip"),edge:we("包边","SilkBinding",["linen","#9b7658"]),pot:qe("灯壳","ConeEnamel",["enamel","#506455"]),metal:oe("灯架","metal","Handles")};function Ic(e,t){return!{Vase:["edge","petal"],Sofa:["metal"],Rug:["stripe"],Bed:["head","skirt","sham"],CaneBed:["skirt"],CornerLamp:["pot"],ReadingLamp:["frame"],Sconce:["pot"],SwanNeck:["cloth","edge"],Pendant:["pot","seat"],RushPendant:["pot","cloth","edge"],PorcelainLamp:["cloth","edge","seat"]}[e]?.includes(t)}const Hr={cloth:oe("毯面","rug","Runner Jute",["plait","#cfac7b"]),edge:we("包边","FlaxEdge WovenEdge",["plait","#a57b58"]),stripe:we("织带","WovenStripe",["plait","#e8d6a7"])},Kr=(e,t)=>({...we(e,t,["wool","#a6ae96"]),follows:"cloth"});function Pi(e,t,n){const a=e?.parts[n]?.follows;return t?.[n]??(a?t?.[a]:void 0)}const qo=oe("缎带","band","Ribbon"),Bi=oe("编织条","basket","BasketWhite"),Yr={band:qo,basket:Bi,metal:oe("烛托","metal","brass")},_t={Parcel:ee({paper:oe("包装纸","paper","GiftWrap"),band:qo,metal:oe("金属饰件","metal","brass")},{Parcel:"松枝方盒",RoundParcel:"烫金圆盒"}),Sled:ee({frame:oe("弯木","wood","Oiled",["oil","#8f5539"]),top:oe("座板","wood","Birchwood"),metal:oe("滑刃","metal","Iron",["iron","#393631"]),edge:oe("铆钉","metal","brass")}),StandingStar:ee({frame:oe("灯座","wood","Birchwood"),metal:oe("灯柱","metal","brass")}),JulTree:ee({...Yr,frame:oe("树座","wood","Oiled",["oil","#865e48"])}),OutdoorTree:ee(Yr),Julekurv:ee({band:qo,basket:Bi}),Biscuit:ee({icing:oe("糖霜","icing","Icing"),berry:oe("糖珠","berry","Berry"),frame:oe("底盘","wood","Birchwood")}),Snowman:ee({cloth:we("围巾","Vadmel",["wool","#aa4739"]),edge:we("条纹","Knit"),felt:we("礼帽","Ink",["wool","#39312d"])}),Nisse:ee({cloth:we("帽子与袖口","Vadmel",["wool","#aa4739"]),coat:we("外套","WinterFlax",["wool","#99988b"])}),Pendant:ee({...Vr,seat:la},{Pendant:"褶边",RushPendant:"藤编",PorcelainLamp:"搪瓷"}),Sconce:ee(Vr,{Sconce:"布艺",SwanNeck:"天鹅颈"}),Potting:ee({frame:Ne,top:gt,metal:oe("挂钩","metal","Handles")}),Ladder:ee({frame:Ne,top:gt,metal:oe("铆钉","metal","Handles")}),WaterCan:ee({pot:qe("壶身","Tinware",["enamel","#728173"]),frame:oe("提手","wood","Birchwood"),metal:oe("花洒","metal","LacquerEdge")}),FlowerTub:ee({pot:qe("花盆","Clay",["clay","#b56345"]),edge:oe("饰线","metal","LacquerEdge")},{FlowerTub:"雏菊",Lavender:"薰衣草"}),Deckchair:ee({frame:Ne,cloth:we("帆布","Awning"),seat:lo,edge:io,metal:oe("铆钉","metal","Handles")}),GardenTable:ee({frame:oe("桌脚","metal","Iron",["iron","#3a362e"]),top:gt,metal:oe("饰线","metal","Handles")}),Wing:ee({frame:Ne,cloth:we("椅背","Boucle",["wool","#d1c7b4"]),seat:lo,edge:io,metal:oe("铜钉","metal","Handles")},{Wing:"高背",Club:"圆背"}),WindowSeat:ee({...Nt.parts,seat:lo,edge:io}),FarmTable:ee({frame:Ne,top:gt,cloth:oe("桌旗","cover","Drape")},{FarmTable:"车木腿",Lyre:"交叉腿"}),Console:Nt,GlassCabinet:ee(Nt.parts,{GlassCabinet:"玻璃门",OpenCase:"开放式"}),Chest:Nt,Bedside:Nt,CornerLamp:ee({frame:Ne,cloth:we("灯罩","Tulip"),pot:qe("灯壳","TealEnamel",["enamel","#496154"]),metal:Vt},{CornerLamp:"花苞灯",ReadingLamp:"阅读灯"}),Sewing:ee({frame:Ne,top:oe("底板","wood","TopWood"),metal:Vt,cloth:we("毛线","ThreadBox")}),GableRack:ee({frame:Ne,top:oe("屋顶","wood","MouldedOak"),panel:oe("背板","wood","MiniTrim",["milk","#ebdeca"]),stack:oe("烟囱","wood","Miniature",["milk","#a95546"])}),LowShelf:ee({frame:Ne,top:gt}),PegRail:ee({frame:Ne,top:gt}),Print:ee({frame:Nr},{Print:"峡湾",FlowersPrint:"花枝"}),Portrait:ee({frame:Nr},{Portrait:"峡湾",Postcard:"花枝"}),Hytte:ee({frame:oe("外墙","wood","Miniature",["milk","#993b32"]),top:oe("屋顶","wood","Emerald",["milk","#506a65"]),panel:oe("窗框","wood","MiniTrim",["milk","#eee4cf"])}),Goose:ee({cloth:we("布身","Doll"),edge:we("蝴蝶结","RibbonWeave",["linen","#933b3b"])}),WallFlowers:ee({seat:la}),Basket:ee({seat:la}),Market:ee({seat:la}),Volumes:ee({cloth:we("书脊","Clothbound")},{Volumes:"大开本",SlimVolumes:"小开本"}),Stack:ee({cloth:we("书封","Clothbound")}),Mug:ee({pot:so,edge:Ur}),PlateStack:ee({pot:so,edge:Ur}),Posy:ee({pot:so}),Mirror:ee({frame:oe("镜框","wood","Birchwood"),metal:oe("镶边","metal","Handles")},{Mirror:"椭圆",ArchedGlass:"拱顶"}),Dispenser:ee({pot:qe("瓶身","Apothecary",["porcelain","#94613b"]),metal:oe("压头","metal","Handles"),edge:ia}),BrushCup:ee({pot:pn,edge:ia,frame:oe("刷柄","wood","Birchwood")}),SoapDish:ee({pot:pn,edge:ia,soap:oe("手工皂","soap","Soap")}),Balm:ee({pot:pn,edge:ia,metal:oe("盖钮","metal","Handles")}),TowelRail:ee({cloth:we("毛巾","Skirt"),metal:Vt}),MugRack:ee({frame:Ne,metal:Vt}),Counter:Nt,Corner:Nt,Drawers:Nt,Fridge:ee({pot:oo,metal:Vt}),Range:ee({pot:oo,cloth:we("茶巾","Skirt"),metal:Vt}),SinkUnit:ee({frame:Ne,top:gt,cloth:Or,pot:pn,metal:oe("龙头","metal","brass Handles")}),Vanity:ee({frame:Ne,cloth:Or,pot:pn,metal:oe("龙头","metal","Nickel Handles",["steel","#c5c6bd"])}),Bathtub:ee({pot:oo,cloth:we("浴巾","Skirt"),metal:oe("缸脚","metal","Handles"),faucet:oe("龙头","metal","Nickel",["steel","#c6c6bc"])}),WC:ee({frame:oe("座板","wood","Birchwood"),pot:pn,metal:Vt}),Pot:ee({metal:oe("锅身","metal","Copper"),cover:oe("锅盖","metal","Nickel",["steel","#cacac2"])}),Loaf:ee({top:oe("面包板","wood","TopWood")}),Fruit:ee({pot:qe("瓷碗","Glaze"),edge:qe("碗边","Emerald",["enamel","#3d5a52"])}),Pitcher:ee({pot:qe("壶身","Glaze"),edge:qe("花纹","Emerald DuskBlue",["enamel","#416375"])}),Chair:ee({frame:Ne,seat:oe("座面","seat","SeatLinen Caning",["wool","#aeb798"])},{Chair:"弯背",LadderChair:"梯背",CafeChair:"曲木",ChairTuft:"软背"}),Table:ee({frame:Ne,top:gt,cloth:oe("桌布","cover","Drape")},{Table:"四脚",Trestle:"单柱"}),TeaTable:ee({frame:Ne,top:gt}),Stool:ee({frame:Ne,top:gt},{Stool:"三足圆凳",SquareStool:"车木方凳"}),Pillow:ee({cloth:we("枕套","Nest"),edge:we("滚边","Hem")},{Pillow:"滚边",VelvetPillow:"荷叶边"}),Curtain:ee({cloth:we("帘布","CurtainPrint"),edge:we("包边","Hem"),metal:ao},{Curtain:"束带",LooseLinen:"对开",CafeCurtain:"半帘",Roman:"罗马帘"}),Sofa:ee({cloth:we("主布","Upholstery Boucle",["wool","#a6ae96"]),seat:Kr("坐垫","BenchPad"),back:Kr("靠背","BackLinen"),edge:we("滚边","Bias Cord"),frame:Ne,metal:oe("铜钉","metal","Handles")},{Sofa:"木扶手",RollSofa:"卷臂",Settle:"车木"}),Bed:ee({frame:Ne,cloth:we("被面","Eider Coverlet"),pillows:we("枕套","DuskBlue Flax Bedlinen"),head:oe("床头","seat","HeadCloth Caning",["linen","#cebeab"]),skirt:we("床裙","DustRuffle",["linen","#dbd2ba"]),sham:we("靠枕","Ticking",["linen","#e1cfc2"])},{Bed:"松木",CottageBed:"软包",CaneBed:"藤背"}),Bear:ee({cloth:we("绒毛","Teddy",["fleece","#bd8b57"]),edge:we("耳掌","Paw",["fleece","#e0c29a"]),bow:we("领结","BearBow",["linen","#893f3b"])}),Blanket:ee({cloth:we("毯面","DuskBlue",["wool","#8199ac"])}),Throw:ee({cloth:we("毯面","Knit"),edge:we("条纹","Rust")}),Rug:ee(Hr,{Rug:"八瓣花",OvalRug:"椭圆",PlaitRug:"流苏"}),Mat:ee(Hr,{Mat:"长方",HearthMat:"椭圆"}),Bench:ee({frame:oe("支架","wood","Steps"),top:oe("木板","wood","Sawn")}),Barrel:ee({frame:oe("桶身","wood","Oiled Steps"),metal:oe("桶箍","metal","Iron",["iron","#3a362e"])}),Korn:ee({cloth:we("粮袋","Flax"),edge:we("扎绳","Cord")}),Milk:ee({edge:qe("瓶盖与花环","Banding",["enamel","#536f85"])}),Eggs:ee({frame:oe("蛋托","wood","Oiled",["oak","#be935d"])}),IceTray:ee({pot:qe("制冰格","Banding",["enamel","#769392"]),edge:qe("卷边","Dairy",["enamel","#e8dfd3"])}),Smor:ee({pot:qe("瓷盅","Dairy",["porcelain","#f3eee1"]),edge:qe("描边","Banding",["enamel","#486785"])}),Jam:ee({cloth:we("封口布","PreserveLinen",["check","#953b39"]),edge:we("扎绳","Cord")}),Shelf:ee({frame:Ne}),Woodpile:ee({frame:oe("柴架","wood","Steps")}),Dala:ee({frame:oe("马身","wood","Horse",["milk","#944038"])}),Plate:ee({frame:Ne}),Lamp:ee({cloth:we("灯罩","Pleat"),metal:ao}),Coffee:ee({pot:qe("咖啡壶","Enamel Emerald"),cup:qe("杯碟","Glaze"),metal:ao}),Candle:ee({metal:oe("烛台","metal","brass aged")}),Lantern:ee({metal:oe("灯架","metal","Iron",["iron","#3a362e"])}),Vase:ee({...ro,pot:qe("花瓶","Emerald Ivory BlueSprig",["enamel","#376558"]),petal:oe("花色","petal","Calendula")},{Vase:"陶瓶干花",Sunday:"金盏与雏菊",Darwin:"郁金香"}),Crock:ee({...ro,frame:Gr,metal:oe("打蛋器","metal","Nickel",["steel","#c6c6bc"])}),Supper:ee({...ro,frame:Gr,metal:oe("刀叉","metal","Nickel",["steel","#c6c6bc"])}),Serviette:ee({cloth:we("棉麻","CrispLinen"),edge:we("绣线","FrenchSeam",["linen","#6d8590"])}),Goblet:ee({glass:oe("杯身","crystal","Flint")},{Goblet:"高脚玻璃杯",Tumbler:"压花水杯"}),Bottle:ee({glass:oe("瓶身","crystal","BottleGreen",["spring","#8cb5a9"]),pot:qe("瓷塞","Ivory"),metal:oe("卡扣","metal","Nickel",["steel","#c6c6bc"])}),Plant:ee({pot:qe("花盆","Clay",["clay","#ab6248"])})},Li=e=>e==="Candle"||e==="Lantern",ur=e=>Li(e)||["Lamp","CornerLamp","Pendant","Sconce"].includes(e);function Ti(e,t){if(!Array.isArray(t)||!(t.length===2||t.length===3&&In(t[0]))||!e.options.some(n=>n[0]===t[0])||!t.slice(1).every(n=>typeof n=="string"&&/^#[0-9a-fA-F]{6}$/.test(n)))throw Error("款式或配色无效");return[t[0],...t.slice(1).map(n=>n.toLowerCase())]}function dr(e,t){const n=_t[e],a=()=>{throw Error("款式或配色无效")};(!n||typeof t!="object"||!t||Array.isArray(t))&&a();const r={};for(const[o,s]of Object.entries(t))o==="dark"&&ur(e)?(typeof s!="boolean"&&a(),s&&(r.dark=!0)):o==="form"?((typeof s!="string"||!Object.hasOwn(n.forms,s))&&a(),s!==e&&(r.form=s)):(Object.hasOwn(n.parts,o)||a(),r[o]=Ti(n.parts[o],s));return r}function Ri(e,t){const n={...e};return t&&Object.keys(t).length?n.style=dr(e.kind,t):delete n.style,n}function pr(e){return(e.kind==="Table"||e.kind==="FarmTable")&&e.style?.cloth&&e.style.cloth[0]!=="none"}const hr=128;function Ha(e){if(!e||typeof e.kind!="string"||!Object.hasOwn(se,e.kind))throw Error("找不到收藏的款式");const t=e.kind,n=e.style===void 0?null:dr(t,e.style);return n&&Object.keys(n).length?{kind:t,style:n}:{kind:t}}function Ra({kind:e,style:t}){return e+JSON.stringify(Object.entries(t||{}).sort(([n],[a])=>n.localeCompare(a)))}function Fi(e){const t=new Set,n=[];for(const a of e){const r=Ha(a),o=Ra(r);t.has(o)||(t.add(o),n.push(r))}return n}function Ec(e=[]){if(!Array.isArray(e)||e.length>hr)throw Error("收藏列表有误");return Fi(e)}function Fa(e,t){const n=Ra(t);return e.findIndex(a=>Ra(a)===n)}const Oc={Parcel:"礼盒",Goblet:"玻璃杯",Vase:"花瓶",Rug:"地毯",Mat:"小垫",Mirror:"梳妆镜",Chair:"餐椅",Table:"圆餐桌",Stool:"木凳",Wing:"扶手椅",Sofa:"双人沙发",Bed:"双人床",GlassCabinet:"餐柜",Pillow:"抱枕",Blanket:"羊毛毯",CornerLamp:"台灯",FlowerTub:"花草盆栽",Print:"挂画",Portrait:"相框",Bench:"长椅",Dala:"木马",Volumes:"藏书",FarmTable:"长餐桌"},mr=e=>Oc[e]||se[e].label,Nc=e=>_t[e.kind]?.forms[e.style?.form||e.kind]||"";function Je(e){const t=mr(e.kind),n=Nc(e);return n?["FlowerTub","CornerLamp"].includes(e.kind)?n:["Rug","Mat","Sofa","Table","FarmTable","Pendant","Sconce","Mirror","Bed","Chair","Wing","Curtain","Pillow","GlassCabinet","Print","Portrait","Volumes"].includes(e.kind)?n+t:n:t}const Di={},$n=(e,t)=>t.split(" ").forEach(n=>Di[n]=e);$n("sitting","Sofa Chair Stool Wing WindowSeat Table FarmTable TeaTable Console");$n("soft","Pillow Throw Curtain Rug Mat Blanket Bed");$n("storage","Shelf GlassCabinet Chest Bedside LowShelf GableRack PegRail Basket Market");$n("wall","Print WallFlowers PegRail GableRack");$n("light","Lamp Candle CornerLamp Sconce Pendant");const Gc=[["all","全部款式","grid"],["stars","我的收藏","heart"],["here","已摆放","house"],["sitting","桌椅沙发","chair"],["soft","床与布艺","cushion"],["storage","收纳","case"],["light","灯与烛台","lamp"],["wall","墙上","frame"],["small","生活小物","mug"],["cook","厨房","pot"],["bath","浴室","tap"],["outside","院子","sprig"],["jul","圣诞","fir"]],Wo=Gc.map(([e,t,n])=>({key:e,label:t,icon:n})),Uc={IceTray:"冰块 冰箱 冷冻",Milk:"早餐 冰箱 牛奶 玻璃瓶 奶瓶",Eggs:"早餐 鸡蛋 冰箱 木架 鸡蛋盒",Smor:"冷藏 抹酱 奶油 早餐 黄油盒",Rug:"客厅 毛毯 编织 地垫",Mat:"浴室 浴缸 卧室 厨房 床边 地毯 地垫 门垫 脚垫",Sofa:"双人 客厅 靠背 软装 坐垫",Chair:"椅子 饭厅 靠背 坐垫 凳子",Wing:"椅子 阅读角 单人沙发 懒人椅 老虎椅",Bedside:"床头桌 边几 卧室 柜子",Bear:"泰迪熊 毛绒玩具 熊 布偶 布娃娃 床头 小动物",Bed:"卧室 床铺 被套 床单 床裙",WindowSeat:"飘窗 长凳 椅子 沙发 卧室 储物",Bench:"户外 凳子 休息 椅子",Table:"饭桌 餐桌 桌子 桌布 餐厅",FarmTable:"饭桌 桌子 桌旗 桌布 餐厅",Console:"写字台 桌子 梳妆桌 玄关桌 案台 书房",TeaTable:"小桌子 客厅 咖啡桌",GlassCabinet:"展示柜 柜子 碗柜 餐边柜 书柜",Stool:"凳子 椅子 矮凳",Curtain:"窗户 布艺 窗纱 布帘",Pillow:"靠垫 枕头 软装",Chest:"抽屉 柜子 收纳 斗柜",Shelf:"书架 书柜 收纳 架子 书房",LowShelf:"柜子 书架 电视柜 书柜",WC:"马桶 厕所 卫生间 洗手间",Mirror:"浴室 镜子 穿衣镜",Dispenser:"浴室 沐浴 洗手液 按压瓶",Balm:"浴室 护手霜 面霜",SoapDish:"肥皂 香皂",BrushCup:"漱口杯 洗漱",Vanity:"盥洗盆 洗手池 卫生间",Range:"炉子 烤箱 炉灶 灶台",SinkUnit:"水槽 洗碗池 水池 龙头",Sconce:"墙上 挂灯 床头灯",Pendant:"厨房 灯罩 天花板 吊顶 餐厅 房梁",Fridge:"冷藏 家电",Pot:"炖锅 汤锅",Throw:"毛毯 织物 盖毯",Candle:"蜡烛",CornerLamp:"卧室 床头灯 书房",GableRack:"置物架 书架 收纳 架子 小房子",MugRack:"置物架 挂钩 收纳 架子",Mug:"水杯 茶杯 咖啡杯 挂钩",Print:"装饰画 油画 风景画 植物 花卉",WallFlowers:"植物 花卉",Biscuit:"饼干 姜饼房",Nisse:"圣诞老人 地精",StandingStar:"星星 星灯 灯具 窗台",Julekurv:"心形篮子",Parcel:"礼物 包装纸 缎带",JulTree:"圣诞树 星星",Coffee:"咖啡壶 咖啡杯 甜点",Posy:"花瓶 鲜花 玫瑰 植物",Lantern:"灯笼 马灯",FlowerTub:"盆栽 花卉 花盆 绿植 鲜花 园艺",Plant:"盆栽 绿植 植物 鲜花",Ladder:"架子 台阶 盆栽 园艺",WaterCan:"浇水壶 园艺",GardenTable:"户外 桌子 餐桌 茶几 露台",Deckchair:"椅子 沙滩椅 折叠椅 露台",PegRail:"挂钩 衣帽架 收纳 架子",Sewing:"毛线 编织 针织 手作",Vase:"鲜花 干花 插花 陶瓶 花卉 植物",Goblet:"果汁 饮料 酒杯 玻璃 水杯",Bottle:"饮料 玻璃瓶 果汁瓶",Supper:"餐具 餐盘 瓷盘 餐桌 刀叉",Serviette:"餐布 刺绣 桌布",Crock:"木铲 打蛋器 筷筒 厨具 餐具",Bun:"面包 点心 甜点",Pitcher:"奶壶 水壶 花瓶",Fruit:"水果 碗",Hytte:"小房子 小屋 手办",Goose:"玩偶 鸭子 公仔",Cat:"小猫 宠物 小动物"},Ai=[];for(const e of Object.values(se)){const t=e.key,n=Object.keys(_t[t]?.forms||{});for(const a of n.length?n:[t])Ai.push(a===t?{kind:t}:{kind:t,style:{form:a}})}const Vc=Ai;function Xr({kind:e},t){const n=se[e];if(t==="all"||t==="stars"||t==="here")return!0;if(t==="wall")return!!n.wall;if(t==="storage"&&["GableRack","PegRail","WindowSeat","MugRack"].includes(e)||t==="light"&&e==="Lantern")return!0;const a=n.category===2?"jul":n.category===1?"outside":n.room==="厨"?"cook":n.room==="浴"?"bath":Di[e]||"small";return t===a}function Hc(e,t,n){const a=n.trim().toLowerCase().split(/\s+/);return e.filter(r=>{if(!Xr(r,t))return!1;const o=se[r.kind],s=_t[r.kind],i=[r.kind,Je(r),r.style?.form||"",o.label,mr(r.kind),Uc[r.kind]||"",...Wo.slice(3).filter(l=>Xr(r,l.key)).map(l=>l.label),o.category===1?"花园 户外":o.category===2?"节日 圣诞 jul":o.room==="浴"?"卫生间 厕所":"室内",...Object.values(s?.parts||{}).flatMap(l=>[l.label,...l.options.map(c=>c[1])]),...Ci.filter(([,l])=>Object.values(r.style||{}).some(c=>c[1]===l)).map(([l])=>l)].join(" ").toLowerCase();return a.every(l=>i.includes(l))})}const A=e=>document.getElementById(e),Kc={hanger:"M10 6a2.1 2.1 0 1 1 3.1 1.8c-.8.6-1.1 1-1.1 2V11l9.4 5.4a1.4 1.4 0 0 1-.7 2.6H3.3a1.4 1.4 0 0 1-.7-2.6L12 11",plan:"M3 3h18v18H3z M12 3v7m0 5v6 M12 11h4m3 0h2M3 11h5",minus:"M5 12h14",pendant:"M12 2v5M5 16c0-12 14-12 14 0zM10 19a2 2 0 0 0 4 0",hand:"M7 13V6a1.6 1.6 0 0 1 3.2 0v5-7.1a1.6 1.6 0 0 1 3.2 0V11 5a1.6 1.6 0 0 1 3.2 0v7-4.5a1.6 1.6 0 0 1 3.2 0V15c0 9-10 9-13 4L3 13a1.7 1.7 0 0 1 2.9-1.7Z",undo:"M9 5L3 11l6 6M4 11h11a6 6 0 0 1 6 6v2",redo:"M15 5l6 6-6 6M20 11H9a6 6 0 0 0-6 6v2",spin:"M4.2 9C3 9.9 2 10.9 2 12.2c0 3 4.4 5.3 10 5.3s10-2.3 10-5.3S17.6 7 12 7H8m3-3L8 7l3 3",heart:"M12 20.3l-8-7.8a5.6 5.6 0 0 1 8-7.6 5.6 5.6 0 0 1 8 7.6Z",search:"M17.5 10.2a7.25 7.25 0 1 1-14.5 0 7.25 7.25 0 1 1 14.5 0M15.6 15.6l5.7 5.7",grid:"M3 3h7v7H3z M14 3h7v7h-7zM3 14h7v7H3z M14 14h7v7h-7z",house:"M2 11l10-8 10 8M5 9v12h14V9M10 20v-7h4v7",chair:"M4 3v18m0-9h14q2 0 2 2v1H4m14 0v6M4 5h6v7",case:"M4 3h16v16H4zM4 11h16M6 19v2m12-2v2M11 7h2m-2 8h2",lamp:"M7 3h10l3 10H4L7 3ZM12 13v8m-5 0h10m-1-8v3",cushion:"M4 5h16q-2 7 0 14H4q2-7 0-14zM2 3l2 2m16 0 2-2M4 19l-2 2m18-2 2 2",frame:"M3 4h18v16H3zM3 17l6-6 6 6m-2-2 3-3 5 5M14 9h.2",snow:"M12 2v20M9 4l3 3 3-3M9 20l3-3 3 3M3.34 7l17.32 10M3.6 10.6l4-1.1-1.1-4M17.5 18.5l-1.1-4 4-1.1M3.34 17l17.32-10M3.6 13.4l4 1.1-1.1 4M17.5 5.5l-1.1 4 4 1.1",leaf:"M3 21l12-12m-5 5v-4m0 4h4M6.3 17.7C-2 6 14 7 20.5 3c.3 11-3.7 19-14.2 14.7Z",sprig:"M5 22c6-7 7-9 10-16m-5 9C2 14 4 9 4 7q6 1 6 8Zm1-3q1-10 8-10 0 8-8 10Zm-2 4q7-7 12-3-5 7-12 3",pot:"M5 9h14v8q0 3-3 3H8q-3 0-3-3ZM2 11h3m14 0h3M4 6h16m-10 0V3h4v3",mug:"M4 6h13v10q0 4-4 4H8q-4 0-4-4zM17 9h2a3 3 0 0 1 0 6h-2",tap:"M2 12h20m-19 0 2 5q.5 2 4 2h7q2 0 3-2l2-5M5 12V6a3 3 0 0 1 6 0v1M7 19v2m10-2v2",plus:"M5 12h14M12 5v14",brush:"M11 13C15 6 20 2 21 3s-2.5 6-9 11.5M10 12.5c-6 0-3.5 6.3-8 7 3.9 1.1 10.5 1 10.5-5z",mark:"M2 31l12-19 6 7L30 3l6 10 3-4 15 22 M10 31l8-10 6 6 7-9 10 13 M20 10l3-5 3 4 M27 8l3 2 3-2 M3 34h14m4 0h28 M11 38h16m4 0h12 M22 42h12",camera:"M3 7.5h4L9.4 4h5.2L17 7.5h4a1 1 0 0 1 1 1V19a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V8.5a1 1 0 0 1 1-1Z M16 13.3a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M18.7 10.1h.3",settings:"M2 6h9m4 0h7M2 12h4m4 0h12M2 18h12m4 0h4M15 6a2 2 0 1 0-4 0 2 2 0 1 0 4 0M10 12a2 2 0 1 0-4 0 2 2 0 1 0 4 0M18 18a2 2 0 1 0-4 0 2 2 0 1 0 4 0",fir:"M12 2 6.8 9h2.7L5 14.1h3.2L4 19h16l-4.2-4.9H19L14.5 9h2.7ZM12 19v3",sound:"M3 9h4l5-4v14l-5-4H3Z M16 9a4.2 4.2 0 0 1 0 6 M18.5 5.5a9 9 0 0 1 0 13",quiet:"M3 9h4l5-4v14l-5-4H3Z M16 9.5l5 5m0-5-5 5",arrow:"M3 12h17m-7-7 7 7-7 7",left:"M15 5l-7 7 7 7",right:"M9 5l7 7-7 7",sun:"M16.5 12a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0 M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2 1.4 1.4M5 19l1.4-1.4M17.6 6.4 19 5",dusk:"M7 15a5 5 0 0 1 10 0 M2 15h20 M5 19h14 M12 4v2M3.9 7.5l1.6 1.4m13 0 1.6-1.4",moon:"M20.9 14.7A9 9 0 0 1 9.3 3.1a9 9 0 1 0 11.6 11.6Z M17 4v5m-2.5-2.5h5",close:"M5 5l14 14M5 19 19 5",tick:"M4 12l5 5L20 6",down:"M12 3v12M7 10l5 5 5-5M4 16v4h16v-4",up:"M12 15V3M7 8l5-5 5 5M4 16v4h16v-4"},wt=e=>'<svg aria-hidden="true" viewBox="0 0 '+(e==="mark"?"56 45":"24 24")+'"><path d="'+Kc[e]+'"/></svg>';for(const e of document.querySelectorAll("[data-icon]"))e.innerHTML=wt(e.dataset.icon);const Jr=["清晨","白天","黄昏","夜晚"];let An=0,Zr;function hn(e){An=Math.max(An,Math.min(100,Math.floor(e))),A("percent").textContent=An+"%",A("fill").style.width=An+"%",An>80&&(A("loadText").textContent="快到家了")}function _i(e){A("loading").hidden=!1,A("loadText").textContent=e,A("retry").hidden=!1,A("retry").onclick=()=>location.reload()}function We(e,t=2080){clearTimeout(Zr),A("notice").hidden=!1,A("notice").textContent=e,Zr=setTimeout(()=>A("notice").hidden=!0,t)}const xn=(e,t,n)=>document.querySelectorAll(e).forEach(a=>{const r=a.dataset[t]===String(n);a.classList.toggle("selected",r),a.setAttribute("aria-pressed",r)});function Gt(e){A("time").value=e.time;const t=Math.round(e.time);A("when").textContent=Jr[t],A("clock").lastElementChild.textContent=Jr[t],A("clock").firstElementChild.innerHTML=wt(["dusk","sun","dusk","moon"][t]);const n=e.season,a=A("season");a.firstElementChild.innerHTML=wt({spring:"sprig",summer:"sun",autumn:"leaf",winter:"snow"}[n]),a.querySelector("span").textContent=no[n],a.title="切换到"+no[Si(n)]+" · T",a.setAttribute("aria-label",no[n]+"，"+a.title),xn("[data-season]","season",n),A("menuJul").setAttribute("aria-checked",e.christmas),A("jul").setAttribute("aria-pressed",e.christmas),A("menuSound").setAttribute("aria-checked",!e.muted),A("sound").innerHTML=wt(e.muted?"quiet":"sound"),A("sound").setAttribute("aria-label",e.muted?"开启声音":"静音"),A("sound").title=(e.muted?"开启声音":"静音")+" · M",xn("[data-quality]","quality",e.quality),xn("[data-sky]","sky",e.aurora?"lights":"stars"),xn("[data-time]","time",t)}let ca=!1;const fa={overWorld:()=>ca,brush(e){A("paint").setAttribute("aria-pressed",e)},cursor(e,t,n){ca=n;const a=A("reticle");a.style.left=e+"px",a.style.top=t+"px",a.hidden=!n,n||(A("tip").textContent="")},history(e,t){A("undo").disabled=!e,A("redo").disabled=!t},inventory(e,t,n,a,r){xn("[data-cat]","cat",n);const o=A("stock");o.dataset.category!==String(n)&&(this.photos.release(o),o.dataset.category=n,o.replaceChildren(...e.map(i=>{const l=document.createElement("button"),c=new Image;return c.src=Bt("thumbs/"+i.key+".webp"),c.alt="",c.draggable=!1,l.append(c,i.label),l.dataset.kind=i.key,l}))),xn("[data-kind]","kind",t);const s=o.querySelector(".selected");for(const i of o.children){const l=i.firstChild,c=i.dataset.kind===t&&r?.form||i.dataset.kind,f=c+JSON.stringify(i.dataset.kind===t?r:null);l.dataset.face!==f&&(l.dataset.face=f,l.src=Bt("thumbs/"+c+".webp"),this.photos.bind(l,{kind:i.dataset.kind,style:i.dataset.kind===t?r:null}),i.lastChild.nodeValue=c===i.dataset.kind?e.find(p=>p.key===c).label:Je({kind:t,style:r}))}if(s){const i=s.getBoundingClientRect(),l=o.getBoundingClientRect();(i.right>l.right||i.left<l.left)&&(o.scrollLeft+=(i.right+i.left-l.right-l.left)/2)}A("modehint").textContent=a?"E 放回原处":"",A("browse").disabled=A("paint").disabled=a,document.querySelectorAll("[data-step],[data-kind],[data-cat]").forEach(i=>i.disabled=a)},aim(e,t,n,a,r=!1){const o=A("tip"),s=n?" · F 改造":"",i=e?e+" · ":"左键放下 · ",l=r?ca&&t?"拖动"+t+s+" · V 同款":"":a?n?"点击改造 · "+t:"点选家具或窗帘来改造":ca?t?i+"E 拿起"+t+" · V 同款"+s:e:"";o.textContent!==l&&(o.textContent=l),o.classList.toggle("error",!a&&!!e&&!t),A("reticle").classList.toggle("bad",!a&&!!e)}};function $r(e,t){A("question").textContent=e,A("confirmation").hidden=!1,A("never").onclick=()=>A("confirmation").hidden=!0,A("yes").onclick=()=>{A("confirmation").hidden=!0,t()},A("never").focus()}function Yc(e){const t=A("guide"),n=A("settings"),a=A("showGuide"),r=[...t.querySelectorAll("[role=tab]")],o=f=>A(f.getAttribute("aria-controls")),s=()=>!t.hidden;let i=0;function l(f){for(const p of r){const d=p===f;p.tabIndex=d?0:-1,p.setAttribute("aria-selected",String(d));const g=o(p);if(g.hidden=!d,g.tabIndex=d?0:-1,d){const u=g.querySelector("img");u.hasAttribute("src")||(u.src=Bt("thumbs/"+u.dataset.piece+".webp")),g.scrollTop=0}}f.focus({preventScroll:!0})}for(const f of r)f.onclick=()=>l(f);t.querySelector("[role=tablist]").onkeydown=f=>{const p=r.indexOf(f.target),d=r.length,g={ArrowLeft:(p+d-1)%d,ArrowRight:(p+1)%d,Home:0,End:d-1}[f.code];g==null||p<0||f.metaKey||f.altKey||f.ctrlKey||(f.preventDefault(),l(r[g]))},a.onclick=()=>{i=n.scrollTop,n.hidden=!0,t.hidden=!1,A("menu").setAttribute("aria-labelledby","guideTitle"),l(A({start:"guideWalk",walk:"guideLife",build:"guideBuild"}[e()]||"guideWalk"))};function c(){t.hidden=!0,n.hidden=!1,A("menu").setAttribute("aria-labelledby","menuTitle"),n.scrollTop=i,a.focus({preventScroll:!0})}return A("guideBack").onclick=A("guideClose").onclick=c,{active:s,back:c}}function Xc(e,t,n,a){const r=new xt(2048,768);r.texture.name="Waterline";const o=new Pn,s=new ti,i=new He({side:jt,uniforms:{typeId:{value:new st}},vertexShader:`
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
    `}),l=i.clone(),c=i.clone();l.uniforms.typeId.value.x=1,c.uniforms.typeId.value.y=1;const f=[];function p(m,x){m.updateWorldMatrix(!0,!0),m.traverse(w=>{if(!w.isMesh)return;const v=w.clone(!1);v.frustumCulled=!1,v.material=x,v.matrixAutoUpdate=!1,v.matrix.copy(w.matrixWorld),v.visible=!0,o.add(v),f.push(v)})}p(t,i);for(const m of n)p(m,l);const d=e.getRenderTarget(),g=e.getClearColor(new Te),u=e.getClearAlpha(),h=e.autoClear;try{e.autoClear=!1,e.setClearColor(0,0),e.setRenderTarget(r),e.clear(),r.viewport.set(0,0,2048,384),e.setRenderTarget(r),e.render(o,s);for(const m of a)p(m,c);r.viewport.set(0,384,2048,384),e.setRenderTarget(r),e.render(o,s)}finally{r.viewport.set(0,0,2048,768),e.setRenderTarget(d),e.autoClear=h,e.setClearColor(g,u);for(const m of f)m.isInstancedMesh&&m.dispose();for(const m of[i,l,c])m.dispose()}return r}function Qr(e,t,n,a){const r=n?{beach:{value:t.map},pebbleN:{value:t.normalMap},pebbleR:{value:t.roughnessMap}}:{};Se(e,n?"shingle":"coastalRock",{...r,weather:a},o=>{const s=n?`uniform sampler2D beach,pebbleN,pebbleR;
`:"";o.fragmentShader=s+or+`uniform vec4 weather;
`+o.fragmentShader.replace("#include <map_fragment>",`
        vec3 groundPos=cameraPosition-vViewPosition*mat3(viewMatrix);
        float edge=1.-smoothstep(-12.46,-11.87,groundPos.z);
        vec2 gravelUV=groundPos.xz/1.73;
        float channel=.079*sin(groundPos.x*2.72+.46*groundPos.z)+.042*cos(groundPos.z*3.19+groundPos.x*5.71);
        float damp=edge*(1.-smoothstep(-1.545,-1.241,groundPos.y+channel*.41));
        vec3 stoneN=normalize(vNormal*mat3(viewMatrix));
        ${n?`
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
          diffuseColor.rgb*=mix(vec3(1.),${n?"vec3(.746,.767,.791)":"vec3(.461,.505,.567)"},film);
        }
      `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        ${n?"roughnessFactor=mix(roughnessFactor,texture2D(pebbleR,gravelUV).g,stoneWeight);":""}
        roughnessFactor=mix(roughnessFactor,${n?"mix(.692,.347,stoneWeight)":".294"},film);
        roughnessFactor=mix(roughnessFactor,.257,damp);
      `).replace("#include <normal_fragment_maps>",`
        vec3 macroNormal=normal;
        #include <normal_fragment_maps>
        ${n?`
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
      `)})}function Jc(e){const t=Et(9816),n=[],a=[];for(let o=0;o<344;o++){const s=t()*31-15.5,i=-12.816-2.112*t(),l=Ce(s,i),c=.059+.218*t()**2,f=Ce(s+.114,i)-Ce(s-.114,i),p=Ce(s,i+.114)-Ce(s,i-.114),d=Ge(s,l-.01,i,0,1,1,1,-Math.atan2(p,.228),Math.atan2(f,.228));d.multiply(Ge(0,0,0,t()*Math.PI*2,c,c*(1.91+t()*2.71),c*(.55+.45*t()))),n.push(d);const g=.429+.441*t();a.push(new Te(g*(.85+.31*t()),g,g*(.85+.316*t())))}const r=fn(e.meshes.get("Gravel"),n,e.root,a,5);for(const o of r.children)o.castShadow=!1;return r}function Zc({day:e,land:t,yard:n,renderer:a},r,o){const s=Jc(n),i=[0,1,2,3].map(p=>n.groups["Rock"+p]),l=new Set;for(const p of[...i,s])p.traverse(d=>{d.isMesh&&l.add(d.material)});for(const p of l)Qr(p,o,!1,e.uniforms.weather);Qr(t.field.material,o,!0,e.uniforms.weather);const c=Xc(a,t.field,[...i,s],[r.drifts,...r.bankCaps]),f=e.sea;f.userData.chart=c,Object.assign(f.material.uniforms,{waterline:{value:c.texture},bedMap:{value:o.map},ledgeMap:{value:i[0].children[0].material.map}})}function $c(e,t,n){const a=t.elements,{min:r,max:o}=e,s=r.x+o.x,i=r.y+o.y,l=r.z+o.z,c=o.x-r.x,f=o.y-r.y,p=o.z-r.z,d=a[0]*s+a[4]*i+a[8]*l+2*a[12],g=Math.abs(a[0])*c+Math.abs(a[4])*f+Math.abs(a[8])*p;if(d+g<2*n.x||d-g>2*n.z)return!1;const u=a[1]*s+a[5]*i+a[9]*l+2*a[13],h=Math.abs(a[1])*c+Math.abs(a[5])*f+Math.abs(a[9])*p;return u+h>=2*n.y&&u-h<=2*n.w}function Qc({home:e,scene:t,renderer:n,day:a},r){const o=a.sun,s=new ot,i=new ot,l=new Kt,c=new xt(1,1,{depthBuffer:!1}),f=new kl([]),p=[],d={updates:0,area:0,triangles:0};function g(m){n.shadowMap.needsUpdate||(m.updateWorldMatrix(!0,!1),s.expandByObject(m))}const u=m=>$c(m,o.shadow.matrix,l);function h(){const m=n.shadowMap.needsUpdate||!o.shadow.map;if(!n.shadowMap.enabled||!m&&s.isEmpty())return!1;const{map:x,matrix:w}=o.shadow;for(const T of e.roots.values()){const j=T.children[0];j.visible=!0,j.traverse(L=>{L.isMesh&&(L.visible=!0,Bn(L,!0))})}if(m){s.makeEmpty();const T=n.getRenderTarget();try{r.showAll(),n.setRenderTarget(c),n.shadowMap.needsUpdate=!0,n.render(t,f)}finally{n.setRenderTarget(T)}return!0}s.expandByScalar(.011).applyMatrix4(w);const v=x.width,S=x.height,z=Math.max(0,Math.floor(s.min.x*v)-2),k=Math.min(v,Math.ceil(s.max.x*v)+2),M=Math.max(0,Math.floor(s.min.y*S)-2),y=Math.min(S,Math.ceil(s.max.y*S)+2);if(s.makeEmpty(),k<=z||y<=M)return!0;l.set((z-1)/v,(M-1)/S,(k+1)/v,(y+1)/S);const R=n.getRenderTarget(),C=n.info.render.triangles;x.scissor.set(z,M,k-z,y-M),x.scissorTest=!0;try{r.update(null,!1,!1,u),t.updateMatrixWorld(),t.traverseVisible(T=>{if(!T.isMesh||!T.castShadow||T.isInstancedMesh)return;const j=T.geometry;j.boundingBox||j.computeBoundingBox(),u(i.copy(j.boundingBox).applyMatrix4(T.matrixWorld))||(p.push(T),T.castShadow=!1)}),n.setRenderTarget(c),n.shadowMap.needsUpdate=!0,n.render(t,f),d.triangles=n.info.render.triangles-C,d.area=(k-z)*(y-M)/(v*S),d.updates++}finally{x.scissor.set(0,0,v,S),x.scissorTest=!1,n.setRenderTarget(R);for(const T of p)T.castShadow=!0;p.length=0,r.release()}return!0}return{touch:g,refresh:h,stats:d}}const Qn=()=>({round:0,jaw:0,eye:0,fold:0,bridge:0,mouth:0,smile:0,skin:"#edb99c",iris:"#715340",hair:"#583d30",cut:"Wave",top:"Kofte",yarn:"#697b71",trim:"#efe3ca",bottom:"Cord",weft:"#595455",shoes:"#674737",pearls:!0,glasses:!1}),jo=6,es={top:["Kofte","Waistcoat","Peacoat"],bottom:["Cord","Midi"],cut:["Bob","Chignon","Wave"]};function Da(e){const t=Qn();if(e===void 0)return t;if(!e||typeof e!="object"||Array.isArray(e))throw Error("衣橱数据不完整");for(const n of Object.keys(t)){if(!Object.hasOwn(e,n))continue;const a=e[n];if(!(es[n]?es[n].includes(a):typeof t[n]=="boolean"?typeof a=="boolean":typeof t[n]=="number"?Number.isFinite(a)&&Math.abs(a)<=1:typeof a=="string"&&/^#[\da-f]{6}$/i.test(a)))throw Error("角色设置有误");t[n]=a}return t}function ef(e=[]){if(!Array.isArray(e)||e.length>jo)throw Error("衣橱收藏有误");return e.map(Da)}function qi(e,t,n){const a=new xt(512,512,{minFilter:Qo,generateMipmaps:!0}),r=new He({side:jt,uniforms:{anchor:{value:n}},vertexShader:`uniform vec3 anchor; varying float height;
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
      void main(){gl_FragColor=vec4(exp(-height*vec3(26.,6.,1.94)),1.);}`}),o=new at(new It(4,4),new He({transparent:!0,depthWrite:!1,uniforms:{matte:{value:a.texture}},vertexShader:`varying vec2 st;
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
      }`}));o.position.copy(n),o.rotation.x=-Math.PI*.5,t.add(o);const s=new Te;function i(l,c){if(!o.visible)return;const f=e.shadowMap.enabled,p=e.getClearAlpha();e.getClearColor(s),e.shadowMap.enabled=!1,t.overrideMaterial=r,o.visible=c.visible=!1,e.setClearColor(0,1),e.setRenderTarget(a),e.render(t,l),e.setRenderTarget(null),e.setClearColor(s,p),t.overrideMaterial=null,o.visible=c.visible=!0,e.shadowMap.enabled=f}return{floor:o,update:i}}const Ut=(e,t=.736)=>[e-t,e+t,1.231,2.667],gr=[["z",3.197,-4.31,4.31,[Ut(-2.5),Ut(2.5),[-.587,.587,.38,2.666,"door"]]],["z",-3.197,-4.31,4.31,[Ut(2.54),Ut(0)]],["x",-4.331,-3.161,3.161,[Ut(0,.674)]],["x",4.316,-3.161,3.161,[[-.524,1.458,.379,2.79]]],["x",7.596,-2.799,2.799,[Ut(1.025,.68),Ut(-1.565,.68)]],["z",2.817,4.323,7.596,[Ut(6.19,.684)]],["z",-2.817,4.323,7.596,[]],["z",-.62,4.412,7.501,[[5.233,6.454,.352,2.72,"slider"]]]].map(([e,t,n,a,r])=>({n:e,where:t,l:n,r:a,gaps:r})),tf=gr.filter(e=>e.n==="x"),nf=gr.filter(e=>e.n==="z");function Wi(e,{min:t,max:n},a,r=!0){return ts(nf,e.z,e.x,e.y,t.z,n.z,t.x,n.x,t.y,n.y,a,r)||ts(tf,e.x,e.z,e.y,t.x,n.x,t.z,n.z,t.y,n.y,a,r)}function ts(e,t,n,a,r,o,s,i,l,c,f,p){for(let d=0;d<e.length;d++){const{where:g,l:u,r:h,gaps:m}=e[d],x=g-t;if(x>-.035&&x<.035||(x>0?r<=g+.02:o>=g-.02))continue;const w=x/((x>0?r:o)-t),v=x/((x>0?o:r)-t),S=n+(s-n)*(s<n?w:v),z=n+(i-n)*(i>n?w:v);if(S<=u||z>=h)continue;const k=a+(l-a)*(l<a?w:v),M=a+(c-a)*(c>a?w:v);if(k<.29||M>2.998)continue;let y=!1;for(let R=0;R<m.length;R++){const C=m[R];if(!(C[4]&&f[C[4]]<.001)&&!(p&&C[4]==="slider"&&k>.455&&M<2.526&&S>5.309+1.106*f.slider)&&z>=C[0]&&S<=C[1]&&M>=C[2]&&k<=C[3]){y=!0;break}}if(!y)return!0}return!1}function ua(e,t,n,a){const r=n.n,o=r==="x"?"z":"x",s=n.where-e[r],i=s/((s>0?t.min[r]:t.max[r])-e[r]),l=s/((s>0?t.max[r]:t.min[r])-e[r]),c=e[o]+(t.min[o]-e[o])*(t.min[o]<e[o]?i:l),f=e[o]+(t.max[o]-e[o])*(t.max[o]>e[o]?i:l),p=e.y+(t.min.y-e.y)*(t.min.y<e.y?i:l),d=e.y+(t.max.y-e.y)*(t.max.y>e.y?i:l);for(const[g,u,h,m,x]of n.gaps)if(!(x&&a[x]<.001)&&f>=g&&c<=u&&d>=h&&p<=m)return!0;return!1}function af(e,t,n){if(e.y<=.48||e.y>2.924||t.min.y<.369||t.max.y>2.977)return!1;const{min:a,max:r}=t,[o,s,i,l,c,f,p]=gr;return Math.abs(e.z)>3.34&&(e.x<-4.449||e.x>4.449)&&a.x>-4.259&&r.x<4.231&&a.z>-3.087&&r.z<3.087?!ua(e,t,e.z>0?o:s,n)&&!ua(e,t,e.x>0?l:i,n):Math.abs(e.z)>2.946&&(e.x<4.191||e.x>7.712)&&a.x>4.419&&r.x<7.527&&a.z>-2.731&&r.z<2.731?!ua(e,t,e.z>0?f:p,n)&&!ua(e,t,e.x>4.306?c:l,n):!1}const Io=(e,t,n,a)=>Wi(e,t,n,a)||a&&af(e,t,n),Un=new WeakMap;function co(e){let t=Un.get(e);t||Un.set(e,t=new ot),t.setFromObject(e).expandByScalar(.026)}function Aa(e){co(e.children[0]),e.children[0].traverse(t=>{t.isMesh&&co(t)});for(let t=1;t<e.children.length;t++){const n=e.children[t];n.userData.fx&&n.isMesh&&n.material.isMeshBasicMaterial&&co(n)}}function of(e,t,n,a){for(const r of e.values())if(r.visible)for(let o=1;o<r.children.length;o++){const s=r.children[o],i=Un.get(s);s.visible&&i&&Io(t,i,n,!0)&&(a.push(s),s.visible=!1)}}function _a(e,t,n,a=!0){const r=t.position,o=$t(r.x,r.z),s=!n.store&&o.z>-.97&&(Math.abs(o.x)>1.639||o.z>1.49);for(const i of e.values()){const l=i.children[0];if(l.visible=!i.userData.stowed&&!(s&&Jn(i.position.x,i.position.z))&&!Io(r,Un.get(l),n,a),!l.visible)continue;const c=r.distanceToSquared(i.position)>37.21;l.traverse(f=>{f.isMesh&&(f.visible=!Io(r,Un.get(f),n,a),f.visible&&Bn(f,c))})}}const fo=new WeakMap,uo=new WeakMap;function ns(e){if(fo.has(e))return fo.get(e);const t=e.attributes._part;if(!t)return new Map([[0,e]]);const n=new Map,a=e.index;for(let o=0;o<a.count;o+=3){const s=a.getX(o),i=Math.round(t.getX(s));n.has(i)||n.set(i,[]),n.get(i).push(s,a.getX(o+1),a.getX(o+2))}const r=new Map;if(n.size===1)r.set(n.keys().next().value,e);else for(const[o,s]of n){const i=new Cn;for(const[c,f]of Object.entries(e.attributes))i.setAttribute(c,f);i.setIndex(s);const l=new ue;i.boundingBox=new ot;for(const c of s)i.boundingBox.expandByPoint(l.fromBufferAttribute(e.attributes.position,c));i.boundingSphere=i.boundingBox.getBoundingSphere(new er),r.set(o,i)}return fo.set(e,r),r}function ea(e,t){if(uo.has(e))return uo.get(e);const n=e.children[0],a=[n],r=[];n.traverse(o=>{o.isMesh&&r.push(o)});for(const[o,[s,i,l,c=0]]of t.entries()){const f=new Re;f.name=e.name+"_pivot_"+(o+1),f.position.set(s,i,l),c&&f.position.sub(a[c].position),a[c].add(f),a.push(f)}n.updateWorldMatrix(!0,!0);for(const o of r){Bn(o,!1);const s=ns(o.geometry);if(s.size===1&&s.has(0))continue;const i=ec(o.geometry,s,ns);for(const[l,c]of s){const f=o.clone(!1);f.geometry=c,f.userData.part=l,o.parent.add(f),a[l].attach(f),i&&!i.has(l)&&(f.userData.nearOnly=!0)}o.removeFromParent()}return uo.set(e,a),Aa(e),a}const bt=ke.smoothstep,En=[[.075,.136,.018],[-.116,.049,.117],[.071,.163,.072,1],[.17,.157,.084,1]],as=[];function ji(e){let t;if(e.traverse(r=>{r.material?.name==="Hazel"&&(t=r)}),!t)return;const n=t.material;let a=as.pop();if(!a){a=n.clone(),a.onBeforeCompile=n.onBeforeCompile,a.customProgramCacheKey=n.customProgramCacheKey;const r=a.userData.lid={value:0};Se(a,"amberEyes",{lid:r},o=>{o.vertexShader=`varying vec2 irisCoord;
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
      `)})}return t.material=a,{lift(r){a.userData.lid.value=r,a.visible=r>.051},release(){t.material=n,as.push(a)}}}function rf(e){const t=ji(e);return t?n=>{const a=bt(n,1.084,1.239)*(1-bt(n,1.247,1.522));t.lift(.778*bt(n,.337,.734)*(1-a)*(1-bt(n,1.652,2.274))),n>=3.74&&t.release()}:null}function sf(e){const[,t,n,a,r]=ea(e,En),o=ji(t);return{update(s){const i=s%8.46,l=bt(i,4.274,4.521)*(1-bt(i,4.878,5.136));o?.lift((.676+.093*Math.sin(s*1.971))*(1-l)),t.rotation.set(-.173+.051*Math.sin(.936*s),-.204+.139*Math.sin(1.118*s),-.084,"YXZ"),t.position.y=En[0][1]+.012+.004*Math.sin(1.202*s),n.position.y=En[1][1]+.019,n.rotation.x=-.154+.031*Math.sin(s*1.924);const c=Math.max(i-2.361,0);a.rotation.z=.062+.268*Math.sin(20*c)*Math.exp(-c*6.6),r.rotation.z=-.073+.063*Math.sin(s*2.24)},release(){o?.release()}}}function lf(e,t,n){const[,a,r,o,s]=e,i=bt(t,0,.589)*(1-bt(t,1.67,3.738)),l=i*(.872+.128*Math.sin(t*6.193)),c=bt(t,.09,.45)*(1-bt(t,1.56,2.91)),f=(p,d)=>{const g=Math.max(0,t-d);return p*(Math.sin(g*19.84)*Math.exp(-g*4.1)*.566+Math.sin(Math.max(0,g-1.177)*14.28)*Math.exp(-Math.max(0,g-1.177)*5.22)*.307)*(1-bt(t,2.51,3.684))};return a.rotation.set(-.29*l,i*(n+.072*Math.sin(4.3*t)),.207*l*Math.cos(2.313*t),"YXZ"),a.position.y=En[0][1]+.015*l,o.rotation.set(-.173*l,0,f(1,.151)+.051*i),s.rotation.set(-.119*l,0,f(-1,0)-.074*i),r.rotation.set(-.039*c,-.098*c*(.59+.41*Math.sin(5.32*t)),.088*c),t<3.74}function cf({home:e,audio:t,camera:n}){const a=new Map;function r(s,i){const{item:l,root:c}=s,f=ea(c,En),p=a.get(l.id);if(p&&i-p.start<1.947)return;p?.lids?.(4);const d=c.worldToLocal(n.position.clone()),g=ke.clamp(Math.atan2(d.x-.095,d.z-.031),-.419,.39);a.set(l.id,{parts:f,root:c,start:i,towards:g,lids:rf(f[1])}),t.purr()}function o(s){for(const[i,l]of a){const f=e.roots.get(i)!==l.root||!l.root.visible?4:Math.max(0,s-l.start);l.lids?.(f),lf(l.parts,f,l.towards)||a.delete(i)}}return{update:o,pat:r,active:a}}function ff(e){const t={value:800};e.traverse(n=>{if(n.material?.name!=="Cord")return;const a=n.material,r=a.clone();r.onBeforeCompile=a.onBeforeCompile;const o=a.customProgramCacheKey();r.customProgramCacheKey=()=>o,r.transparent=!0,r.depthWrite=!1,r.onBeforeRender=s=>{t.value=s.getRenderTarget()?.height||800},Se(r,"taper",{paneHeight:t},s=>{s.vertexShader=`uniform float paneHeight;varying float taper;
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
        #include <opaque_fragment>`)}),n.material=r,n.castShadow=!1})}const Ii={Cat:{offset:[.019,1.144,.284],shade:[.233,.127,.187],yaw:-.076,width:.157,y:1.121,z:.288,inward:.518,wrap:.373,around:!0},Bear:{offset:[0,1.126,.228],shade:[.124,.145,.127],yaw:-.044,width:.139,y:1.111,z:.211,inward:.688,wrap:.526},Goose:{offset:[.004,1.16,.231],shade:[.104,.081,.076],yaw:-.29,width:.129,y:1.147,z:.176,inward:.719,wrap:.485}},vr=e=>Object.hasOwn(Ii,e),po=new Map,ut=(...e)=>new ue(...e),os=(e,t)=>new Pt().setFromUnitVectors(e.normalize(),t.normalize());function rs(e,t,n){e.around&&t<0&&(e={...e,width:.182,y:1.132,z:.296,inward:.458,wrap:.529});const a=ut(.17*t,1.347,.021),r=ut(.04*t,-.183,-.009),o=ut(.022*t,-.177,.056),s=ut(t*e.width,e.y,e.z+n).sub(a),i=s.length(),l=s.clone();s.normalize();const c=(r.lengthSq()-o.lengthSq()+i*i)/(2*i),f=ut(t*.735,-1,-.808);f.addScaledVector(s,-f.dot(s)).setLength(Math.sqrt(Math.max(0,r.lengthSq()-c*c)));const p=f.addScaledVector(s,c),d=l.sub(p),g=os(r,p),u=os(o,d),h=ut(-e.wrap*t,1,0).normalize(),m=ut(-e.inward*t,e.around&&t<0?.033:-.025,Math.sqrt(1-e.inward**2)).normalize(),x=h.multiplyScalar(-t),w=m.negate(),v=ut().crossVectors(x,w).normalize();x.crossVectors(w,v).normalize();const S=new Pt().setFromRotationMatrix(new Ve().makeBasis(x,w,v)),z=new Pt().setFromAxisAngle(d,-t*.619);return u.premultiply(z),{upper:g,elbow:g.clone().invert().multiply(u),palm:u.invert().multiply(S)}}function uf(e,t){const n=Ii[e];if(!vr(e))return null;const a=t==="Peacoat"?.031:t==="Waistcoat"?.007:0,r=e+a;if(!po.has(r)){const o=ut(...n.offset);o.z+=a;const s=ut(...n.shade),i=o.clone();i.y+=s.y*.838,po.set(r,{offset:o,yaw:n.yaw,radii:s,centre:i,Right:rs(n,-1,a),Left:rs(n,1,a)})}return po.get(r)}function df(e){const t={value:ut()},n={value:ut()},a={value:new Ve},r=["HandsTone","Rib","Knitwear","Melton","Bishop","Tweed","Twill","Muffler","Facings","Cable","Hem","Welt"];for(const o of r){const s=e.materials.get(o);s&&Se(s,"embrace",{bundle:t,inverseSize:n,worldToChest:a},i=>{i.fragmentShader=`uniform mat4 worldToChest;uniform vec3 bundle,inverseSize;
`+i.fragmentShader.replace("#include <opaque_fragment>",`
          if(inverseSize.y>0.){
            vec3 worldPoint=cameraPosition-vViewPosition*mat3(viewMatrix);
            vec3 delta=(worldToChest*vec4(worldPoint,1.)).xyz-bundle;
            float falloff=length(delta*inverseSize);
            outgoingLight*=.52+.48*smoothstep(.739,1.571,falloff);
          }
          #include <opaque_fragment>`)})}return o=>{if(!o){n.value.setScalar(0);return}e.chest.updateWorldMatrix(!0,!1),a.value.copy(e.chest.matrixWorld).invert(),t.value.copy(o.centre),n.value.setScalar(1).divide(o.radii)}}const pf=[-1,1],{sin:da,cos:ho,atan2:Eo,hypot:Oo,acos:ss}=Math,{clamp:mo,lerp:is}=ke,hf=new ue(0,1.468,.012);function mf(e,t,n){const{a,b:r,alpha:o,beta:s}=e,i=mo(Oo(t,n),.144,a+r-2e-5),l=Eo(n,t)+ss(mo((i*i+a*a-r*r)/(2*i*a),-1,1)),c=ss(mo((i*i-a*a-r*r)/(2*a*r),-1,1));e.thigh=o-l,e.knee=c+s-o}function gf(e,t){const n=new Map,a=new $o(0,0,0,"YXZ"),r=new Pt;e.updateMatrixWorld(!0),e.traverse(d=>{if(!d.isBone)return;const g=d.parent.getWorldQuaternion(new Pt),u=d.getWorldQuaternion(new Pt);n.set(d.name,{b:d,basis:g.invert(),bind:u})});const o=n.get("Pelvis").b,s=n.get("Spine").b,i=s.worldToLocal(hf.clone()),l=pf.map(d=>{const g=d<0?.013:-.01;return{s:d,name:d<0?"Right":"Left",a:Oo(.398,.022),b:Oo(.326,g),alpha:Eo(.022,.398),beta:Eo(g,.326),z:.022+g}});function c(d,g){const{b:u,basis:h,bind:m}=n.get(d);u.quaternion.copy(h).multiply(g).multiply(m)}function f(d,g,u=0,h=0){c(d,r.setFromEuler(a.set(g,u,h)))}function p(d=0,g=0,u=0,h=0,m=0,x=0,w=0,v=1,S=!1,z=null){const k=u*(1-.61*h),M=ho(g)*k,y=da(g)*k,R=da(d*1.83)*.0037,C=.34*h+(S?-.263:.083)*m+.045*k+R-.11*w,T=-.095*M;f("Pelvis",0,T,.024*y),f("Spine",C,.23*x+.199*M,-.033*y-.006*da(d*1.73)),o.updateMatrix(),s.updateMatrix(),t.position.copy(i).applyMatrix4(s.matrix).applyMatrix4(o.matrix),t.rotation.set(-w*.622+.053*h,.67*x+.021*da(d*.82),.011*ho(d*.693),"YXZ");const j=k*(.008+.043*ho(g)**2);for(const L of l){const{s:_,name:B}=L,D=_*M*v,b=Math.max(0,-_*y*v);if(z){const E=z[B];c("Sleeve"+B,E.upper),c("Forearm"+B,E.elbow),c("Palm"+B,E.palm)}else{const E=.026+.026*u+.124*h+.081*m,U=h*.2+m*.115;f("Sleeve"+B,.04+.322*D-.032*y*_-C-U,.035*_,_*E),f("Forearm"+B,-.063-.132*Math.max(0,-D)-.072*k-.506*h-.682*m,-_*.033,-_*.023),f("Palm"+B,.047+.082*_*y,-_*.074,-_*(.072+.101*m))}const P=.724-j-.077*b-.641*h+.015*h*b,q=L.z+.254*D+.199*h;mf(L,is(P,S?.277:.366,m),is(q,S?.616:.455,m)),f("Thigh"+B,L.thigh,-T*.5,_*(.127*h+.061*m)-.024*y);const I=.686*L.thigh+.017*k*y*_;f("Pleat"+B,I+.151*h-.202*m,-T*.57,_*(.049*h+.017*m)),f("Shin"+B,L.knee),f("Boot"+B,-L.thigh-L.knee+.16*b-.013*h+.135*m)}return j}return p}function vf(e,t,n){e.onBeforeCompile=a=>{Object.assign(a.uniforms,{selbu:{value:t},contrast:{value:n}}),a.vertexShader=`varying vec2 stitch;
`+a.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 stitch=vec2(uv.x,1.-uv.y);`),a.fragmentShader=`uniform sampler2D selbu;uniform vec3 contrast;varying vec2 stitch;
`+a.fragmentShader.replace("#include <map_fragment>",`
        float y=stitch.y+.033*sin(stitch.x*2.0944+1.571);
        float h=(y-.316)/.111;
        float c=texture2D(selbu,vec2(stitch.x*3.+.5,h)).r;
        c*=smoothstep(-.006,.004,h)*(1.-smoothstep(.996,1.006,h));
        diffuseColor.rgb=mix(diffuseColor.rgb,contrast,c);
        #include <map_fragment>`)}}const bf=["Portrait","Pearls","Spectacles","Brows","Gaze","Bob","Wave","Chignon"];async function wf(){const[e,t,n,a,r,o,s,i]=await Promise.all([pt("wardrobe"),Fe("portrait"),Fe("iris"),Fe("tresses"),Fe("selbu",!1),Yt("knit"),Yt("linen"),Yt("wool")]),l=new Re,c=new Re,f=new ue(0,1.468,.012);c.position.copy(f),l.add(e,c);const p={Knitwear:o,Hem:o,Welt:o,Tweed:i,Twill:s,Melton:i,Facings:i,Muffler:o,Bishop:s,Cable:o,Rib:o},d=new Map,g=[],u=new Map;e.traverse(z=>u.set(z.name,z));const h=new Te;l.name="Sitter";for(const z of bf){const k=u.get(z);k.position.sub(f),c.add(k)}l.traverse(z=>{if(!z.isMesh)return;z.isSkinnedMesh&&(z.frustumCulled=!1,z.normalizeSkinWeights()),z.castShadow=!0,z.receiveShadow=!0,(z.name.startsWith("Brows")||z.name.startsWith("Gaze"))&&(z.castShadow=!1),z.morphTargetInfluences&&g.push(z);const k=z.material;d.has(k.name)||(d.set(k.name,k),p[k.name]&&(Object.assign(k,p[k.name]),k.normalScale.set(.493,.493)),k.name==="Knitwear"&&vf(k,r,h),k.name==="Complexion"&&(k.map=t),k.name==="Iris"&&(k.map=n),k.name==="Catchlight"&&k.emissive.setRGB(1.76,1.63,1.54),k.name==="Locks"&&(k.map=a))});function m(z,k,M=1){const y=d.get(z);y&&y.color.set(k).multiplyScalar(M)}function x(z,k){for(const M of g){const y=M.morphTargetDictionary?.[z];y!==void 0&&(M.morphTargetInfluences[y]=k)}}function w(z){for(const k of["Bob","Wave","Chignon"])u.get(k).visible=k===z.cut;for(const k of["Midi","Cord"])u.get(k).visible=k===z.bottom;for(const k of["Kofte","Waistcoat","Peacoat"])u.get(k).visible=k===z.top;x("CoatEase",+(z.top==="Peacoat")),u.get("Spectacles").visible=z.glasses,u.get("Pearls").visible=z.pearls,m("Cable",z.yarn,1.469),m("Rib",z.yarn,1.251),m("Bishop",z.trim,1.245),m("Melton",z.yarn,1.259),m("Facings",z.yarn,1.054),m("Muffler",z.trim,1.466),m("Complexion",z.skin),m("HandsTone",z.skin,.883),m("Iris",z.iris,1.165),m("Locks",z.hair,1.63),m("Brow",z.hair,.596),m("Knitwear",z.yarn,1.498),m("Hem",z.yarn,1.196),m("Welt",z.trim,1.467),m("Tweed",z.weft,1.256),m("Twill",z.weft,1.239),m("Leather",z.shoes),h.set(z.trim).multiplyScalar(1.459);for(const k of["Round","Jaw","Eye","Fold","Bridge","Mouth","Smile"])x(k,z[k.toLowerCase()])}w(Qn());const v=gf(e,c),S=new Re;return S.name="Embrace",u.get("Spine").attach(S),{root:l,neck:c,chest:S,dress:w,shape:x,parts:u,morph:g,materials:d,pose:v}}function xf({scene:e,state:t,home:n,camera:a,body:r},o){const s=new ue,i=Qn();let l,c,f,p=-1/0,d=0;function g(){return l||(l=wf().then(M=>{c=M,M.root.visible=!1;for(const y of M.materials.values())n.softLight(y,!1,!0);return w=df(M),e.add(M.root),d++,M}).catch(M=>{throw p=performance.now(),l=null,o("衣橱暂时打不开，请稍后再试"),M})),l}function u(){!l&&performance.now()-p>2e4&&g().catch(()=>{})}let h=null,m=null,x=null,w=null;function v(M){const y=M&&vr(M.kind)?M:null;h!==y&&(m&&(x?.release(),x=null,m.removeFromParent(),n.studio.release(m),m=null),y||w?.(null),h=y,d++)}function S(M){if(!c)return!1;const{root:y,neck:R,dress:C,shape:T}=c,j=t.appearance||i;f!==j&&(C(j),f=j),a.getWorldDirection(s);const L=Math.atan2(s.x,s.z),_=ke.clamp(Math.asin(s.y),-.72,.67),B=r.rest,D=B?.blend??0,b=B?L-(Math.PI+B.seat.facing):0,P=B?.seat.kind==="Stool"?0:D*ke.clamp(Math.atan2(Math.sin(b),Math.cos(b)),-1.22,1.22),q=s.x*r.velX+s.z*r.velZ,I=ke.clamp(q/Math.max(.31,Math.hypot(r.velX,r.velZ)),-1,1);y.rotation.set(0,L-P,0);const E=h&&uf(h.kind,j.top);return E&&(m||(m=new Re,m.add(n.instance(h)),h.kind==="Cat"&&(x=sf(m)),m.traverse(U=>{U.layers.mask=c.chest.layers.mask,U.castShadow=!1}),c.chest.add(m)),x?.update(M),m.position.copy(E.offset),m.rotation.set(.012,E.yaw,0,"YXZ")),c.pose(M,r.step,r.bob,r.duck,D,P,_,I,B?.seat.kind==="Deckchair",E),s.set(0,.13,.1077).applyQuaternion(R.quaternion).add(R.position).applyQuaternion(y.quaternion),y.position.copy(a.position).sub(s),w(E),T("Blink",Ei(M)),y.visible=!0,!0}function z(){c&&(c.root.visible=!1)}function k(){c&&(f=null,c.root.visible=!1,e.add(c.root),d++)}return{load:g,approach:u,hold:v,reflect:S,hide:z,returnHome:k,get current(){return c},get revision(){return d}}}function Ei(e){const t=(e+1.53)%13.92;let n=0;for(const a of[1.186,5.327,5.786,10.825]){const r=t-a;r<0||r>.233||(n=ke.smoothstep(r,0,.092)*(1-ke.smoothstep(r,.096,.233)))}return n}function yf({renderer:e,sitter:t,state:n}){const a=new Pn,r=new Mn(24,1,.026,15),o=new ue(35,0,6),s=new ue,i=new cn(16773090,2.121);i.position.set(-1.574,2.782,1.956).add(o),i.target.position.set(0,1.347,.046).add(o),i.castShadow=!0,i.shadow.mapSize.set(2048,2048),Object.assign(i.shadow.camera,{left:-.77,right:.77,top:.62,bottom:-1.38,near:.72,far:5.2}),i.shadow.camera.updateProjectionMatrix(),i.shadow.normalBias=.0011,i.shadow.bias=-121e-6;const l=new cn(16771526,1.966);l.position.set(1.56,2.787,-2.186).add(o),l.target=i.target;const c=new Na(15331583,16769226,1.39);a.add(i,i.target,l,c);const f=new at(new It(2,2),new He({vertexShader:`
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
      }`,depthWrite:!1,depthTest:!1}));f.renderOrder=-102,f.frustumCulled=!1,a.add(f);const p=qi(e,a,o),d=e.extensions.has("EXT_color_buffer_half_float")||e.extensions.has("EXT_color_buffer_float"),g=e.getContext(),u=g.getInternalformatParameter(g.RENDERBUFFER,d?g.RGBA16F:g.RGBA8,g.SAMPLES),h=Array.from(u??[]).find(V=>V<=4&&V>1)??0,m=new xt(1,1,{type:d?tr:nr,samples:h});m.texture.name="Fitting room";const x=new ar(new He({uniforms:{image:{value:m.texture}},vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
      uniform sampler2D image;varying vec2 st;
      void main(){
        gl_FragColor=vec4(max(texture2D(image,st).rgb,vec3(0.)),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,depthTest:!1,depthWrite:!1}));let w=null,v=!0,S=null,z=.089,k=.036,M=1,y=!1,R=!1,C=0,T=0,j={width:0,height:0};const L=e.domElement;function _(V,O){w=V,a.add(V.root),V.root.position.copy(o),V.root.visible=!0,V.pose(),V.shape("Blink",0),V.dress(O),y=!0}function B(V){w?.dress(V),y=!0}function D(V,O=!1){R=!1,v=V,M=1,k=V?.03:.057,z=O?0:V?.09:.205,y=!0}function b(){y=!0}function P(){w&&(t.returnHome(),e.shadowMap.needsUpdate=!0),S=w=null,m.dispose()}function q(V,O=!1){if(!w)return;R&&(O||(C=V),y=!0);const $=O?0:Ei(V);if(!y&&!O&&$===T)return;T=$;const de=matchMedia("(max-width: 735px) and (orientation: portrait)").matches,re=document.getElementById("closetDesk").getBoundingClientRect(),X=Math.max(1,de?innerWidth:re.left),N=Math.max(1,de?re.top:innerHeight),ae=L.width/innerWidth,Q=L.height/innerHeight;j={x:0,y:0,width:Math.round(X*ae),height:Math.round(N*Q)};const le=Math.max(1,N-(de?59:v?79:124)),he=Math.max(v?.238:.959,(v?.22:.369)*le/X)/(Math.tan(r.fov*Math.PI/360)*M);s.set(0,v?1.51:.872,v?.046:.026).add(o),r.position.set(0,he*Math.sin(k),he*Math.cos(k)).add(s),r.lookAt(s),r.setViewOffset(X,le,0,-(N-le)*.262,innerWidth,innerHeight),r.updateProjectionMatrix(),w.root.position.copy(o);const F=R?w.pose(C,C*5.93,.97):w.pose();w.root.position.y-=F,w.root.rotation.set(0,z,0),w.shape("Blink",$),p.floor.visible=!v;const H=e.getRenderTarget(),K=e.toneMappingExposure,te=e.shadowMap.needsUpdate,me=e.shadowMap.enabled;try{e.info.reset(),e.toneMappingExposure=.956,y&&p.update(r,f),e.shadowMap.enabled=n.quality!=="low",e.shadowMap.needsUpdate=y,m.samples=n.quality==="low"?0:h,m.setSize(L.width,L.height),e.setRenderTarget(m),e.render(a,r),e.setRenderTarget(null),x.render(e)}finally{e.setRenderTarget(H),e.toneMappingExposure=K,e.shadowMap.needsUpdate=te,e.shadowMap.enabled=me}y=!1}function I(){if(!w)return;q(0,!0);const V=document.createElement("canvas");return V.width=j.width,V.height=j.height,V.getContext("2d").drawImage(L,0,0,V.width,V.height,0,0,V.width,V.height),V}L.addEventListener("pointerdown",V=>{!w||V.button!==0||(S={id:V.pointerId,x:V.clientX,y:V.clientY},L.setPointerCapture?.(V.pointerId),V.preventDefault())}),L.addEventListener("pointermove",V=>{!w||S?.id!==V.pointerId||(z+=(V.clientX-S.x)*.0097,k=ke.clamp(k+(V.clientY-S.y)*.00316,-.324,.45),S.x=V.clientX,S.y=V.clientY,y=!0)}),L.addEventListener("lostpointercapture",()=>{S=null}),L.addEventListener("wheel",V=>{if(!w)return;V.preventDefault();const O=V.deltaY*(V.deltaMode===1?16:1);M=ke.clamp(M*Math.exp(-O*(V.ctrlKey?.012:.00157)),.64,v?1.81:2.094),y=!0},{passive:!1});const E=new xt(196,196,{colorSpace:Wa}),U=new Mn(24,1,.018,12);function Y(V,O,$){const de=e.shadowMap.enabled,re=e.getRenderTarget(),[X,N,ae]=O==="cut"?[1.551,.846,-.276]:O==="top"?[1.237,1.713,.245]:O==="bottom"?[.534,2.319,.283]:O==="face"?[1.568,.803,.103]:[1.205,2.818,.169],Q=new Uint8Array(E.width*E.height*4),le=document.createElement("canvas");le.width=E.width,le.height=E.height;const Pe=le.getContext("2d"),he=p.floor.visible;try{w.dress(V),w.pose(),w.root.position.copy(o),w.root.rotation.set(0,ae,0),w.shape("Blink",0),e.shadowMap.enabled=!1,p.floor.visible=!1;const K=s.set(0,X,.05).add(o);U.position.set(0,.041,N).add(K),U.lookAt(K),e.setRenderTarget(E),e.render(a,U),e.readRenderTargetPixels(E,0,0,le.width,le.height,Q)}finally{p.floor.visible=he,e.setRenderTarget(re),e.shadowMap.enabled=de,w.dress($),y=!0}const F=Pe.createImageData(le.width,le.height),H=4*le.width;for(let K=0;K<le.height;K++)F.data.set(Q.subarray(K*H,K*H+H),(le.height-1-K)*H);return Pe.putImageData(F,0,0),le.toDataURL("image/webp",.82)}function Z(V){z+=V,y=!0}function J(){return R=!R,y=!0,R}return{show:_,set:B,hide:P,step:J,get walking(){return R},swatch:Y,reset:D,invalidate:b,render:q,snapshot:I,turn:Z,get yaw(){return z},get zoom(){return M},get face(){return v}}}const Oi={north:"北 · 炉边",east:"东 · 床边",south:"南 · 门边",west:"西 · 窗边"},ls={north:"MilkPaint",east:"MainEast",south:"MainSouth",west:"MainWest"},zt=(e,t,n,a="milk")=>oe(e,"wood",t,[a,n]),go=(e,t)=>oe("墙面","paint",e,["milk",t]),vo=e=>zt("屋梁",e,"#a17b54","oak"),bo=e=>zt("天花",e,"#e9deca"),cs=e=>zt("地板",e,"#ba9369","pine"),Vn={main:{label:"主屋",parts:{wall:{...go(Object.values(ls).join(" "),"#e3dacb"),sides:ls},panel:zt("护墙板","MainPanel","#dddbcb"),frame:zt("线脚","Skirting","#d4d2bf"),floor:cs("Floorboard"),beam:vo("Hewn"),lid:bo("MainLid")}},kitchen:{label:"厨房",parts:{wall:go("PaintedBoards","#efe6d3"),panel:zt("护墙板","KPanel","#ebe1c7"),frame:zt("线脚","Moulding","#eae0c8"),floor:cs("KFloorboard"),beam:vo("WingBeam"),lid:bo("WingLid")}},bath:{label:"浴室",parts:{wall:go("Limewash","#e6e1d2"),panel:zt("护墙板","Wainscot","#a8b19b"),frame:zt("线脚","PeaGreen","#969f89"),floor:oe("地砖","tile","Mosaic",["mosaic","#4a5c54"]),beam:vo("BathBeam"),lid:bo("BathLid"),door:zt("移门","Larder","#cbcfc2")}}},Ni=Object.entries(Vn).flatMap(([e,t])=>Object.entries(t.parts).flatMap(([n,a])=>Object.entries(a.sides||{[n]:a.names[0]}).map(([r,o])=>({area:e,slot:r,name:o,part:a}))));function Mf(e,t,n){return Vn[e].parts[t].sides?n==="all"?Object.keys(Oi):[n]:[t]}function Gi(e){const t=()=>{throw Error("墙面或地面配色有误")};if(e===void 0)return{};(!e||typeof e!="object"||Array.isArray(e))&&t();const n={};for(const[a,r]of Object.entries(e)){(!Object.hasOwn(Vn,a)||!r||typeof r!="object"||Array.isArray(r))&&t();const o={};for(const[s,i]of Object.entries(r)){const l=Ni.find(c=>c.area===a&&c.slot===s);l||t(),o[s]=Ti(l.part,i)}Object.keys(o).length&&(n[a]=o)}return n}function kf({x:e,z:t}){return e<4.3||e>7.6||Math.abs(t)>2.82?"main":t<-.62?"bath":"kitchen"}function Ui(e,t,n){const a=e&&se[e.kind].hooks;if(!a||!t.hanging||!Number.isInteger(n)||n<0||n>=a[0])return null;const[r,o,s,i]=a,l=Ue(e,(n-(r-1)/2)*o,i),c=t.hanging;return ge(l.x,l.z,c.w,c.d,e.angle,e.y+s-c.drop,.018,{hook:n,parent:e.id,kind:e.kind,drop:c.drop})}function Vi(e,t){const n=Ui(t,se[e.kind],e.hook);return n&&Math.hypot(e.x-n.x,e.y-n.y,e.z-n.z)<.003&&Math.cos(e.angle-t.angle)>.99999}function Sf(e,t,n,a){if(!n?.hanging)return;const{origin:r,direction:o}=e;let s=.093,i;for(const l of t){const c=se[l.kind].hooks;if(c)for(let f=0;f<c[0];f++){const p=Ui(l,n,f),d=p.x-r.x,g=p.y+p.drop-.017-r.y,u=p.z-r.z,h=d*o.x+g*o.y+u*o.z;if(h<.13||h>a+.071)continue;const m=Math.hypot(d-h*o.x,g-h*o.y,u-h*o.z);m>=s||(s=m,i={x:p.x,y:p.y,z:p.z,angle:p.angle,surface:p})}}return i}function Hi(e,t){let n=1/0;for(let a=e;a?.parent;){const r=t.get(a.parent);if(!r)break;for(const[o,,,,,,s]of se[r.kind].tops||[])s&&Math.abs(r.y+o-a.y)<.007&&(n=Math.min(n,r.y+o+s));a=r}return n}function zf(e,t,n,a){if(!n.shelf||!Number.isFinite(n.room))return;const{origin:r,direction:o}=e,s=o.x*n.s+o.z*n.c;if(s>-.054)return;const i=((n.x-r.x)*n.s+(n.z-r.z)*n.c)/s;if(i<.131||i>a+.016)return;const l=r.y+i*o.y;if(l<n.y-.032||l>n.y+n.room+.001)return;const c=it(n,r.x+i*o.x,r.z+i*o.z).x;if(Math.abs(c)>n.w*.5+.008)return;const f=Math.max(0,(n.w-(t?.w||0))/2-.006),p=Math.max(-f,Math.min(f,c));return{point:{...Ue(n,Math.abs(p)<.014?0:p,0),y:n.y,surface:n,snap:!0},distance:i}}const nn=Math.PI/2,br=[[-4.127,-2.954,2.952,nn],[4.133,-2.95,-.562,-nn],[4.133,1.508,2.948,-nn],[-2.966,-4.072,4.08,0],[2.974,-4.064,-.652,Math.PI],[2.974,.652,4.067,Math.PI],[4.552,-2.612,-.759,nn],[4.552,1.503,2.623,nn],[7.409,-2.611,-.75,-nn],[7.409,-.468,2.605,-nn],[-2.623,4.563,7.403,0],[2.623,4.554,7.409,Math.PI],[-.477,4.552,5.21,0],[-.477,6.458,7.406,0],[-.763,4.556,5.217,Math.PI],[-.763,6.445,7.406,Math.PI]].map(([e,t,n,a],r)=>{const o=Math.abs(Math.sin(a))>.5,s={id:r,side:o,from:t,to:n,axis:e,angle:a,x:o?e:0,z:o?0:e};return s.gaps=Ot.filter(i=>Math.abs((o?i.x:i.z)-e)<.11&&i.angle===a).map(i=>({u:o?i.z:i.x,r:i.w*.5+.151})),s});function Ki(e,t,n,a){const r={...e,[e.side?"z":"x"]:t};return{...Ue(r,0,a/2),y:n,angle:e.angle}}function Yi(e,t){if(e.parent||e.y<.544||e.y+t.h>2.918)return"请调一下悬挂高度";const n=br.find(r=>Math.abs(Math.cos(e.angle-r.angle)-1)<1e-6&&Math.abs((r.side?e.x:e.z)-r.axis-t.d/2*(r.side?Math.sin(r.angle):Math.cos(r.angle)))<.002&&(r.side?e.z:e.x)>=r.from&&(r.side?e.z:e.x)<=r.to);if(!n)return"请对准室内墙面";const a=n.side?e.z:e.x;return a-t.w/2<n.from||a+t.w/2>n.to?"请避开门框和转角":e.y+t.h>1.132&&e.y<2.847&&n.gaps.some(r=>Math.abs(r.u-a)<r.r+t.w/2)?"请避开窗框和帘布":""}function Cf(e,t){const{origin:n,direction:a}=e;let r=5.35,o;for(const s of br){const i=s.side?a.x:a.z;if(i*(s.side?Math.sin(s.angle):Math.cos(s.angle))>-.02)continue;const l=(s.axis-(s.side?n.x:n.z))/i;if(l<.081||l>r)continue;const c=s.side?n.z+a.z*l:n.x+a.x*l;if(c<s.from-.015||c>s.to+.015)continue;const f=n.y+l*a.y-t.h*.5,p=(s.from+s.to)*.5,d=Math.abs(c-p)<.043?p:Math.round(c*100)*.01;o=Ki(s,d,Ee(Math.round(f*100)*.01,.545,2.918-t.h),t.d),r=l}return o||{x:n.x,z:n.z,y:n.y,angle:0,invalid:"从室内对准一块空墙"}}const fs="sofa table seatL seatR seatN rug low light bed books stool log coffee tableVase light1 bedLight horse light2 plate dried seatKnit blueWool cat sillFlowers horse2 bench porchLamp porchFlowers gardenFlowers porchWood jul little ginger heart gift1 gift2 gardenTree runners friend".split(" ");function Pf(e){if(e.length!==fs.length)return!1;const t=new Map(Tn().map(n=>[n.id,n]));return e.every(n=>{if(n.style||!fs.includes(n.id))return!1;let a=t.get(n.id);return n.id==="seatN"&&(a={...a,z:.33,angle:.105}),a&&a.kind===n.kind&&n.parent===a.parent&&["x","y","z","angle"].every(r=>Math.abs(n[r]-(n.id==="seatKnit"&&r==="x"?-1.681:a[r]))<1e-4)})}function Xi(e){if(!(Math.abs(e.y-1.292)>.01||Math.abs(e.x-4.088)>.178))for(const[t,n]of[["dining",1.25],["bedside",-1.34]]){if(Math.abs(e.z-n)>.668)continue;const a=Ot.find(r=>r.name===t);return e.kind==="Curtain"?Zn(a):{x:e.x+a.x-4.088,z:e.z+a.z-n}}}function Bf(e){const t=new Map(e.map(l=>[l.id,l])),n=ge(6,0,3.64,6.03),a=ge(dt.x,dt.z,3.27,1.545,dt.angle),r=ge(4.03,.248,1.13,.943),o=ge(10.41,3.259,.44,.44,0,-.28,4,{round:!0}),s=fr(fi()),i=e.filter(l=>!l.parent&&l.kind!=="Curtain");for(const l of i){const c=Xi(l),f=Ke(l),p=Qe(l.x,l.z)&&l.x<4.29;if(!c&&!(p?$e(f,r)&&!f.flat:[n,a,o].some(m=>$e(f,m,.04))))continue;let d=c&&{...c,y:l.y};if(!d){const m=i.filter(x=>l!==x).map(Ke);for(const x of p?[!0,!1]:[!1]){let w=1/0;for(let v=x?-4:-10.95;v<(x?4:11);v+=.224)for(let S=x?-2.89:-10.98;S<(x?2.95:8.92);S+=.224){const z=(v-l.x)**2+(S-l.z)**2;if(z>=w||x!==Qe(v,S)||v>4.28&&x||zn(v,S))continue;const k={...f,x:v,z:S};if(Mi(k)||$e(n,k,.061)||s.some(y=>$e(k,y,.02))||m.some(y=>$e(k,y,.028)))continue;const M=Ye(v,S);!x&&[1,-1].some(y=>[1,-1].some(R=>{const C=Ue(k,y*f.w/2,R*f.d/2);return Qe(C.x,C.z)||zn(C.x,C.z)||Math.abs(Ye(C.x,C.z)-M)>.094}))||(w=z,d={x:v,y:M,z:S})}if(d)break}}if(!d)continue;const g=d.x-l.x,u=d.y-l.y,h=d.z-l.z;for(const m of e){let x=m;for(;x.parent;)x=t.get(x.parent);x===l&&(m.x+=g,m.y+=u,m.z+=h)}}}function Lf(e,t,n){if(t===1&&Pf(e))return Tn();if(t>=5)return e;if(t<3&&Tf(e,t,n),t<4)for(const r of ci()){if(e.length>=n)break;const o=Ke(r);e.every(s=>{const i=Ke(s);return s.id!==r.id&&(i.y>=o.y+o.h||o.y>=i.y+i.h||!$e(o,i,.002))})&&e.push(r)}const a=e.find(r=>r.id==="ice"&&r.kind==="Fridge");if(a&&Math.hypot(a.x-4.968,a.z-2.237,a.y-.42,a.angle-Math.PI)<.003&&!e.some(r=>r.parent===a.id&&r.y-a.y<1.75))for(const r of hi(a)){if(e.length>=n)break;e.some(o=>o.id===r.id)||e.push(r)}return e}function Tf(e,t,n){const a=new Set(e.map(l=>l.id));Bf(e);const r=new Set(e.filter(l=>l.kind==="Curtain").map(l=>Tt(l).name));for(const l of ui()){const c=Tt(l).name;(t<2||c==="larder")&&!r.has(c)&&e.length<n&&!a.has(l.id)&&(e.push(l),a.add(l.id))}const o=new Set;for(const l of vi())e.length>=n||a.has(l.id)||l.parent&&!o.has(l.parent)||(a.add(l.id),o.add(l.id),e.push(l));const s=Tn();for(const l of s.filter(c=>c.kind==="Pendant")){if(e.length>=n||a.has(l.id))continue;const c=Ke(l);e.some(f=>{const p=Ke(f);return p.y+p.h>c.y&&$e(c,p,.006)})||(e.push(l),a.add(l.id))}for(const l of s)e.length>=n||a.has(l.id)||!Gn(l.x,l.z)||l.kind==="Curtain"||Math.abs(l.y-1.292)<.003||l.parent&&!o.has(l.parent)||!l.parent&&!se[l.kind].wall||(e.push(l),a.add(l.id),o.add(l.id));const i=s.find(l=>l.id==="books");for(const l of e.filter(c=>c.kind==="Shelf"))for(const c of s.filter(f=>f.parent==="books"&&["Stack","Volumes"].includes(f.kind))){const f="item-"+e.length+"-"+c.id;if(e.length>=n||a.has(f))continue;const p=it(Ke(i),c.x,c.z),d={...c,...Ue(l,p.x,p.z),y:l.y+(c.y-i.y),angle:c.angle+l.angle-i.angle,parent:l.id,id:f},g=Ke(d);e.some(u=>{if(u.id===l.id||u.kind==="Curtain")return!1;const h=Ke(u);return h.y<g.y+g.h&&h.y+h.h>g.y&&$e(g,h,.006)})||(a.add(f),e.push(d))}return e}const No="fjordly.hytte.v1",Rf=["low","medium","high"],Go=224,Hn=6,us=()=>({version:1,edition:Hn,season:"summer",aurora:!0,appearance:Qn(),looks:[],rooms:{},favorites:[],layout:Tn(),time:2,quality:"high",christmas:!1,muted:!1});function Ji(e){if(!e||e.version!==1||!Array.isArray(e.layout)||e.layout.length>Go)throw Error("不是可用的峡湾小屋存档");if(!Rf.includes(e.quality)||typeof e.christmas!="boolean"||typeof e.muted!="boolean"||!Number.isFinite(e.time)||e.time<0||e.time>3)throw Error("时间、画质或节日设置有误");if(e.aurora!==void 0&&typeof e.aurora!="boolean")throw Error("夜空设置有误");if(e.edition!=null&&(!Number.isInteger(e.edition)||e.edition<1||e.edition>Hn))throw Error("请使用更新的小屋版本");const t=e.season===void 0&&(e.edition??1)<6?e.christmas?"winter":"summer":e.season;if(!Ta.includes(t))throw Error("季节设置有误");const n=new Map,a=new Set,r=e.layout.map(i=>{if(!i||typeof i.id!="string"||!/^[a-zA-Z0-9_-]{1,72}$/.test(i.id)||n.has(i.id)||typeof i.kind!="string"||!Object.hasOwn(se,i.kind))throw Error("物件名称或编号有误");const{id:l,kind:c,x:f,y:p,z:d,angle:g,parent:u}=i;if(![f,p,d,g].every(Number.isFinite)||!Ao(i)||p<-1.58||p>5.6||Math.abs(g)>1e4)throw Error("物件位置超出院落");if(u!=null&&typeof u!="string")throw Error("承托物编号有误");n.set(l,u);const h={id:l,kind:c,x:f,y:p,z:d,angle:g,parent:u??null};if(i.drawn!==void 0){if(c!=="Curtain"||typeof i.drawn!="boolean")throw Error("窗帘开合设置有误");h.drawn=i.drawn}if(i.style!==void 0&&(h.style=dr(c,i.style)),se[c].ceiling&&gi(h,se[c]))throw Error("吊灯需要固定在天花板或横梁上");if(se[c].wall&&Yi(h,se[c]))throw Error("挂件需要贴合室内墙面");if(se[c].window){const m=Tt(i)||(e.edition??1)<3&&Tt(Xi(i)||{});if(!m||u||a.has(m.name))throw Error("窗帘位置有误");a.add(m.name),Object.assign(h,Zn(m))}return i.draped===!0&&(h.draped=!0),i.hook!=null&&(h.hook=i.hook),h}),o=new Map(r.map(i=>[i.id,i])),s=new Set;for(const i of r){if(i.hook!=null){const l=i.parent+"#"+i.hook;if(s.has(l)||!Vi(i,o.get(i.parent)))throw Error("挂钩位置无效或已被占用");s.add(l)}if(i.draped&&(!se[i.kind].drape||o.get(i.parent)?.kind!==se[i.kind].drape))throw Error("垂毯缺少对应的家具")}for(const[i,l]of n){let c=l;const f=new Set([i]);for(;c!=null;){if(!n.has(c)||f.has(c))throw Error("物件之间的承托关系有误");f.add(c),c=n.get(c)}}return{version:1,edition:Hn,season:t,aurora:e.aurora??!0,appearance:Da(e.appearance),looks:ef(e.looks),rooms:Gi(e.rooms),favorites:Ec(e.favorites),layout:Lf(r,e.edition??1,Go),quality:e.quality,muted:e.muted,time:e.time,christmas:e.christmas}}function Ff(e){try{const t=localStorage.getItem(No);if(!t)return us();const n=JSON.parse(t),a=Ji(n);if((n.edition??1)<Hn)try{const r=No+".before-"+Hn;localStorage.getItem(r)||localStorage.setItem(r,t)}catch{e("浏览器空间不足，建议先导出存档")}return a}catch{return e("本地存档无法读取，已打开默认布置"),us()}}function Df(e,t){try{return localStorage.setItem(No,JSON.stringify(e)),!0}catch{return t("浏览器未允许本地保存，请导出存档"),!1}}function wr(e,t){const n=URL.createObjectURL(e),a=document.createElement("a");a.download=t,a.href=n,document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(n),2e4)}function Af(e){wr(new Blob([JSON.stringify(e,null,2)],{type:"application/json"}),"Fjordly-"+new Date().toISOString().slice(0,10)+".json")}const ds=["#efe3ca","#ceb183","#95644b","#9e5147","#793e3c","#697b71","#3f5349","#8190a1","#3a4d63","#595455"],ps={skin:["#fae0cb","#f6cfb7","#edb99c","#daa382","#c98c6c","#a97152","#87543c","#643d31"],iris:["#312522","#543726","#715340","#866846","#707049","#536b5a","#526b76","#758b98"],hair:["#211d1a","#372a23","#583d30","#865637","#a96d43","#b48d63","#c3a67e","#b4aaa0"],shoes:["#392e28","#674737","#8b5235","#aa7750","#6f3e37","#434d40","#2f3a46","#262528"]},hs=[["round","脸型","清瘦","圆润"],["jaw","下巴","短","长"],["eye","眼睛","小","大"],["fold","眼睑","深","浅"],["bridge","鼻梁","低","高"],["mouth","嘴唇","薄","丰"],["smile","笑意","淡","浓"]],ms={cut:[["Wave","披肩"],["Bob","短发"],["Chignon","低发髻"]],top:[["Kofte","提花毛衣"],["Waistcoat","衬衫背心"],["Peacoat","羊毛大衣"]],bottom:[["Cord","长裤"],["Midi","百褶裙"]]},wo=[["林间漫步",{top:"Kofte",yarn:"#697b71",trim:"#efe3ca",bottom:"Cord",weft:"#595455",shoes:"#674737"}],["晴日烘焙",{top:"Waistcoat",yarn:"#8190a1",trim:"#efe3ca",bottom:"Midi",weft:"#83544b",shoes:"#8b5235"}],["初雪来信",{top:"Peacoat",yarn:"#873f38",trim:"#ddc69d",bottom:"Cord",weft:"#424b4b",shoes:"#542e20"}],["远山薄雾",{top:"Kofte",yarn:"#efe3ca",trim:"#3a4d63",bottom:"Midi",weft:"#697b71",shoes:"#95644b"}]],kt=(e,t)=>e.setAttribute("aria-pressed",String(t)),pa=(e,t)=>Object.keys(t).every(n=>t[n]===e[n]),_f=(e,t)=>'<button class="lookIcon" aria-label="'+t+'" title="'+t+'">'+wt(e)+"</button>";function qf(e,{leave:t,save:n}){const{sitter:a,state:r}=e,o=A("closet"),s=A("fittingTools"),i=A("closetDesk"),l=A("wardrobeBody");let c=null,f,p,d="face",g=!1,u=0,h=!1;const m=new Map;function x(){h&&c.snapshot().toBlob(B=>{if(!B)return We("人像保存失败，请重试");wr(B,"Fjordly-"+new Date().toISOString().slice(0,19).replaceAll(":","-")+".png"),We("人像已保存")},"image/png")}function w(){const B=A("keepLook"),D=p.some(b=>pa(b,f));kt(B,D),B.title=D?"取消收藏":"收藏当前造型",B.setAttribute("aria-label",B.title);for(const b of l.querySelectorAll("[data-choice]"))kt(b,f[b.dataset.choice]===b.dataset.value);for(const b of l.querySelectorAll("[data-tint]"))kt(b,f[b.dataset.tint]===b.dataset.colour);for(const b of l.querySelectorAll("[data-accessory]"))kt(b,f[b.dataset.accessory]);for(const b of l.querySelectorAll("[data-preset]"))kt(b,pa(f,wo[b.dataset.preset][1]));for(const b of l.querySelectorAll("[data-favourite]"))kt(b,pa(f,p[b.dataset.favourite]));for(const b of l.querySelectorAll("[data-mix]")){const P=b.dataset.mix;b.value=f[P],b.parentElement.style.setProperty("--ink",f[P]),b.parentElement.classList.toggle("unique",!(ps[P]||ds).includes(f[P]))}}function v(B,D=""){return'<div class="lookCaption"><h3>'+B+"</h3>"+D+"</div>"}function S(B,D){const b=(ps[B]||ds).map((q,I)=>'<button class="pigment" data-tint="'+B+'" data-colour="'+q+'" style="--ink:'+q+'" aria-label="'+D+" "+(I+1)+'"></button>').join(""),P='<label title="自选'+D+'" class="mixColour">'+wt("plus")+'<input data-mix="'+B+'" aria-label="自选'+D+'" type="color"></label>';return'<section class="paintRow">'+v(D)+"<div>"+b+P+"</div></section>"}function z(B,D){const b={...f,...B},P=D+JSON.stringify(b);return m.has(P)||(m.size>32&&m.delete(m.keys().next().value),m.set(P,c.swatch(b,D,f))),'<img draggable="false" alt="" src="'+m.get(P)+'">'}function k(B,D){return v(D)+'<div class="lookGrid">'+ms[B].map(([b,P])=>'<button class="lookCard" data-choice="'+B+'" data-value="'+b+'">'+z({[B]:b},B)+"<span>"+P+"</span></button>").join("")+"</div>"}function M(B=!1){const D=B?l.scrollTop:0;if(d==="face"){const b=hs.map(([P,q,I,E])=>'<label class="sculpt"><b>'+q+"</b><span>"+I+'</span><input type="range" min="-100" max="100" step="1" value="'+Math.round(f[P]*100)+'" data-sculpt="'+P+'" aria-label="'+q+'"><span>'+E+"</span></label>").join("");l.innerHTML=S("skin","肤色")+S("iris","瞳色")+v("轮廓与神情",'<button id="originalFace">重置五官</button>')+'<div class="sculptors">'+b+"</div>"}else if(d==="hair")l.innerHTML=k("cut","发型")+S("hair","发色")+v("配饰")+'<div class="jewels">'+["glasses","pearls"].map((b,P)=>'<button data-accessory="'+b+'"><i>'+wt("tick")+"</i>"+(P?"珍珠耳坠":"黄铜圆框镜")+"</button>").join("")+"</div>";else if(d==="clothes")l.innerHTML=k("top","上衣")+S("yarn","主色")+S("trim",{Kofte:"提花",Waistcoat:"衬衫",Peacoat:"围巾"}[f.top])+'<div class="trouserRow">'+v("下装")+'<div class="jewels">'+ms.bottom.map(([b,P])=>'<button data-choice="bottom" data-value="'+b+'">'+P+"</button>").join("")+"</div></div>"+S("weft","下装颜色")+S("shoes","皮靴");else{const b=p.map((P,q)=>'<div class="keptLook"><button class="lookCard" data-favourite="'+q+'" aria-label="穿上收藏 '+(q+1)+'">'+z(P,"wear")+'</button><div data-forget="'+q+'">'+_f("close","移除收藏 "+(q+1))+"</div></div>").join("");l.innerHTML=v("我的造型","<small>"+p.length+" / "+jo+"</small>")+(b?'<div class="keptGrid">'+b+"</div>":'<p class="emptyBook">点右上角的心，收好喜欢的造型。<br>捏好的脸、发型和衣服都会一起记住。</p>')+v("四套搭配","<small>只换衣服</small>")+'<div class="keptGrid presets">'+wo.map(([P,q],I)=>'<button class="lookCard" data-preset="'+I+'">'+z(q,"wear")+"<span>"+P+"</span></button>").join("")+"</div>"}l.scrollTop=D,w()}function y(B,D=!1){c.reset(B,D),kt(A("poseWalk"),!1),A("poseWalk").hidden=B;for(const b of s.querySelectorAll("[data-pose]"))kt(b,b.dataset.pose==="face"===B)}function R(B){d=B,l.dataset.page=B;for(const D of o.querySelectorAll("[data-desk]"))kt(D,D.dataset.desk===B);y(B==="face"||B==="hair"),M()}function C(B=!1){c.set(f),B?M(!0):w()}function T(){const B=p.findIndex(D=>pa(D,f));if(B>=0)p.splice(B,1);else{if(p.length>=jo)return We("已收好 6 套造型，请先在收藏中移除一套");p.push({...f})}d==="book"?M(!0):w(),We(B<0?"已加入收藏，确认造型后保存":"已从收藏中取下，确认造型后保存")}async function j(){if(g)return;g=!0,h=!1,o.hidden=!1,s.hidden=i.hidden=!0,A("closetWait").hidden=!1;const B=++u;let D;try{D=await a.load()}catch{g&&B===u&&L(!1);return}!g||B!==u||(c??=yf(e),f=Da(r.appearance),p=r.looks.map(b=>({...b})),c.show(D,f),s.hidden=i.hidden=!1,A("closetWait").hidden=!0,h=!0,R("face"),i.tabIndex=-1,i.focus({preventScroll:!0}))}function L(B){g&&(++u,B&&h&&(r.appearance={...f},r.looks=p.map(D=>({...D})),n()),g=h=!1,o.hidden=!0,c?.hide(),t(B))}function _(B){if(B.code==="Escape"||B.code==="KeyI"&&!B.metaKey&&!B.ctrlKey){B.preventDefault(),B.repeat||L(!1);return}if(h){if(B.code==="Tab"){const D=[...o.querySelectorAll("button,input")].filter(P=>!P.disabled&&P.offsetParent),b=D.indexOf(document.activeElement);(b===-1||B.shiftKey&&b===0||!B.shiftKey&&b===D.length-1)&&(B.preventDefault(),D[B.shiftKey?D.length-1:0]?.focus())}B.metaKey||B.ctrlKey||B.altKey||(B.code==="KeyP"&&!B.repeat&&x(),B.target.type!=="range"&&["ArrowLeft","ArrowRight"].includes(B.code)&&(B.preventDefault(),c.turn(B.code==="ArrowLeft"?-.175:.175)))}}A("exitCloset").onclick=A("discardLook").onclick=()=>L(!1),A("saveLook").onclick=()=>L(!0),A("keepLook").onclick=T,A("resetLook").onclick=()=>{f=Da(r.appearance),C(!0)};for(const B of o.querySelectorAll("[data-desk]"))B.onclick=()=>R(B.dataset.desk);for(const B of o.querySelectorAll("[data-pose]"))B.onclick=()=>y(B.dataset.pose==="face");return A("poseWalk").onclick=()=>kt(A("poseWalk"),c.step()),A("posePhoto").onclick=x,A("poseFront").onclick=()=>y(c.face,!0),l.addEventListener("input",B=>{const{sculpt:D,mix:b}=B.target.dataset;if(D)f[D]=B.target.valueAsNumber*.01;else if(b)f[b]=B.target.value;else return;C()}),l.addEventListener("change",B=>{B.target.dataset.mix&&["hair","clothes"].includes(d)&&M(!0)}),l.addEventListener("click",B=>{const D=B.target.closest("button");if(!D)return;const{choice:b,value:P,tint:q,colour:I,accessory:E,preset:U,favourite:Y}=D.dataset;if(b)f[b]=P,C(b==="top");else if(q)f[q]=I,C(d==="hair"||d==="clothes");else if(E)f[E]=!f[E],C(!0);else if(D.id==="originalFace"){const Z=Qn();for(const[J]of hs)f[J]=Z[J];C(!0)}else U!==void 0?(Object.assign(f,wo[U][1]),C()):Y!==void 0?(f={...p[Y]},C(!0)):D.closest("[data-forget]")&&(p.splice(+D.closest("[data-forget]").dataset.forget,1),M(!0))}),{start:j,finish:L,keys:_,tab:R,pose:y,photo:x,get active(){return g},get ready(){return h},get preview(){return c},invalidate(){c?.invalidate()},render(B,D){h&&c.render(B,D)}}}const At=`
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
`;function Wf(e,t){Se(e,"floorGlaze",{roomProbe:{value:t}},n=>{n.fragmentShader=At+n.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 at=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
      vec3 n=(vec4(normal,0.)*viewMatrix).xyz;
      vec3 eye=normalize(at-cameraPosition);
      float fresnel=pow(1.-clamp(dot(-eye,n),0.,1.),4.);
      vec3 reflection=reflectedRoom(at,reflect(eye,n),2.32+roughnessFactor*2.98);
      outgoingLight+=reflection*(.039+.23*fresnel)*(1.-smoothstep(.4,.84,roughnessFactor));
      #include <opaque_fragment>
    `)})}function jf(e,t,n){if(e.name==="Silvering")return Se(e,"silver",{roomProbe:{value:t},...n},a=>{a.fragmentShader=At+`
        uniform sampler2D silverMap;
        uniform mat4 silverEye;
        uniform vec3 silverCentre;
        uniform float silverGain;
      `+a.fragmentShader.replace("#include <opaque_fragment>",`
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
      `)});if(e.name==="Flint"||e.name==="BottleGreen"){Se(e,"flint",{roomProbe:{value:t}},a=>{a.fragmentShader=At+a.fragmentShader.replace("#include <opaque_fragment>",`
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
      `)});return}if(e.name==="Apothecary"){Se(e,"amber",{roomProbe:{value:t}},a=>{a.fragmentShader=At+a.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 incident=normalize(ws-cameraPosition);
        vec3 reflected=reflectedRoom(ws,reflect(incident,wn),1.924);
        float edge=pow(1.-clamp(dot(-incident,wn),0.,1.),2.);
        outgoingLight*=.693-.312*edge;
        outgoingLight+=reflected*(.053+.396*edge)+diffuseColor.rgb*(.156-.128*edge);
        #include <opaque_fragment>
      `)});return}["Dairy","Banding","IceCore","IceEdge","BlueSprig","FlowBlue","Ivory","Glaze","Emerald","Enamel","Brew","brass","Lacquer","Copper","Nickel","CaseGlass","Tinware","ConeEnamel","TealEnamel","OvenGlass","Vitreous","Handles"].includes(e.name)&&Se(e,"ceramic",{roomProbe:{value:t}},a=>{a.fragmentShader=At+a.fragmentShader.replace("#include <opaque_fragment>",`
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
    `)})}const If=`
  vec3 bead(vec2 pane,vec2 pixel,bool sliding){
    vec2 cells=sliding?vec2(14.63,4.82):vec2(29.41,24.72);
    vec2 q=pane*cells;
    float column=floor(q.x);
    float pace=layerNoise(vec2(column,23.18));
    if(sliding){
      float t=seconds*(.167+.42*pace);
      q.y+=t+.303*sin(2.67*t+column);
    }
    vec2 id=floor(q);
    vec2 seed=vec2(layerNoise(id),layerNoise(id+73.));
    float size=layerNoise(id+41.1);
    float keep=smoothstep(.22,.642,layerNoise(id+19.2));
    vec2 v=(fract(q)-.5-(seed-.5)*.646)/cells;
    float radius=sliding?.00212+.00182*size:.00062+.00218*size;
    vec2 p=v/radius;
    p.x+=(pace-.5)*p.y*.352;
    p.y*=.88+.237*seed.x;
    float tail=0.;
    if(sliding){
      p.x+=.169*sin(1.662*p.y+column);
      p.y*=.721;
      p.x*=1.+.294*smoothstep(-.44,.849,p.y);
      tail=.215*(1.-smoothstep(.0,.327,abs(p.x)))*smoothstep(.0,1.,p.y)*(1.-smoothstep(1.,4.63,p.y));
    }
    float r=length(p)*(.981+.049*cos(p.x*3.4+5.51*size)*sin(p.y*4.2));
    float blur=max(.116,length(pixel)*.454/radius);
    float body=(1.-smoothstep(1.-blur,1.+blur,r));
    float glint=1.-smoothstep(.07,.448+.377*blur,length(p-vec2(.118+.451*pace,.498)));
    float gleam=(.212-.282*p.y+.794*glint)*body+.36*tail;
    float fade=1.-smoothstep(.59,1.412,blur);
    return vec3(body+tail,gleam,glint*body)*keep*fade;
  }
  void rainOnWindow(vec2 pane,inout vec3 light,inout float alpha){
    vec2 pixel=fwidth(pane);
    float residual=mix(.48,1.,weather.z);
    float exposure=1.-.667*smoothstep(1.722,2.534,pane.y);
    if(weather.w<=0.||length(pixel)>.016)return;
    vec3 mist=bead(pane*1.821+9.676,pixel*1.821,false);
    vec3 drops=(bead(pane,pixel,false)+mist*.763)*weather.w*residual+
      bead(pane+vec2(3.37,1.24),pixel,true)*weather.z;
    float cover=clamp(drops.x*.456*exposure,0.,.714);
    vec3 gleam=mix(vec3(.961,1.034,1.17),vec3(.109,.129,.175),night);
    vec3 lens=gleam*drops.y+.033+drops.z*vec3(.412,.288,.147);
    float base=alpha*(1.-cover);
    alpha=base+cover;
    light=(light*base+lens*cover)/alpha;
  }
`;function Ef(e,t){return new He({name:"Glass",transparent:!0,depthWrite:!1,uniforms:t,vertexShader:`
      varying vec3 dir,paneNormal;
      void main(){
        dir=(modelMatrix*vec4(position,1.)).xyz;
        paneNormal=normalize(mat3(modelMatrix)*normal);
        gl_Position=projectionMatrix*viewMatrix*vec4(dir,1.);
      }`,fragmentShader:e+At+If+`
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
      }`})}function Of(e,t){const n=e.templates.get(t),a=n.geometry;n.updateMatrix();const r=a.attributes.position,o=new ln(new Float32Array(r.count*3),3),s=new ue;for(let l=0;l<r.count;l++)s.fromBufferAttribute(r,l).applyMatrix4(n.matrix),o.setXYZ(l,s.x,s.y,s.z);const i=new Cn;return i.setAttribute("position",o),i.setIndex(a.index),i}const gs=`
varying vec3 at;
varying vec3 faceWater;
varying vec2 plane;
varying float mist;
uniform float t,night,feed,wet,agitate,height,speed,force,wetAge;
uniform vec2 centre;
uniform float toward,pool,vacuum;
varying float edge;
`,Nf=`
  float flight(float y){return (sqrt(speed*speed+19.62*abs(y))-speed)/9.81;}
`,Gf=`
  #ifndef POND
    edge=0.;
  #endif
  vec4 world=modelMatrix*vec4(v,1.);
  at=world.xyz;
  faceWater=mat3(modelMatrix)*n;
  gl_Position=projectionMatrix*viewMatrix*world;
`,Uf=`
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
`,Vf=`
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
`,Hf=`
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
`,Kf=`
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
`;function xo(e,t){return new He({name:e,uniforms:t,defines:{[e]:1},transparent:!0,depthWrite:!1,side:e==="POND"?jt:ni,forceSinglePass:!0,vertexShader:gs+Nf+`
      uniform vec2 radii;
      uniform float curve;
      void main(){`+{POND:Hf,SPRAY:Vf,JET:Uf}[e]+Gf+"}",fragmentShader:At+gs+"void main(){"+Kf+"}"})}const Uo={SinkUnit:{label:"洗涤池",mount:.804,pole:-.208,scale:1.08,reach:.205,depth:.076,drain:.076,waste:.6225,r:.038,power:1,seconds:12.5,lip:.624,wet:.63,full:.776,exponent:.224,sections:[[.624,.234,.14],[.629,.305,.2],[.636,.319,.214],[.674,.335,.229],[.795,.337,.232]]},Vanity:{label:"洗手台",mount:.809,pole:-.185,scale:.841,reach:.191,depth:.038,drain:.036,waste:.696,r:.029,power:.837,seconds:9,lip:.696,wet:.706,full:.781,exponent:1,sections:[[.696,.055,.037],[.701,.138,.086],[.718,.195,.122],[.748,.232,.151],[.793,.247,.162]]},Bathtub:{label:"浴缸",mount:.651,pole:.772,scale:1.04,reach:.251,depth:0,drain:.346,waste:.203,r:.032,power:1.297,seconds:32,lip:.203,wet:.226,full:.533,exponent:.686,sections:[[.203,.176,.396],[.214,.22,.497],[.248,.245,.551],[.286,.265,.596],[.408,.29,.653],[.529,.301,.679],[.581,.31,.698]]}},Yf=e=>{const t=Uo[e];if(!t)return;const{mount:n,scale:a,reach:r,pole:o}=t,s=o>0?-1:1;return{...t,tip:n+.166*a,z:o+s*r*a,pivots:[-1,1].map(i=>[s*i*.088*a,n+.118*a,o])}};function Xf(e,t){const n=e.sections;let a=1;for(;a<n.length-1&&n[a][0]<t;)a++;const r=n[a-1],o=n[a],s=Math.min(1,Math.max(0,(t-r[0])/(o[0]-r[0])));return[r[1]+s*(o[1]-r[1]),r[2]+s*(o[2]-r[2])]}const vs=9.81;function Jf(e,t){return(Math.sqrt(t**2+2*vs*Math.max(e,0))-t)/vs}const _n=(e,t,n)=>e+Math.sign(t-e)*Math.min(Math.abs(e-t),n);function bs(e){return{valve:!1,plug:e==="Bathtub",handle:0,pressure:0,level:0,ring:0,wet:0,runoff:0}}function Zf(e,t,n){let a=!1;const r=Math.max(1,Math.ceil(n/.024)),o=n/r;for(let s=0;s<r;s++){const i=e;i.handle=_n(i.handle,+i.valve,o*3.812),i.pressure=_n(i.pressure,i.handle,o*3.45);const l=i.pressure/t.seconds,c=i.plug?0:(1.51+.916*Math.sqrt(i.level))/t.seconds;i.level=Math.min(1,Math.max(0,i.level+(l-c)*o)),i.level>=1&&i.valve&&(a=!0,i.valve=!1);const f=i.level>0&&!i.plug?.32:0;i.runoff=_n(i.runoff,f,o*2.6),i.ring=_n(i.ring,Math.max(i.pressure,i.runoff),o*(i.pressure>i.ring?2.1:.813)),i.wet=_n(i.wet,+(i.pressure>0||i.level>0),o*(i.pressure>0?2.48:.796))}return a}const{MathUtils:ws}=Sl,yo=e=>(e.userData.fx=!0,e.castShadow=!1,e.frustumCulled=!1,e);function $f({home:e,scene:t,day:n,camera:a,audio:r,solar:o},s){const i=new Map,l={};function c(x){const w=Yf(x.kind);if(!w)return;const v=e.roots.get(x.id),S=ea(v,w.pivots);for(const L of["TapFlow","TapSurface","TapDrop"])l[L]??=Of(e,L);const z=bs(x.kind),k={roomProbe:{value:e.probe},night:n.uniforms.night,t:{value:0},feed:{value:0},height:{value:0},speed:{value:1.103*w.power},force:{value:w.power},wet:{value:0},agitate:{value:0},wetAge:{value:0},radii:{value:new st},centre:{value:new st(0,w.z-w.depth)},curve:{value:w.exponent},toward:{value:w.drain-w.z},pool:{value:0},vacuum:{value:0}},M=yo(new at(l.TapFlow,xo("JET",k))),y=yo(new at(l.TapSurface,xo("POND",k))),R=yo(new Yn(l.TapDrop,xo("SPRAY",k),15));for(let L=0;L<15;L++){const _=(L+.5)/15;R.setMatrixAt(L,new Ve().makeTranslation(_,L*2.39996,.097+.074*(.5+.5*Math.cos(L*239.4))))}R.instanceMatrix.needsUpdate=!0;const C=new Re;C.visible=!1,C.add(e.templates.get("DrainCap").clone()),C.scale.setScalar(w.r*.841),C.position.set(0,w.waste+.0039,w.drain),M.renderOrder=34,y.renderOrder=33,R.renderOrder=35,M.position.set(0,w.tip+.0017,w.z);const T=new Re;T.visible=!1,T.name="Water_"+x.id,T.add(M,y,R,C),t.add(T);const j={w:z,u:k,root:v,parts:S,spec:w,kind:x.kind,fill:y,drops:R,jet:M,group:T,plug:C,last:null};return i.set(x.id,j),j}function f(x){x.group.removeFromParent();for(const w of[x.fill,x.drops,x.jet])w.material.dispose();x.drops.dispose(),x.parts[1].rotation.y=0,x.parts[2].rotation.y=0}function p(){for(const x of i.values())f(x);i.clear(),r.faucet(0,0)}function d(x){return i.get(x.id)||c(x)}function g(x){for(const w of x)w.kind==="Bathtub"&&e.roots.has(w.id)&&d(w)}function u(x,w=!1,v=!1){const{w:S,u:z}=d(x);if(w)S.plug=!S.plug,v||(s(S.plug?"已塞上排水口":"已打开排水口"),r.valve(!1));else{if(!S.valve&&S.plug&&S.level>.998){s("水满了，按 E 放水");return}S.valve=!S.valve,S.valve&&S.pressure<.001&&(z.wetAge.value=0),v||r.valve(!0)}}function h({item:x}){if(!Object.hasOwn(Uo,x.kind))return;const w=i.get(x.id)?.w||bs(x.kind),v=w.valve?"关水":"开水",S=w.plug?"E 打开排水口":"E 塞住排水口";return{text:v,subject:Uo[x.kind].label+"龙头",run:()=>u(x),extra:()=>u(x,!0),help:S}}function m(x){let w=0,v=0;for(const[S,z]of i){const{w:k,u:M,spec:y,group:R,root:C,jet:T,fill:j,drops:L,parts:_}=z;if(C!==e.roots.get(S)){if(f(z),i.delete(S),e.roots.get(S)?.name===z.kind){const J=c({kind:z.kind,id:S});Object.assign(J.w,k),J.u.wetAge.value=M.wetAge.value}continue}const B=z.last===null?0:Math.max(0,Math.min(.216,x-z.last));z.last=x,Zf(k,y,B)&&s(y.label+"水已满，已关水");const D=ws.smoothstep(k.handle,0,1)*1.073;if(_[1].rotation.y!==D&&(o.touch(_[1]),o.touch(_[2]),_[1].rotation.y=D,_[2].rotation.y=-D,o.touch(_[1]),o.touch(_[2])),R.visible=C.visible,R.position.copy(C.position),R.rotation.y=C.rotation.y,z.plug.visible!==k.plug&&(z.plug.visible=k.plug,o.touch(z.plug)),!C.visible)continue;const b=a.position.distanceTo(R.position),P=1-ws.smoothstep(b,.94,5.83);w=Math.max(w,k.pressure*P),v=Math.max(v,k.runoff*P),M.t.value=x,M.wetAge.value+=B,M.pool.value=k.level,M.vacuum.value=k.runoff,M.feed.value=k.pressure,M.agitate.value=k.ring,M.wet.value=k.wet;const q=y.wet+(y.full-y.wet)*k.level,I=y.tip-q,[E,U]=Xf(y,q);M.radii.value.set(E+.002,U+.002),M.height.value=I+.002;const Y=M.wetAge.value>Jf(I,M.speed.value);if(j.position.set(0,q,y.depth),L.position.set(0,q+.0017,y.z),T.visible=k.pressure>.001,j.visible=(Y||k.level>0)&&k.wet>.001,L.visible=Y&&k.pressure>.041,!k.valve&&k.wet===0&&k.level===0&&!k.handle&&k.plug===(z.kind==="Bathtub")){if(k.plug)continue;f(z),i.delete(S)}}r.faucet(w,v)}return{intent:h,arrange:g,actuate:u,active:i,get:d,update:m,clear:p}}const Qf=[[.337,0,.234],[.337,0,.234]],xr=1.464;function Zi(e,t,n){const a=n*xr,r=Math.cos(a),o=Math.sin(a),s=Ue(e,.337-.34*r+.019*o,.234+.34*o+.019*r);return ge(s.x,s.z,.69,.135,e.angle+a,e.y+(t===1?.125:1.181),t===1?1.045:.572,{id:e.id,index:t})}function $i(e,t,n){const a=n*xr,r=Math.cos(a),o=Math.sin(a),s=t===1?-.576:-.526,i=Ue(e,.337+s*r+.109*o,.234-s*o+.109*r);return ge(i.x,i.z,t===1?.036:.211,.063,e.angle+a,e.y+(t===1?.874:1.241),t===1?.25:.039,{id:e.id,index:t})}function xs(e,t,n,a,r,o){const s=ge(r.x,r.z,r.radius*2,r.radius*2,0,r.y,r.height,{round:!0}),i=o.filter(c=>c.id!==e.id&&c.parent!==e.id&&Math.hypot(e.x-c.x,e.z-c.z)<2.87).map(Ke),l=Math.max(1,Math.ceil(Math.abs(a-n)*27));for(let c=1;c<=l;c++){const f=ke.lerp(n,a,c/l);for(const p of[Zi(e,t,f),$i(e,t,f)]){const d=(g,u=0)=>g.y+g.h>p.y+.002&&p.y+p.h>g.y+.002&&$e(p,g,u);if(d(s,.004))return"退开半步，给门留点空间";if(r.statics.some(g=>!g.placeOnly&&d(g)))return"门会碰到墙或柱子";if(i.some(g=>!g.flat&&d(g))||(r.panels||[]).some(g=>g.id!==e.id&&d(g)))return"先挪开门前的东西"}}return""}function eu({body:e,home:t,solar:n,audio:a},r){const o=new Map,s=[],i=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;let l=[];function c(x){return x.kind!=="Fridge"||x.level>1.748?!0:(o.get(x.parent)?.doors[eo(x.level)]?.value||0)>.78}function f(){const x=[];t.coldDoors.set(0,0,0,0);for(const w of o.values()){if(!w.root.visible)continue;const v=w.item;t.coldBox.set(v.x,v.y,v.z,Math.cos(v.angle)),t.coldDoors.set(Math.sin(v.angle),ke.smoothstep(w.doors[1].value,0,.34),ke.smoothstep(w.doors[2].value,0,.34),1);for(const S of[1,2])w.doors[S].value>.023&&x.push(Zi(w.item,S,w.doors[S].value),$i(w.item,S,w.doors[S].value))}e.setPanels("cold",x);for(const{root:w,owner:v,dock:S}of s){const z=(o.get(v)?.doors[S]?.value||0)<.021;w.userData.stowed=z;const k=w.children.find(M=>M.userData.footprint);k&&(k.visible=!z)}}function p(x){for(const w of[1,2])x.parts[w].rotation.y=0;Aa(x.root)}function d(x){l=x;const w=new Map(l.map(v=>[v.id,v]));for(const[v,S]of o){const z=w.get(v);(!z||S.root!==t.roots.get(v)||S.item.x!==z.x||S.item.z!==z.z||S.item.angle!==z.angle)&&(p(S),o.delete(v))}s.length=0;for(const v of l){const S=t.roots.get(v.id);if(!S)continue;S.userData.stowed=!1;let z=v,k;for(;z.parent&&(k=w.get(z.parent));){if(k.kind==="Fridge"){const M=z.y-k.y;M<1.748&&s.push({root:S,owner:k.id,dock:eo(M)});break}z=k}}f()}function g(x,w,v,S=!1){const z=t.roots.get(x.id);if(!z)return;let k=o.get(x.id);const M=k?.doors[w],y=M?.target?0:1;if(!S){const C=xs(x,w,M?.value||0,y,e,l);if(C)return r(C),!1}if(!k){const C=()=>({target:0,value:0,start:v,from:0});k={item:x,root:z,parts:ea(z,Qf),doors:[null,C(),C()]},o.set(x.id,k)}const R=k.doors[w];return Object.assign(R,{target:y,from:R.value,start:v,force:S}),S||a.hinge(!!y),!0}function u(x){if(!o.size)return;let w=!1;for(const[v,S]of o){let z=!1;for(const k of[1,2]){const M=S.doors[k];if(M.value===M.target)continue;const y=x-M.start,R=i||M.force?1:ke.smoothstep(y,0,.189+.553*Math.abs(M.from-M.target)),C=ke.lerp(M.from,M.target,R);if(C!==M.value){if(!M.force&&xs(S.item,k,M.value,C,e,l)){M.start=x,M.from=M.value;continue}M.value=C,n.touch(S.parts[k]),S.parts[k].rotation.y=C*xr,n.touch(S.parts[k]),z=!0}}z&&(Aa(S.root),w=!0),S.doors.slice(1).every(k=>!k.value&&!k.target)&&o.delete(v)}w&&f()}function h(x,w){const{item:v,point:S,region:z}=x;if(v.kind!=="Fridge")return;const k=z||eo(S.y-v.y),M=!!o.get(v.id)?.doors[k]?.target;return{text:M?"关上":"打开",subject:k===2?"冷冻室":"冷藏室",help:M?"对准食物按 X 拿起　 ·　 按住 F 俯身":"",run:()=>g(v,k,w)}}function m(){for(const x of o.values())p(x);o.clear(),f()}return{arrange:d,update:u,clear:m,opened:o,request:g,intent:h,available:c}}const Kn={x:-3.102,z:-1.596},tu=.616,Qi=ke.smoothstep,el=e=>-1.643*Qi(e,.172,1),Vo=e=>-.307*Qi(e,0,.207),tl=Symbol("Cast iron hatch");function nu(e,t,n,a){const r=new Re,o=new Re;r.name="Stove hinge",r.position.set(Kn.x,.42,Kn.z),o.position.set(.588,.575,.02),t.add(r),r.add(o);const s=new Map;for(const[f,p]of[[r,"StoveHatch"],[o,"StoveLatch"]]){const d=t.getObjectByName(p);d.traverse(g=>{if(!g.isMesh)return;const u=g.material;if(!s.has(u)){const h=u.clone();h.envMap=e.environment,h.envMapIntensity=.42,a(h,!0),s.set(u,h)}g.material=s.get(u)}),f.attach(d)}r.attach(n);const i=n.material.uniforms.toStove.value,l=new Ve().makeTranslation(-.309,0,.356);function c(f){r.rotation.y=el(f),o.rotation.z=Vo(f),r.updateWorldMatrix(!0,!0),i.copy(r.matrixWorld).invert().premultiply(l)}return c(0),{pivot:r,pose:c}}function nl(e){const t=el(e),n={...Kn,angle:t};function a(o,s,i,l,c,f){const p=Ue(n,o,s);return ge(p.x,p.z,i,l,t,c,f,{id:tl})}const r=.064*Math.cos(Vo(e))-.206*Math.sin(Vo(e));return[a(.309,.003,.621,.053,.815,.552),a(.585+r*.5,.058,.065+r,.11,.964,.278)]}function ys(e,t,n,a){const r=ge(e.x,e.z,e.radius*2,e.radius*2,0,e.y,e.height,{round:!0}),o=a.filter(i=>Math.hypot(i.x-Kn.x,i.z-Kn.z)<2.861).map(Ke);for(const i of e.panels)i.id!==tl&&o.push(i);const s=Math.max(1,Math.ceil(Math.abs(n-t)*48));for(let i=0;i<=s;i++){const l=t+(n-t)*i/s;for(const c of nl(l)){if($e(r,c,.004))return"退半步，给炉门留点空间";if(o.some(f=>!f.flat&&f.y<c.y+c.h&&f.y+f.h>c.y&&$e(f,c,.006)))return"先挪开炉门前的东西"}}return""}function au({home:e,body:t,solar:n,audio:a},r){const{pose:o,pivot:s}=e.hatch,i=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;let l=0,c=0,f=0,p="",d=!0;function g(x){n.touch(s),o(x),n.touch(s),l=x,t.setPanels("stove",x?nl(x):[])}function u(x,w,v=!1){const S=+x,z=ys(t,l,S,e.layout);return z?(v||r(z),!1):(p="",d=v,c===S||(f=w,c=S,x&&!d&&a.latch(!0),i&&h(w)),!0)}function h(x){if(l===c)return;const w=i?1:Math.max(0,x-f)/tu;if(f=x,!w)return;const v=l+Math.sign(c-l)*Math.min(w,Math.abs(c-l)),S=ys(t,l,v,e.layout);if(S){!d&&p!==S&&r(S),p=S;return}p="",g(v),!l&&!d&&a.latch(!1)}function m(){c=f=0,p="",l&&g(0)}return{request:u,update:h,reset:m,reduced:i,get value(){return l},get target(){return c},get blocked(){return p}}}const Ms=new ue(-2.793,.42,-1.952);function ou(){const t=new Uint8Array(221184),n=Et(91327);for(let r=0;r<t.length;r++)t[r]=n()*256;const a=new Cl(t,48,48,48);return a.format=Pl,a.wrapS=a.wrapT=a.wrapR=ja,a.magFilter=a.minFilter=Xn,a.needsUpdate=!0,a}const ru=`
  varying vec3 world;
  void main(){
    world=(modelMatrix*vec4(position,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
  }`,yr=`
  uniform float seconds, heat;
  uniform highp sampler3D currents;
  uniform vec3 stoveCentre;
  vec2 noiseAt(vec3 p){return textureLod(currents,(p+.5)/48.,0.).rg;}
  float n3(vec3 p){return noiseAt(p).x;}
`,su=yr+`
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
  }`,iu=yr+At+`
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
  }`,lu=`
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
`;function Ho(e,t,n,a){Se(e,t,n,r=>{r.fragmentShader=yr+lu+a.header+`
`+r.fragmentShader.replace("#include <opaque_fragment>",`
      vec3 emberPoint=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
      ${a.paint}
      #include <opaque_fragment>`)})}function cu(e,t,n){const a={seconds:{value:2.17},heat:{value:0},stoveCentre:{value:Ms},currents:{value:ou()}};function r(l,c,f,p){const d=t.getObjectByName(l).clone();return d.position.add(Ms),d.castShadow=d.receiveShadow=!1,d.material=new He({name:l,transparent:!0,depthWrite:!1,blending:f,uniforms:{...a,roomProbe:{value:n}},vertexShader:ru,fragmentShader:c}),d.renderOrder=p,e.add(d),d}const o=r("Combustion",su,$s,-3);Object.assign(o.material,{blendSrc:To,blendDst:To,blendSrcAlpha:zl,blendDstAlpha:Zs});const s=r("StoveGlass",iu,Bl,-2);s.material.side=jt,s.material.forceSinglePass=!0,s.material.uniforms.toStove={value:new Ve};function i(l){l.name==="Clinker"&&Ho(l,"clinker",a,{header:"",paint:`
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
    `}),l.name==="Fireclay"&&Ho(l,"brick",a,{header:"",paint:`
      vec3 p=emberPoint-stoveCentre;
      float soot=1.-smoothstep(.553,.911,p.y);
      float fluctuation=n3(p*7.37-vec3(0.,1.102*seconds,0.));
      outgoingLight*=.48+.36*soot;
      outgoingLight+=vec3(.273,.042,.008)*soot*(.117+fluctuation)*(.336+.249*heat);
    `})}return{flame:o,lining:i,glass:s}}function fu(e,t,n){const a=new Re,r=e.clone(),o={...t.material.uniforms,elapsed:{value:-1},variation:{value:n}};r.updateMatrixWorld(!0),r.traverse(i=>{if(!i.isMesh)return;i.castShadow=!1;const l=i.material=i.material.clone(),c=l.name==="BirchBark",f=l.name==="Cleft";Se(l,"fireRadius",{},p=>{const d="getPointLightInfo( pointLight, geometryPosition, directLight );",g=Oa.lights_fragment_begin.replace(d,d+`
        {
          vec3 delta=pointLight.position-geometryPosition;
          float d2=dot(delta,delta);
          directLight.color*=min(1.,max(.01,d2)/.1521);
        }
      `);p.fragmentShader=p.fragmentShader.replace("#include <lights_fragment_begin>",g)}),Ho(l,"birch"+l.name,o,{header:"uniform float elapsed, variation; uniform mat4 grainFrame;",paint:`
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
        `:f?`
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
      `})}),o.grainFrame={value:new Ve},a.add(r);function s(i){o.elapsed.value=i,a.updateWorldMatrix(!0,!1),o.grainFrame.value.copy(a.matrixWorld).invert()}return{holder:a,place:s}}function Mo(e,t){const{origin:n,direction:a}=e,r=(t-n.y)/a.y;return{x:n.x+a.x*r,y:t,z:n.z+a.z*r}}function uu(e,t,n){if(t.ceiling){const a=Mo(e,2.4);return Va(a.x,a.z)||{...a,angle:0,invalid:"请对准屋内的天花板"}}if(t.window){const a=Mo(e,2.61),r=Ot.find(o=>{const s=a.x-o.x,i=a.z-o.z,l=Math.abs(Math.sin(o.angle))>.5;return Math.abs(l?s:i)<.37&&Math.abs(l?i:s)<o.w*.5+.12});return r?Zn(r):{...a,angle:0,invalid:"请把帘杆放在浅色窗框上"}}if(t.wall){const a=n?.y??Ee(1.99-t.h*.5,.546,2.918-t.h),r=Mo(e,a+t.h*.5);let o=.441,s;for(const i of br){const l=i.side?r.z:r.x;if(l<i.from||l>i.to)continue;const c=((i.side?r.x:r.z)-i.axis)*(i.side?Math.sin(i.angle):Math.cos(i.angle));c<-.111||c>o||(s=Ki(i,Math.round(l*100)*.01,a,t.d),o=c)}return s||{...r,angle:0,invalid:"请靠着内墙摆放 · 在屋内可调高度"}}}function ks(e,t){return t.kind==="Parcel"&&["JulTree","OutdoorTree"].includes(e.kind)?{...e,w:.521,d:.521}:e}function al(e,t){return e.kind==="Curtain"||t.kind==="Curtain"?e.kind===t.kind&&Tt(e)===Tt(t):!!e.flat!=!!t.flat||e.y+.006>=t.y+t.h||e.y+e.h-.006<=t.y?!1:$e(ks(e,t),ks(t,e),.006)}function ol({layout:e,christmas:t}){const n=e.filter(o=>se[o.kind].category===2);if(!n.length)return e;const a=new Set;if(t){const o=e.filter(s=>se[s.kind].category!==2).map(s=>({box:Ke(s),parent:s.parent}));for(const s of n.reverse()){const i=Ke(s);o.some(l=>s.parent!==l.box.id&&s.id!==l.parent&&al(i,l.box))?a.add(s.id):o.push({box:i,parent:s.parent})}}else for(const o of n)a.add(o.id);if(!a.size)return e;const r=new Map(e.map(o=>[o.id,o]));return e.filter(o=>{for(let s=o;s;s=s.parent&&r.get(s.parent))if(a.has(s.id))return!1;return!0})}const qa=e=>pr(e)?e.kind==="Table"?.0021:.0034:0;function Ko(e,t=0){const n=ol(e);if(!t&&!n.some(pr))return n;const a=new Map(n.map(r=>[r.id,r]));return n.map(r=>{let o=r,s=null;for(;o.parent&&a.has(o.parent);)s=o,o=a.get(o.parent);if(s&&qa(o)){const l=qa(o)+(Wt(o.x,o.z)?0:(se[o.kind].snow||0)*t);return{...r,y:r.y+l,lift:l}}if(!t||Wt(o.x,o.z))return r;let i=0;return(!se[o.kind].solid||o.kind==="Sled")&&(i=Ye(o.x,o.z,t)-Ye(o.x,o.z)),s&&s.hook==null&&se[o.kind].snow&&(i=se[o.kind].snow*t),i?{...r,y:r.y+i,lift:i}:r})}function Ss(e,t){const n=new Set([t]),a=new Map;for(const r of e)a.has(r.parent)||a.set(r.parent,[]),a.get(r.parent).push(r.id);for(const r of n)for(const o of a.get(r)||[])n.add(o);return n}function rl(e,t=0){const n=[...xi,...yi],a=new Map(e.map(r=>[r.id,r]));for(const r of e)for(const[o,s,i,l=0,c=0,f=!1,p=1/0]of se[r.kind].tops||[]){const d=Ue(r,l,c),g=qa(r)+(Wt(r.x,r.z)?0:(se[r.kind].snow||0)*t),u=(r.lift||0)+g,h=r.y+o+g,m=Math.min(p,Hi(r,a)-h);n.push(ge(d.x,d.z,s,i,r.angle,h,.02,{round:f,parent:r.id,kind:r.kind,level:o,lift:u,room:m,shelf:!!se[r.kind].shelf}))}return n}function sl(e,t){const n=it(t,e.x,e.z);return t.round?Math.hypot(n.x,n.z)<t.w/2:Math.abs(n.x)<t.w/2&&Math.abs(n.z)<t.d/2}function du(e,t,n,a=0,r=null,o=!1,s=null){const{origin:i,direction:l}=e;let c=5.35,f=null;function p(u){return{x:i.x+l.x*u,y:i.y+l.y*u,z:i.z+l.z*u}}if(n)for(const u of rl(t,a)){if(s&&!s(u))continue;const h=zf(e,r,u,c);if(h){f=h.point,c=h.distance;continue}if(Math.abs(l.y)<.002)continue;const m=(u.y-i.y)/l.y;if(m<.193||m>c||l.y>0&&!u.shelf&&!se[u.kind]?.wall)continue;const x=p(m);if(sl(x,u)){if(u.round&&u.w<.68&&(x.x=u.x,u.round&&(x.z=u.z)),u.kind==="Vanity"||u.kind==="SinkUnit"){const w=it(u,x.x,x.z);let v=w.x,S=w.z;u.w<.15&&(v=0),u.d<.118&&(S=0),u.w<.25&&r?.w>.123&&(v=0),Object.assign(x,Ue(u,v,S))}u.sill&&(u.angle?x.x=u.x:x.z=u.z),(u.shelf&&(Number.isFinite(u.room)||u.level>1.58)||se[u.kind]?.wall)&&Object.assign(x,Ue(u,it(u,x.x,x.z).x,0)),f={...x,y:u.y,surface:u},c=m}}if(l.y<-.021){let u=.193;for(let h=.205;h<c+.042;h+=.043){const m=p(h);if(m.y>Ye(m.x,m.z,a)){u=h;continue}let x=h;for(let w=0;w<8;w++){const v=(u+x)*.5,S=p(v);S.y<Ye(S.x,S.z,a)?x=v:u=v}if(x<c){const w=p(x);f={...w,y:Ye(w.x,w.z,a),surface:null}}break}}const d=!o&&Sf(e,t,r,c);if(d)return d;if(f)return f;const g=p(3.32);return{...g,y:Ye(g.x,g.z,a),surface:null,invalid:"请指向近处的平面"}}function ta(e,t){if(!fc(e,t))return!1;if(Qe(e.x,e.z)&&Qe(t.x,t.z)){if(Gn(e.x,e.z)!==Gn(t.x,t.z)){const a=(4.29-e.x)/(t.x-e.x);if(Math.abs(e.z+(t.z-e.z)*a-.467)>.872)return!1}if(e.z<-.62!=t.z<-.62){const a=(-.62-e.z)/(t.z-e.z),r=e.x+(t.x-e.x)*a;if(r>=4.29&&((e.slider??0)<.84||Math.abs(r-5.836)>.488))return!1}return!0}if(!Qe(e.x,e.z)&&!Qe(t.x,t.z))return!0;if(e.door!==void 0&&e.door<.78)return!1;const n=(3.18-e.z)/(t.z-e.z);return n>0&&n<1&&Math.abs(e.x+(t.x-e.x)*n)<.51}function pu(e,t,n,a,r=!1,o=0){const s=se[e],i=n.surface,l={id:t,kind:e,x:n.x,y:n.y,z:n.z,angle:a,parent:i?.parent||null};if((s.window||s.wall)&&(l.angle=n.angle),i?.hook!=null?(l.hook=i.hook,l.angle=i.angle):!r&&n.snap&&(l.angle=i.angle),!i&&!s.wall&&o&&s.solid&&e!=="Sled"&&(l.y=Ye(n.x,n.z)),!r&&i&&s.drape&&i.kind===s.drape){const c=it(i,n.x,n.z);e==="Throw"&&i.level===.52&&Object.assign(l,Ue(i,Ee(c.x,-.529,.529),-.147),{angle:i.angle,draped:!0}),e==="Blanket"&&Object.assign(l,Ue(i,0,Ee(c.z,-.391,.391)),{angle:i.angle,draped:!0})}return l}function zs(e,t,n,a,r=!1){const o=se[e.kind],s=Ke(e);if(t.invalid)return t.invalid;if(r&&!Qe(s.x,s.z))return"按 Q 回到第一人称布置院子";if(!Ao(s)||!r&&!ta(a,s))return"请靠近要摆放的位置";if(o.window){const c=Tt(s);return c?n.some(f=>f.kind==="Curtain"&&f.id!==e.id&&Tt(f)===c)?"这扇窗已有窗帘 · 按 F 改造":"":"请对准窗框"}if(Jn(s.x,s.z)&&s.y+s.h>Lt+3.119)return"物件会碰到粮仓的木梁";if(!o.ceiling&&Qe(s.x,s.z)&&s.y+s.h>(Gn(s.x,s.z)?2.943:3.05))return"这里不够高";const i=t.surface;if(o.ceiling){const c=gi(e,o);if(c)return c}else if(o.wall){const c=Yi(e,o);if(c)return c}else if(e.hook!=null){if(!t.carried&&!Vi(e,n.find(c=>c.id===e.parent)))return"请对准一个挂钩"}else if(i){if(!t.carried&&(!o.small||!Pc(s,i,o.key==="Blanket"?.07:.016)))return"超出了支撑面";if(s.h>i.room+.002)return"这层架子不够高";if(i.kind==="TeaTable"&&i.level<.3&&s.h>.212)return"这一层不够高"}else{const c=o.solid&&o.key!=="Sled"?0:a.winter;for(const f of[-s.w/2,s.w/2])for(const p of[-s.d/2,s.d/2]){const d=Ue(e,f,p);if(!Ao(d)||Math.abs(Ye(d.x,d.z,c)-e.y)>.108)return"地面不够平整";if(zn(e.x,e.z)!==zn(d.x,d.z)&&!Qe(e.x,e.z))return"请避开台阶边缘"}}if(!o.wall&&!o.window&&s.y<1.291&&s.y+s.h>1.235){let c=o.foot&&o.round?{...s,w:o.foot,d:o.foot}:s;if(e.kind==="SinkUnit"&&(c={...s,...Ue(s,0,-.208),w:.262,d:.079}),e.kind==="Range"&&(c={...s,...Ue(s,0,-.02),w:.54,d:.512}),Sc.some(f=>$e(c,f,.003)))return"碰到窗台了"}if(!o.flat&&!o.wall&&!o.ceiling&&Mi(s))return"给门口留一条路";if(o.solid&&$e(s,ge(a.x,a.z,a.radius*2,a.radius*2,0,a.y,a.height,{round:!0}),.035))return"离自己太近了";for(const c of a.statics)if(!(i?.sill&&wi.includes(c))&&!(s.y+.002>=c.y+c.h||s.y+s.h<c.y)&&$e(s,c,.012))return"和建筑或树木重叠了";for(const c of a.panels||[])if(!(e.id===c.id||e.parent===c.id||t.carried)&&s.y+s.h>c.y&&s.y<c.y+c.h&&$e(s,c,.004))return"请给打开的门留出位置";const l=new Set;for(let c=e.parent;c&&!l.has(c);c=n.find(f=>f.id===c)?.parent)l.add(c);for(const c of n)if(!(c.id===e.id||l.has(c.id))&&al(s,Ke(c)))return"碰到了"+Je(c);return""}function Cs(e,t){const n=e[0],a=t.angle-n.angle;return e.map(r=>{if(r.id===n.id)return t;const{x:o,z:s}=Ue({x:t.x,z:t.z,angle:a},r.x-n.x,r.z-n.z);return{...r,x:o,z:s,y:t.y+(r.y-n.y),angle:r.angle+a}})}const hu=()=>globalThis.crypto?.randomUUID?.()||"m"+Date.now().toString(36)+Math.random().toString(36).slice(2,9);function mu({scene:e,home:t,body:n,camera:a,state:r,notify:o,apply:s,ui:i,changed:l,studio:c,preview:f,previewRoom:p,plan:d,turn:g}){const u=new ai;u.far=5.35;const h=new st,m=[],x=[];let w,v="Chair",S=0,z=!1,k=!1,M=null,y=null,R=0,C=!1,T=null,j=null;const L=()=>d.active&&!d.placing&&!C&&!M,_=()=>{d.ray(u.ray);const ne=u.ray;T&&(ne.origin.x+=T.x,ne.origin.z+=T.z)};let B=null,D=null,b="",P=null,q=null;const I=new Set,E=new Set,U=new Map;function Y(){return Object.values(se).filter(ne=>ne.category===R)}function Z(){if(y){e.remove(y);for(const ne of U.keys())ne.dispose();y=null,U.clear(),q=null}}function J(){return{kind:v,style:w}}function V(ne=vt(M?.[0]||J())){Z(),y=new Re,y.userData.visual=ne;const fe=M?.[0];for(const ve of M||[J()]){if(M&&!E.has(ve.id))continue;const xe=t.instance(ve,ve===fe||!fe?ne:vt(ve),!0);if(fe){const _e=Ue({x:0,z:0,angle:-fe.angle},ve.x-fe.x,ve.z-fe.z);xe.position.set(_e.x,ve.y-fe.y+(ve===fe?0:qa(fe)),_e.z),xe.rotation.y=ve.angle-fe.angle}y.add(xe)}y.traverse(ve=>{if(!ve.isMesh)return;const xe=ve.material;xe.transparent=!0,xe.depthWrite=!1,xe.opacity=.55,xe.side=ni,U.set(xe,{diffuse:xe.color.clone(),emissive:xe.emissive.clone()}),ve.material=xe,ve.castShadow=ve.receiveShadow=!1,ve.renderOrder=50}),e.add(y)}function O(ne){C=ne,i.brush(ne),d.active&&d.tool(ne||!!M),y&&ne&&(y.visible=!1)}function $(){c.editing&&c.finish(!1),O(!1);for(const ne of t.roots.values())ne.visible=!0;M&&l(),M=null,I.clear(),E.clear(),T=null,j&&({current:v,chosenStyle:w,angle:S,manual:z,category:R}=j,j=null),d.active&&d.tool(),Z()}function de(ne,fe=!0,ve,xe=0){const _e=se[ne];M||!_e||_e.category===2&&!r.christmas||($(),w=Ha({kind:ne,style:ve}).style,v=ne,R=_e.category,S=xe,z=!1,d.active&&d.tool(!0,_e.ceiling),k&&V(),fe&&re())}function re(){i.inventory(Y(),v,R,M!==null,w),i.history(m.length,x.length)}function X(){if(M||!Q())return;if(!P){o("指向想再摆一件的物品");return}const{kind:ne,style:fe,angle:ve}=P;de(ne,!0,fe,ve),o("选好了同款 · "+Je({kind:ne,style:fe})),Q()}function N(ne){if(!M){if(ne===2&&!r.christmas){o("开启圣诞后，可以摆放节日物件");return}Object.values(se).some(fe=>fe.category===ne)&&(R=ne,de(Y()[0].key))}}function ae(ne){if(M){o("先放下手里的物件，或按 B 取消");return}const fe=Y();de(fe[(fe.findIndex(ve=>ve.key===v)+ne+fe.length)%fe.length].key)}function Q(){if(!k&&!j||!y||c.editing)return;a.updateMatrixWorld(),u.setFromCamera(h,a),d.active&&_();const ne=Ko(r,n.winter).filter(De=>!I.has(De.id)),fe=M?[]:u.intersectObjects(d.active?t.items.children.filter(d.shown):t.items.children,!0);P=null;for(const De of fe){if(De.object.userData.fx||!De.object.isMesh||De.object.material.name==="CaseGlass")continue;let Ie=De.object;for(;Ie&&!Ie.userData.id;)Ie=Ie.parent;if(Ie?.visible&&!Ie.userData.stowed&&!I.has(Ie.userData.id)&&(d.active||ta(n,De.point))&&(P=r.layout.find(Mt=>Mt.id===Ie.userData.id),P))break}if(L()||C)return y.visible=!1,i.aim("",P?Je(P):null,!!_t[P?.kind],C,L()),{pointed:P?.id};B=d.active&&uu(u.ray,se[v],M?.[0])||(se[v].ceiling?mc(u.ray):se[v].window?di(u.ray):se[v].wall?Cf(u.ray,se[v]):du(u.ray,ne,se[v].small,n.winter,se[v],z,n.accessible)),D=pu(v,M?.[0].id||"pending",B,S,z,n.winter);const xe=M?M[0].style:w;xe&&(D.style=xe),M?.[0].drawn!==void 0&&(D.drawn=M[0].drawn);const _e=vt(D);y.userData.visual!==_e&&V(_e),b=zs(D,B,ne,n,d.active);const nt=j&&a.position.distanceToSquared(D)>2.87**2;if(nt&&(b="请靠近要放的位置"),M?.length>1&&!b){const De=Cs(M,D),Ie=rl(De);for(const Mt of De.slice(1)){if(!E.has(Mt.id))continue;const Rt=Ie.find(en=>en.parent===Mt.parent&&Math.abs(en.y-Mt.y)<.007&&sl(Mt,en));if(b=zs(Mt,{surface:Rt,carried:!0},ne,n,d.active),b)break}}if(y.position.set(D.x,D.y,D.z),y.rotation.y=D.angle,se[v].window&&(y.scale.x=(Tt(D)?.w||1.39)/1.39),y.visible=!C&&!B.invalid&&!nt&&(!!j||i.overWorld()),q!==!!b){for(const[De,Ie]of U)b?(De.color.setHex(11746865),De.emissive.setRGB(.54,.028,.012)):(De.color.copy(Ie.diffuse),De.emissive.copy(Ie.emissive).multiplyScalar(.21).addScalar(.075));q=!!b}return j||i.aim(b,P&&!M?Je(P):null,!M&&!!_t[P?.kind],C),{candidate:D,problem:b,pointed:P?.id,preview:y.visible}}function le(ne,fe){h.set(ne/innerWidth*2-1,1-fe/innerHeight*2)}const Pe=()=>({layout:r.layout,rooms:r.rooms});function he(ne,fe=r.rooms,ve=!0){x.length=0,m.push(Pe()),m.length>18&&m.shift(),r.layout=ne,r.rooms=fe,$(),s(ve),k&&(V(),re())}function F(ne=n,fe=()=>{}){if(!(!k||c.editing)){if(M)return o("先放下手里的物件，或按 E 放回原位");O(!1),Z(),c.decorate(kf(ne),p,ve=>{p(null),he(r.layout,ve),fe(),o("已保存搭配 · ⌘ Z 撤销")},()=>{p(null),k&&V(),fe()})}}function H(ne=!1){if(!k||M||c.editing)return;if(!ne){O(!C),Q();return}if(Q(),!P||!_t[P.kind]){P&&o("这件物品保留原有的样子"),O(!0);return}O(!1);const fe=P,ve=Hi(fe,new Map(r.layout.map(nt=>[nt.id,nt])));Z();const xe=d.active,_e=()=>xe?g.close():f(null);c.open(fe,!xe&&h.x>0?"left":"right",xe?nt=>g.show(nt):f,nt=>{_e(),he(r.layout.map(De=>De.id===nt.id?nt:De)),o("已保存改造 · ⌘ Z 撤销")},()=>{_e(),k&&V()},nt=>fe.y+Ke({...fe,style:{form:nt}}).h<=ve+.002),xe&&g.open(fe,!0)}function K(){if(C){H(!0);return}if(L())return te(!0);if(!Q())return;if(b)return o(b),!1;if(!M&&r.layout.length>=Go)return o("物品太多了，请先收起一些"),!1;const ne={...D,y:se[v].ceiling||se[v].window||se[v].wall?D.y:B.surface?D.y-(B.surface.lift||0):Ye(D.x,D.z)},fe=M?Cs(M,ne):[{...ne,id:hu()}];return he([...r.layout.filter(ve=>!I.has(ve.id)),...fe]),o("已放好 · "+Je(ne)),!0}function te(ne=!1){if(Q()){if(M){$(),V(),re(),o("物件已回到原位");return}if(!P){ne||o("请指向已经摆好的物件");return}if(O(!1),d.active){const fe=se[P.kind];if(d.tool(!0,fe.ceiling),ne&&!fe.small&&!fe.window&&!fe.wall&&!fe.ceiling){const{origin:ve,direction:xe}=u.ray,_e=(P.y-ve.y)/xe.y;T={x:P.x-ve.x-_e*xe.x,z:P.z-ve.z-_e*xe.z}}}return ze(ne)}}function me(ne){return k||M||!se[ne.kind]?.small||!t.roots.get(ne.id)?.visible?!1:(j={current:v,chosenStyle:w,angle:S,manual:z,category:R},h.set(0,0),P=ne,ze(!0))}function ze(ne){const fe=Ss(r.layout,P.id),ve=[P,...r.layout.filter(xe=>fe.has(xe.id)&&xe.id!==P.id)];for(const xe of fe){I.add(xe);const _e=t.roots.get(xe);_e?.visible&&(E.add(xe),_e.visible=!1)}return M=ve,l(),w=P.style,v=P.kind,R=se[v].category,S=P.angle,z=!1,V(),j||re(),ne||o("已拿起"+Je(P)+(E.size>1?"和上面的物件":"")),!0}function Me(){if(!Q())return;const ne=M?.[0]||P;if(!ne){o("请指向想收起的物件");return}const fe=Ss(r.layout,ne.id);he(r.layout.filter(ve=>!fe.has(ve.id))),o("已收起"+Je(ne)+" · ⌘ Z 撤销")}function ye(ne=!1){const fe=ne?x:m,ve=ne?m:x;if(!fe.length)return o(ne?"没有可重做的步骤":"没有可撤销的步骤");$(),ve.push(Pe()),Object.assign(r,fe.pop()),s(),k&&(V(),re()),o(ne?"已重做":"已撤销上一步")}function Be(ne){$(),k=ne,ne&&(!r.christmas&&R===2&&(v="Chair",R=0,w=void 0),h.set(0,0),V(),re())}function Ze(ne){if(!y?.visible)return ne();const fe=y;fe.visible=!1;try{return ne()}finally{fe.visible=!0}}function tt(ne){y&&(y.visible=!L()&&!C&&!ne&&(!!j||i.overWorld())&&!B?.invalid)}function Oe(ne){M||he(r.layout.map(fe=>fe.id===ne.id?ne:fe),r.rooms,ne.kind!=="Curtain")}return{grab:me,withoutPreview:Ze,changeItem:Oe,get held(){return j?M?.[0]:null},repeat:X,paint:H,renovate:F,get hand(){return L()},get picking(){return C},conceal:tt,choose:de,tab:N,step:ae,take:te,put:K,remove:Me,undo:ye,enable:Be,aim:Q,pointer:le,cancel:$,clearHistory:()=>{m.length=0,x.length=0,w=void 0,i.history(0,0)},rotate:(ne=!1)=>{if(!(L()&&!te())){if(se[v].wall)return o("挂件会自动贴合墙面");if(se[v].window)return o("帘杆自动贴合窗框");z=!0,S=((D?.angle??S)+Math.PI/(ne?2:12))%(Math.PI*2),Q()}},get current(){return v},get category(){return R},get carrying(){return!!M}}}const Ps=4,gu=new ot(new ue(-3.176,.58,-2.227),new ue(-2.414,1.518,-1.486)),vu=Ht(dt).invert(),bu=new ot(new ue(-1.22,.29,-.45),new ue(1.22,1.414,.557)),Yo=[2,4,1,3],wu=Yo.map(()=>[0,0,0]),Dt=ke.smoothstep,Xo=[{x:-.014,z:.212,yaw:.082,roll:.149,tilt:.027,r:1},{x:.021,z:.083,yaw:-.163,roll:.381,tilt:-.046,r:.953},{x:.008,z:.151,yaw:.226,roll:-.209,tilt:-.018,r:1.06},{x:-.027,z:.164,yaw:-.423,roll:.537,tilt:.078,r:.911}];function xu(e,t,n){const a=Xo[e.slot];e.amount=1-.99*Dt(t,8,94),e.y=.469+.043*e.amount;for(const r of n){if(r===e)break;const o=Xo[r.slot],s=Math.max(0,Math.abs(a.z-o.z)-.152*Math.abs(a.yaw-o.yaw)),i=e.amount+r.amount,l=s/(.053*i);if(l>=1)continue;const c=.042*i*Math.sqrt(1-l*l),f=Math.max(e.y,r.y+c);e.y+=(f-e.y)*Dt(r.amount,.01,.137)*(1-Dt(l,.86,1))}}function yu({home:e,scene:t,body:n,audio:a,renderer:r,smoke:o,camera:s,jul:i,solar:l},c){const f=new ue,p=new Ll,d=[],g=[];let u=null;const h=au({home:e,body:n,solar:l,audio:a},c);let m=!1,x=1/0,w=0;const v=J=>fu(e.templates.get("Billet"),e.flame,J),S=new Re,z=e.flame.material.uniforms.stoveCentre.value;S.position.copy(z),S.visible=!1,t.add(S);const k=Yo.map((J,V)=>{const O=v(.57+V*.913);return S.add(O.holder),O}),M=v(.22),y=M.holder;y.position.set(.023,.484,-.008).add(z),y.rotation.set(.607,.089,.041,"YXZ"),y.scale.set(.861,.643,.603),t.add(y),M.place(62);const R=v(1.258),C=R.holder;C.visible=!1,t.add(C);const T=new Pt().setFromEuler(new $o(.438,.388,-.396,"YXZ"));function j(J){C.visible=J&&!!u,C.visible&&L()}function L(){const V=.405*Math.tan(s.fov*Math.PI/360),O=n.bob*Math.cos(n.step);C.position.set(V*s.aspect*.741-.012+.008*O,-.777*V+.0045*O,-.405),C.position.applyQuaternion(s.quaternion).add(s.position),C.quaternion.copy(s.quaternion).multiply(T),C.scale.setScalar(V*4.06),R.place(-1)}function _(J,V){return u?.id===J&&u.slot===V||d.some(O=>O.id===J&&O.slot===V)}function B(J){return Yo.find(V=>!_(J,V))}function D(J,V){const O=e.roots.get(J.id);if(!O||O.name!=="Woodpile")return;const $=ea(O,wu),de=$[J.slot];de.visible!==V&&(de.visible=V,r.shadowMap.needsUpdate=!0);let re=0;for(let X=1;X<=4;X++)$[X].visible||(re|=1<<X-1);i.settlePile(J.id,re)}function b(J){if(u)return;const V=J?B(J):null;if(J&&!V){c("柴架空了，屋外的柴棚里还有");return}u={id:J,slot:V},J&&D(u,!1),a.wood(!1)}function P(){m&&(m=!1,x=0),u&&(u.id&&D(u,!0),u=null)}function q(J,V=!1){if(!(m||!u)){if(g.length>=Ps){c("炉膛已经满了，等木柴烧一会儿吧");return}if(n.z<-1.133||n.x<-3.126){c("站到炉门前，从把手一侧添柴");return}h.request(!0,J,V)&&(m={silent:V},x=1/0)}}function I(J){if(!m||h.value<1)return;const{silent:V}=m;if(m=!1,n.z<-1.165||n.x<-3.126||s.position.distanceTo(z)>3.28){c("木柴还在手里，靠近炉门再试"),x=J;return}L();const O=h.reduced?null:{position:C.position.clone().sub(z),orientation:C.quaternion.clone(),size:C.scale.clone(),middle:new ue(.032,.667,.669)},$=J+(O?.567:0);E($,V,O),x=$+(O?.177:0)}function E(J,V=!1,O=null){if(!u)return;if(g.length>=Ps){c("炉膛已经满了，等木柴烧一会儿吧");return}u.id&&d.push({...u,until:J+94});const $=k.findIndex((de,re)=>!g.some(X=>X.slot===re));g.push({slot:$,start:J,y:0,amount:1,flight:O,sounded:V}),u=null}function U(J){h.update(J),I(J),J>=x&&(x=1/0,h.request(!1,J));for(let O=d.length-1;O>=0;O--){const $=d[O];$.until<=J?(D($,!0),d.splice(O,1)):D($,!1)}for(u?.id&&D(u,!1);g.length&&J-g[0].start>=94;)g.shift();let V=0;S.visible=!!g.length;for(const O of k)O.holder.visible=!1;for(const O of g){const $=J-O.start;!O.sounded&&$>=.233&&(a.wood(!0),c("添了一块桦木"),O.sounded=!0),V+=Dt($,0,.805)*(1-Dt($,5.72,94));const de=k[O.slot],re=de.holder;re.visible=!0,xu(O,$,g);const{x:X,z:N,yaw:ae,roll:Q,tilt:le,r:Pe}=Xo[O.slot],he=(1-Dt($,.012,.323))*Math.min(1,(.797-O.y)/.073),F=$>.323&&$<.556?.008*Math.sin(($-.323)*Math.PI/.233):0;re.position.set(X,O.y+.073*he+F,N+he*.012),re.rotation.set(Q-.212*he,ae+.036*he,le+.102*he,"YXZ");const H=O.amount;re.scale.set(Pe*(1-.54*Dt($,61,94)),H,H);const K=O.flight;if(K&&$<0){const te=1-Dt($,-.567,-.293),me=1-Dt($,-.311,0);re.position.lerp(K.middle,me).lerp(K.position,te),re.quaternion.slerp(K.orientation,te),re.scale.lerp(K.size,te)}else K&&(O.flight=null);de.place($)}w=1.32*(1-Math.exp(-V*1.139)),e.heat.value=w,o.material.uniforms.fireHeat.value=w}function Y(J,V,O){const $=re=>re<J.far&&re<(V?.distance??1/0)&&ta(n,f);let de=J.ray.intersectBox(gu,f)&&$(f.distanceTo(J.ray.origin));if(!de&&h.value&&J.ray.origin.distanceToSquared(z)<14.45){const re=J.intersectObject(e.hatch.pivot,!0)[0];re&&(f.copy(re.point),de=$(re.distance))}if(m)return{text:"开炉门",subject:"铸铁炉",help:(h.blocked||"准备添柴")+"　 ·　 E 放回",disabled:!0};if(u)return de?{text:"添柴",subject:"铸铁炉",run:()=>q(O),help:"E 把木柴放回去"}:{text:"手中",subject:"桦木柴",help:"对准屋内的柴炉　 ·　 E 放回",disabled:!0};if(de)return Number.isFinite(x)?{text:"添柴中",subject:"铸铁炉",disabled:!0}:{text:h.target?"合上炉门":"打开炉门",subject:"铸铁炉",run:()=>h.request(!h.target,O),help:h.blocked||(w>.52?"炉火正旺":"对准柴架按 X 取柴")};if(V?.item.kind==="Woodpile"){const re=V.item.id;return B(re)?{text:"取柴",subject:"桦木柴架",run:()=>b(re)}:{text:"取柴",subject:"柴架已空",disabled:!0,help:"屋外的柴棚里还有"}}if(p.copy(J.ray).applyMatrix4(vu),p.origin.z>.521&&p.intersectBox(bu,f)){const re=f.distanceTo(p.origin);if(J.ray.at(re,f),$(re))return{text:"取柴",subject:"柴棚",run:()=>b(null)}}return null}function Z(){P(),x=1/0,h.reset();for(const J of d)D(J,!0);d.length=g.length=0,U(0)}return{door:h,stoke:q,intent:Y,cancel:P,clear:Z,showHand:j,update:U,take:b,feed:E,fuel:S,get holding(){return!!u},get heat(){return w}}}const Mr=e=>e==="CafeCurtain",kr=e=>e.drawn??Mr(e.style?.form);function il(e,t,n=0){e.traverse(a=>{const r=a.morphTargetInfluences;r?.length&&(r[0]=t),r?.length>1&&(r[1]=n)})}const ko=new Map;function Mu(e,t){e.traverse(a=>{if(!a.isMesh||!a.castShadow||!a.morphTargetInfluences?.length)return;const r=a.morphTargetInfluences.length+":"+!!a.material.map;ko.has(r)||ko.set(r,new Tl({depthPacking:Rl})),a.customDepthMaterial=ko.get(r)});const n=kr(t);il(e,+(n!==Mr(t.style?.form)))}function ku(e,t,n){const a=di(e.ray);if(a.invalid)return;const r=e.ray.origin,o=e.ray.direction,s=Math.sin(a.angle),i=Math.cos(a.angle);if(!(((a.x-r.x)*s+(a.z-r.z)*i)/(o.x*s+o.z*i)>e.far||!ta(n,a)))return t.find(c=>c.kind==="Curtain"&&Math.hypot(c.x-a.x,c.z-a.z)<.01)}function Bs(e,t,n){const a=kr(e),r=e.style?.form==="Roman",o=r?"罗马帘":{CafeCurtain:"半帘",LooseLinen:"对开帘"}[e.style?.form]||"束带窗帘";return{text:r?a?"升起":"降下":a?"拉开":"拉上",subject:o,run:()=>{t.changeItem({...e,drawn:!a}),n.cloth(r)}}}function Su(e,t){const n=Math.cos(e.angle),a=Math.sin(e.angle);let r=0,o=0;for(const s of t){if(s===e||Math.abs(s.y-e.y)>.019||s.kind==="Curtain")continue;const i=s.x-e.x,l=s.z-e.z,c=Math.abs(i*n-l*a),f=i*a+l*n;if(c>.769||Math.abs(f)>.226)continue;const p=Ke(s),d=Math.abs(Math.cos(p.angle-e.angle)),g=Math.abs(Math.sin(p.angle-e.angle)),u=p.round?p.w/2:(p.w*g+p.d*d)/2,h=(p.round?p.w:p.w*d+p.d*g)/2,m=ke.clamp((f+u-.041)/.239,0,1);r=Math.max(r,m),c+h>.243&&(o=Math.max(o,m))}return{wide:r,edges:o}}function zu(){const e=new WeakMap,t=new ue(1,1,1),n=[],a=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function r(s,i){n.length=0;for(const l of s){if(l.kind!=="Curtain")continue;const c=i.get(l.id),f=c.userData.visual,p=l.x<4.32?"x":l.z<-.62?"z":"y",d=+kr(l);let g=e.get(c);g||(g={root:c,from:d,to:d,value:d,stamp:d,visual:f,area:p,start:0},e.set(c,g)),g.area=p,Object.assign(g,Su(l,s)),g.to!==d&&(g.from=g.value,g.to=d,g.start=null),n.push(g)}}function o(s,i,l=!1,c=0,f){t.set(1,1,1);for(const p of n){p.start===null&&(p.start=s);const d=p.visual==="Roman",g=Mr(p.visual),u=Math.max(.23,Math.abs(p.from-p.to)*(d?1.117:g?.667:.936)),h=a||l?1:ke.smoothstep(s-p.start,0,u),m=ke.lerp(p.from,p.to,h),x=g?0:Math.max(p.edges,p.wide*ke.smoothstep(m,0,.35),c*.461*(d?m:1));if(m!==p.value||x!==p.lift){const w=m!==p.value;p.value=m,p.lift=x,il(p.root,g?1-m:m,x),w&&(h===1||Math.abs(m-p.stamp)>.087)&&(p.stamp=m,f?.(p.root.children[0]))}if(p.root.visible){const w=(g?.39:1)*(1-.927*i)*m;t[p.area]-=w*{x:.063,y:.155,z:.279}[p.area]}}}return{dimmers:t,arrange:r,advance:o,panels:n}}const ll={Chair:{eye:.778,z:.043,pitch:-.247},Wing:{eye:.731,z:.096,pitch:-.119},Sofa:{eye:.716,z:.128,pitch:-.157,space:.394},Stool:{eye:.789,z:0,pitch:-.17},Bench:{eye:.77,z:.029,pitch:-.041,space:.342},WindowSeat:{eye:.762,z:.024,pitch:-.092,space:.357},Deckchair:{eye:.678,z:-.19,pitch:.047}},Ls=e=>Object.hasOwn(ll,e),Cu=e=>Math.atan2(Math.sin(e),Math.cos(e)),qn=(e,t,n)=>e+(t-e)*n,ha=e=>e*e*(3-2*e);function Ts(e,t,n,a){const r=ll[n.kind],o=se[n.kind];if(!r||e.rest)return null;const s=Ke(n),i=r.space?it(s,a.x,a.z).x<0?-r.space:r.space:0,l=Ue(n,i,r.z),c=o.tops?.[0]?.[0]??.337,f=n.y+c;if(Math.hypot(e.x-l.x,e.z-l.z)>2.14||Math.abs(e.y-n.y)>.393)return null;const d=t.find(x=>{if(x.id===n.id||x.parent!==n.id||["Throw","Pillow","Blanket"].includes(x.kind))return!1;const w=Ke(x),v=it(s,w.x,w.z);return Math.abs(i-v.x)<.243+w.w*.5&&Math.abs(v.z-r.z)<.26+w.d*.5&&w.y<f+.62});if(d)return{problem:"先拿开"+Je(d)};const g=n.kind==="Stool"?e.yaw:n.angle+Math.PI,u=n.kind==="Stool"?1/0:1.776,h=f+r.eye,m=n.kind==="Bench"?.063:n.kind==="Deckchair"?.048:0;return{...l,seatY:h,snow:m,facing:g,limit:u,pitch:r.pitch,id:n.id,kind:n.kind,base:f}}function Pu(e,t,n=!1){if(!t||t.problem||e.rest)return!1;const a={x:e.x,z:e.z,yaw:e.yaw,pitch:e.pitch,eye:e.visualY+xa};e.duck=0,e.velX=e.velZ=e.speed=e.bob=0;const r=a.yaw+Cu(t.facing-a.yaw);let o=r,s=t.pitch,i=!1,l=0,c=n?1:0;function f(){const h=ha(c),m=ha(Math.min(1,c*1.176)),x=ha(Ee((c-.247)/.753,0,1)),w=Ye(a.x,a.z,e.winter);e.x=qn(a.x,t.x,m),e.z=qn(a.z,t.z,m),e.y=Ye(e.x,e.z,e.winter),e.visualY=qn(i?w+xa:a.eye,t.seatY+e.winter*t.snow,x)-xa,e.yaw=qn(a.yaw,o,h),e.pitch=qn(a.pitch,s,h)-.087*Math.sin(c*Math.PI)}function p(){e.x=a.x,e.z=a.z,e.yaw=a.yaw,e.pitch=a.pitch,e.rest=null,e.move(0,0),e.visualY=e.y}function d(h=!1){i||(a.yaw=e.yaw,a.pitch=Ee(e.pitch,-.391,.43),o=e.yaw,s=e.pitch,i=!0),(h||n)&&p()}function g(h,m){o=Ee(o-h*.00224,r-t.limit,r+t.limit),s=Ee(s-m*.00216,-1.253,1.009),i&&(a.yaw=o,a.pitch=s),f()}function u(h,m){if(m&&d(),!!e.rest){if(c=Ee(c+(i?-h/.471:h/.683),0,1),i&&c===0)return p();f(),!i&&c===1&&(l+=h)}}return e.rest={seat:t,rise:d,update:u,look:g,get age(){return l},get moving(){return i||c<1},get blend(){return ha(c)}},f(),!0}const Bu=2.47,Rs=new st(0,0),mt=(e,t,n,a="")=>({text:e,subject:t,run:n,help:a});function Fs(e,t){const{body:n,home:a,state:r}=e,o=[];for(const s of r.layout){const i=a.roots.get(s.id);if(!i?.visible||!i.children[0].visible)continue;const l=se[s.kind],c=s.x-n.x,f=s.z-n.z;if(c*c+f*f>(t.far+.5*(l.w+l.d)+.31)**2)continue;const p=i.children[0];p.updateWorldMatrix(!0,!0),t.intersectObject(p,!0,o)}for(const s of o){if(!s.object.isMesh||s.object.userData.fx)continue;let i=s.object;for(;i&&i.visible&&!i.userData.id;)i=i.parent;if(!i?.visible||!i.userData.id)continue;if(!ta(n,s.point))return null;const l=r.layout.find(f=>f.id===i.userData.id),c=s.object.userData.part??Math.round(s.object.geometry.attributes._part?.getX(s.face.a)||0);return{item:l,root:i,part:s.object,point:s.point,distance:s.distance,region:c}}return null}function Lu(e,t){const{camera:n,editor:a,body:r}=e,o=new ai;o.near=.042,o.far=Bu;const s=C=>document.getElementById(C),i=s("action"),l=s("reticle"),c=s("cueKey"),f=s("verb"),p=s("subject"),d=s("actionHelp"),g=new Ve,u=s("heldThumb");let h=null,m=-1/0,x=null,w="";function v(C){x=C;const T=C?a.held:null;T!==h&&(e.editorUI.photos.release(i),u.hidden=!T,T&&(u.src=Bt("thumbs/"+(T.style?.form||T.kind)+".webp"),e.editorUI.photos.bind(u,T)),h=T);const j=C?[C.text,C.subject,C.help,C.disabled,C.shortcut].join("|"):"";j!==w&&(w=j,i.hidden=!C,l.classList.toggle("near",!!C&&!C.disabled),l.classList.toggle("busy",!!C?.disabled),C&&(c.textContent=C.shortcut||"X",f.textContent=C.text,p.textContent=C.subject,d.textContent=C.help||"",i.classList.toggle("blocked",!!C.disabled)))}function S(){v(null),m=-1/0}function z(C){Pu(r,C,matchMedia("(prefers-reduced-motion: reduce)").matches)}function k(C){o.setFromCamera(Rs,n);const T=Fs(e,o),j=e.hearth.intent(o,T,C);if(j)return j;if(!T){const b=ku(o,e.state.layout,r);return b?Bs(b,a,e.audio):null}const{item:L}=T,_=e.cupboards.intent(T,C);if(_)return _;const B=e.water.intent(T);if(B)return B;if(L.kind==="Mirror")return mt("打开衣橱","",e.openCloset,"捏脸 · 试穿　　按住 Z 拉近");if(L.kind==="Curtain")return Bs(L,a,e.audio);const D=Je(L);if(L.kind==="Cat")return{...mt("摸摸",D,()=>e.pets.pat(T,C),"E 抱起"),carry:()=>{a.grab(L)&&e.audio.purr()}};if(!r.rest&&Ls(L.kind)){const b=Ts(r,e.state.layout,L,T.point);return b?b.problem?{...mt("坐下",D,null,b.problem),disabled:!0}:mt("坐下",D,()=>z(b)):null}if(ur(L.kind)){const b=!L.style?.dark,P=se[L.kind].small,q=Li(L.kind),I=mt(q?b?"吹熄":"点燃":b?"熄灯":"开灯",D,()=>{const E={...L.style};b?E.dark=!0:delete E.dark,a.changeItem(Ri(L,E)),e.audio.light(q,b),q&&e.home.wicks.switchAt(L,b,C)},P?"E 拿起":"");return P&&(I.carry=()=>a.grab(L)),I}if(se[L.kind].small){const b=mt("拿起",D,()=>a.grab(L));if(L.parent&&e.home.roots.get(L.parent)?.name==="Fridge"&&!r.rest&&(b.help="按住 F 俯身查看"),!r.rest&&L.parent&&["Throw","Pillow","Blanket"].includes(L.kind)){const P=e.state.layout.find(q=>q.id===L.parent);if(P&&Ls(P.kind)){const q=Ts(r,e.state.layout,P,T.point);q&&!q.problem&&(b.help="空格 坐下",b.alternate=()=>z(q))}}return b}return null}function M(C,T=!1){n.updateMatrixWorld();const j=a.held;if(r.rest?.moving)return v(null);if(!T&&C>=m&&C-m<(j?.016:.035)||!T&&!j&&C>=m&&C-m<.21&&g.equals(n.matrixWorld))return;if(m=C,g.copy(n.matrixWorld),j){if(vr(j.kind)&&(o.setFromCamera(Rs,n),Fs(e,o)?.item.kind==="Mirror"))return a.conceal(!0),e.sitter.current?v({...mt("合影",Je(j),null,"按住 Z 拉近　 E 放回原位"),shortcut:"P"}):v({...mt("手中",Je(j),null,"正在准备镜中人　 E 放回原位"),disabled:!0});const _=a.aim();if(!_)return S();const B=Je(j),D="R 旋转　 E 放回原位";if(_.problem){const b=_.preview?_.problem:"对准近处的平面";return v({...mt("手中",B,null,b+"　 ·　 "+D),disabled:!0})}return v(mt("放下",B,()=>a.put(),D))}const L=k(C);if(r.rest){if(L)L.help=[L.help,"空格起身"].filter(Boolean).join("　 ·　 ");else if(T==="press"||r.rest.age<3.3)return v(mt("起身","",()=>r.rest.rise(),"空格或移动键也可以起身"))}v(L)}function y(C){M(C,"press"),x&&(x.disabled||x.shortcut||(x.run(),m=-1/0,M(C,!0)))}function R(C,T,j){if(C==="Space"){if(r.rest)return r.rest.rise(),S(),!0;if(M(j,!0),x?.alternate)return x.alternate(),S(),!0}if(C==="KeyX")return y(j),!0;if(C==="KeyE"&&!a.held){if(e.hearth.holding)e.hearth.cancel(),t("木柴放回去了");else if(M(j,!0),x?.extra)x.extra();else if(x?.carry)x.carry();else return!1;return M(j,!0),!0}if(a.held){if(C==="KeyR")a.rotate(T);else if(C==="KeyE")a.cancel(),t("已放回原处");else return!1;return m=-1/0,M(j,!0),!0}return!1}return{reset:S,update:M,key:R,get current(){return x},get location(){return Jn(r.x,r.z)?"粮仓":""}}}const ma=40,Ds=2.814,As=.42,So={house:[1.65,0,12.52,6.89],living:[-2.06,.23,4.82,5.58],sleep:[2.051,-1.412,4.48,3.51],dining:[2.11,1.287,4.32,3.92],kitchen:[5.985,1.06,3.462,3.82],bath:[5.985,-1.72,3.493,2.495]};function Tu(){const e={centre:{value:new st},span:{value:new st}},t=new at(new It(2,2),new He({uniforms:e,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v; void main(){v=vec2(position.x,-position.y); gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`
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
      }`}));return t.renderOrder=-100,t.frustumCulled=!1,t}async function Ru({scene:e,camera:t,renderer:n,home:a,day:r,pivot:o},s){const i=await pt("cutaway"),l=Tu();await qt(i),i.traverse(b=>{b.isMesh&&(b.castShadow=!1)}),e.add(i,l),i.visible=l.visible=!1;const c=new Set([i,l,a.items,a.fixed,o,s,a.points]),f=[],p={x:1.65,z:0},d=A("you"),g=l.material.uniforms;let u=!1,h=!1,m=!1,x="house",w=1,v=0,S=0,z="house";function k(){const b=innerHeight,P=innerWidth,q=P<960?118:84,I=b<681?192:218;return S=Math.max(126,b-q-I),v=q+S*.5,Math.min((P-52)/So.house[2],S/So.house[3])}function M(){const b=innerHeight/w;t.near=ma-Ds,t.far=ma+.37,t.fov=2*Math.atan(b/(2*(ma-As)))*180/Math.PI,t.position.set(p.x,ma,p.z+(innerHeight*.5-v)/w),t.rotation.set(-Math.PI/2,0,0,"YXZ"),t.updateProjectionMatrix(),t.updateMatrixWorld(),g.centre.value.set(t.position.x,t.position.z),g.span.value.set(b*t.aspect*.5,b*.5);for(const P of document.querySelectorAll("[data-stop]"))P.setAttribute("aria-pressed",P.dataset.stop===z)}function y(b){const[P,q,I,E]=So[b];k(),p.x=P,p.z=q,w=Math.min((innerWidth-52)/I,S/E),z=x=b,M()}function R(b,P){p.x=Ee(p.x-b/w,-4.06,7.405),p.z=Ee(p.z-P/w,-2.947,2.947),z=null,M()}function C(b,P=innerWidth/2,q=v){const I=w,E=k();w=Ee(I*b,E*.87,Math.max(5*E,S/1.23)),R((P-innerWidth*.5)*(1-w/I),(q-v)*(1-w/I))}function T(b,P=!1){if(u!==b){if(u=b,n.shadowMap.needsUpdate=!0,A("overlook").setAttribute("aria-pressed",b),A("overlook").querySelector("span").textContent=b?"回到原位":"俯视布置",!b){d.hidden=!0,delete document.body.dataset.plan,t.near=.045,t.far=580,t.fov=63,t.updateProjectionMatrix();return}document.body.dataset.plan="open",P?M():(j(!1),y("house"))}}function j(b){h=b,A("showLamps").setAttribute("aria-pressed",h)}function L(b=!1,P=!1){m=b,P&&j(!0),A("hand").setAttribute("aria-pressed",!b),u&&(document.body.dataset.plan=b?"place":"move")}function _(b){const{x:P,z:q}=b.position;return!b.userData.stowed&&Qe(P,q)&&(h||b.name!=="Pendant")}const B=new ue;function D(b,P){const q=e.fog.density,I=r.hemi.intensity,E=r.sun.intensity,U=a.points.count;function Y(Z){Z.visible&&(f.push(Z),Z.visible=!1)}try{d.hidden=!Qe(P.x,P.z),d.hidden||(B.set(P.x,As,P.z).project(t),d.style.left=(1+B.x)*innerWidth*.5+"px",d.style.top=(1-B.y)*innerHeight*.5+"px",d.style.transform="translate(-50%,-50%) rotate("+-P.yaw+"rad)"),a.silver.silverGain.value=0,a.points.count=a.points.userData.interior,a.section.value=!0,e.fog.density=0,r.hemi.intensity=.945,r.sun.intensity=.536;for(const Z of e.children)!Z.isLight&&!c.has(Z)&&!Z.userData.visual&&Y(Z);for(const Z of a.roots.values()){if(!_(Z)){Y(Z);continue}Z.children[0].traverse(J=>{(J===Z.children[0]||J.isMesh)&&(J.visible=!0),J.isMesh&&Bn(J,!1)})}i.visible=l.visible=!0,n.toneMappingExposure=.856,b.render()}finally{i.visible=l.visible=!1;for(const Z of f)Z.visible=!0;f.length=0,a.points.count=U,a.section.value=!1,e.fog.density=q,r.hemi.intensity=I,r.sun.intensity=E}}for(const b of document.querySelectorAll("[data-stop]"))b.onclick=()=>y(b.dataset.stop);return A("showLamps").onclick=()=>j(!h),A("further").onclick=()=>C(1/1.25),A("nearer").onclick=()=>C(1.25),{pan:R,zoom:C,toggle:T,tool:L,focus:y,render:D,shown:_,mid:p,resize(){u&&y(z||x)},ray(b){b.recast((Ds-b.origin.y)/b.direction.y)},get active(){return u},get placing(){return m}}}const an=28,Fu=new Set(["JET","SPRAY","POND","Flint","BottleGreen","CaseGlass"]);function Du(e,t,n,a){const r=new xt(1,1,{type:t.texture.type,depthTexture:new oi(1,1,ri),minFilter:Rr,magFilter:Rr,samples:n});r.texture.name="Reflected architecture";const o=new at(new It(2,2),new He({uniforms:{colorMap:{value:r.texture},zMap:{value:r.depthTexture}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
      uniform highp sampler2D colorMap,zMap;
      void main(){
        ivec2 p=ivec2(gl_FragCoord.xy);
        gl_FragColor=texelFetch(colorMap,p,0);
        gl_FragDepth=texelFetch(zMap,p,0).r;
      }`,depthFunc:Fl}));o.layers.set(an),o.frustumCulled=!1,o.renderOrder=-500,o.visible=!1,e.add(o);const s=[];let i=-1/0,l=null;e.traverse(p=>{p.isLight&&p.layers.enable(an)});function c(p,d,g,u){a.traverse(h=>u?h.layers.enable(an):h.layers.disable(an)),i=-1/0,r.setSize(t.width,t.height);try{e.traverseVisible(h=>{(u&&h===a||h.isSprite&&h.material.blending===Ia||h.isMesh&&h.material.transparent&&Fu.has(h.material.name))&&(h.visible=!1,h.layers.enable(an),s.push(h))}),p.setRenderTarget(r),p.render(e,d),i=g}finally{for(const h of s)h.visible=!0;s.length=0}}function f(p,d,g){l!==g&&(l=g,l.root.traverse(h=>h.layers.enable(an)));const u=d.layers.mask;d.layers.set(an),o.visible=!0;try{p.setRenderTarget(t),p.render(e,d)}finally{d.layers.mask=u,o.visible=!1}}return{capture:c,draw:f,get active(){return Number.isFinite(i)},invalidate(){i=-1/0},fresh(p,d,g){return i<=p&&p-i<(g?.096:d?.043:.062)}}}function Au(e,t,n,a){const r=e.getAttribute("position"),o=new ue,s=new Float32Array(3*r.count);for(let u=0;u<r.count;u++)o.fromBufferAttribute(r,u).applyMatrix4(t).toArray(s,3*u);const i=e.index.array,l=new Map,c=[];let f=null;for(let u=0;u<i.length;u+=3){const h=i[u]*3,m=(Math.floor(s[h]/n)*256+Math.floor(s[h+2]/n))*128+Math.floor(s[h+1]/n);let x=l.get(m);x||(x={box:new ot,keep:!1},l.set(m,x)),x!==f&&(c.push({cell:x,start:u}),f=x);for(let w=u;w<u+3;w++)x.box.expandByPoint(o.fromArray(s,3*i[w]))}const p=new Cn;for(const[u,h]of Object.entries(e.attributes))p.setAttribute(u,h);const d=new yn(new i.constructor(i.length),1);p.setIndex(d.setUsage(On)),e.boundingSphere||e.computeBoundingSphere(),p.boundingSphere=e.boundingSphere;const g=Array.from(l.values());for(const u of g)u.box.expandByScalar(a);return p.setDrawRange(0,0),function(h){let m=!1;for(const x of g){const w=h(x.box);w!==x.keep&&(x.keep=w,m=!0)}if(m){let x=0,w=-1;for(let v=0;v<=c.length;v++){const S=c[v];if(S?.cell.keep)w<0&&(w=S.start);else if(w>=0){const z=S?.start??i.length;if(z-w>27)d.array.set(i.subarray(w,z),x),x+=z-w;else for(let k=w;k<z;k++)d.array[x++]=i[k];w=-1}}p.setDrawRange(0,x),x>0&&(d.clearUpdateRanges(),d.addUpdateRange(0,x),d.needsUpdate=!0)}return p}}function _u({house:e,land:t,jul:n,home:a}){const r=[],o=new WeakMap,s=[];function i(p,d,g){p.updateWorldMatrix(!0,!0),p.traverse(u=>{if(!(!u.isMesh||u.isInstancedMesh||!(u.geometry.index?.count>=540))){r.push(u);for(const h of Ql(u.geometry))o.set(h,Au(h,u.matrixWorld,d,g))}})}i(e.getObjectByName("House"),1.03,.228),i(t.field,1.646,.154),i(n.drifts,1.652,.179),i(n.snow.getObjectByName("HouseSnow"),1.157,.195);const l=r.length;i(a.fixed.getObjectByName("Interior"),.732,.038);function c(p,d=!1){for(let g=0;g<(d?r.length:l);g++){const u=r[g];if(!u.visible)continue;const h=u.geometry,m=o.get(h)(p);m.drawRange.count===0?u.visible=!1:u.geometry=m,s.push({o:u,source:h})}}function f(){for(const{o:p,source:d}of s)p.geometry=d,p.visible=!0;s.length=0}return{slice:c,release:f}}function qu(e){const t=e.angle===void 0,n=t||Math.abs(Math.sin(e.angle))<.5?"z":"x",a=n==="x"?"z":"x",r=Math.sign(e[n]),o=e[n]+.218*r,s=e[a]-e.w*.5-.089,i=e[a]+e.w*.5+.089,l=t?.36:1.184,c=2.717,f=new ot(new ue,new ue);return f.min[n]=o-.071,f.max[n]=o+.071,f.min[a]=s,f.max[a]=i,f.min.y=l,f.max.y=c,{box:f,n,u:a,sign:r,axis:o,lo:s,hi:i,sill:l,cap:c}}function Wu(e,t,n){const{min:a,max:r}=n,{n:o,u:s,sign:i}=t,l=i*(t.axis-e[o]),c=i*((i>0?r:a)[o]-e[o]);if(c<l-.094||l<0)return!1;const f=Math.max(l-.094,i*((i>0?a:r)[o]-e[o])),p=t.lo-e[s],d=t.hi-e[s],g=t.sill-e.y,u=t.cap-e.y;return(r[s]-e[s])*l>=p*(p<0?c:f)&&(a[s]-e[s])*l<=d*(d<0?f:c)&&(r.y-e.y)*l>=g*(g<0?c:f)&&(a.y-e.y)*l<=u*(u<0?f:c)}const ju=e=>e.y>.5&&e.y<2.94&&(Math.abs(e.x)<4.014&&Math.abs(e.z)<2.911||e.x>4.521&&e.x<7.369&&Math.abs(e.z)<2.552||e.x>3.98&&e.x<4.64&&e.z>-.461&&e.z<1.367),cl=()=>[...Ot,{x:0,z:2.962,w:1.202}].map(qu);function Iu({house:e,land:t,yard:n,jul:a,home:r,body:o}){const s=_u({house:e,land:t,jul:a,home:r}),i=cl(),l=[],c=[],f=[],p=[],d=new Ea,g=new Ve,u=new Ve,h=new ue;function m(y){if(!y.isInstancedMesh||!y.visible||y.userData.drifting||y.name==="Near sprigs"||/^(Votive|Advent)_/.test(y.name))return;y.computeBoundingSphere();const R=y.name.startsWith("Tuft")&&y.count<=750;if(y.count>750&&!y.userData.flowers){f.push({o:y,box:new ot().setFromObject(y).expandByScalar(.168)});return}const C=y.instanceMatrix.array.slice(),T=y.instanceColor?.array.slice();y.instanceMatrix.setUsage(On),y.instanceColor?.setUsage(On),y.geometry.boundingBox||y.geometry.computeBoundingBox();const j=[],L=R?new Map:null,_=new ot;for(let B=0;B<y.count;B++){if(y.getMatrixAt(B,u),u.premultiply(y.matrixWorld),_.copy(y.geometry.boundingBox).applyMatrix4(u).expandByScalar(.193),!R){j.push(_.clone());continue}const D=u.elements,b=Math.floor(D[12]/1.5)+256*Math.floor(D[14]/1.5);L.has(b)||L.set(b,{box:new ot,keep:!0});const P=L.get(b);P.box.union(_),j.push(P)}c.push({o:y,positions:C,colors:T,bounds:j,tiles:L&&[...L.values()],ids:Int32Array.from(j,(B,D)=>D)})}for(const y of[n.root,t.grass,t.roofs,a.group,a.snow])y.updateWorldMatrix(!0,!0),y.traverse(m);let x=!1;function w(y){if(!d.intersectsBox(y))return!1;if(!x)return!S||!Wi(h,y,o);for(let R=0;R<l.length;R++)if(Wu(h,l[R],y))return!0;return!1}const v=y=>{for(let R=y.parent;R&&!R.isScene;R=R.parent)if(!R.visible)return!1;return!0};let S=!1;function z(y,R=!1,C=!1,T=null){S=!1;const j=T||w,L=M.enabled&&C;if(!R&&!T&&(h.copy(y.position),y.updateMatrixWorld(),d.setFromProjectionMatrix(g.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse)),x=L||ju(h),S=M.enabled&&!x&&!C,S&&of(r.roots,h,o,p),l.length=0,x))for(const B of i)d.intersectsBox(B.box)&&l.push(B);!R&&M.enabled&&s.slice(j,S);for(const{o:B,box:D}of f)v(B)&&(B.visible=R||j(D));const _=y?Math.min(4,1.33/Math.tan(y.fov*Math.PI/360))**2:0;for(const{o:B,positions:D,colors:b,bounds:P,ids:q,tiles:I}of c){if(!v(B))continue;let E=0,U=!1;const Y=B.userData.flowers;if(I&&!R){let Z=!1,J=!1;for(const V of I){const O=j(V.box);V.keep!==O&&(Z=!0),V.keep=O,O&&(J=!0)}if(!Z)continue;if(!J){B.visible=!1,B.count=0;continue}}else if(I)for(const Z of I)Z.keep=!0;for(let Z=0;Z<P.length;Z++)if(!(!R&&!(I?P[Z].keep:j(P[Z])))&&!(Y&&Y.detail!==Y.anchors[Z].distanceToSquared(h)<_)){if(q[E]!==Z){q[E]=Z;const J=B.instanceMatrix.array;for(let V=0;V<16;V++)J[E*16+V]=D[Z*16+V];if(b){const V=B.instanceColor.array;for(let O=0;O<3;O++)V[E*3+O]=b[Z*3+O]}U=!0}E++}U&&(B.instanceMatrix.needsUpdate=!0,b&&(B.instanceColor.needsUpdate=!0)),B.count=E,B.visible=E>0}}function k(){s.release();for(const y of p)y.visible=!0;p.length=0}const M={update:z,showAll:()=>z(null,!0),release:k,enabled:!0};return M}const _s=.253,qs=.347,Ws=new ue,Wn=new ue;function Eu(){return{silverMap:{value:null},silverEye:{value:new Ve},silverCentre:{value:new ue},silverGain:{value:0}}}function Ou(e,t,n,a){const r=Ws.subVectors(t,n).dot(a);if(r<=.036)return!1;e.position.copy(t).addScaledVector(a,-2*r),e.up.set(0,1,0),e.lookAt(Ws.copy(e.position).add(a)),e.updateMatrixWorld(),Wn.copy(n).applyMatrix4(e.matrixWorldInverse);const o=r+.032,s=o/r;return e.near=o,e.far=580,e.projectionMatrix.makePerspective((Wn.x-_s)*s,(Wn.x+_s)*s,(Wn.y+qs)*s,(Wn.y-qs)*s,o,e.far),e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),!0}function Nu({rain:e,scene:t,camera:n,renderer:a,state:r,house:o,land:s,home:i,yard:l,sitter:c,slider:f},p,d,g){const{silverMap:u,silverEye:h,silverCentre:m,silverGain:x}=i.silver,w=cl(),v=new Mn,S=new Ea,z=new Ve,k=new er(new ue,.407),M=new ue,y=new ue,R=new ue,C={position:new ue},T=new ue(1/0,0,0),j=a.extensions.has("EXT_color_buffer_half_float")||a.extensions.has("EXT_color_buffer_float"),L=new xt(1,1,{type:j?tr:nr});L.texture.name="Reflected interior",L.texture.generateMipmaps=!0,L.texture.minFilter=Qo;const _=Yl(a,L.texture.type),B=Du(t,L,_,f),D=[s.field,l.geometry,l.root,s.grass,s.roofs,p.drifts,p.snow.getObjectByName("BarnSnow"),p.snow.getObjectByName("ShedSnow"),p.snow.getObjectByName("HouseSnow"),o.getObjectByName("House"),p.flakes,e.drops],b=[],P=new Pt;let q=-1/0,I="",E=null,U=0;const Y={draws:0,reused:0,triangles:0,current:null,person:!1};function Z(J,V=!1){const O=r.quality==="high",$=r.quality==="low",de=O?4.18:$?2.42:2.93,re=n.position;if(x.value=0,Y.current=null,Y.person=!1,!Qe(re.x,re.z))return;n.updateMatrixWorld(),S.setFromProjectionMatrix(z.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse));let X=de,N=null;for(const te of i.roots.values()){if(te.name!=="Mirror"||!te.visible||!te.children[0].visible)continue;k.center.set(0,.391,.007).applyMatrix4(te.matrixWorld);const me=re.distanceTo(k.center);me<3.76&&c.approach(),S.intersectsSphere(k)&&(me>X||(M.set(0,0,1).transformDirection(te.matrixWorld),!(R.subVectors(re,k.center).dot(M)<.084)&&(y.copy(M),m.value.copy(k.center),N=te,X=me)))}if(!N)return;const ae=m.value,Q=d.slider>0&&d.slider<1,le=!$&&X<1.77&&n.fov<37,Pe=[le,N.userData.id,ae.x,ae.y,ae.z,y.x,y.z,r.quality,r.time,r.season,d.winter,r.christmas,Q||d.slider,d.door,i.revision,c.revision].join("/"),he=V&&!$&&!!c.current&&Pe===I&&re.distanceToSquared(T)<1e-10,F=he&&X>2.67&&d.slider!==U,H=d.slider!==U&&(!F||J-q>.029||!d.slider||d.slider===1);if(!he&&B.active||H||Pe!==I||J<q||J-q>(O?.057:$?.168:.093)||T.distanceToSquared(re)>1e-7||P.angleTo(n.quaternion)>.0021){if(!Ou(v,re,ae,y))return;L.samples=$?0:_,le?L.setSize(O?864:570,O?1180:778):L.setSize(O?642:$?241:387,O?876:$?329:528),h.value.multiplyMatrices(v.projectionMatrix,v.matrixWorldInverse),S.setFromProjectionMatrix(h.value);const te=w.some(ye=>S.intersectsBox(ye.box)),me=a.getRenderTarget(),ze=a.shadowMap.needsUpdate,Me=a.info.render.triangles;try{if(a.shadowMap.needsUpdate=!1,u.value=null,!he||!B.fresh(J,O,F)){if(!te)for(const ye of D)ye?.visible&&(b.push(ye),ye.visible=!1);te&&g.update(v,!1,!0),C.position.copy(ae).addScaledVector(y,.051),_a(i.roots,C,d,!1),he?B.capture(a,v,J,Q):B.invalidate()}else Y.reused++;c.reflect(J),he?B.draw(a,v,c.current):(a.setRenderTarget(L),a.render(t,v)),Y.draws++,Y.triangles=a.info.render.triangles-Me}finally{g.release(),c.hide();for(const ye of b)ye.visible=!0;b.length=0,a.setRenderTarget(me),a.shadowMap.needsUpdate=ze,_a(i.roots,n,d)}E=N,T.copy(re),P.copy(n.quaternion),I=Pe,U=d.slider,q=J}E===N&&(Y.current=N.userData.id,Y.person=!!c.current,u.value=L.texture,x.value=1-ke.smoothstep(X,de-.68,de))}return{update:Z,stats:Y}}function Gu({renderer:e,scene:t,home:n}){const o=new Map,s=new Map,i=new xt(190,150,{samples:2}),l=new Uint8Array(28500*4),c=document.createElement("canvas");c.width=190,c.height=150;const f=c.getContext("2d"),p=f.createImageData(190,150),d=new Pn,g=new Dl(-1,1,1,-1,.01,26),u=new cn(16771795,1.96),h=new cn(15002366,1.3);u.position.set(-3,6.41,5.81),h.position.set(2.51,4.31,-5.9),d.add(u,h,new Na(16774372,14664615,.65));const m=new Te,x=Uint8ClampedArray.from({length:256},(B,D)=>255*Al.workingToColorSpace(m.setRGB(D/255,0,0),Wa).r),w=new ue,v=new ue,S=new Ve,z=new ot,k=new WeakMap;function M(B,D){z.setFromObject(B,!0),z.getCenter(v),g.position.set(4.6,3.5,8.84),["Rug","Mat","Blanket","Throw"].includes(D)&&g.position.set(3.58,8.2,5.52),g.position.add(v),g.lookAt(v),g.updateMatrixWorld(),z.makeEmpty(),B.traverse(E=>{if(!E.isMesh)return;S.multiplyMatrices(g.matrixWorldInverse,E.matrixWorld);const U=E.geometry.attributes.position;for(let Y=0;Y<U.count;Y++)z.expandByPoint(w.fromBufferAttribute(U,Y).applyMatrix4(S))});const b=z.getSize(w),P=z.getCenter(v),q=Math.max(b.x*150/190,b.y)*.566,I=q*190/150;Object.assign(g,{left:P.x-I,right:P.x+I,top:P.y+q,bottom:P.y-q}),g.updateProjectionMatrix()}async function y(B){const D=n.instance(B,vt(B),!0);D.position.x=34,d.add(D),d.environment=t.environment,D.traverse(q=>{if(!q.isMesh)return;const I=q.material;I.envMapIntensity=.69,I.envMap=t.environment}),M(D,B.kind);const b=e.getClearAlpha(),P=e.shadowMap.enabled;e.getClearColor(m),e.shadowMap.enabled=!1,e.setRenderTarget(i),e.setClearColor(0,0);try{e.render(d,g)}finally{e.setRenderTarget(null),e.shadowMap.enabled=P,e.setClearColor(m,b),d.remove(D),D.traverse(q=>{q.isMesh&&q.material.dispose()})}await e.readRenderTargetPixelsAsync(i,0,0,190,150,l);for(let q=0;q<150;q++)for(let I=0;I<190;I++){const E=4*(q*190+I),U=4*((149-q)*190+I),Y=l[E+3];for(let Z=0;Z<3;Z++)p.data[U+Z]=Y?x[Math.min(255,Math.round(255*l[E+Z]/Y))]:0;p.data[U+3]=Y}return f.putImageData(p,0,0),c.toDataURL("image/webp",.92)}let R=!1;function C(){if(!R){for(const[B,{it:D,key:b}]of s)if(s.delete(B),!(!B.isConnected||!B.offsetWidth||k.get(B)!==b)){if(o.has(b)){B.src=o.get(b);continue}R=!0,y(D).then(P=>{o.size>=84&&o.delete(o.keys().next().value),o.set(b,P),k.get(B)===b&&(B.src=P)}).catch(()=>{}).finally(()=>{R=!1,requestAnimationFrame(C)});break}}}const T=new IntersectionObserver(B=>{for(const{target:D,isIntersecting:b}of B){if(!b)continue;const P=j.get(D);P&&(T.unobserve(D),s.set(D,P))}requestAnimationFrame(C)}),j=new WeakMap;function L(B,D){T.unobserve(B),s.delete(B);const b=Ra(D);if(k.set(B,b),!(!D.style?.dark&&!Object.values(D.style||{}).some(Array.isArray))){if(o.has(b)){B.src=o.get(b);return}j.set(B,{it:D,key:b}),T.observe(B)}}function _(B){for(const D of B.querySelectorAll("img"))T.unobserve(D),s.delete(D),k.delete(D),j.delete(D)}return{bind:L,release:_}}function Uu({state:e,photos:t,studio:n,editor:a,turn:r,pressed:o,save:s,worldPointer:i}){const l=A("library"),c=A("query"),f=A("pieces"),p=A("pages");let d="all",g=0,u=null,h=!1;const m=T=>se[T.kind].category===2&&!e.christmas,x=T=>T.style?.form||T.kind;function w(T=!0){l.hidden=!0,delete document.body.dataset.library,T&&A("browse").focus({preventScroll:!0}),o.clear()}function v(T){w(!1),r.active&&r.close(),a.choose(T.kind,!0,T.style),i(innerWidth/2,innerHeight/2,!1),We("准备摆放 · "+Je(T))}function S(T,j){m(T)||(g=p.scrollTop,u=j,w(!1),n.open(T,"right",L=>r.show(L),v,()=>{r.close(),h||R(!0)},()=>!0,!0),r.open(T))}function z(T,j){const L=Fa(e.favorites,j)>=0;T.setAttribute("aria-pressed",String(L)),T.setAttribute("aria-label",(L?"取消收藏":"收藏")+Je(j)),T.title=L?"从收藏移除":"收藏这款"}function k(T,j){const L=Je(T),_=x(T),B=document.createElement("div");B.className="tile",B.setAttribute("role","listitem");const D=document.createElement("button");D.dataset.browse=_,D.className="previewItem",D.title="试搭 · "+L,D.setAttribute("aria-label",D.title),D.onclick=()=>S(T,j);const b=new Image;b.src=Bt("thumbs/"+_+".webp"),b.draggable=!1,b.alt="";const P=document.createElement("span");P.textContent=L,D.append(b,P),t.bind(b,T);const q=Object.values(T.style||{}).filter(Array.isArray).map(U=>U[1]);if(q.length){const U=document.createElement("span");U.className="chips";for(const Y of new Set(q)){const Z=document.createElement("i");Z.style.backgroundColor=Y,U.append(Z)}D.append(U)}const I=document.createElement("button");I.className="heart",I.innerHTML=wt("heart"),z(I,T),I.onclick=()=>{const U=Fa(e.favorites,T);if(U!==-1)e.favorites.splice(U,1);else if(e.favorites.length<hr)e.favorites.unshift(Ha(T));else return We("收藏已满，先移除一款再试");s(),z(I,T),d==="stars"&&y(!1),M()};const E=document.createElement("button");if(E.className="quick",E.title="直接摆放 · "+L,E.dataset.quick=_,E.setAttribute("aria-label",E.title),E.innerHTML=wt("plus"),E.onclick=()=>v(T),m(T)){B.classList.add("locked"),D.disabled=E.disabled=!0,E.hidden=I.hidden=!0,D.title="按 C 开启圣诞后可用";const U=document.createElement("span");U.className="seasonLock",U.innerHTML=wt("fir")+"圣诞限定",B.append(U)}return B.append(D,I,E),B}function M(){A("families").querySelector("[data-family=stars] small").textContent=e.favorites.length||""}function y(T=!0){const j=d==="stars"?e.favorites:d==="here"?Fi(ol(e)):Vc,L=Hc(j,d,c.value);for(const D of A("families").children)D.setAttribute("aria-pressed",String(D.dataset.family===d));A("familyTitle").textContent=Wo.find(D=>D.key===d).label,A("matches").textContent=L.length+" 款",A("bookSeason").textContent=L.some(m)?"关掉图册，按 C 开启圣诞款式":"";const _=p.scrollTop;t.release(f),f.replaceChildren(...L.map(k));const B=A("empty");if(B.hidden=L.length>0,!L.length){const D=d==="stars"&&!e.favorites.length;B.querySelector("strong").textContent=D?"还没有收藏":"没找到匹配的款式",B.querySelector("span").textContent=D?"试搭时点一下心形，款式和配色会一起留下。":"可以换个关键词，或从全部款式里找找。"}p.scrollTop=T?0:_,M()}for(const T of Wo){const j=document.createElement("button");j.dataset.family=T.key,j.innerHTML=wt(T.icon)+T.label+"<small></small>",j.onclick=()=>{d=T.key,c.value="",y()},A("families").append(j)}function R(T=!1){a.carrying||n.editing||(a.picking&&a.paint(),o.clear(),i(innerWidth*.5,innerHeight*.5,!1),a.conceal(!0),document.body.dataset.library="open",l.hidden=!1,T||(c.value=""),y(),T?(p.scrollTop=g,f.children[u]?.firstElementChild.focus({preventScroll:!0})):c.focus({preventScroll:!0}))}function C(T){if(!(T.isComposing||T.keyCode===229)){if(T.code==="Escape")T.preventDefault(),c.value?(c.value="",y(),c.focus()):w();else if(T.code==="Enter"&&T.target===c)T.preventDefault(),f.querySelector("[data-browse]:not([disabled])")?.click();else if(T.code==="Tab"){const j=[...l.querySelectorAll("input,button")].filter(_=>!_.disabled&&_.offsetParent),L=j.indexOf(document.activeElement);(L===-1||L===0&&T.shiftKey||L===j.length-1&&!T.shiftKey)&&(T.preventDefault(),j[T.shiftKey?j.length-1:0]?.focus())}}}return c.oninput=()=>y(),A("closeBrowse").onclick=()=>w(),A("browse").onclick=()=>R(),A("backToBook").onclick=()=>n.finish(!1),l.onclick=T=>{T.target===l&&w()},{open:R,leave:w,key:C,get active(){return!l.hidden},close(){h=!0,r.active&&n.finish(!1),l.hidden||w(!1),h=!1}}}function Vu({renderer:e,scene:t,home:n}){const a=new Pn,r=new Mn(27,1,.01,80),o=new cn(16772566,1.93),s=new cn(16774379,1.69),i=new Na(15988223,15389369,.78),l=new ue(35,0,6);o.position.set(-2.52,4.05,2.66).add(l),o.target.position.copy(l),o.castShadow=!0,o.shadow.mapSize.set(1024,1024),Object.assign(o.shadow.camera,{left:-1.65,right:1.65,top:1.65,bottom:-1.65,near:.25,far:12}),o.shadow.camera.updateProjectionMatrix(),o.shadow.normalBias=.005,o.shadow.bias=-23e-5,s.position.set(2.1,2.75,-3.21).add(l),s.target=o.target,a.add(o,o.target,s,i);const c=new at(new It(2,2),new He({vertexShader:"varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 st;
    void main(){
      vec2 v=st-vec2(.366,.648);
      float t=clamp(dot(v,v)*1.47,0.,1.);
      vec3 color=mix(vec3(.847,.803,.715),vec3(.497,.443,.357),t);
      color+=.036*(1.-smoothstep(.03,.39,st.y));
      gl_FragColor=vec4(color,1.);
      #include <colorspace_fragment>
    }`,depthWrite:!1,depthTest:!1}));c.renderOrder=-100,c.frustumCulled=!1,a.add(c);const f=qi(e,a,l),p=new Re;p.position.copy(l),a.add(p);const d=l.clone(),g=new ue,u=new ue,h=new ue,m=e.domElement;let x=0,w=0,v=1,S=null,z=null,k=null,M=!1;function y(){k&&(k.removeFromParent(),k.traverse(_=>{_.isMesh&&_.material.dispose()}),k=null)}function R(_){y();const B=se[_.kind];z=_;const D=vt(_);k=n.instance(_,D,!0),a.environment=t.environment,k.traverse(I=>{I.isMesh&&(I.material.envMapIntensity=.628,I.material.envMap=a.environment,I.receiveShadow=!0)});const b=new ot().setFromObject(k,!0);b.getSize(u),b.getCenter(h);const P=1.965/Math.max(u.x,u.y,u.z);k.position.set(-h.x,-b.min.y,-h.z),p.add(k),p.scale.setScalar(P),g.copy(u).multiplyScalar(P),d.y=g.y*.499,f.floor.visible=!(B.window||B.wall||B.ceiling);const q=A("sampleName");q.querySelector("h2").textContent=Je(_),A("sampleSize").textContent=B.window?"按窗宽自动调整":(B.ceiling?"天花板或横梁":B.wall?"贴墙摆放":"宽 × 深 × 高")+"   "+[u.x,u.z,u.y].map(I=>Math.round(I*100)).join(" × ")+" cm",e.shadowMap.needsUpdate=!0,M=!0}function C(){if(!z)return;const _=se[z.kind];x=_.wall||_.window?.19:.51,w=_.ceiling?-.174:_.flat||_.drape?.896:_.wall||_.window?.124:.27,v=1,M=!0,e.shadowMap.needsUpdate=!0}function T(){if(!k||!M)return;p.rotation.y=-x;const _=innerWidth<=630,B=A("studio").getBoundingClientRect(),D=_?innerWidth:B.left,b=_?B.top:innerHeight,P=D/b,I=Math.max(1.24,Math.min(1.87,(g.y+.26*g.z)*.91),1.535/P)/Math.tan(r.fov*Math.PI/360)/v;r.position.set(0,I*Math.sin(w),I*Math.cos(w)).add(d),r.lookAt(d),r.setViewOffset(D,b,0,b*(_?-.01:-.015),innerWidth,innerHeight),r.updateProjectionMatrix();const E=e.toneMappingExposure;e.toneMappingExposure=.909,e.setRenderTarget(null),e.info.reset(),f.update(r,c),e.render(a,r),e.toneMappingExposure=E,M=!1}function j(_,B=!1){A("backToBook").lastChild.textContent=B?" 回到俯视":" 回到图册",document.body.dataset.sample="open",A("turntable").hidden=!1,R(_),C()}function L(){z=null,S=null,y(),A("turntable").hidden=!0,delete document.body.dataset.sample,e.shadowMap.needsUpdate=!0}A("recenter").onclick=C,m.addEventListener("pointerdown",_=>{z&&(S=[_.clientX,_.clientY],m.setPointerCapture?.(_.pointerId),_.preventDefault())}),m.addEventListener("pointermove",_=>{!z||!S||(x-=(_.clientX-S[0])*.009,w=ke.clamp(w+(_.clientY-S[1])*.008,.015,1.49),S=[_.clientX,_.clientY],e.shadowMap.needsUpdate=!0,M=!0)});for(const _ of["pointerup","pointercancel","lostpointercapture"])m.addEventListener(_,()=>{S=null});return m.addEventListener("wheel",_=>{z&&(_.preventDefault(),v=ke.clamp(v*Math.exp(-_.deltaY*.0017),.61,1.79),M=!0)},{passive:!1}),{render:T,open:j,show:R,close:L,reset:C,invalidate:()=>{M=!0},get active(){return!!z}}}const js={main:[[[.062,1.821,1.854],[-2.416,1.556,-1.154]],[[.058,1.647,-.248],[2.554,1.378,1.62]],[[.042,1.644,.242],[2.841,1.481,-2.068]],[[-.493,1.77,.791],[-2.919,1.407,2.446]]],kitchen:[[[4.867,1.789,-.039],[6.562,1.526,1.579]],[[5.38,1.917,1.697],[7.254,1.581,.805]],[[6.639,1.821,1.548],[5.373,1.549,-.442]]],bath:[[[5.785,1.837,-1.046],[5.952,1.489,-2.412]],[[5.287,1.723,-1.662],[6.832,1.561,-1.68]],[[6.354,1.948,-2.01],[4.633,1.383,-1.73]]]},Is={north:[[.223,1.734,.182],[.223,1.721,-2.833]],south:[[.149,1.76,-.647],[.61,1.659,2.742]],east:[[1.043,1.632,-.07],[3.942,1.673,-1.798]],west:[[-.626,1.765,.116],[-3.976,1.633,.948]],door:[[5.709,1.897,-2.108],[5.786,1.821,-.63]]};function Hu(e){let t=0,n;function a(s,i,l="all",c=!1){n||(n={position:e.position.clone(),rotation:e.rotation.clone()}),t=c?(t+1)%js[s].length:0;const[f,p]=!c&&(i==="wall"&&Is[l]||s==="bath"&&i==="door"&&Is.door)||js[s][t];e.position.fromArray(f),e.rotation.order="YXZ",e.lookAt(...p),i==="floor"&&(e.rotation.x=-.674),i==="panel"&&(e.rotation.x=-.328),(i==="beam"||i==="lid")&&(e.rotation.x=.49),e.rotation.y-=e.aspect>1?.185:.036,e.updateMatrixWorld()}function r(s,i){e.rotation.y-=s*.00224,e.rotation.x=Math.max(-1.427,Math.min(1.358,e.rotation.x-i*.00216))}function o(){n&&(e.position.copy(n.position),e.rotation.copy(n.rotation),e.updateMatrixWorld(),n=null)}return{focus:a,restore:o,drag:r}}const Jo=(e,t)=>{e.classList.toggle("selected",t),e.setAttribute("aria-pressed",String(t))};function on(e,t,n,a){const r=document.createElement("button");return Object.assign(r.dataset,t),r.textContent=e,Jo(r,n),r.onclick=a,r}function Ku(e,t,n){const a=A("studio"),r=A("paintSample");let o=null,s="",i,l,c,f,p,d=!1;const g=Hu(n);let u=null,h="all",m,x=1;const w=()=>u?Gi(m):Ri(o,i);function v(){const b=Fa(e.favorites,w())!==-1,P=A("keepPaint");Jo(P,b),P.title=b?"从收藏移除":"收藏这款配色",P.setAttribute("aria-label",P.title)}A("keepPaint").onclick=()=>{const b=Ha(w()),P=Fa(e.favorites,b);if(P>=0)e.favorites.splice(P,1);else{if(e.favorites.length>=hr)return We("收藏已满，先移除一款再试");e.favorites.unshift(b)}t(),v(),We(P<0?"已保存到图册 · 我的收藏":"已移出收藏")};const S=()=>u?Vn[u]:_t[o.kind],z=()=>S().parts[s],k=()=>u?Mf(u,s,h):[s];function M(){const b=Pi(S(),i,k()[0]);return b||(o.kind==="Vase"&&i.form&&s==="pot"?["porcelain","#f3eee1"]:o.kind==="Rug"&&!i.form&&s==="cloth"?["selbu","#914b3a","#cfb796"]:o.kind==="Bed"&&s==="head"&&i.form==="CaneBed"?["cane","#e4c9a4"]:o.kind==="Chair"&&s==="seat"&&i.form==="LadderChair"?["cane","#d9b781"]:z().initial)}function y(b){for(const P of k())b?i[P]=b:delete i[P]}function R(b=!1){g.focus(u,s,h,b)}function C(b){u=b,i=m[u]??={},s="wall",h="all",x=1,R(),T()}function T(){const{kind:b}=o;A("zones").hidden=A("newAngle").hidden=!u,A("keepPaint").hidden=!!u,A("compass").hidden=!(u&&z()?.sides),u?(A("zones").replaceChildren(...Object.entries(Vn).map(([O,$])=>on($.label,{zone:O},O===u,()=>C(O)))),z().sides&&A("compass").replaceChildren(...Object.entries({all:"整间",...Oi}).map(([O,$])=>{const de=on($.split(" · ").at(-1),{wall:O},h===O,()=>{h=O,x=1,R(),T()});return de.title=$,de}))):v(),A("powerRow").hidden=!ur(b),A("power").setAttribute("aria-checked",String(!i.dark));const P=!!S();for(const O of["parts","materials","materialLabel","resetPaint"])A(O).hidden=!P;if(A("fixedSample").hidden=P,!P){A("shapeGroup").hidden=A("colourGroup").hidden=!0;return}const{forms:q={}}=S(),I=i.form||b,E=Object.entries(S().parts).filter(([O])=>Ic(I,O));E.some(([O])=>O===s)||(s=E[0][0],x=1);const[U,Y,Z=zi(U)]=M();In(U)||(x=1);const J=x===1?Y:Z;A("shapeGroup").hidden=Object.keys(q).length===0,A("shapes").replaceChildren(...Object.entries(q).map(([O,$])=>{const de=on($,{form:O},O===I,()=>{O===b?delete i.form:i.form=O,_()});p(O)||(de.disabled=!0,de.title="这一层放不下，请先移到空旷处");const re=new Image;return re.src=Bt("thumbs/"+O+".webp"),re.alt="",de.prepend(re),de})),A("parts").replaceChildren(...E.map(([O,$])=>on($.label,{part:O},O===s,()=>{s=O,x=1,u&&R(),T()})));const V=u&&k().some(O=>JSON.stringify(i[O])!==JSON.stringify(i[k()[0]]));A("materialLabel").querySelector("h3").textContent=V?"材质 · 已分墙配色":!u&&z().follows&&!i[s]?"材质 · 随主布":"材质",A("materials").replaceChildren(...z().options.map(([O,$,de])=>{const re=on($,{finish:O},U===O&&!V,()=>{y(O==="none"?null:[O,de]),x=1,_()});if(O!=="none"){const X=document.createElement("span");X.style.setProperty("--swatch",de);const N={oil:"pine",oak:"grain",wear:"milk",linen:"linen",fleece:"fleece",plait:"plait",selbu:"runner",wool:"wool",cane:"cane",milk:"milk",pine:"pine"}[O];if(N){const ae=new URL(Bt("maps/"+N+".webp"),document.baseURI);X.style.setProperty("--mat",'url("'+ae.href+'")')}re.prepend(X)}return re})),A("colourGroup").hidden=U==="none",A("dye").hidden=!In(U),A("paintCaption").hidden=In(U),In(U)&&A("dye").replaceChildren(...[z().group==="tile"?"拼花":"花色","底色"].map((O,$)=>{const de=on(O,{dye:$+1},x===$+1,()=>{x=$+1,T()});return de.style.setProperty("--colour",$===0?Y:Z),de})),A("colours").replaceChildren(...Ci.map(([O,$])=>{const de=on("",{swatch:$},J===$,()=>L($));return de.title=O,de.setAttribute("aria-label",O),de.style.setProperty("--swatch",$),de})),j(J),A("resetSurface").disabled=!k().some(O=>i[O])}function j(b){r.value!==b&&(r.value=b),A("paintValue").textContent=b.toUpperCase(),A("dye").querySelector(".selected")?.style.setProperty("--colour",b),document.querySelectorAll("[data-swatch]").forEach(P=>Jo(P,P.dataset.swatch===b))}function L(b){if(!o)return;const P=[...M()];P[0]!=="none"&&(P[x]=b,y(P),j(b),A("materialLabel").querySelector("h3").textContent="材质",u||v(),A("resetSurface").disabled=!1,f(w()))}function _(){T(),f(w())}function B(b){if(!o)return;const P=w(),q=u?JSON.stringify(o)!==JSON.stringify(P):JSON.stringify(o.style||{})!==JSON.stringify(P.style||{});u&&g.restore(),o=null,u=null,m=null,a.hidden=!0,delete document.body.dataset.studio,b&&(q||d)?l(P):c()}A("power").onclick=()=>{i.dark?delete i.dark:i.dark=!0,_()},A("newAngle").onclick=()=>R(!0),A("savePaint").onclick=()=>B(!0),A("cancelPaint").onclick=A("closePaint").onclick=()=>B(!1),A("resetSurface").onclick=()=>{y(null),x=1,_()},A("resetPaint").onclick=()=>{i=u?m[u]={}:p(o.kind)?{}:{form:i.form},x=1,_()},r.oninput=()=>{o&&L(r.value)};function D(b,P=!1){A("studioTitle").textContent=b,A("resetPaint").textContent=u?"还原本间":"恢复原款",A("savePaint").querySelector("span").textContent=u?"保存搭配":d?"拿去摆放":"用这一款",A("cancelPaint").textContent=d?"返回":"取消",document.body.dataset.studio="open",a.classList.toggle("at-left",P),a.classList.toggle("room",!!u),a.hidden=!1,a.scrollTop=0,T(),A("closePaint").focus({preventScroll:!0})}return{open(b,P,q,I,E,U=()=>!0,Y=!1){d=Y,p=U,o=b,f=q,l=I,c=E,i={...b.style},x=1,s=Object.keys(S()?.parts||{})[0],D(mr(b.kind),P==="left")},decorate(b,P,q,I){d=!1,o=e.rooms,m=structuredClone(o),f=P,l=q,c=I,C(b),D("墙面与地板")},finish:B,drag:g.drag,get viewing(){return!!u},get editing(){return!!o}}}function fl(e,t,n=!1){const a=new Ys;a.setAttribute("position",new ln([-.5,-.5,0,.5,-.5,0,-.5,.5,0,.5,.5,0],3)),a.setIndex([0,1,2,2,1,3]);const r=n?[[-.164,.083,.102],[.057,.083,-.11]]:[[0,0,0]],o=[],s=n?19:35;for(const[c,f,p]of r)for(let d=0;d<s;d++)o.push(c,f,p,d/s);a.setAttribute("source",new Xs(new Float32Array(o),4)),a.instanceCount=o.length/4,a.boundingSphere=new er(new ue(0,n?.17:1.5,0),n?.39:4.1);const i=new He({uniforms:{windGain:Jt,seconds:e,night:t,fireHeat:{value:0}},defines:n?{COFFEE:1}:{},transparent:!0,depthWrite:!1,vertexShader:Ln+`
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
      }`}),l=new at(a,i);return l.name=n?"Kaffe":"Chimney",l.userData.fx=!0,l}function Yu(e,t){e.updateWorldMatrix(!0,!0),e.traverse(n=>{if(n.material?.name!=="Velvet")return;const a=n.geometry.attributes.position,r=new Float32Array(a.count),o=new ue,s=1/n.matrixWorld.getMaxScaleOnAxis();for(let c=0;c<a.count;c++){if(n.geometry.attributes._part?.getX(c))continue;o.fromBufferAttribute(a,c).applyMatrix4(n.matrixWorld);const f=Math.exp(-(((o.x+.046)/.119)**2+((o.z+.029)/.116)**2));r[c]=f*ke.smoothstep(o.y,.089,.198)*s}n.geometry.setAttribute("rib",new yn(r,1));const i=n.material.onBeforeCompile,l=n.material.customProgramCacheKey();n.material.customProgramCacheKey=()=>l+"#rest",n.material.onBeforeCompile=(c,f)=>{i(c,f),c.uniforms.seconds=t,c.vertexShader=`uniform float seconds;
attribute float rib;
`+c.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        float air=sin(2.136*seconds+.15*cos(seconds*.751));
        transformed.y+=rib*(.0037*air+.0008*air*air);
      `)}})}const zo=ke.smoothstep;function Xu(e,t,n,a,r){const{x:o,y:s,z:i,w:l}=t,c=.524*Math.cos(.071*e-.12)+.223*Math.cos(.143*e+1.27)+.137*Math.sin(.273*e),f=zo(c,-.209,.426),p=i*zo(c,-.037,.417)*(1-.57*r),d=i*Math.max(f,.71*zo(.5*Math.cos(.071*e-.721),-.27,.45)),g=o*(.467+.48*n-.194*a)+s*(.044+.071*n)+i*(.198+.297*f+.141*n)+l*(.349+.077*c),u=o*.348+s*.061+i*(.324+.565*f)+l*.664,h=o*.755+s+i*(1.063+.231*f)+l*.924;return{mist:g,overcast:u,rain:p,damp:d,breeze:h}}function Ju(){const e=Et(2708),t=Uint8Array.from({length:256*256},()=>Math.floor(e()*256)),n=new Nn(t,256,256,ei);return n.wrapS=n.wrapT=ja,n.minFilter=n.magFilter=Xn,n.needsUpdate=!0,{vapour:{value:n},windGain:Jt,weather:{value:new Kt(0,0,0,0)},waveScale:{value:1}}}function Zu(e,t){const n=Xu(t,e.year.value,e.dawn.value,e.daytime.value,e.night.value);return e.weather.value.set(n.mist,n.overcast,n.rain,n.damp),e.windGain.value=n.breeze,e.waveScale.value=1+.563*(n.breeze-1),n}const $u=`
  uniform vec4 year,weather;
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
    vec3 sky=mix(clear,grey,cover*(1.-.388*night));
    float edge=pow(light,24.)+.453*pow(light,205.);
    vec3 amber=mix(vec3(.523,.263,.113),vec3(.352,.338,.254),daytime);
    return sky+amber*edge*(1.-.973*cover)*(1.-night)*(.404+.22*year.y);
  }
  float seaMist(vec3 d,float elevation){
    if(elevation>.281||elevation<-.057)return 0.;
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
    return min(.898,weather.x*air*(1.-.278*night));
  }
`,ul=`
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
`,Qu=Ln+ul+`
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
    v=mix(v,driftColour(),weather.x*(.403+.289*layerNoise(point*.029-vec2(.021,.006)*seconds))*smoothstep(17.,125.,dist));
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
`;function ed(e,t,n){const a=new It(2,2,104,78),r=a.attributes.position,o=i=>i*8.37+i*i*i*347.12;for(let i=0;i<r.count;i++)r.setXYZ(i,o(r.getX(i)),0,o(-r.getY(i))-14.57);a.computeBoundingSphere();const s=new at(a,new He({uniforms:{...e,waveClock:e.seconds},vertexShader:ul+`
    varying vec3 dir;
    void main(){
      vec4 world=modelMatrix*vec4(position,1.);
      float w=longWave(world.xz).z;
      world.y+=w*(1.-smoothstep(17.,36.,distance(world.xz,vec2(0.,-14.57))));
      dir=world.xyz-cameraPosition;
      gl_Position=projectionMatrix*viewMatrix*world;
    }`,fragmentShader:t+Qu+n}));return s.name="Hjørundfjorden",s.position.y=-1.561,s.renderOrder=80,s}const td=`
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
`,nd=`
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
`;function ad(e){const t=new xt(2688,544,{minFilter:Qo,magFilter:Xn,wrapS:ja,depthBuffer:!1,generateMipmaps:!0});t.texture.name="Nordlys";const n=new Cn,a=[],r=[],o=1360;for(let g=0;g<4;g++)for(let u=0;u<=o;u++){const h=a.length/3,m=(u/o-.5)*5;a.push(m,0,g,m,1,g),u&&r.push(h-2,h-1,h,h,h-1,h+1)}n.setAttribute("position",new ln(a,3)),n.setIndex(r);const s={value:0},i=new at(n,new He({uniforms:{t:s},vertexShader:td,fragmentShader:nd,blending:Ia,transparent:!0,side:jt,forceSinglePass:!0,depthTest:!1,depthWrite:!1}));i.frustumCulled=!1;const l=new ti,c=new Te,f={aurora:{value:t.texture},glowSky:{value:0}};let p=-1/0;function d(g,u,h){if(f.glowSky.value=h?ke.smoothstep(u,.34,1):0,g=Math.floor(g*24)/24,!f.glowSky.value||p===g)return;s.value=p=g;const m=e.getRenderTarget(),x=e.getClearAlpha();e.getClearColor(c);const w=e.shadowMap.needsUpdate;e.setRenderTarget(t),e.setClearColor(0,0),e.clear(),e.render(i,l),e.setRenderTarget(m),e.setClearColor(c,x),e.shadowMap.needsUpdate=w}return{uniforms:f,paint:d}}const Co=`
  varying vec3 dir;
  uniform sampler2D dusk,sunrise,cloud,fjord,snowline,aurora;
  uniform float glowSky;
  uniform float seconds,winter,daytime,night,dawn;
  ${$u}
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
      air+=.424*pin*night*smoothstep(.066,.47,d.y)*(1.-.44*winter);
      if(glowSky>0.){
        vec2 polar=vec2(.5+atan(d.x,-d.z)/turn,elevation*.63661977);
        vec3 rays=textureLod(aurora,polar,.995).rgb*.305+textureLod(aurora,polar,2.28).rgb*.384
                  +textureLod(aurora,polar,3.91).rgb*.202+textureLod(aurora,polar,5.51).rgb*.109;
        float veil=1.-.65*smoothstep(.17,.61,clouds.g)-.136*weather.z;
        air+=rays*glowSky*smoothstep(.05,.31,d.y)*veil;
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
    return mix(vista,driftColour(),seaMist(d,elevation));
  }`,Es=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;function od(e,t,n){const a=new Il(t),r=n.map(c=>{c.mapping=El;const f=a.fromEquirectangular(c);return c.dispose(),f});a.dispose();const o=r[0].clone();o.texture.mapping=Ol;const s={dusk:{value:r[0].texture},morning:{value:r[1].texture},noon:{value:r[2].texture},x:{value:0},y:{value:0},z:{value:0},tint:{value:new ue(1,1,1)}},i=new ar(new He({uniforms:s,depthTest:!1,depthWrite:!1,toneMapped:!1,vertexShader:`varying vec2 coord;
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
    }`}));let l=!0;return e.environment=o.texture,(c,f,p,d)=>{const g=d?.x??0,u=d?.z??0,h=d?.w??0,m=1-.041*g-.023*u-.122*h,x=1+.019*g-.064*u-.058*h,w=1+.043*g-.098*u+.086*h,v=s.tint.value;if(!l&&s.x.value===c&&s.y.value===f&&s.z.value===p&&v.x===m&&v.y===x&&v.z===w)return;v.set(m,x,w);const S=t.getRenderTarget();s.x.value=c,s.y.value=f,s.z.value=p,l=!1,t.setRenderTarget(o),i.render(t),t.setRenderTarget(S)}}async function rd(e,t){const n=w=>new jl().loadAsync(Bt("maps/"+w+".hdr")),[a,r,o,s,i,l,...c]=await Promise.all([Fe("dusk"),Fe("cloud"),Fe("sunset"),Fe("fjord"),Fe("snowline",!1),Fe("room-probe"),n("dusk"),n("sunset"),n("cloud")]),f=od(e,t,c);f(0,0,0),e.environmentIntensity=.88;for(const w of[r,o,a,s,i,l])w.wrapT=Qt;const p=ad(t),d=new cn(16761739,2.34),g={...Ju(),sunBearing:{value:d.position},...p.uniforms,dusk:{value:a},cloud:{value:r},sunrise:{value:o},fjord:{value:s},snowline:{value:i},seconds:{value:2.78},year:{value:new Kt(0,1,0,0)},festive:{value:0},winter:{value:0},daytime:{value:0},night:{value:0},dawn:{value:0}},u=new at(new _l(458,48,32),new He({side:ql,depthWrite:!1,uniforms:g,vertexShader:`
      varying vec3 dir;
      void main(){ dir=position; gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.); }`,fragmentShader:Co+`
      void main(){
        vec3 d=normalize(dir);
        gl_FragColor=vec4(panorama(d),1.);
`+Es}));u.frustumCulled=!1,u.renderOrder=90,e.add(u);const h=ed({...g,sunlight:{value:d.position}},Co,Es);e.add(h),d.position.set(-18,9.5,11.5),d.castShadow=!0,d.shadow.mapSize.set(2048,2048),Object.assign(d.shadow.camera,{left:-17,right:17,bottom:-17,top:17,near:.13,far:64}),d.shadow.normalBias=.016,d.shadow.bias=-17e-5,d.shadow.radius=3.4,e.add(d);const m=new Na(12768255,10451286,.17);e.add(m),e.fog=new Wl(11968137,.009);const x=Ef(Co,{...g,roomProbe:{value:l}});return{dome:u,sea:h,sun:d,hemi:m,uniforms:g,adjust:f,glass:x,north:p}}const sd=`
  varying vec3 p,v,n;
  void main(){
    vec4 eye=modelViewMatrix*vec4(position,1.);
    v=eye.xyz;
    p=(modelMatrix*vec4(position,1.)).xyz;
    n=normalMatrix*normal;
    gl_Position=projectionMatrix*eye;
  }
`,id=At+`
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
    float thick=.0057+flask*.0038+.012*solid+.011*(1.-c);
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
    float absorption=.341+.39*solid+.41*(1.-c);
    vec3 dye=pow(max(tint,vec3(.019)),vec3(absorption));
    vec3 light=image*dye*mix(.966,.652,solid);
    light=mix(light,environment,clamp(f*1.25+.031+.09*solid,0.,1.));
    light+=.052*glint*vec3(.93,1.,1.06);
    gl_FragColor=vec4(light,1.);
  }
`;function ld(e,t,n,a){const r=new Pn,o=[],s=[],i=new Ea,l=new Ve,c={behind:{value:null},opaqueDepth:{value:null},texel:{value:new st},focus:{value:new st},roomProbe:{value:n.probe},night:a.uniforms.night};function f(){const g=new He({vertexShader:sd,fragmentShader:id,uniforms:{...c,tint:{value:new Te},stem:{value:0},base:{value:0},flask:{value:0}}}),u=new at(void 0,g);return u.matrixAutoUpdate=!1,u.frustumCulled=!1,r.add(u),s.push(u),u}function p(){const g=t.position;if(!(g.y>5)){i.setFromProjectionMatrix(l.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));for(const u of n.roots.values())!u.visible||u.name!=="Bottle"&&u.name!=="Goblet"||!Qe(u.position.x,u.position.z)||g.distanceToSquared(u.position)>11.56||u.children[0].traverseVisible(h=>{if(!h.isMesh||!["Flint","BottleGreen"].includes(h.material.name)||!i.intersectsObject(h))return;const m=s[o.length]||f(),x=m.material.uniforms;m.matrix.copy(h.matrixWorld),m.matrixWorldNeedsUpdate=!0,m.geometry=h.geometry,m.visible=!0,x.tint.value.copy(h.material.color),x.base.value=u.position.y,x.stem.value=+(u.userData.visual==="Goblet"),x.flask.value=+(u.name==="Bottle"),o.push(h),h.visible=!1})}}function d(g,u){if(!o.length)return;const h=e.autoClear;try{c.behind.value=g.texture,c.opaqueDepth.value=g.depthTexture,c.texel.value.set(1/g.width,1/g.height);const m=t.projectionMatrix.elements;c.focus.value.set(.5*m[0],.5*m[5]),e.autoClear=!1,e.setRenderTarget(u),e.clearDepth(),e.render(r,t)}finally{e.autoClear=h;for(let m=0;m<o.length;m++)o[m].visible=!0,s[m].visible=!1;o.length=0}}return{start:p,render:d}}const ga=(e,t)=>new ar(new He({depthTest:!1,depthWrite:!1,uniforms:t,vertexShader:"varying vec2 st; void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 st;
`+e})),cd=`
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
}`,fd=`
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
}`;function ud(e,t,n,a,r){const o=a&&ld(e,n,a,r),s=e.extensions.has("EXT_color_buffer_float")||e.extensions.has("EXT_color_buffer_half_float"),i=(z=!1)=>new xt(1,1,{type:s?tr:nr,depthBuffer:z}),l=i(!0),c=i(),f=i(),p=Xl(n,ga,i),d=ga(cd,{image:{value:null},stepUV:{value:new st},threshold:{value:!1}}),g=ga(fd,{image:{value:l.texture},highlights:{value:f.texture},glow:{value:.118},pixel:{value:new st}});let u,h="high";const m=()=>h==="medium"&&u?u.beautyRenderTarget:l;e.info.autoReset=!1;function x(z,k,M="high"){p.forget(),h=M,l.setSize(z,k),c.setSize(Math.ceil(z/4),Math.ceil(k/4)),f.setSize(c.width,c.height),g.material.uniforms.pixel.value.set(1/z,1/k),s&&h!=="low"&&!u&&(u=Jl(e,t,n,l.texture.type,ga)),u?.setSize(z,k)}function w(z=!1){u&&h==="high"?(o?.start(),u.render(e,l),o?.render(u.beautyRenderTarget,l)):(e.setRenderTarget(m()),e.render(t,n));const k=z&&h!=="low"&&u,M=k?p.render(e,m(),u.beautyRenderTarget.depthTexture):m().texture;k||p.forget(),g.material.uniforms.image.value=M;const y=s&&h!=="low";if(g.material.uniforms.glow.value=y?.118:0,y){const R=d.material.uniforms;R.image.value=M,R.stepUV.value.set(1/c.width,0),R.threshold.value=!0,e.setRenderTarget(c),d.render(e),R.image.value=c.texture,R.stepUV.value.set(0,1/c.height),R.threshold.value=!1,e.setRenderTarget(f),d.render(e)}e.setRenderTarget(null),g.render(e)}async function v(){const z=e.getRenderTarget(),k=e.shadowMap.needsUpdate;try{e.setRenderTarget(l);const M=e.compileAsync(t,n);if(e.setRenderTarget(z),await M,!a)return;const y=new Mn(82,2,.16,15);y.position.set(1.09,1.85,7.92),y.lookAt(.94,1.43,0);const R=u?.beautyRenderTarget.samples;for(const C of R?[R,0]:[0]){const T=new xt(48,24,{type:l.texture.type,samples:C,depthTexture:C?new oi(48,24,ri):null});try{e.setRenderTarget(T),e.render(t,y)}finally{e.setRenderTarget(z),T.dispose()}}}finally{e.setRenderTarget(z),e.shadowMap.needsUpdate=k}}return{render:w,size:x,prepare:v}}function dd(e){for(const t of[!0,!1]){Bn(e,t);const n=e.geometry;if(n.hasAttribute("wickHeight"))continue;n.computeBoundingBox();const a=n.boundingBox.min.y,r=Math.max(1e-5,n.boundingBox.max.y-a),o=n.getAttribute("position"),s=new Float32Array(o.count);for(let i=0;i<s.length;i++)s[i]=Math.max(0,Math.min(1,(o.getY(i)-a)/r));n.setAttribute("wickHeight",new yn(s,1))}}function pd(e,t){const n=e.name==="flame";e.name==="beeswax"&&e.emissive.setHex(16748602).multiplyScalar(2.58),Se(e,n?"wick":"honeyWax",{wickTime:t},a=>{a.vertexShader=`uniform float wickTime; attribute float wickHeight; varying float tip;
`+a.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      tip=wickHeight;
      ${n?`
        float phase=dot(vec2(4.11,5.2),modelMatrix[3].xz);
        float t=wickTime+phase;
        float wag=sin(5.8*t)+.52*sin(12.9*t)+.14*sin(18.1*t);
        float bend=tip*tip/max(.071,length(modelMatrix[1].xyz));
        transformed.x+=.0023*wag*bend;
        transformed.z+=.0012*sin(7.41*t+.64)*bend;
        transformed.y+=.0017*cos(10.24*t)*bend;
      `:""}
    `),a.fragmentShader=`varying float tip;
`+a.fragmentShader.replace("#include <emissivemap_fragment>",`
      #include <emissivemap_fragment>
      float h=clamp(tip,0.,1.);
      ${n?`
        totalEmissiveRadiance*=mix(vec3(.181,.399,.89),vec3(1.,.916,.746),smoothstep(.02,.36,h));
        totalEmissiveRadiance*=mix(vec3(1.),vec3(.728,.265,.081),smoothstep(.5,1.,h));
      `:`
        totalEmissiveRadiance*=.018+.251*pow(h,4.5);
      `}
    `)})}function hd(e){const t=[],n=[],a=matchMedia("(prefers-reduced-motion: reduce)").matches;function r(){const l=new He({uniforms:{age:{value:0}},transparent:!0,depthWrite:!1,side:jt,forceSinglePass:!0,vertexShader:`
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
        }`}),c=new at(new It(1,1,1,46),l);return c.visible=!1,c.name="Wisp",e.add(c),n.push(c),c}function o(l,c,f){const p=n.find(g=>g.visible&&g.userData.id===l.id);if(p&&(p.visible=!1),!c||a)return;const d=n.find(g=>!g.visible)||(n.length<3?r():n.reduce((g,u)=>g.userData.at<u.userData.at?g:u));d.position.set(l.x,l.y+(l.kind==="Lantern"?.338:.214),l.z),d.visible=!0,d.userData={at:f,id:l.id}}function s(l,c,f){for(const d of n)if(d.visible){const g=l-d.userData.at;d.material.uniforms.age.value=g,(g>2.32||g<0)&&(d.visible=!1)}f.intensity=0;let p=9;for(const{root:d,x:g,y:u,z:h,lantern:m,glow:x}of t){const w=d.visible&&!d.userData.stowed;if(x&&(x.visible=w),!w)continue;const v=l+g*.82+h,S=a?1:1+.047*Math.cos(v*8.18)+.023*Math.sin(v*12.47);x&&(x.material.opacity=S*(m?.157:.118)),!m&&!f.intensity?(f.position.set(g,u,h),f.intensity=.209*S):p<c.length&&c[p++].set(g,u,h,(m?.106:.071)*S)}for(;p<c.length;)c[p++].w=0}function i(l,c){const f=c.kind==="Lantern";t.push({root:l,x:c.x,y:c.y+(f?.188:.228),z:c.z,lantern:f,glow:l.children.find(p=>p.isSprite)})}return{animate:s,add:i,switchAt:o,reset:()=>{t.length=0}}}const Po=new WeakMap,St=145,va=72,ba=72,mn=e=>Math.min(St-1,Math.max(0,e));function md(e){if(Po.has(e))return Po.get(e);const t=new Float32Array(St*St);e.updateMatrixWorld(!0),e.traverse(a=>{if(!a.isMesh||!["Coverlet","Eider","Wool"].includes(a.material.name))return;const r=a.geometry.attributes.position,o=a.geometry.index,s=[];for(let i=0;i<r.count;i++){const l=new ue().fromBufferAttribute(r,i).applyMatrix4(a.matrixWorld);l.x=l.x*va+ba,l.z=l.z*va+ba,s.push(l)}for(let i=0;i<o.count;i+=3){const l=s[o.getX(i)],c=s[o.getX(i+1)],f=s[o.getX(i+2)],p=c.x-l.x,d=c.z-l.z,g=f.x-l.x,u=f.z-l.z,h=p*u-g*d;if(Math.abs(h)<1e-6)continue;const m=mn(Math.ceil(Math.min(l.x,c.x,f.x))),x=mn(Math.floor(Math.max(l.x,c.x,f.x))),w=mn(Math.ceil(Math.min(l.z,c.z,f.z))),v=mn(Math.floor(Math.max(l.z,c.z,f.z)));for(let S=w;S<=v;S++)for(let z=m;z<=x;z++){const k=((z-l.x)*u-(S-l.z)*g)/h,M=((S-l.z)*p-(z-l.x)*d)/h;if(k<-1e-4||M<-1e-4||k+M>1.0001)continue;const y=l.y+(c.y-l.y)*k+(f.y-l.y)*M;t[S*St+z]=Math.max(t[S*St+z],y)}}});function n(a,r){const o=mn(a*va+ba),s=mn(r*va+ba),i=Math.min(Math.floor(o),St-2),l=Math.min(Math.floor(s),St-2),c=l*St+i,f=ke.lerp(t[c],t[c+1],o-i),p=ke.lerp(t[c+St],t[c+St+1],o-i);return ke.lerp(f,p,s-l)}return Po.set(e,n),n}const ya=new WeakMap;function gd(e){e.userData.fitted&&e.children[0].traverse(t=>{ya.has(t)&&t.geometry.dispose()})}function vd(e,t,n){const a=new Map(e.filter(o=>o.kind==="Bed").map(o=>[o.id,o]));if(!a.size)return;const r=new ue;for(const o of e){const s=a.get(o.parent);if(!s)continue;const i=t.get(o.id),l=vt(s),c=md(n.get(l)),f=it(Ke(s),o.x,o.z);if(o.kind!=="Blanket"||!o.draped){if(["Bear","Pillow","Goose","Cat"].includes(o.kind)){const u=c(f.x,f.z),h=o.angle-s.angle,m=c(f.x+Math.sin(h)*.082,f.z+Math.cos(h)*.082);i.position.y+=ke.clamp(.56*u+.44*m-.659,-.029,.124),i.updateMatrixWorld()}continue}const p=[l,f.x.toFixed(4),f.z.toFixed(4),(o.angle-s.angle).toFixed(5),o.y-s.y].join("/");if(i.userData.fitted===p)continue;i.userData.fitted=p;const g=t.get(o.parent).matrixWorld.clone().invert();i.children[0].traverse(u=>{if(!u.isMesh)return;if(!ya.has(u)){const v=u.geometry;ya.set(u,v.attributes.position),u.geometry=v.clone(),u.geometry.setAttribute("position",new yn(new Float32Array(3*v.attributes.position.count),3)),u.geometry.deleteAttribute("normal")}const h=ya.get(u),m=new Ve().multiplyMatrices(g,u.matrixWorld),x=m.clone().invert(),{position:w}=u.geometry.attributes;for(let v=0;v<h.count;v++){r.fromBufferAttribute(h,v).applyMatrix4(m);const{x:S,z}=r,k=1-ke.smoothstep(Math.abs(S),.648,.766);if(k>0){const M=Math.max(c(S,z),c(S-.012,z)-.002,c(S+.012,z)-.002,c(S,z-.014)-.002,c(S,z+.014)-.002);r.y+=k*ke.clamp(M-.65,-.032,.146)}r.applyMatrix4(x),w.setXYZ(v,r.x,r.y,r.z)}w.needsUpdate=!0,u.geometry.computeVertexNormals(),u.geometry.computeBoundingBox(),u.geometry.computeBoundingSphere()})}}async function bd(){const e={},t={};await Promise.all([...["pine","grain","milk","linen","wool","fleece","plait","cane","square","mosaic"].map(async u=>e[u]=await Yt(u)),...["check","stripe","bud","dobby","bell","briar","plaid","tick","selbu"].map(async u=>t[u]=await Fe("print-"+u,!1))]);const n=new Te,a=new Te;function r(u,h){n.set(h),u.r/=n.r,u.g/=n.g,u.b/=n.b}function o(u,h,m,x){const w=h==="mosaic";Object.assign(u,e[w?"mosaic":"square"]),u.normalScale.set(.856,-.856),u.color.set(16777215),u.roughness=1.022,Se(u,"tile-"+h,{motif:{value:new Te(m)},bodyGlaze:{value:new Te(x)}},v=>{const S=w?`
        float dark=1.-smoothstep(.119,.181,tileLight);
        float grout=smoothstep(.124,.21,tileLight)*(1.-smoothstep(.231,.406,tileLight));
        float variation=mix(tileLight/.721,tileLight/.099,dark);
      `:`
        float dark=${h==="stone"?"1.":"abs(mod(dot(floor(vMapUv*4.),vec2(1.)),2.))"};
        vec2 groove=abs(fract(vMapUv*4.)-.5);
        float edge=max(groove.x,groove.y);
        float grout=max(1.-smoothstep(.266,.476,tileLight),smoothstep(.478,.495,edge));
        float variation=tileLight/.724;
      `;v.fragmentShader=`uniform vec3 motif; uniform vec3 bodyGlaze;
`+v.fragmentShader.replace("#include <map_fragment>",`
        vec3 tileRGB=texture2D(map,vMapUv).rgb;
        float tileLight=dot(tileRGB,vec3(.2126,.7152,.0722));
        ${S}
        vec3 clay=mix(bodyGlaze,motif,dark)*clamp(variation,.74,1.23);
        diffuseColor.rgb*=mix(clay,vec3(.228,.195,.169),grout);
      `)})}function s(u,[h,m,x=zi(h)],w){if(w==="tile")return o(u,h,m,x);if(["crystal","petal","soap","band","basket","icing","berry"].includes(w)){u.color.set(m);return}const v=w==="paint"&&t[h],S=w==="wood"||w==="paint"&&!v,z=w==="metal",k=w==="pottery",M={oil:"pine",oak:"grain",wear:"milk"}[h]||h,y=v?e.milk:e[M]||e.linen,R=t[h];if(!z&&!k&&(Object.assign(u,y),u.normalScale.set(.66,-.66)),u.color.set(m),h==="selbu"){const C=u.name==="Runner"?1:.114;Object.assign(u,e.wool),u.color.set(16777215),u.roughness=1,Se(u,"eightPetal",{loom:{value:t.selbu},motif:{value:new Te(m)},bodyWool:{value:new Te(x)},loomScale:{value:C}},T=>{T.fragmentShader=`uniform sampler2D loom; uniform vec3 motif; uniform vec3 bodyWool; uniform float loomScale;
`+T.fragmentShader.replace("#include <map_fragment>",`
          vec2 thread=vMapUv*loomScale;
          if(loomScale<.5)thread+=vec2(.5);
          vec3 printMask=texture2D(loom,thread).rgb;
          vec3 strand=mix(bodyWool,motif,printMask.r);
          strand=mix(strand,vec3(.052,.075,.094),printMask.g);
          strand=mix(strand,vec3(.418,.266,.116),printMask.b);
          vec3 lint=texture2D(map,thread*vec2(4.8,3.5)).rgb;
          diffuseColor.rgb*=strand*pow(lint,vec3(1.61))*1.32;
        `)});return}if(S)r(u.color,M==="pine"?13346683:M==="grain"?14208449:15657699),u.roughness={pine:1.02,oil:.73,oak:.94,milk:.94,wear:1.11}[h],h==="wear"&&Se(u,"worn",{},C=>{C.fragmentShader=C.fragmentShader.replace("#include <map_fragment>",`
          #include <map_fragment>
          float patina=1.-smoothstep(.398,.59,sampledDiffuseColor.r);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.256,.139,.066),patina*.69);
        `)});else if(z)u.metalness=h==="iron"?.61:.86,u.roughness={iron:.53,brass:.338,steel:.244}[h];else if(k)u.metalness=h==="enamel"?.125:0,u.roughness={clay:.84,enamel:.256,porcelain:.2}[h];else if(u.roughness=h==="cane"?.91:1.04,h==="cane"&&r(u.color,14268289),R){const C=a.copy(u.color).clone(),T={Coverlet:1.028,Eider:3.75,Runner:3.9,BenchPad:1.09,BackLinen:1.09,SeatLinen:1.69,Boucle:1.493,LooseSeat:1.53,CurtainPrint:1.22,Drape:1.27}[u.name]||1,j=new Te(x);u.color.set(16777215);const L=v?`
          vec3 board=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
          vec2 patternUv=vec2(board.x+board.z,-board.y)*printScale;
        `:"vec2 patternUv=vMapUv*printScale;";Se(u,v?"printedWall":"print",{inkMask:{value:R},inkColor:{value:C},paper:{value:j},printScale:{value:v?h==="bell"?.928:1.17:h==="briar"?T*.637:T}},_=>{_.fragmentShader=`uniform sampler2D inkMask; uniform vec3 inkColor; uniform vec3 paper; uniform float printScale;
`+_.fragmentShader.replace("#include <map_fragment>",`
            #include <map_fragment>
            ${L}
            vec3 printMask=texture2D(inkMask,patternUv).rgb;
            vec3 dye=mix(paper,inkColor,printMask.r);
            dye=mix(dye,vec3(.163,.231,.12),printMask.g);
            dye=mix(dye,vec3(.72,.409,.127),printMask.b);
            diffuseColor.rgb*=dye;
          `)})}}function i(u){const h=u.clone(),m=u.customProgramCacheKey();return h.customProgramCacheKey=()=>m,h.onBeforeCompile=u.onBeforeCompile,h}function l(u,h){const m=new Map(Ni.map(v=>[v.name,v])),x=[];u.traverse(v=>{if(!v.isMesh)return;const S=m.get(v.material.name);S&&x.push({...S,o:v,original:v.material,last:void 0})});function w(v){let S=!1;for(const z of x){const{area:k,slot:M,o:y,original:R,part:C}=z,T=v[k]?.[M],j=T?.join();if(j===z.last)continue;if(S=!0,z.last=j,y.material!==R&&(h.delete(y.material),y.material.dispose()),!T){y.material=R;continue}const L=i(R);s(L,T,C.group),L.lightMap&&h.add(L),y.material=L}return S}return w}const c=new Map;function f(u){u.traverse(h=>{c.has(h.material)&&(c.delete(h.material),h.material.dispose())})}function p(u,h,m,x=!1){const w=_t[h.kind];let v;pr(h)&&u.add(m.get(h.kind==="FarmTable"?"LongRunner":"TableLinen").clone()),u.traverse(S=>{if(!S.isMesh)return;const z=S.material,k=w&&Object.entries(w.parts).find(([,T])=>T.names.includes(z.name)),M=k&&Pi(w,h.style,k[0]),y=z.name==="BlueSprig"&&h.style?.edge?.[1];if(h.style?.dark&&z.name==="flame"){v=S;return}const R=h.style?.dark&&["Opal","Tulip","Pleat","LanternCore","beeswax"].includes(z.name);if(!M&&!y&&!x&&!R)return;const C=i(z);M&&s(C,M,k[1].group),y&&Se(C,"inkOverride",{},T=>{T.uniforms.flowBlue={value:new Te(y)}}),R&&C.emissive.setScalar(0),x||c.set(C,z),S.material=C}),v?.removeFromParent()}function d(){for(const[u,h]of c)u.envMapIntensity=h.envMapIntensity,u.envMap=h.envMap}function g(u){Se(u,"transfer",{flowerInk:{value:t.briar},flowBlue:{value:new Te(4745093)}},h=>{h.vertexShader=`varying vec2 wareUv;
`+h.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
wareUv=uv;`),h.fragmentShader=`varying vec2 wareUv; uniform sampler2D flowerInk; uniform vec3 flowBlue;
`+h.fragmentShader.replace("#include <color_fragment>",`
        vec3 ceramicMark=texture2D(flowerInk,wareUv).rgb;
        float underglaze=clamp(dot(ceramicMark,vec3(1.485,1.17,.88)),0.,1.);
        diffuseColor.rgb=mix(diffuseColor.rgb,flowBlue,underglaze);
        #include <color_fragment>
      `)})}return{furnish:p,release:f,adjust:d,interior:l,transfer:g}}async function wd(e){const[t,n,a,r,o,s]=await Promise.all([pt("interior"),pt("furniture"),Fe("room-ao",!1),Fe("room-light"),Fe("room-probe"),bd()]);await Promise.all([qt(t),qt(n)]),a.channel=r.channel=1;for(const X of[a,r])X.wrapS=X.wrapT=Qt;const i=t.getObjectByName("Interior"),l=new Set,c=Array.from({length:12},()=>new Kt),f=new Kt(0,0,0,0),p=new Kt(0,0,0,0),d=new ue,g=zu(),u={value:!1},h={value:0};function m(X,N=!1,ae=!1){N&&Se(X,"dimCeiling",{roomFill:{value:d},section:u},Q=>{const le=Oa.lights_fragment_maps.replace("irradiance += lightMapIrradiance;",`
        vec3 place=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;
        if(section&&place.y>2.51)discard;
        float fill=place.x<4.32?roomFill.x:place.z<-.62?roomFill.z:roomFill.y;
        irradiance+=lightMapIrradiance*fill;
      `);Q.fragmentShader=`uniform bool section; uniform vec3 roomFill;
`+Q.fragmentShader.replace("#include <lights_fragment_maps>",le)}),Se(X,N?"lampBounceWall":ae?"lampBouncePerson":"lampBounce",{portraitBounce:{value:d},lamplight:{value:c},daylight:{value:g.dimmers},coldBox:{value:f},coldDoors:{value:p}},Q=>{Q.fragmentShader=`uniform vec3 portraitBounce;uniform vec4 coldBox,coldDoors; uniform vec3 daylight; uniform vec4 lamplight[12];
`+Q.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 local=(vec4(vViewPosition,0.)*viewMatrix).xyz-cameraPosition;
        vec3 facing=(vec4(normal,0.)*viewMatrix).xyz;
        float wing=step(4.32,-local.x);
        float roomIndex=wing*(1.+step(.62,local.z));
        ${ae?"float inside=step(abs(local.x),12.);float pantry=0.;":""}
        float linenFill=roomIndex<.5?daylight.x:roomIndex<1.5?daylight.y:daylight.z;
        outgoingLight-=reflectedLight.indirectDiffuse*(1.-linenFill)*${N?"1.":"inside*(1.-pantry)"};
        vec3 pool=vec3(0.);
        ${N?"":`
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
            pool+=vec3(1.,.681,.416)*energy*${N?".662":"1."};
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
        ${ae?`
          // Warm ceiling light bounced by the white planks and mirror wall.
          float fill=roomIndex<.5?portraitBounce.x:roomIndex<1.5?portraitBounce.y:portraitBounce.z;
          vec3 toPane=normalize(cameraPosition+local);
          vec3 windowLight=normalize(toPane+.68*vec3(toPane.z,.957,-toPane.x));
          float soft=clamp(.18+dot(facing,windowLight)*.779,.02,1.);
          pool+=vec3(1.,.786,.623)*(.055+.31*soft)*max(.099,fill-.18)*inside;
        `:""}
        outgoingLight+=diffuseColor.rgb*pool*(1.-metalnessFactor*.83);
        #include <opaque_fragment>
      `)})}const{flame:x,lining:w,glass:v}=cu(e,n,o),S=nu(e,t,v,m);i.traverse(X=>{if(!X.isMesh||!X.geometry.attributes.uv1)return;const N=X.material;N.aoMap=a,N.aoMapIntensity=.522,N.lightMap=r,N.lightMapIntensity=6.75,["Floorboard","KFloorboard"].includes(N.name)&&N.color.setHex(16049620),["MilkPaint","MainLid","MainEast","MainWest","MainSouth","MainPanel"].includes(N.name)&&N.color.multiplyScalar(1.196),["Hewn","WingBeam","BathBeam"].includes(N.name)&&N.color.setHex(11835257),l.has(N)||(m(N,!0),w(N),N.name==="Mosaic"&&Wf(N,o)),l.add(N)});let z=0;const k=s.interior(t,l);function M(X){k(X)&&z++}e.add(t);const y=wa(16744497,1.32,.22);y.position.set(-2.793,1.045,-1.465),e.add(y);const R=new ka(16744497,2.52,3.68);R.position.set(-2.79,1.153,-1.279),e.add(R);const C=Eu(),{seconds:T,heat:j}=x.material.uniforms,L=hd(e),_=new Set;n.traverse(X=>{if(!X.isMesh)return;const N=X.material,ae=N.name==="flame"||N.name==="LanternCore"||N.name==="beeswax";if(ae&&dd(X),!_.has(N)){if(ae&&pd(N,T),_.add(N),N.envMap=e.environment,N.envMapIntensity=.473,Se(N,"indoorFrame",{},Q=>{Q.fragmentShader=Q.fragmentShader.replace("#include <color_fragment>",`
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
      `)}),N.name==="Hazel"&&(N.visible=!1),N.name==="ChillBulb"&&N.emissive.setRGB(1.393,1.187,.983),N.name==="ColdLiner"&&N.emissive.setRGB(.037,.038,.033),N.name==="Opal"&&Se(N,"opalLamp",{},Q=>{Q.fragmentShader=Q.fragmentShader.replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        float depth=clamp(dot(normal,normalize(vViewPosition)),0.,1.);
        totalEmissiveRadiance*=vec3(.241,.216,.172)+1.36*pow(depth,1.614);
      `)}),["Pleat","Tulip"].includes(N.name)&&Se(N,"lampWeave",{},Q=>{Q.fragmentShader=Q.fragmentShader.replace("#include <emissivemap_fragment>",`
        #include <emissivemap_fragment>
        totalEmissiveRadiance*=.126+diffuseColor.rgb*.948;
      `)}),["CurtainPrint","Hem","Skirt"].includes(N.name)){const Q=N.name==="CurtainPrint",le=N.customProgramCacheKey();N.customProgramCacheKey=()=>le+(Q?"glow":"thread");const Pe=N.onBeforeCompile;N.onBeforeCompile=(he,F)=>{Pe(he,F),he.fragmentShader=he.fragmentShader.replace("#include <opaque_fragment>",`
          outgoingLight+=diffuseColor.rgb*${Q?"vec3(.513,.47,.392)":"vec3(.246,.205,.153)"}*envMapIntensity;
          #include <opaque_fragment>
        `)}}["Teddy","Paw"].includes(N.name)&&Se(N,"felt",{},Q=>{Q.fragmentShader=Q.fragmentShader.replace("#include <opaque_fragment>",`
          vec3 woolEye=normalize(cameraPosition-ws);
          float nap=pow(1.-clamp(dot(wn,woolEye),0.,1.),2.12);
          float window=.38+.45*max(dot(wn,normalize(vec3(-.41,.62,-.65))),0.);
          outgoingLight+=sqrt(max(diffuseColor.rgb,vec3(0.)))*nap*window*envMapIntensity*.72;
          #include <opaque_fragment>
        `)}),N.name==="BlueSprig"&&s.transfer(N),jf(N,o,C),N.name!=="Silvering"&&m(N),["Leaf","Brush","MeadowFlowers"].includes(N.name)&&Se(N,"snowDust",{snowDust:h},Q=>{Q.fragmentShader=`uniform float snowDust;
`+Q.fragmentShader.replace("#include <opaque_fragment>",`
          float ice=(1.-inside)*snowDust*clamp((wn.y+.38)*.61,.065,.751);
          outgoingLight=mix(outgoingLight,vec3(.62,.697,.831)*envMapIntensity,ice);
          #include <opaque_fragment>
        `)})}}),Yu(n.getObjectByName("Cat"),T),ff(n.getObjectByName("Cat"));const B=new Re;B.name="Furniture",e.add(B);const D=new Map;for(const X of n.children)D.set(X.name,X);const b=new ka(16756562,.29,1.52);e.add(b);const P=X=>JSON.stringify(X.style||null);function q(X,N=vt(X),ae=!1){const Q=new Re;return Q.add(D.get(N).clone()),s.furnish(Q,X,D,ae),X.kind==="Curtain"&&Mu(Q,X),Q}function I(X,N=vt(X)){const ae=X.kind,Q=se[ae],le=new Re,Pe=q(X,N);if(le.userData.style=P(X),le.userData.visual=N,le.name=ae,le.add(Pe),ae==="Coffee"&&le.add(fl(T,{value:0},!0)),!(ae==="Blanket"&&X.draped)&&!Q.flat&&!Q.ceiling&&!Q.window&&!Q.wall&&X.hook==null){const he=ae===N&&Q.drape,F=Fo((he?ae==="Throw"?.548:1.433:Q.w)*1.83,(he?.517:Q.d)*1.84,Q.small?.61:.74);he&&ae==="Throw"&&(F.position.z=.21),F.position.y=he?-.006:.0025,Q.small&&(F.material.polygonOffsetFactor=0),he&&(F.material.polygonOffset=!1),F.userData.fx=!0,F.userData.footprint=!0,le.add(F)}if(Q.wall){const he=Fo(Q.w*1.47,Q.h*1.47,.533);he.position.set(.008,Q.h*.451,-Q.d*.5+.003),he.rotation.x=0,he.userData.fx=!0,le.add(he)}if(X.style?.dark)return le;if(Q.ceiling||ae==="Sconce"){const he=wa(16759666,Q.ceiling?1.112:.514,Q.ceiling?.168:.219);he.position.set(0,Q.ceiling?.023:N==="SwanNeck"?.115:.227,Q.ceiling?0:.056),he.userData.fx=!0,le.add(he)}if(ae==="Candle"||ae==="Lamp"||ae==="CornerLamp"||ae==="Lantern"){const he=wa(16757595,ae==="Lamp"?.89:ae==="CornerLamp"?.55:ae==="Lantern"?.372:.193,ae==="Lamp"||ae==="CornerLamp"?.19:.36,ae==="Lantern"?.074:ae==="Candle"?.087:0);he.position.y=ae==="Lamp"?1.297:ae==="CornerLamp"?.371:ae==="Lantern"?.181:.221,he.userData.fx=!0,le.add(he)}return le}const E=new Yn(new It(1,1),new Qs({map:sr(),transparent:!0,color:1445385,depthWrite:!1,opacity:.72,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-3}),1024);E.userData.fx=!0,E.frustumCulled=!1,e.add(E);function U(X,N){const ae={Potting:[.554,.235],Ladder:[.306,.333],Wing:[.304,.312],WindowSeat:[.698,.171],Console:[.497,.174],Bedside:[.186,.158],FarmTable:[.657,.309],Chest:[.389,.168],Bathtub:[.234,.524],Fridge:[.279,.253],Sofa:[.89,.335],Table:[.35,.35],Chair:[.213,.207],Bed:[.736,.998],TeaTable:[.451,.242],Bench:[.6,.23],Shelf:[.5,.14]}[N],Q=(le,Pe,he=.26,F=.003)=>{if(E.count>=1024)return;const H=new Ve().makeRotationX(-Math.PI/2);H.scale(new ue(he,he,1)),H.setPosition(le,F,Pe),E.setMatrixAt(E.count++,H.premultiply(X.matrixWorld))};if(X.userData.visual==="Trestle")for(let le=0;le<3;le++)Q(.48*Math.cos(le*Math.PI*2/3+Math.PI/2),-.48*Math.sin(le*Math.PI*2/3+Math.PI/2),.29);else if(X.userData.visual==="SquareStool")for(const le of[-1,1])for(const Pe of[-1,1])Q(le*.142,Pe*.142,.16);else if(ae)for(const le of[-1,1])for(const Pe of[-1,1])Q(le*ae[0],Pe*ae[1]);if(X.userData.visual==="Stool")for(let le=0;le<3;le++)Q(Math.cos(Math.PI*2*le/3)*.179,-Math.sin(Math.PI*2*le/3)*.179,.177);if(N==="Coffee"&&(Q(-.158,-.065,.27),Q(-.164,.102,.177),Q(.057,-.11,.177),Q(.121,.083,.254)),N==="Lamp"&&Q(0,0,.72),N==="TeaTable")for(const le of[-1,1])for(const Pe of[-1,1])Q(.451*le,.242*Pe,.192,.018)}const Y=new Map,Z=new Map;function J(X,N){return N&&X&&vt(N)===X.userData.visual&&P(N)===X.userData.style}function V(X){const N=new Re;for(const ae of X){if(se[ae.kind].category!==2||Y.has(ae.id))continue;const Q=I(ae);Z.set(ae.id,Q),N.add(Q)}return N}function O(X){gd(X),s.release(X),X.children.filter(N=>N.userData.fx).forEach(N=>{N.isMesh&&N.geometry.dispose(),N.material.dispose()})}let $=[];function de(X,N=X){$=X,z++;const ae=new Map(X.map(F=>[F.id,F])),Q=N===X?ae:new Map(N.map(F=>[F.id,F]));for(const[F,H]of Z)J(H,Q.get(F))||(Z.delete(F),O(H));for(const[F,H]of Y)J(H,ae.get(F))||(H.removeFromParent(),se[H.name].category===2&&J(H,Q.get(F))?Z.set(F,H):O(H),Y.delete(F));L.reset();for(const F of c)F.w=0;d.set(.42,.397,.448);let le=0,Pe=7;for(const F of X){let H=Y.get(F.id);if(!H){const te=Z.get(F.id);J(te,F)?(Z.delete(F.id),te.removeFromParent(),te.visible=!0,te.traverse(me=>{me.isMesh&&(me.visible=!0)}),te.children[0].visible=!0,H=te):H=I(F),H.userData.id=F.id,Y.set(F.id,H),B.add(H)}H.position.set(F.x,F.y,F.z),H.rotation.y=F.angle;const K=H.children.find(te=>te.userData.footprint);if(K&&(K.visible=!!F.parent||Wt(F.x,F.z)),se[F.kind].window&&(H.scale.x=(Tt(F)?.w||1.39)/1.39),!F.style?.dark){if(H.visible&&F.kind==="Pendant"){const te=F.x<4.32?"x":F.z<-.62?"z":"y";d[te]=Math.min(1.12,d[te]+{x:.29,y:.603,z:.552}[te])}if(H.visible&&F.kind==="Pendant"&&le<5){const te=vt(F);c[le++].set(F.x,F.y+.032,F.z,te==="RushPendant"?.628:te==="PorcelainLamp"?.694:.819)}if(H.visible&&F.kind==="Sconce"&&Pe<9&&c[Pe++].set(F.x+.074*Math.sin(F.angle),F.y+(vt(F)==="Sconce"?.246:.107),F.z+.074*Math.cos(F.angle),.168),H.visible&&(F.kind==="CornerLamp"||F.kind==="Lamp")){const te=F.kind==="Lamp",me=c[5+ +te];me.w||me.set(F.x,F.y+(te?1.308:.357),F.z,te?.244:.153)}(F.kind==="Candle"||F.kind==="Lantern")&&L.add(H,F)}}B.updateMatrixWorld(),vd(X,Y,D),g.arrange(X,Y),E.count=0;const he=[];for(const F of Y.values())F.visible&&(Aa(F),Qe(F.position.x,F.position.z)?U(F,F.name):he.push(F));E.userData.interior=E.count;for(const F of he)U(F,F.name);E.instanceMatrix.needsUpdate=!0}de(Tn().filter(X=>se[X.kind].category!==2));function re(X){x.material.uniforms.seconds.value=X,R.intensity=(2.27+.24*Math.sin(X*4.1)+.077*Math.cos(X*13.8))*(1+j.value*.718),y.material.opacity=.057+Math.sin(X*5.1)*.009+.033*j.value,L.animate(X,c,b)}return{get layout(){return $},wicks:L,hatch:S,fixed:t,softLight:m,coldBox:f,coldDoors:p,curtains:g,probe:o,section:u,points:E,silver:C,get revision(){return z},refinish:M,frost:h,items:B,place:de,winterStock:V,make:I,instance:q,studio:s,roots:Y,templates:D,animate:re,warmSurfaces:l,candleLight:b,heat:j,flame:x,glow:y,fire:R}}const Bo=e=>Math.min(1,Math.max(0,e)),Le=(e,t)=>e+(t-e)*Math.random(),dl=2*Math.PI;function xd(e,t,n,a){const{x:r,y:o,z:s,w:i}=n.year.value,{z:l,w:c}=n.weather.value,f=n.night.value,p=n.daytime.value,d=n.dawn.value,g=1-.866*t,u=Bo((-e.z-4.1)/7.7),h=(.715+.173*Math.cos(.552*a)+.112*Math.sin(1.394*a))*g*n.windGain.value,m=.49+.197*Math.sin(2.36*a)+.217*Math.sin(a*.93)+.093*Math.cos(a*3.28),x=Bo(.43+.377*Math.sin(a*1.813+.667*Math.sin(a*.421))+.293*Math.sin(a*3.11-.436)),w=(r*.713+o*.911+s*1.276)*(1-.576*c);return{low:.115*h*(1+.187*i),cut:171+h*113-i*38,air:.009*h*(1+i*.283),frost:i*h*(.025+.012*Math.cos(a*.794)),leaves:.0165*h*m*w*(1-.38*f),foam:g*u*(.014+.048*x)*n.waveScale.value,wash:g*u*(.046+.068*x),shower:l*(1-.739*t),eaves:l*(.233+.622*t+.145*Bo((7.72-Math.max(Math.abs(e.x),Math.abs(e.z)))/2.813)),song:r*(1-f)*(.724+.461*d-.173*p)*g,insects:o*(.421-.285*d-.231*p+.438*f)*g,crackle:s*g*(1-.738*c)}}function Os(e,t){const n=new Float32Array(Math.ceil(e*(t?1.014:1.464))),a=Math.floor(t?Le(2,6):Le(9,26)),r=t?Le(2173,3053):Le(3870,5120),o=Le(.025,.044),s=Le(-.47,.43);let i=0;for(let l=0;l<a;l++){const c=t?Le(.038,.127):o*Le(.328,.779),f=Math.ceil(e*c),p=i,d=r*(t?Le(.873,1.183):Le(.991,1.009)),g=t?d*(s+Le(-.248,.34)):d*.027,u=t?d*Le(-.192,.387):d*.021,h=Le(.51,.997)*(t?1:Math.sin((l+.5)*Math.PI/a)**.53);let m=0,x=0;for(let w=0;w<f;w++){const v=w/f,S=w/e;x=x*.973+Le(-1,1);const z=d+(v-.5)*g+u*Math.sin(v*3.29)+x*(t?4.26:17.16);m+=dl*z/e;const k=Math.sin(v*Math.PI)**(t?1.29:.72),M=t?.036:.381,R=(1-M+M*Le(-.13,1))*(Math.sin(m)+.103*Math.sin(m*1.982+.35)+.121*Math.sin(m*1.053));n[p+w]+=h*k*R*(.89+.11*Math.sin(S*131.7))}i+=t?f+Math.round(e*Le(.006,.047)):Math.round(e*o*Le(.82,1.2))}for(const[l,c]of[[.032,.119],[.064,.064],[.107,.046]]){const f=Math.round(e*l);for(let p=f;p<n.length;p++)n[p]+=c*n[p-f]}return n}function yd(e){const t=new Float32Array(Math.ceil(e*.568));for(let n=0;n<29;n++){const a=Math.floor(Le(0,.463)*e),r=Le(494,2156),o=Le(.005,.016),s=Le(.038,.451)**1.152;for(let i=0;i<o*e*5;i++){const l=i/e/o,c=Le(-1,1),f=Math.sin(dl*r*i/e*(.79+.034*l));t[a+i]+=(.716*c+.284*f)*Math.exp(-l)*s*Math.min(1,23*l)}}return t}function Md(e,t,n,a){const r=n("lowpass",391,0),o=n("bandpass",1249,0),s=n("bandpass",1892,0),i=n("bandpass",2626,0),l=n("lowpass",1067,0),c=n("bandpass",437,0);c.tone.Q.value=8.764,c.source.start(0,2.146);const f=e.createGain(),p=e.createGain(),d=e.createGain(),g=e.createBiquadFilter();g.type="lowpass",g.frequency.value=7840,d.gain.value=0,d.connect(g).connect(t);for(const v of[f,p])v.gain.value=0,v.connect(t);for(const[v,S]of[r,o,s,i,l].entries())S.tone.Q.value=v===1?1.21:v===2?.784:.527,S.source.playbackRate.value=.779+.059*v,S.source.start(0,.537+v*.916);function u(v,S,z,k){const M=e.createBufferSource(),y=e.createGain(),R=e.createBuffer(1,v.length,e.sampleRate);if(R.getChannelData(0).set(v),M.buffer=R,M.connect(y),y.gain.value=S,e.createStereoPanner){const C=e.createStereoPanner();C.pan.value=z,y.connect(C).connect(k)}else y.connect(k);M.start()}let h=0,m=0,x=0;function w(v,S,z,k){const M=xd(v,S,z,k);if(a(r.gain,M.wash,.421),a(c.gain,M.frost,.336),a(c.tone.frequency,419+178*M.low+19*Math.sin(k*.732)+17*Math.sin(k*1.07),.326),a(o.gain,M.foam,.294),a(s.gain,M.leaves,.229),a(i.gain,.023*M.shower,.206),a(l.gain,.053*M.eaves,.183),a(g.frequency,7840-6537*S,.146),a(l.tone.frequency,1267-481*S,.216),a(f.gain,M.song,.123),a(p.gain,M.insects,.132),a(d.gain,.516*M.shower+.391*M.eaves,.145),M.song>.046){if(h||(h=k+.76),k>h){const R=(Math.random()>.547?-1:1)*6.1-v.x,C=5.2-v.z,T=(R*Math.cos(v.yaw)-C*Math.sin(v.yaw))/Math.max(1,Math.hypot(R,C));u(Os(e.sampleRate,!0),Le(.014,.027),.687*T,f),h=k+Le(2.35,5.87)/(1+.58*z.dawn.value)}}else h=0;return M.insects>.053?(m||(m=k+.531),k>m&&(u(Os(e.sampleRate,!1),Le(.009,.019),Le(-.537,.676),p),m=k+Le(1.27,3.144)/(1+.483*z.night.value))):m=0,M.shower>.028&&k>=x&&(u(yd(e.sampleRate),Le(.131,.206),Le(-.641,.731),d),x=k+Le(.276,.428)),M}return w}function kd(){let e,t,n,a,r,o,s,i,l,c=0,f=0,p=0,d,g,u,h=0,m=0,x=0;const w=(b,P,q=.12)=>b.setTargetAtTime(P,e.currentTime,q);function v(b,P,q,I=!0){const E=e.createBufferSource(),U=e.createBiquadFilter(),Y=e.createGain();return E.buffer=n,E.loop=I,U.type=b,U.frequency.value=P,Y.gain.value=q,E.connect(U).connect(Y).connect(t),{source:E,tone:U,gain:Y.gain}}function S(){const b=window.AudioContext||window.webkitAudioContext;if(!b)return;e=new b,t=e.createGain(),t.gain.value=0,t.connect(e.destination),n=e.createBuffer(1,e.sampleRate*5,e.sampleRate);const P=n.getChannelData(0);for(let U=0;U<P.length;U++)P[U]=Math.random()*2-1;const q=v("lowpass",248,.09);r=q.gain,s=q.tone.frequency,q.source.start();const I=v("bandpass",780,.009);a=I.gain,I.source.start(0,1.42);const E=v("lowpass",657,0);o=E.gain,E.source.start(0,2.6),d=v("bandpass",1772,0),d.tone.Q.value=1.53,d.source.start(0,3.66),g=v("bandpass",387,0),g.tone.Q.value=3.2,g.source.start(0,1.04),u=v("highpass",3821,0),u.source.start(0,.23),i=Md(e,t,v,w)}function z(b){if(!e&&!b)try{S()}catch{e=null}e&&(!b&&e.state==="suspended"&&e.resume().catch(()=>{}),w(t.gain,b?0:.42,.062))}function k(b,P,q,I=0){const{source:E,gain:U,tone:Y}=v("lowpass",b,0,!1),Z=e.currentTime+I;Y.frequency.exponentialRampToValueAtTime(b*.37,Z+q),U.setValueAtTime(0,Z),U.linearRampToValueAtTime(P,Z+Math.min(.012,q*.19)),U.exponentialRampToValueAtTime(4e-5,Z+q),E.start(Z,Math.random()*4),E.stop(Z+q+.015)}const M=()=>e?.state==="running"&&t.gain.value>1e-4;function y(){if(!M())return;const{source:b,gain:P,tone:q}=v("lowpass",199,0,!1),I=e.currentTime,E=new Float32Array(1200);for(let U=0;U<E.length;U++){const Y=2.762*U/E.length,Z=.51+.49*Math.cos(Y*149.64+1.72*Math.sin(Y*4.82)),J=Math.abs(Math.sin(3.157*Y+.354));E[U]=.55*(.138+.862*Z*Z)*(.231+.769*J)*Math.min(1,Y*4,(2.762-Y)*1.57)}P.setValueCurveAtTime(E,I,2.762),q.Q.value=2.96,b.start(I,.77),b.stop(I+2.762)}function R(b){M()&&(k(b?491:245,.185,.153),k(b?963:677,.089,.092,.054),b||k(134,.161,.166,.022))}function C(b){M()&&(b?(k(345,.28,.21),k(1231,.076,.237,.023)):(k(213,.37,.24,.534),k(718,.085,.12,.592)))}function T(b){if(!M())return;const{source:P,gain:q}=v("bandpass",b?654:881,0,!1),I=e.currentTime,E=b?.91:.736;q.setValueAtTime(0,I),q.linearRampToValueAtTime(.051,I+.21),q.linearRampToValueAtTime(.039,I+E*.67),q.linearRampToValueAtTime(0,I+E),P.start(I,1.372),P.stop(I+E);for(let U=0;U<4;U++)k(1491+194*U,.035,.079,E*.154*(U+1)+Math.random()*.045)}function j(b){if(M()&&(k(b?247:355,.359,.157),k(1024,.107,.088,.061),b))for(let P=0;P<6;P++)k(1126+Math.random()*2240,.086,.072,.14+Math.random()*.831)}function L(b,P){if(M())if(!b)k(P?1512:2037,.159,.061),k(679,.091,.044,.031);else if(P){const{source:q,tone:I,gain:E}=v("bandpass",1052,0,!1),U=e.currentTime;I.Q.value=.63,E.linearRampToValueAtTime(.083,U+.078),E.exponentialRampToValueAtTime(4e-5,U+.422),I.frequency.exponentialRampToValueAtTime(514,U+.343),q.start(U,1.373),q.stop(U+.435)}else k(3324,.065,.124),k(1429,.089,.363,.041)}function _(b){M()&&(k(b?679:394,.126,.093),k(b?1589:835,.073,.104,b?.126:.027))}function B(b,P){if(!e||e.state!=="running")return;const q=e.currentTime;q<x&&Math.abs(b-h)+Math.abs(P-m)<.093||!b&&!h&&!P&&!m||(x=q+.094,h=b,m=P,w(d.gain,.061*b,.07),w(u.gain,.012*b*(.835+.26*Math.random()),.06),w(g.gain,(.219+.142*Math.sin(q*16.183))*P,.067),w(g.tone.frequency,276+Math.random()*162,.14),M()&&b>.1&&Math.random()<.63&&k(1627+1236*Math.random(),.044*b,.046))}function D(b,P,q,I,E,U){if(!e||e.state!=="running"||t.gain.value<1e-4)return;const Y=e.currentTime;Y>=c&&(c=Y+.096,l=i(b,P,E,Y),w(r,l.low,.344),w(s,l.cut,.223),w(a,l.air,.322));const Z=Math.max(0,1-Math.hypot(b.x+2.79,b.z+1.7)*.145)*P;Y>=p&&(p=Y+(.14+Math.random()*.229)/(1+.53*I),w(o,(.053+Math.random()*.027)*Z*(1+.437*I)),Z>.06&&Math.random()>.29&&k(2500+Math.random()*1900,.114*Z,.012+Math.random()*.067));const J=Math.floor(b.step/Math.PI);if(J!==f&&q&&b.speed>.27){const V=P>.51||b.y>.241&&Math.abs(b.x)<1.7&&b.z<5.52,O=!V&&b.winter>.3;if(k(V?159:277,V?.32:.198,.128),k((V?426:O?2495:1446)*(.88+Math.random()*.23),O?.123:V?.057:.093,O?.211:.146,.025),O&&k(3850,.046,.116,.067),!V&&!O&&l.crackle>.01){const $=l.crackle*U(b.x,b.z);if($>.01){k(3564,.116*$,.167,.012);for(let de=0;de<4;de++)k(2865+Math.random()*1923,.072*$,.039,.024+de*.037+Math.random()*.022)}}}f=J}return{gesture:z,frame:D,purr:y,wood:j,cloth:T,hinge:C,latch:R,valve:_,faucet:B,light:L}}const Ma=e=>e*e*(3-2*e),Ns=(e,t,n)=>e+(t-e)*n,Gs=[[17,8,5,16763810,1.88,.35,.755,11906736,.0127,.79,.215],[-6,24,10,16773084,2.28,.395,.959,12174800,.0087,.728,.121],[-18,9.5,11.5,16761739,2.34,.17,.88,11968137,.009,.766,.28],[-8,17,-15,11127039,.471,.08,.206,4807541,.0149,.871,.508]],Us=new Te(10337521),Vs=new Te(12833243);function Sd({scene:e,day:t,surfaces:n,porch:a,home:r,renderer:o}){const s=t.uniforms;let i=.766,l=0,c=0,f=0;const p=new Set;for(const h of r.templates.values())h.traverse(m=>{m.isMesh&&m.material.envMap&&p.add(m.material)});function d(h,m=0,x=!0){const w=Math.min(Math.floor(h),2),v=Gs[w],S=Gs[w+1],z=Ma(h-w),k=L=>Ns(v[L],S[L],z),M=L=>w===L?1-z:w+1===L?z:0,y=M(3),R=M(1);t.adjust(M(0),R,y,s.year.value),s.daytime.value=R,s.dawn.value=M(0),s.night.value=y,s.winter.value=m;const{x:C,z:T}=s.year.value,j=1-(.091*C+.296*T+.421*m)*(.61+.39*R)*(1-y);x&&t.sun.position.set(k(0),k(1)*j,k(2)),t.sun.color.setHex(v[3]).lerp(new Te(S[3]),z).lerp(Us,.193*m).lerp(new Te(16772312),C*.183*(1-y)).lerp(new Te(16758390),T*.253*(1-y)),l=k(4)*(1-m*.34-.092*C-.159*T),c=k(5)+m*(.085-.03*y)+.023*C+.017*T,t.hemi.groundColor.setHex(10451286).lerp(Vs,.55*m),t.hemi.color.setHex(12768255).lerp(Us,y*.58),e.environmentIntensity=k(6)*(1-.139*m),e.fog.color.setHex(v[7]).lerp(new Te(S[7]),z).lerp(Vs,m*(.36-y*.323)),e.fog.color.lerp(new Te(12833746),C*.254*(1-y)).lerp(new Te(11774616),T*.28*(1-y)),f=k(8)+m*.0065+C*(.0018+.0035*M(0))+T*.0024,g(s.seconds.value),i=k(9)*(1-.046*m);for(const L of["Juniper","Balsam"])for(const _ of n.get(L)||[])_.emissive.setRGB(.019,.017,.011).multiplyScalar(.114+.86*y);for(const L of n.get("LanternCore")||[])L.emissiveIntensity=.53+k(10)*1.85;for(const L of a)L.material.opacity=k(10);for(const L of n.values())for(const _ of L)_.lightMap&&(_.lightMapIntensity=.402+k(10)*4.79);for(const L of p)L.envMapIntensity=.473+R*.041-y*.231;r.frost.value=m,r.studio.adjust();for(const L of r.warmSurfaces)L.lightMapIntensity=6.75-.562*R+.062*y;x&&(o.shadowMap.needsUpdate=!0)}function g(h){const m=Zu(s,h),x=1-.056*m.overcast-.341*m.rain;t.sun.intensity=l*x,t.hemi.intensity=c+.058*m.rain,e.fog.density=f+.0047*m.mist+.007*m.rain}function u(h){const m=$t(h.x,h.z),x=Math.max(Math.min(1.391-Math.abs(m.x),1.331-Math.abs(m.z),3.67+Lt-h.y),Math.min(4.34-Math.abs(h.x),3.18-Math.abs(h.z),3.45-h.y),Math.min(h.x-3.67,7.62-h.x,2.826-Math.abs(h.z),3.19-h.y)),w=ke.smoothstep(x,-.416,.419);return o.toneMappingExposure=Ns(i,.768,w),w}return{set:d,adapt:u,weather:g}}const pl=56,Lo=252,wn=256,Hs=wn/32,Ks=(e,t)=>!Wt(e,t)&&Math.abs(e)<15.6&&Math.abs(t)<15.6,gn=e=>Math.floor(e/Math.PI);class zd{constructor(){this.cells=new Uint8Array(wn*wn*4),this.rows=new Float32Array(Lo*8),this.list=[],this.colour=new Nn(this.cells,wn,wn),this.index=new Nn(this.rows,2,Lo,Nl,Gl),this.clock={value:0},this.rebuild()}rebuild(){const t=this.cells;t.fill(0),this.list.forEach(({x:n,y:a,z:r,fx:o,fz:s,hand:i,birth:l,force:c},f)=>{this.rows.set([n,r,o,s,l,i,a,c],f*8);const p=(16+n)*Hs,d=(16+r)*Hs;for(let g=Math.floor(d-1.8);g<=Math.floor(d+1.8);g++)for(let u=Math.floor(p-1.8);u<=Math.floor(p+1.8);u++){const h=(g*wn+u)*4;t[h+3]=t[h+2],t[h+2]=t[h+1],t[h+1]=t[h],t[h]=f+1}}),this.colour.needsUpdate=this.index.needsUpdate=!0}clear(){this.list.length&&(this.list.length=0,this.rebuild()),this.clock.value=0}advance(t){if(!this.list.length)return;this.clock.value+=Math.max(0,t);let n=!1;for(;this.list.length&&this.clock.value-this.list[0].birth>=pl;)this.list.shift(),n=!0;n&&this.rebuild()}imprint(t,n,a,r,o,s,i=1){const l=Math.hypot(r,o);if(l<1e-4||!Ks(t,a))return!1;const c=this.clock.value;return this.list.push({x:t,y:n,z:a,fx:r/l,fz:o/l,hand:s,birth:c,force:i}),this.list.length>Lo&&this.list.shift(),this.rebuild(),!0}walk(t,n,a,r){if(t.winter<.55||gn(r)===gn(t.step)||r>=t.step||t.speed<.24)return;const o=t.x-n,s=t.z-a,i=Math.hypot(o,s);if(i<1e-4||i>.45||!Ks(t.x,t.z))return;const l=gn(t.step)%2?1:-1,c=-Math.sin(t.yaw),f=-Math.cos(t.yaw),p=o*f-s*c,d=t.yaw+.31*p/i-l*(.079+.027*Math.sin(gn(t.step)*2.04)),g=(Math.PI*gn(t.step)-r)/(t.step-r),u=.071+.012*t.speed,h=l*(.103+.013*Math.cos(gn(t.step)*1.39));this.imprint(n+o*(g+u/i)-f*h,t.y,a+s*(g+u/i)+c*h,-Math.sin(d),-Math.cos(d),l,.93+Math.min(1,t.speed*.24)*.14)}}const Cd=`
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
    float weight=(1.-smoothstep(7.,${pl.toFixed(1)},age))*data.w;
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
}`;function Pd(e,t){t.wrapS=t.wrapT=Qt;const n=new zd,a=new Set;for(const r of e)r.traverse(o=>{!o.isMesh||a.has(o.material)||(a.add(o.material),Se(o.material,"bootSteps",{nearbySteps:{value:n.colour},stepRows:{value:n.index},snowTime:n.clock,bootRelief:{value:t}},s=>{s.fragmentShader=Cd+`
`+s.fragmentShader.replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        vec3 footprintRay=(vec4(vViewPosition,0.)*viewMatrix).xyz;
        vec3 footprintPoint=cameraPosition-footprintRay;
        vec3 trace=pressedSnow(footprintPoint,normalize(footprintRay));
        trace*=1.-smoothstep(5.,10.,length(footprintRay));
        normal=normalize(normal+mat3(viewMatrix)*vec3(trace.x,0.,trace.y));
        float pressure=clamp(trace.z,0.,.85);
        diffuseColor.rgb*=1.-pressure*vec3(.711,.615,.515)+max(-trace.z,0.)*.516;
      `)}))});return n}const Bd={Festoon:[.324,.851],Advent:[1.06,.625],Votive:[.458,.786],StandingStar:[.72,.48],JulTree:[.315,.973],OutdoorTree:[.325,1.017]};function Ld(){return Promise.all([pt("jul"),pt("winter"),kn("drifts-ao"),Fe("boot",!1)])}async function Td({scene:e,day:t,house:n,pivot:a,land:r,yard:o,home:s,renderer:i},[l,c,f,p]){const{winter:d,festive:g}=t.uniforms,u=new Set(c.children.map(F=>F.name)),h=new Map;for(const F of[...l.children,...c.children])h.set(F.name,F),(se[F.name]||F.name==="RoundParcel")&&s.templates.set(F.name,F);const m=h.get("OutdoorTree");m.traverse(F=>{F.material?.name==="Needles"&&(F.material=F.material.clone())}),await Promise.all([qt(l),qt(c)]);const x=await Yt("grain");h.get("Snowman").traverse(F=>{F.material?.name==="Powder"&&(F.material=F.material.clone(),Se(F.material,"carved",{frost:d,wood:{value:x.map},woodN:{value:x.normalMap},woodR:{value:x.roughnessMap}},H=>{H.fragmentShader=`uniform float frost;
        uniform sampler2D wood,woodN,woodR;
      `+H.fragmentShader.replace("#include <map_fragment>",`
        vec2 grainUV=vMapUv*vec2(2.,1.3);
        vec3 grain=texture2D(wood,grainUV).rgb;
        vec3 chalk=mix(vec3(.28,.142,.057),vec3(.875,.797,.664),smoothstep(.12,.77,grain.g));
        diffuseColor*=mix(vec4(chalk*(.65+.35*grain),1.),texture2D(map,vMapUv),frost);
      `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        roughnessFactor=mix(.94*texture2D(woodR,grainUV).g,roughnessFactor,frost);
      `).replace("#include <normal_fragment_maps>",Oa.normal_fragment_maps.replaceAll("texture2D( normalMap, vNormalMapUv )","mix(texture2D(woodN,grainUV),texture2D(normalMap,vNormalMapUv),frost)"))}))});const w=[0,1,2,3].map(F=>"PebbleSnow"+F),v=["StoneSnow",...w,"HouseSnow","BarnSnow"].map(F=>h.get(F));for(const F of v)F.traverse(H=>{H.isMesh&&(H.material=H.material.clone())});h.get("Drifts").traverse(F=>{!F.isMesh||!F.geometry.attributes.uv1||(F.material=F.material.clone(),F.material.aoMap=f,F.material.aoMapIntensity=.699)}),await Do(l,o.time),await Promise.all([Fr(o.root,d),Fr(m,d)]);const S=new Set;for(const F of[r.grass,r.roofs])rn(F,d,"grass",S);for(const F of[n,o.barn])rn(F,d,"turf",S);rn(c,d,"winter",S),rn(l,g,"jul",S);const z={value:0},k=new Set,M=[r.field,...[0,1,2,3].map(F=>o.groups["Rock"+F])];for(const F of[c,...M,n,o.groups.Picket,o.groups.Pier,o.groups.Rail])F.traverse(H=>{if(!H.isMesh||k.has(H.material))return;const K=H.material;!M.includes(F)&&!["Powder","Linen","Falu","Ochre","Steps","Juniper","Balsam","Earth"].includes(K.name)||(k.add(K),Se(K,"lamplight",{pool:z},te=>{te.fragmentShader=`uniform float pool;
`+te.fragmentShader.replace("#include <lights_fragment_end>",`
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
      `)}))});h.get("JulTree").traverse(F=>{F.material?.name==="Needles"&&(F.material.emissiveMap=F.material.map,F.material.emissive.setRGB(.226,.216,.149))});const y=new Map;l.traverse(F=>{if(!F.isMesh)return;const H=F.material;if(["StarPaper","Perforations","Pear","JulFlame"].includes(H.name)){F.castShadow=!1;const K={StarPaper:16756053,Perforations:16772261,Pear:16767379,JulFlame:16767372};H.emissive.setHex(K[H.name]),y.set(H,H.name),H.name==="StarPaper"&&!H.userData.folded&&(H.userData.folded=!0,Se(H,"pleats",{},te=>{te.fragmentShader=te.fragmentShader.replace("#include <emissivemap_fragment>",`
            #include <emissivemap_fragment>
            #ifdef USE_COLOR
              totalEmissiveRadiance*=vColor.rgb*vColor.rgb;
            #endif
          `)}))}(H.name==="Cable"||H.name==="Ribbon")&&(F.castShadow=!1)}),c.traverse(F=>{F.isMesh&&(F.castShadow=!1,F.receiveShadow=!0,F.material.normalScale.set(.37,-.37))});const R=new Re,C=new Re;R.name="Jul",C.name="Winter",e.add(R,C);const T=F=>u.has(F)?C:R,j=[],L=new Map,_=sc(g),B=rc(d);R.add(_.points),C.add(B);for(const[F,H]of h)H.userData.spots&&L.set(F,JSON.parse(H.userData.spots).map(K=>new ue(...K)));function D(F,H,K=j){if(L.has(F))for(const te of L.get(F))K.push([...te.clone().applyMatrix4(H).toArray(),...Bd[F]])}function b(F,H=new Ve,K=T(F)){const te=new Re;return te.name=F,te.applyMatrix4(H),te.add(h.get(F).clone()),K.add(te),D(F,H),te}function P(F,H){const K=fn(h.get(F),H,T(F));if(K.name=F,F==="Festoon")for(const te of H)D(F,te);for(const te of K.children)te.castShadow=!1;return K}const q=Rc([...M,h.get("Drifts"),h.get("StoneSnow")]),I=Pd([h.get("Drifts"),...v],p),E=b("Drifts");b("HouseSnow"),b("BarnSnow",Ht(Zt)),b("ShedSnow",Ht(dt)),P("PierSnow",o.transforms.Pier),P("RailSnow",o.transforms.Rail),P("PicketSnow",o.transforms.Picket);const U=w.map((F,H)=>P(F,o.transforms["Rock"+H].filter(K=>K.elements[14]<-10.22)));P("StoneSnow",o.stones.map(F=>Ge(F.x,F.y-.014,F.z,F.yaw,F.w,.876,F.d))),b("Julenek",Ge(-1.428,1.179,4.799,.21));const Y=b("Wreath",Ge(.524,1.427,.132,0,.943),a);b("Stockings",Ge(-2.793,2.867,-2.256,0,1.073));const Z=[],J=[];for(const F of xi){const H=F.angle!==0,K=F.z<0?1:-1,te=H?F.x-.109*Math.sign(F.x):F.x,me=H?F.z:F.z+.114*K,ze=H?.339:F.x<0?.396:-.391;Z.push(Ge(F.x,2.182,F.z,F.angle)),J.push(Ge(te+(H?0:ze),1.293,me+(H?ze:0),F.angle))}for(const[F,H]of[["Advent",Z],["Votive",J]]){P(F,H);for(const K of H)D(F,K)}const V=[];function O(F,H,K,te=1){const me=new ue(...F),ze=new ue(...H).sub(me).divideScalar(K),Me=new Pt().setFromUnitVectors(new ue(1,0,0),ze.clone().normalize()),ye=new ue(ze.length(),te,1);for(let Be=0;Be<K;Be++)V.push(new Ve().compose(me.clone().addScaledVector(ze,Be),Me,ye))}function $(F,H,K,te,me,ze){const Me=Math.abs(F-te)<.01,ye=Me?.116*Math.sign(F):0,Be=Me?0:.106;O([F+ye,H+1.042,K+Be],[te+ye,me+1.042,ze+Be],1,.871)}for(const[F,H,K,te]of ir){const me=Math.round(Math.hypot(K-F,te-H)/1.74);let ze=F,Me=H;for(let ye=1;ye<=me;ye++){const Be=F+(K-F)*ye/me,Ze=H+(te-H)*ye/me;$(ze,Ce(ze,Me),Me,Be,Ce(Be,Ze),Ze),ze=Be,Me=Ze}}for(const F of[-1,1])O([1.741*F,3.028,3.987],[4.871*F,3.028,3.987],2,.897),O([0,3.641,5.247],[1.831*F,2.789,5.247],1,1.151),O([4.983*F,5.248,0],[4.983*F,3.081,3.972],3,.916),O([4.983*F,5.248,0],[4.983*F,3.081,-3.972],3,.916);for(const F of[-1,1])O([4.851,3.072,3.349*F],[8.047,3.072,3.349*F],2,.902),O([8.151,4.485,0],[8.151,3.094,3.343*F],2,.913);O([-4.868,3.021,-3.991],[4.868,3.021,-3.991],6),P("Festoon",V);const de=new ka(16760168,0,3.61),re=new ka(16757349,0,3.04);re.position.set(2.427,1.729,2.807),e.add(de,re);const X=[r.grass,r.roofs],N=new Map,ae=[];function Q(F,H){const K=N.get(F);if(!K||K.name!=="PileSnow"||K.userData.gaps===H)return;const te=K.children[0];if(te.isMesh){if(K.userData.gaps=H,ae[0]||(ae[0]=te.geometry),!ae[H]){const me=ae[0].clone(),ze=me.attributes.position,Me=new ln(new Float32Array(3*ze.count),3);for(let ye=0;ye<ze.count;ye++){const Be=ze.getX(ye)*te.scale.x+te.position.x;let Ze=Math.abs(Be)>.258?1:0;for(let Oe=0;Oe<4;Oe++)if(!(H&1<<Oe)){const ne=Math.abs(Be-.103*(Oe-1.5));Ze=Math.max(Ze,1-ke.smoothstep(ne,.033,.119))}const tt=1-Ze;Me.setXYZ(ye,ze.getX(ye),ze.getY(ye)-.089*Math.min(1,tt)/te.scale.y,ze.getZ(ye))}me.setAttribute("position",Me),me.deleteAttribute("normal"),me.computeVertexNormals(),me.computeBoundingSphere(),me.computeBoundingBox(),ae[H]=me}te.geometry=ae[H]}}let le=!1;function Pe(F){q(F,s.roots);const H=[],K=new Set;le=!1;for(const te of F){const{id:me,kind:ze,x:Me,y:ye,z:Be,angle:Ze}=te;if(s.roots.get(me)?.visible){if(se[ze].cap){if(Wt(Me,Be))continue;const tt=se[ze].cap;N.get(me)?.name!==tt&&(N.get(me)?.removeFromParent(),N.set(me,b(tt)));const Oe=N.get(me);Oe.position.set(Me,ye,Be),Oe.rotation.y=Ze,K.add(me)}L.has(ze)&&(D(ze,Ge(Me,ye,Be,Ze),H),!le&&ze==="JulTree"&&(de.position.set(Me+.367,ye+1.879,Be+1.091),le=!0))}}for(const[te,me]of N)K.has(te)||(me.removeFromParent(),N.delete(te));_.reset([...j,...H])}function he(F){const H=d.value,K=g.value,te=K>0;(R.visible!==te||C.visible!==H>0)&&(i.shadowMap.needsUpdate=!0),R.visible=Y.visible=te,C.visible=H>0;for(const ye of X)ye.visible=H<1;const me=t.uniforms.night.value;if(C.visible&&(B.material.uniforms.height.value=i.domElement.height,B.material.uniforms.seconds.value=F,B.material.uniforms.lightness.value=1.162-me*.528),!te){for(const ye of y.keys())ye.emissiveIntensity=0;_.uniforms.brightness.value=0,de.intensity=re.intensity=z.value=0;return}const ze=t.uniforms.daytime.value,Me=.844+.664*me-.473*ze;for(const[ye,Be]of y)ye.emissiveIntensity=K*Me*{StarPaper:1.235,Perforations:4.31,Pear:5.53,JulFlame:7.42}[Be];z.value=Me*K,de.intensity=le?.849*Me*K:0,re.intensity=.826*Me*K,_.uniforms.height.value=i.domElement.height,_.uniforms.brightness.value=Me}return{tracks:I,bankCaps:U,group:R,snow:C,wreath:Y,settlePile:Q,drifts:E,position:Pe,update:he,flakes:B,halos:_,summer:X,treeLamp:de,cottageLamp:re}}new URLSearchParams(location.search);const vn=!1,Xe=A("world"),be=Ff(We),bn=kd();async function Rd(){Ul.onProgress=(G,ce,W)=>hn(3+80*ce/Math.max(W,1)),hn(3);const e=new Vl({canvas:Xe,antialias:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});e.setSize(innerWidth,innerHeight,!1),e.shadowMap.enabled=!0,e.shadowMap.type=Hl,e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0,e.toneMapping=Kl,e.outputColorSpace=Wa;const t=new Pn,n=new Mn(59,innerWidth/innerHeight,.045,580),[a,r,o,s,i,l,c,f,p,d]=await Promise.all([pt("house"),rd(t,e),lc(t),wd(t),pc(t),kn("house-ao"),kn("house-light",!0),Ld(),Yt("shingle"),Ac(),ac(),dc()]),g=await qt(a);for(const G of s.templates.values())G.traverse(ce=>{ce.isMesh&&(ce.material.envMap=t.environment)});a.getObjectByName("House").traverse(G=>{!G.isMesh||!G.geometry.attributes.uv1||(G.material.aoMap=l,G.material.aoMapIntensity=.64,G.material.lightMap=c,G.material.lightMapIntensity=1.329)}),a.getObjectByName("Panes").traverse(G=>{G.isMesh&&(G.castShadow=G.receiveShadow=!1,G.material.dispose(),G.material=r.glass)}),i.storeGlass.traverse(G=>{G.isMesh&&(G.castShadow=G.receiveShadow=!1,G.material=r.glass)}),t.add(a);const u=fl(r.uniforms.seconds,r.uniforms.night);u.position.set(-2.81,6.745,-.57),t.add(u);const h=new Re;h.position.set(-.524,.456,3.211),h.add(a.getObjectByName("Door")),t.add(h);const m=new Re;m.add(s.fixed.getObjectByName("Pocket")),t.add(m);const x=[];for(const G of[-1,1]){const ce=wa(16760173,.89,.28);ce.position.set(.922*G,2,3.48),t.add(ce),x.push(ce)}hn(85);const w={renderer:e,smoke:u,audio:bn,scene:t,camera:n,house:a,land:o,yard:i,day:r,surfaces:g,home:s,pivot:h,slider:m,porch:x,state:be,sync:Gt,editorUI:fa},v=await Td(w,f);Zc(w,v,p);const S=w.flora=Wc(w,d),z=w.rain=oc(w),k=Sd(w),M=new Bc(fr(i)),y=jc(be,r.uniforms);M.winter=r.uniforms.year.value.w,M.reset();const R=Iu({house:a,land:o,yard:i,jul:v,home:s,body:M}),C=w.solar=Qc(w,R);w.sitter=xf({...w,body:M},We);const T=Nu(w,v,M,R),j=ud(e,t,n,s,r);let L="loading",_="start",B=2.78,D=performance.now(),b=0,P=!1,q=!1,I=0,E=0,U=null;const Y=new Set,Z=matchMedia("(prefers-reduced-motion: reduce)");let J=!1;function V(G,ce){G!==J&&(J=G,document.body.toggleAttribute("data-inspect",G));const W=G?Math.min(56,Math.max(27,24/n.aspect)):63;n.fov!==W&&(n.fov=ke.damp(n.fov,W,22,ce),(Z.matches||Math.abs(n.fov-W)<.07)&&(n.fov=W),n.updateProjectionMatrix())}function O(G,ce){const W=n.fov===63?1:Math.tan(n.fov*Math.PI/360)/Math.tan(63*Math.PI/360);M.look(G*W,ce*W)}const $=()=>{const G=Df(be,We);A("saved").textContent=G?"已自动保存到这台设备":"请手动导出存档"},de=fa.photos=Gu(w),re=Ku(be,$,n),X=Vu(w),N=await Ru(w,m);let ae=null,Q=!1,le=null,Pe=null;function he(){const G=le?be.layout.map(ce=>ce.id===le.id?le:ce):be.layout;return Ko({...be,layout:G,christmas:be.christmas||r.uniforms.festive.value>0},M.winter)}function F(G=!0){s.refinish(Pe||be.rooms);const ce=he();s.place(ce,be.layout),M.updateItems(ce.filter(W=>s.roots.get(W.id)?.visible)),te.arrange(ce),me.arrange(ce),v.position(ce),G&&(e.shadowMap.needsUpdate=!0)}function H(G=!0){F(G),$()}const K=mu({scene:t,home:s,camera:n,body:M,state:be,notify:We,apply:H,ui:fa,studio:re,plan:N,turn:X,previewRoom:G=>{Pe=G,s.refinish(G||be.rooms)},preview:G=>{le=G,F()},changed:()=>F()}),te=eu({...w,body:M},We);M.accessible=te.available;const me=$f(w,We),ze=cf(w),Me=yu({...w,body:M,jul:v},We);let ye="walk";const Be=qf(w,{save:$,leave(G){ye==="walk"&&!vn?Rt("walk"):De(ye),ye==="pause"&&A("menuCloset").focus({preventScroll:!0}),G&&We("已换好，去镜子前看看吧")}});function Ze(){if(!(Be.active||!["walk","start","pause"].includes(L)))return ye=L,De("wardrobe"),bn.faucet(0,0),Be.start()}const tt=Lu({...w,openCloset:Ze,editor:K,body:M,water:me,pets:ze,hearth:Me,cupboards:te},We),Oe=Uu({state:be,photos:de,studio:re,editor:K,turn:X,pressed:Y,save:$,worldPointer:xe});F();const ne=()=>L==="walk"||L==="build";function fe(){const G=n.aspect<1.12,ce=G?-1.31:-2.978;n.position.set(-3.657,1.69,G?14.97:14.472),n.lookAt(ce,G?2.15:2.46,.418),n.fov=G?64:54,n.updateProjectionMatrix()}function ve(){Be.invalidate(),X.invalidate(),N.resize();const G=be.quality,ce=Math.min(devicePixelRatio,Math.sqrt({high:164e4,medium:111e4,low:612e3}[G]/(innerWidth*innerHeight))),W=Math.max(2,Math.floor(innerWidth*ce)),pe=Math.max(2,Math.floor(innerHeight*ce));e.setSize(W,pe,!1),n.aspect=innerWidth/innerHeight,L==="start"&&fe(),n.updateProjectionMatrix(),j.size(W,pe,G);const je={high:2048,medium:1536,low:768}[G],et=r.sun.shadow;et.mapSize.width!==je&&(et.mapSize.set(je,je),et.map?.dispose(),et.map=null,e.shadowMap.needsUpdate=!0)}function xe(G,ce,W){fa.cursor(G,ce,W),K.pointer(G,ce)}function _e(G,ce=!1){L!=="build"||Oe.active||re.editing||(ae=null,Y.clear(),P=!1,N.toggle(G,ce),G||M.pose(n),K.enable(!0),xe(innerWidth*.5,innerHeight*.5,!1))}function nt(){if(Y.clear(),!N.active||K.carrying)return K.renovate();_e(!1),K.renovate(N.mid,()=>_e(!0,!0))}function De(G){const ce=L;G!=="pause"&&G!=="walk"&&G!=="wardrobe"&&M.rest?.rise(!0),Me.cancel(),tt.reset(),Oe.close(),ae=null,re.editing&&re.finish(!1),G==="pause"&&ce!=="wardrobe"&&(Q=N.active),N.active&&(N.toggle(!1),M.pose(n)),G==="pause"&&ce!=="pause"&&ce!=="wardrobe"&&(_=ce),U=null,G==="walk"&&ce==="start"&&!vn&&!matchMedia("(prefers-reduced-motion: reduce)").matches&&(U={position:n.position.clone(),rotation:n.quaternion.clone(),fov:n.fov,start:performance.now()}),J&&(J=!1,document.body.removeAttribute("data-inspect")),L=G,Y.clear(),P=!1,document.body.dataset.mode=G,A("menu").hidden=G!=="pause",A("confirmation").hidden=!0,A("reticle").removeAttribute("style"),A("reticle").hidden=!1,A("reticle").classList.remove("bad"),K.enable(G==="build"),w.sitter.hold(null),G!=="walk"&&document.pointerLockElement&&document.exitPointerLock?.(),G==="start"&&fe(),ne()&&(n.fov=63,n.updateProjectionMatrix(),M.pose(n),G==="build"&&(ce==="pause"&&Q?_e(!0,!0):xe(innerWidth/2,innerHeight/2,!0)),Q=!1),G==="pause"&&(A("resume").firstChild.nodeValue=_==="build"?"继续布置":_==="start"?"返回首页":"继续散步",A("menu").querySelector(".panel").scrollTop=0,A("close").focus({preventScroll:!0})),G!=="pause"&&document.activeElement instanceof HTMLElement&&document.activeElement.blur()}function Ie(){bn.gesture(be.muted)}function Mt(){if(!(!Xe.requestPointerLock||document.pointerLockElement))try{Xe.requestPointerLock()?.catch(()=>{})}catch{}}function Rt(G){De(G),Ie(),G==="walk"&&Mt()}function en(){L==="pause"?Rt(_):De("pause")}function Rn(G=B,ce=!0,W=ce&&L==="walk"&&!U){if(Be.active)return Be.render(G,!ce),e.info.render;if(s.curtains.advance(G,r.uniforms.night.value,!1,r.uniforms.festive.value,C.touch),te.update(G),me.update(G),ze.update(G),Me.update(G),k.weather(G),z.update(N.active||X.active),v.update(G),S.update(G),X.active)return X.render(),e.info.render;if(N.active)return s.animate(G),ce&&bn.frame(M,k.adapt(M),ne(),Me.heat,r.uniforms,S.october.leafCover),(ce||vn)&&!Oe.active&&K.aim(),e.info.reset(),N.render(j,M),e.info.render;const pe=k.adapt(n.position);if(M.winter<1&&o.around(n),s.animate(G),r.north.paint(G,r.uniforms.night.value,be.aurora),i.burden.value=M.winter,o.wind.value=i.time.value=r.uniforms.seconds.value=G,ce&&bn.frame(M,pe,ne(),Me.heat,r.uniforms,S.october.leafCover),L==="build"&&(ce||vn)&&!Oe.active&&K.aim(),_a(s.roots,n,M),L==="walk"&&(ce||vn)&&!U&&(tt.update(G,!1),A("area").textContent!==tt.location&&(A("area").textContent=tt.location),A("seatKey").hidden=!M.rest),M.winter){const{x:je,z:et}=n.position,Ae=Math.hypot(je,Math.max(0,5.3-et,et-15.53))>5.08;v.drifts.traverse(ht=>{ht.isMesh&&Bn(ht,Ae)})}e.info.reset(),C.refresh()&&_a(s.roots,n,M),w.sitter.hold(K.held),K.held?K.withoutPreview(()=>T.update(G,W)):T.update(G,W),R.update(n),Me.showHand((ce||vn)&&L==="walk"&&!U);try{j.render(ce&&L==="walk"&&!U)}finally{R.release(),Me.showHand(!1)}return e.info.render}function Ka(){const G=M.swing*Ma(M.door)*Math.PI*.5,ce=M.slider*1.106,W=Ma(M.store)*Math.PI*.507;h.rotation.y!==G&&(C.touch(h),h.rotation.y=G,C.touch(h)),m.position.x!==ce&&(C.touch(m),m.position.x=ce,C.touch(m)),i.storeDoor.rotation.y!==W&&(C.touch(i.storeDoor),i.storeDoor.rotation.y=W,C.touch(i.storeDoor))}function Sr(G){if(requestAnimationFrame(Sr),document.hidden||(!ne()||Oe.active)&&G-b<1e3/28)return;const ce=(G-D)*.001,W=Math.min(.068,ce);if(D=b=G,B+=W,Be.active){Rn();return}M.winter&&v.tracks.advance(ce);const pe=r.uniforms.festive.value,je=r.uniforms.year.value.x,et=r.uniforms.year.value.z;if(y.advance(Math.min(.145,ce))){const{year:{value:Ae},festive:{value:ht}}=r.uniforms;if(M.winter!==Ae.w||je!==Ae.x||et!==Ae.z){const lt=Math.max(Math.abs(aa.x-Ae.x),Math.abs(aa.z-Ae.z),Math.abs(aa.w-Ae.w)),ct=Ae.lengthSq()===1||lt>.028&&B-Cr>.087;ct&&(Cr=B),Pr(ct)}pe>0!=ht>0&&F()}if(ne()&&!X.active&&!Oe.active&&!re.viewing){const Ae=lt=>+Y.has(lt),ht=Ae("ShiftLeft")||Ae("ShiftRight");if(N.active){const lt=Ae("KeyA")-Ae("KeyD"),ct=Ae("KeyW")-Ae("KeyS"),Fn=(ht?800:440)*W;(lt||ct)&&N.pan(lt*Fn,ct*Fn)}else{const{x:lt,z:ct,step:Fn}=M;M.update(W,Ae("KeyD")-Ae("KeyA"),Ae("KeyW")-Ae("KeyS"),ht,L==="walk"&&!!Ae("KeyF"))&&Ka(),v.tracks.walk(M,lt,ct,Fn),o.trail.settle(W),Wt(M.x,M.z)||o.trail.walk(M,lt,ct,Fn),M.pose(n)}if(U){const lt=Math.min(1,Math.max(0,(G-U.start)/811)),ct=1-Ma(lt);n.position.lerp(U.position,ct),n.quaternion.slerp(U.rotation,ct),n.fov=63+ct*(U.fov-63),n.updateProjectionMatrix(),lt>=1&&(U=null)}else L==="walk"&&V(!!Ae("KeyZ"),W)}Rn()}function na(G){be.time=G,k.set(G,M.winter),Gt(be),$()}function zr(){be.muted=!be.muted,Ie(),Gt(be),$(),We(be.muted?"已静音":"环境声已开启")}const aa=r.uniforms.year.value.clone();let Cr=0;function Pr(G,ce=!1){G&&aa.copy(r.uniforms.year.value);const W=r.uniforms.year.value.w,pe=M.winter!==W;M.winter=W,(pe||ce)&&((!W||ce)&&v.tracks.clear(),(W===1||ce)&&o.trail.clear(),F(G)),k.set(be.time,W,G)}function Br(G,ce=be.christmas){be.season=G,be.christmas=ce,y.reset(),Pr(!0,!0)}function Ya(G=Si(be.season)){be.season!==G&&(be.season=G,$(),Gt(be))}function Xa(){if(Me.cancel(),tt.reset(),be.christmas=!be.christmas,be.christmas){const G=be.layout.length-Ko(be).length;G>0&&We(G+" 件节日摆件的位置被占用，腾空后会自动放回",3710)}K.enable(L==="build"),ae=null,L==="build"&&xe(innerWidth/2,innerHeight/2,!N.active),$(),Gt(be)}function Ja(){K.withoutPreview(()=>Rn(B,!1)),Xe.toBlob(G=>{if(!G)return We("照片保存失败，请再试一次");wr(G,"Fjordly-"+new Date().toISOString().slice(0,19).replaceAll(":","-")+".png"),We("照片已保存")},"image/png")}function Lr(){o.trail.clear(),M.reset(),Ka(),M.pose(n),n.fov=63,n.updateProjectionMatrix()}function Tr(G){me.clear(),Me.clear(),te.clear(),K.cancel(),K.clearHistory(),Object.assign(be,G),Br(be.season),$(),ve(),Gt(be),Ie(),_==="start"?fe():Lr()}function hl(){const G=Yc(()=>_);window.addEventListener("resize",ve),document.addEventListener("visibilitychange",()=>{Y.clear(),document.hidden&&ne()&&De("pause"),document.hidden?bn.gesture(!0):L!=="start"&&Ie()}),window.addEventListener("blur",()=>{Y.clear(),P=!1,ae=null}),document.addEventListener("pointerlockchange",()=>{L==="walk"&&!document.pointerLockElement&&De("pause"),L!=="walk"&&document.pointerLockElement&&document.exitPointerLock()}),document.addEventListener("pointerlockerror",()=>{L==="walk"&&We("按住鼠标拖动环顾，点击画面可重新锁定")}),Xe.addEventListener("contextmenu",W=>W.preventDefault()),Xe.addEventListener("pointerdown",W=>{X.active||(L==="build"&&W.button===0&&!re.editing?(xe(W.clientX,W.clientY,!0),N.active&&K.hand?K.take(!0)?(ae={x:W.clientX,y:W.clientY,id:W.pointerId},Xe.setPointerCapture?.(W.pointerId)):(P=!0,q=!1,I=W.clientX,E=W.clientY,Xe.setPointerCapture?.(W.pointerId)):K.put()):(L==="walk"&&!document.pointerLockElement||L==="build"&&(W.button===2||re.editing&&W.button===0))&&(P=!0,q=!1,I=W.clientX,E=W.clientY,Xe.setPointerCapture?.(W.pointerId),W.preventDefault()))}),Xe.addEventListener("pointerup",W=>{if(ae?.id===W.pointerId){const pe=Math.hypot(ae.x-W.clientX,ae.y-W.clientY);if(ae=null,K.carrying&&pe>=4){const je=document.elementFromPoint(W.clientX,W.clientY)===Xe;xe(W.clientX,W.clientY,je),je?K.put():K.enable(!0)}}L==="walk"&&P&&!q&&Mt(),P=!1}),Xe.addEventListener("lostpointercapture",W=>{ae?.id===W.pointerId&&(ae=null),P=!1,L==="build"&&xe(W.clientX,W.clientY,document.elementFromPoint(W.clientX,W.clientY)===Xe)}),document.addEventListener("mousemove",W=>{L==="walk"&&document.pointerLockElement===Xe&&O(W.movementX,W.movementY)}),document.addEventListener("pointermove",W=>{Oe.active||X.active||(P&&ne()&&(re.viewing?re.drag(W.clientX-I,W.clientY-E):N.active?N.pan(W.clientX-I,W.clientY-E):O(W.clientX-I,W.clientY-E),Math.abs(W.clientX-I)+Math.abs(W.clientY-E)>1&&(q=!0),I=W.clientX,E=W.clientY),L==="build"&&xe(W.clientX,W.clientY,W.target===Xe&&!P))});let ce=-1/0;document.addEventListener("wheel",W=>{if(L!=="build"||re.editing||Oe.active)return;if(N.active&&W.target===Xe){W.preventDefault();const je=W.deltaY*(W.deltaMode===1?16:1);N.zoom(Math.exp(-je*(W.ctrlKey?.012:.002)),W.clientX,W.clientY);return}if(W.ctrlKey||(W.preventDefault(),performance.now()-ce<119))return;ce=performance.now();const pe=Math.abs(W.deltaY)>Math.abs(W.deltaX)?W.deltaY:W.deltaX;pe&&K.step(Math.sign(pe))},{passive:!1}),document.addEventListener("keyup",W=>Y.delete(W.code)),document.addEventListener("keydown",W=>{const pe=W.code;if(Be.active){Be.keys(W);return}if(Oe.active){Oe.key(W);return}if(re.editing){if(pe==="Escape"||pe===(re.viewing?"KeyH":"KeyF")||pe==="Enter"&&W.target===document.body)W.preventDefault(),W.repeat||re.finish(pe!=="Escape");else if(pe==="KeyP"&&!W.metaKey&&!W.ctrlKey&&!X.active)Ja();else if(pe==="Tab"){const je=[...A("studio").querySelectorAll("button,input")].filter(Ae=>!Ae.disabled&&Ae.offsetParent),et=je.indexOf(document.activeElement);(et<0||W.shiftKey&&et===0||!W.shiftKey&&et===je.length-1)&&(W.preventDefault(),je[W.shiftKey?je.length-1:0]?.focus())}else!X.active&&!re.viewing&&!W.ctrlKey&&!W.metaKey&&!W.altKey&&Y.add(pe);return}if(L==="pause"&&G.active()&&pe!=="Tab"){pe==="Escape"&&!W.repeat&&(W.preventDefault(),G.back());return}if(pe==="Escape"&&N.active&&!K.hand){ae=null,K.enable(!0);return}if(pe==="Escape"&&K.picking){K.paint();return}if(pe==="Tab"&&L==="pause"){const je=[...A("menu").querySelectorAll("button,input,a[href],[tabindex]")].filter(ht=>ht.tabIndex>=0&&ht.offsetParent&&!ht.disabled),et=je.indexOf(document.activeElement),Ae=et<0?W.shiftKey?je.length-1:0:(et+(W.shiftKey?-1:1)+je.length)%je.length;W.preventDefault(),je[Ae]?.focus();return}if((W.metaKey||W.ctrlKey)&&pe==="KeyZ"&&ne()){W.preventDefault(),W.repeat||(Me.holding?Me.cancel():K.held?K.cancel():(M.rest?.rise(!0),K.undo(W.shiftKey)),tt.reset());return}if(!(W.altKey||W.metaKey||W.ctrlKey||W.isComposing)&&(ne()&&Y.add(pe),!W.repeat)){if(pe==="Escape"){if(!A("confirmation").hidden){A("confirmation").hidden=!0;return}document.pointerLockElement===Xe?document.exitPointerLock():en()}if(L==="walk"&&tt.key(pe,W.shiftKey,B)){W.preventDefault();return}pe==="KeyI"&&Ze(),pe==="KeyM"&&zr(),pe==="KeyP"&&Ja(),pe==="KeyC"&&(Ie(),Xa()),pe==="KeyT"&&(Ie(),Ya()),pe==="KeyB"&&L!=="pause"&&Rt(L==="build"?"walk":"build"),pe==="KeyQ"&&L==="walk"&&Rt("build"),L==="build"&&(pe==="KeyQ"&&_e(!N.active),pe==="KeyV"&&K.repeat(),pe==="KeyH"&&nt(),pe==="KeyG"&&(W.preventDefault(),Oe.open()),pe==="KeyF"&&K.paint(!0),pe==="KeyR"&&K.rotate(W.shiftKey),pe==="KeyX"&&K.remove(),pe==="KeyE"&&K.take(),(pe==="Digit1"||pe==="Digit2"||pe==="Digit3")&&K.tab(+pe.at(-1)-1))}}),A("menuCloset").onclick=Ze,A("start").onclick=()=>Rt("walk"),A("overlook").onclick=()=>_e(!N.active),A("hand").onclick=()=>{ae=null,K.enable(!0)},A("decorateRoom").onclick=nt,A("undo").onclick=()=>K.undo(),A("redo").onclick=()=>K.undo(!0),A("paint").onclick=()=>K.paint(),A("leaveBuild").onclick=()=>Rt("walk");for(const W of["pause","close","resume"])A(W).onclick=en;A("menu").onclick=W=>{W.target===A("menu")&&(G.active()?G.back():en())},A("sound").onclick=A("menuSound").onclick=zr,A("jul").onclick=A("menuJul").onclick=()=>{Ie(),Xa()},A("season").onclick=()=>{Ie(),Ya()};for(const W of document.querySelectorAll("[data-season]"))W.onclick=()=>{Ie(),Ya(W.dataset.season)};A("photo").onclick=A("menuPhoto").onclick=Ja;for(const W of document.querySelectorAll("[data-sky]"))W.onclick=()=>{be.aurora=W.dataset.sky==="lights",na(3)};A("time").oninput=W=>na(+W.target.value);for(const W of document.querySelectorAll("[data-time]"))W.onclick=()=>na(+W.dataset.time);for(const W of document.querySelectorAll("[data-quality]"))W.onclick=()=>{be.quality=W.dataset.quality,ve(),Gt(be),$()};for(const W of document.querySelectorAll("[data-cat]"))W.onclick=()=>K.tab(+W.dataset.cat);for(const W of document.querySelectorAll("[data-step]"))W.onclick=()=>K.step(+W.dataset.step);A("stock").onclick=W=>{const pe=W.target.closest("[data-kind]");pe&&!pe.disabled&&K.choose(pe.dataset.kind)},A("backToGate").onclick=()=>{Lr(),Rt("walk")},A("reset").onclick=()=>$r("恢复最初的墙地、家具和摆件吗？收藏会保留。",()=>{Tr({...be,rooms:{},layout:Tn()}),We("已恢复最初的布置")}),A("saveOut").onclick=()=>Af(be),A("saveIn").onclick=()=>A("file").click(),A("file").onchange=async W=>{const pe=W.target.files?.[0];if(W.target.value="",!!pe){if(pe.size>512*1024)return We("文件太大，请选择小屋的 JSON 存档");try{const je=Ji(JSON.parse(await pe.text()));$r("用这个存档替换当前布置和设置吗？",()=>{Tr(je),We("已导入存档")})}catch{We("存档格式或物件信息有误，当前布置已保留")}}},Xe.addEventListener("webglcontextlost",W=>{W.preventDefault(),_i("图形连接已中断，布置仍保存在本机")})}Object.assign(w,{openCloset:Ze,closet:Be,water:me,cupboards:te,pets:ze,hearth:Me,action:tt,plan:N,overlook:_e,mirror:T,outside:R,turn:X,library:Oe,studio:re,jul:v,setWeather:Br,body:M,editor:K,render:Rn,light:k,hero:fe,mode:De,worldPointer:xe,post:j,size:ve,apply:H,toggleChristmas:Xa,door:Ka,time:na}),ve(),k.set(be.time,M.winter),Gt(be),De("start"),hn(92);{v.update(B);const G=s.winterStock(be.layout),ce=v.group.visible,W=v.snow.visible;t.add(G),v.group.visible=v.snow.visible=!0;try{await j.prepare()}finally{G.removeFromParent(),G.clear(),v.group.visible=ce,v.snow.visible=W,z.update()}hn(97)}hl(),Rn(),requestAnimationFrame(Sr),hn(100),A("loading").hidden=!0}Rd().catch(e=>{console.error(e),_i("小屋没有加载完整，请检查网络与 WebGL")});
