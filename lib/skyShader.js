// The planet, drawn by the graphics card. Used live in components/Sky.jsx.
// The still pictures in public/sky come from this same code, so the two line up.
//   r size   t seconds   D 0 night, 1 day   G planet centre x, centre y, radius   P 1 = lit from the side by L
export const FRAGMENT = `precision highp float;uniform vec2 r;uniform float t,D,P;uniform vec3 G,L;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float k(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
void main(){
 float u0=max(r.y,r.x*.62);vec2 p=(gl_FragCoord.xy-vec2(.5*r.x,0.))/u0;float R=G.z;vec2 c=G.xy;float d=length(p-c),top=c.y+R;
 float sun=P>.5?clamp(dot(normalize(p-c),L.xy)*1.4,0.,1.):exp(-pow((p.x-c.x-.16)*1.9,2.));
 vec3 night=mix(vec3(.005,.05,.075),vec3(.0,.012,.03),smoothstep(0.,.7,p.y-top)),day=mix(vec3(.97,.985,.985),vec3(.70,.87,.93),smoothstep(-.05,.75,p.y-top));
 if(P>.5){night=vec3(.0,.02,.035);}
 if(d>R){float a=(d-R)*(P>.5?2.4:1.);
  night+=vec3(.16,.62,.66)*exp(-a*26.)*(.35*(1.-P)+.65*sun)+vec3(1.,.72,.42)*exp(-a*70.)*sun*1.1*(1.-P*.5)+vec3(.1,.34,.42)*exp(-a*6.)*.42*(.3*(1.-P)+.7*sun);
  vec2 g=gl_FragCoord.xy/3.;night+=step(.9985,k(floor(g)))*.55*k(floor(g)+3.)*smoothstep(.05,.3,a);
  day=mix(day,vec3(1.),exp(-a*16.)*.95);
 }else{
  float z=sqrt(R*R-d*d);vec3 N=vec3(p-c,z)/R;vec2 u=vec2(atan(N.x,N.z),asin(N.y));u.x+=t*.008;float e=R-d;
  float q=P>.5?.42:1.;float land=smoothstep(.47,.56,fb(u*5.*q+3.)),den=smoothstep(.5,.78,fb(u*13.*q+9.))*land,cl=smoothstep(.5,.85,fb(u*vec2(7.,11.)*q+t*.006));
  vec3 b=mix(vec3(.004,.05,.075),vec3(.012,.085,.085),land);float S=0.;
  for(int j=0;j<3;j++){float s=(130.+float(j)*85.)*(P>.5?.55:1.);vec2 w=u*s,i=floor(w);vec2 o=vec2(k(i),k(i+9.))*.6+.2;float m=length(fract(w)-o);S+=step(1.-den*.95,k(i+float(j)*17.))*exp(-m*m*26.)*(.55+.45*k(i+2.));}
  night=b+vec3(1.,.74,.36)*S*1.15+vec3(.9,.5,.2)*den*.16;
  if(P<.5){night+=vec3(.14,.6,.64)*exp(-e*22.)*(.3+.7*sun)*.9+vec3(1.,.78,.5)*exp(-e*120.)*sun;night=mix(night,vec3(.05,.17,.2)+vec3(.3,.34,.3)*exp(-e*14.)*sun,cl*.5);}
  float relief=fb(u*24.*q+2.);
  vec3 sea=mix(vec3(.02,.27,.38),vec3(.05,.45,.55),fb(u*3.+1.)),ground=mix(vec3(.20,.38,.25),vec3(.66,.58,.40),smoothstep(.35,.7,fb(u*9.*q+20.)))*(.75+.5*relief);
  day=mix(sea,ground,land);float cloud=smoothstep(.46,.74,fb(u*vec2(6.,10.)*q+vec2(t*.006,4.)+fb(u*14.*q)*.5));day=mix(day,vec3(1.),cloud*.92);
  float lit=P>.5?smoothstep(-.06,.5,dot(N,L)):1.;
  if(P>.5){day*=.25+.95*lit;day=mix(day,vec3(.55,.85,.95),pow(1.-N.z,3.)*.7*lit);night=mix(1.-exp(-night*1.5),day,smoothstep(-.08,.16,dot(N,L)));night=-log(max(1.-min(night,vec3(.995)),vec3(.005)))/1.5;}
  else day=mix(day,vec3(.96,.985,.99),exp(-e*13.)*.95);
 }
 vec3 col=mix(1.-exp(-night*1.5),day,D);col+=(h(gl_FragCoord.xy+fract(t))-.5)*.012;gl_FragColor=vec4(col,1.);}`;

export function makeSky(canvas) {
  const gl = canvas.getContext("webgl", { preserveDrawingBuffer: false, antialias: false });
  if (!gl) return null;
  const prog = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}"], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) return null;
    gl.attachShader(prog, s);
  }
  gl.linkProgram(prog); gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(prog, "a"); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const u = (k) => gl.getUniformLocation(prog, k), ur = u("r"), ut = u("t"), ud = u("D"), ug = u("G"), up = u("P"), ul = u("L");
  return ({ time = 0, day = 0, planet, light }) => {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(ur, canvas.width, canvas.height); gl.uniform1f(ut, time); gl.uniform1f(ud, day); gl.uniform3f(ug, ...planet);
    gl.uniform1f(up, light ? 1 : 0); gl.uniform3f(ul, ...(light || [0, 0, 1]));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
}

// Where the planet sits in the home page picture: [x, y, radius]
export const HERO = { wide: [0, -1.17, 1.5], tall: [0, -1.23, 1.5] };
