import{H as T,W as z,D as F,U as D,R as B,V as w,M as b,a as A}from"./three-B72ng3Ij.js";const E={value:1},N=`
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
`,W=N+`
  #ifdef USE_INSTANCING
    vec3 inBladeFrame(vec2 v){
      mat3 m=mat3(instanceMatrix);
      vec3 inverseScale=1./max(vec3(.0001),vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2])));
      return (vec3(v.x,0.,v.y)*m)*inverseScale;
    }
  #endif
`;function L(e,r,t,o=!1,i=!1){e.uniforms.windGain=E,e.uniforms.breeze=r,e.uniforms.burden=t,e.vertexShader=W+`uniform float breeze,burden;
`+e.vertexShader.replace("#include <begin_vertex>",`
    #include <begin_vertex>
    #ifdef USE_INSTANCING
      vec3 tip=(instanceMatrix*vec4(transformed,1.)).xyz;
      vec2 base=instanceMatrix[3].xz;
      float h=max(0.,tip.y);
      float wave=breeze-h*.093;
      vec2 push=gust(base,wave);
      vec2 movement=push*${o?"min(.039,.184*h*h)":"min(.107,.00149*h*h)"};
      ${i?`
        float tremble=sin(dot(tip.xz,vec2(4.032,2.28))+.813*h-5.09*breeze);
        movement+=vec2(.0084,-.0046)*(1.-uv.y)*tremble*(.29+length(push));
      `:""}
      transformed+=inBladeFrame(movement*(1.-.45*burden));
      ${o?"":`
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
  `)}const _=1800,n=1440,g=e=>Math.max(1.15,e/150),R={spring:360,summer:255,autumn:435,winter:570},S={spring:1170,summer:1305,autumn:1065,winter:915},x=(e,r,t)=>t?e.spring*t.x+e.summer*t.y+e.autumn*t.z+e.winter*t.w:e[r];function U(e,r){const t=e.autoMinute;if(t===void 0)return e.beforeDawn===void 0?e.time:3+e.beforeDawn;const o=x(R,e.season,r),i=x(S,e.season,r);return t<o?3+Math.pow(t/o,g(o)):t<i?2*(t-o)/(i-o):3-Math.pow((n-t)/(n-i),g(n-i))}function C(e,r,t){const o=x(R,r,t),i=x(S,r,t);return e>=3?o*Math.pow(e-3,1/g(o)):e>=2?n-(n-i)*Math.pow(3-e,1/g(n-i)):o+e*(i-o)*.5}function j(e,r,t=!1,o){delete e.autoMinute,delete e.beforeDawn,e.time=r<=3?r:r<3.5?3:0,t?e.autoMinute=C(r,e.season,o)%n:r>3&&r<4&&(e.beforeDawn=r-3)}function V(e,r){e.autoMinute!==void 0&&(e.autoMinute=(e.autoMinute+r*n/_)%n)}function $(e){const r=Math.floor(e+1e-8)%n;return String(Math.floor(r/60)).padStart(2,"0")+":"+String(r%60).padStart(2,"0")}function Y({time:e,autoMinute:r,beforeDawn:t}){if(r!==void 0){if(!Number.isFinite(r)||r<0||r>=n||t!==void 0)throw Error("自动时间有误");return{autoMinute:r}}if(t!==void 0){if(!Number.isFinite(t)||t<=0||t>=1||e!==(t<.5?3:0))throw Error("破晓时段有误");return{beforeDawn:t}}return{}}const k=`
  uniform sampler2D zBuffer;
  uniform vec2 clipRange;
  uniform float pixelHeight;
  float depthAt(ivec2 p){
    float z=texelFetch(zBuffer,clamp(p,ivec2(0),textureSize(zBuffer,0)-1),0).x;
    return clipRange.x / (1.0 + z * (clipRange.x/clipRange.y-1.0));
  }
  float elevation(ivec2 p,float eye,float d){
    float h=eye-depthAt(p);
    float cutoff=.017+2.82*d;
    return h*inversesqrt(h*h+d*d)*(1.-smoothstep(.38*cutoff,cutoff,abs(h)));
  }
  float arc(ivec2 p,vec2 slope,float s,float eye,float footprint){
    ivec2 off=ivec2(round(slope*s));
    float d=max(.00003,length(vec2(off))*footprint);
    return max(0.,elevation(p-off,eye,d)+elevation(p+off,eye,d)-.069);
  }
  float ring(ivec2 p,vec2 a,float s,float eye,float f){
    vec2 b=vec2(a.x*.5-a.y*.8660254,a.y*.5+a.x*.8660254);
    return arc(p,a,s,eye,f)+arc(p,b,s,eye,f)+arc(p,b-a,s,eye,f);
  }
  void main(){
    ivec2 p=ivec2(gl_FragCoord.xy);
    float eye=depthAt(p);
    float reach=eye-clipRange.x;
    if(reach>15.||eye>.995*clipRange.y){gl_FragColor=vec4(0.);return;}
    float f=eye*pixelHeight;
    float s=clamp(.12/max(.0001,42.*f),.38,1.14);
    float occ=ring(p,vec2(.9781,.20791),max(2.,3.*s),eye,f)*.30+
              ring(p,vec2(.788,.616),9.*s,eye,f)*.30+
              ring(p,vec2(.983,-.183),19.*s,eye,f)*.24+
              ring(p,vec2(.645,.764),36.*s,eye,f)*.16;
    gl_FragColor=vec4(clamp(occ*.395,0.,1.)*(1.-smoothstep(6.,15.,reach)));
  }`,G=`
  uniform sampler2D colorMap,field,zBuffer;
  uniform vec2 clipRange;
  uniform float pixelHeight;
  float depthAt(ivec2 p){
    float z=texelFetch(zBuffer,p,0).x;
    return clipRange.x/(1.+z*(clipRange.x/clipRange.y-1.));
  }
  void main(){
    ivec2 p=ivec2(gl_FragCoord.xy);
    vec4 lit=texelFetch(colorMap,p,0);
    vec3 color=lit.rgb;
    float eye=depthAt(p);
    float range=1./(.002+pixelHeight*eye*4.2);
    ivec2 extent=textureSize(field,0)-1;
    float weight=0.,shade=0.;
    for(int y=-1;y<=1;y++) for(int x=-1;x<=1;x++){
      ivec2 q=clamp(p+ivec2(x,y),ivec2(0),extent);
      float gap=(depthAt(q)-eye)*range;
      float k=float((2-abs(x))*(2-abs(y)))/(1.+gap*gap);
      shade+=texelFetch(field,q,0).r*k;
      weight+=k;
    }
    // Flames contribute light in front of the opaque depth. Preserve
    // that radiance when shading the joints of the bricks behind them.
    float amount=shade/max(weight,.01)*clamp(lit.a,0.,1.);
    color*=1.-min(.48,amount*.506)*vec3(.91,.972,1.);
    gl_FragColor=vec4(color,1.);
  }`;function P(e,r){const t=e.getContext(),o=t.getInternalformatParameter(t.RENDERBUFFER,r===T?t.RGBA16F:t.RGBA8,t.SAMPLES),i=Array.from(o??[]).filter(f=>f>=2&&f<=4);return i.length?Math.min(...i):0}function O(e,r,t,o,i){const f=P(e,o),s=new z(1,1,{type:o,samples:f,depthTexture:new F(1,1,D)}),v=new z(1,1,{format:B,depthBuffer:!1}),m={value:new w},p={value:0},u={clipRange:m,pixelHeight:p,zBuffer:{value:s.depthTexture}},h=i(k,u),y=i(G,{...u,colorMap:{value:s.texture},field:{value:v.texture}});function d(a,c){s.setSize(a,c),v.setSize(a,c)}function l(a,c){m.value.set(t.near,t.far),p.value=2/(c.height*t.projectionMatrix.elements[5]),a.setRenderTarget(s),a.render(r,t),a.setRenderTarget(v),h.render(a),a.setRenderTarget(c),y.render(a)}return{setSize:d,render:l,beautyRenderTarget:s}}const q=`
uniform sampler2D currentImage,previousImage,zBuffer;
uniform mat4 clipToPrevious;
uniform vec2 clipRange,pixel;
uniform float trust;
// Approximate a bicubic reconstruction with the central bilinear tap
// and four axial taps. Ignore the tiny product of negative lobes in
// the corners. Depth is only taken from the positive central lobe.
vec4 previousAt(vec2 uv){
  vec2 p=uv/pixel;
  vec2 grid=floor(p-.5)+.5;
  vec2 t=p-grid;
  vec2 lw=-.5*t*(1.-t)*(1.-t);
  vec2 rw=-.5*t*t*(1.-t);
  vec2 central=1.-lw-rw;
  vec2 centre=(grid+t*(.5+t*(2.-1.5*t))/central)*pixel;
  vec2 before=(grid-1.)*pixel,after=(grid+2.)*pixel;
  vec4 sample0=texture2D(previousImage,centre);
  vec3 horiz=texture2D(previousImage,vec2(before.x,centre.y)).rgb*lw.x
           +texture2D(previousImage,vec2(after.x,centre.y)).rgb*rw.x;
  vec3 vert=texture2D(previousImage,vec2(centre.x,before.y)).rgb*lw.y
           +texture2D(previousImage,vec2(centre.x,after.y)).rgb*rw.y;
  vec3 color=sample0.rgb*central.x*central.y+horiz*central.y+vert*central.x;
  return vec4(color/(1.-(central.x-1.)*(central.y-1.)),sample0.a);
}
void main(){
  vec3 c=texture2D(currentImage,st).rgb;
  float z=texture2D(zBuffer,st).r;
  float depth=clipRange.x/(1.+z*(clipRange.x/clipRange.y-1.));
  vec4 old=clipToPrevious*vec4(st*2.-1.,z*2.-1.,1.);
  vec2 uv=.5+.5*old.xy/max(.01,old.w);
  float speed=length((uv-st)/pixel);
  float mixWeight=trust*(1.-smoothstep(28.,110.,speed));
  if(mixWeight>0. && old.w>.1 && min(min(uv.x,uv.y),1.-max(uv.x,uv.y))>.001){
    vec4 history=previousAt(uv);
    float expected=old.w*depth;
    float error=abs(history.a-expected)/(.048+expected*.026);
    mixWeight*=1.-smoothstep(.55,2.7,error);
    vec3 a=texture2D(currentImage,st+vec2(pixel.x,0.)).rgb;
    vec3 b=texture2D(currentImage,st-vec2(pixel.x,0.)).rgb;
    vec3 d=texture2D(currentImage,st+vec2(0.,pixel.y)).rgb;
    vec3 e=texture2D(currentImage,st-vec2(0.,pixel.y)).rgb;
    vec3 lo=min(c,min(min(a,b),min(d,e))),hi=max(c,max(max(a,b),max(d,e)));
    vec3 filtered=clamp(history.rgb,lo,hi);
    vec3 span=hi-lo;
    float detail=length(span)/(.038+length(c));
    // Low local contrast: filter thin thread and specular twinkle. Near
    // lamp/sky edges: a fresh sample should still dominate the result.
    float sharp=1.-smoothstep(1.18,5.,detail);
    c=mix(c,filtered,mixWeight*(.338+.283*sharp));
  }
  gl_FragColor=vec4(c,min(depth,620.));
}`;function J(e,r,t){const o={currentImage:{value:null},previousImage:{value:null},zBuffer:{value:null},clipRange:{value:new w},pixel:{value:new w},clipToPrevious:{value:new b},trust:{value:0}},i=r(q,o),f=[t(),t()],s=new b,v=new b,m=new A;let p=0,u=!1;function h(){u=!1}function y(d,l,a){const c=f[p],I=f[1-p];if(c.width!==l.width||c.height!==l.height){for(const M of f)M.setSize(l.width,l.height);u=!1}return v.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),v.equals(s)?(u=!1,l.texture):(o.trust.value=u&&m.distanceToSquared(e.position)<.17?1:0,o.clipToPrevious.value.copy(s).multiply(e.matrixWorld).multiply(e.projectionMatrixInverse),s.copy(v),m.copy(e.position),o.clipRange.value.set(e.near,e.far),o.pixel.value.set(1/l.width,1/l.height),o.currentImage.value=l.texture,o.previousImage.value=I.texture,o.zBuffer.value=a,d.setRenderTarget(c),i.render(d),p=1-p,u=!0,c.texture)}return{forget:h,render:y}}export{N as a,W as b,$ as c,Y as d,O as e,j as f,V as g,J as m,U as s,L as t,P as v,E as w};
