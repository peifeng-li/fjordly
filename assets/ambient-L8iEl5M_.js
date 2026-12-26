import{H as R,W as y,D as z,U as I,R as D,V as d,M as m,a as F}from"./three-CHSpkIGU.js";const T=`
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
  }`,B=`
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
  }`;function A(r,u){const e=r.getContext(),t=e.getInternalformatParameter(e.RENDERBUFFER,u===R?e.RGBA16F:e.RGBA8,e.SAMPLES),s=Array.from(t??[]).filter(c=>c>=2&&c<=4);return s.length?Math.min(...s):0}function W(r,u,e,t,s){const c=A(r,t),i=new y(1,1,{type:t,samples:c,depthTexture:new z(1,1,I)}),f=new y(1,1,{format:D,depthBuffer:!1}),v={value:new d},p={value:0},n={clipRange:v,pixelHeight:p,zBuffer:{value:i.depthTexture}},x=s(T,n),h=s(B,{...n,colorMap:{value:i.texture},field:{value:f.texture}});function g(a,l){i.setSize(a,l),f.setSize(a,l)}function o(a,l){v.value.set(e.near,e.far),p.value=2/(l.height*e.projectionMatrix.elements[5]),a.setRenderTarget(i),a.render(u,e),a.setRenderTarget(f),x.render(a),a.setRenderTarget(l),h.render(a)}return{setSize:g,render:o,beautyRenderTarget:i}}const M=`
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
}`;function q(r,u,e){const t={currentImage:{value:null},previousImage:{value:null},zBuffer:{value:null},clipRange:{value:new d},pixel:{value:new d},clipToPrevious:{value:new m},trust:{value:0}},s=u(M,t),c=[e(),e()],i=new m,f=new m,v=new F;let p=0,n=!1;function x(){n=!1}function h(g,o,a){const l=c[p],b=c[1-p];if(l.width!==o.width||l.height!==o.height){for(const w of c)w.setSize(o.width,o.height);n=!1}return f.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),f.equals(i)?(n=!1,o.texture):(t.trust.value=n&&v.distanceToSquared(r.position)<.17?1:0,t.clipToPrevious.value.copy(i).multiply(r.matrixWorld).multiply(r.projectionMatrixInverse),i.copy(f),v.copy(r.position),t.clipRange.value.set(r.near,r.far),t.pixel.value.set(1/o.width,1/o.height),t.currentImage.value=o.texture,t.previousImage.value=b.texture,t.zBuffer.value=a,g.setRenderTarget(l),s.render(g),p=1-p,n=!0,l.texture)}return{forget:x,render:h}}export{q as m,W as s,A as v};
