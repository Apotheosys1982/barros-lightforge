export function shafts({plane,bottom,top,pitch,strength,samples}){
 if (![plane,bottom,top,pitch,strength,samples].every(x=>Number.isFinite(x)&&Math.abs(x)<1e6)||pitch<.001||top-bottom<.51||strength<0||strength>1||!Number.isInteger(samples)||samples<1||samples>64)throw RangeError('Invalid aperture')
 const f=x=>x.toFixed(9)
 return ` vec3 ray=normalize(p-eye);
 float mist=0.;
 for(int i=0;i<${samples};i++){
 vec3 q=eye+ray*d*(float(i)+hash(gl_FragCoord.xy))/${f(samples)};
 float k=${f(plane)}-q.x;
 float j=q.y+k*L.y/L.x,t=q.z+k*L.z/L.x;
 mist+=smoothstep(${f(bottom)},${f(bottom+.2)},j)*(1.-smoothstep(${f(top-.3)},${f(top)},j))*edge(t/${f(pitch)},.09)*edge(t,.05);
 }
 rgb+=warm*mist*d*${f(strength)}*(.35+pow(max(0.,dot(ray,L)),5.)*5.);
`
}

// HDR input, linear colour, dioptres (positive, metres), symmetric perspective.
export function optics({scatter=.035,fringe=.85}={}){
 if(![scatter,fringe].every(Number.isFinite)||scatter<0||scatter>.25||fringe<0||fringe>2)throw RangeError('optics')
 return `
 uniform sampler2D depthMap;
 uniform vec2 clipInv, texel;
 uniform float pupil, focus, balance;
 vec3 perceive(vec2 uv){
   vec3 center=texture2D(hdr,uv).rgb;
   float inv=mix(clipInv.x,clipInv.y,texture2D(depthMap,uv).x);
   float eccentricity=smoothstep(.12,.70,distance(uv,vec2(.5)));
   float blur=min(3.,abs(inv-focus)*pupil*.45)+eccentricity*${fringe.toFixed(6)};
   vec3 acc=center,halo=vec3(0.);
   float weight=1.;
   for(int i=0;i<8;i++){
     float a=float(i)*2.39996323;
     vec2 axis=vec2(cos(a),sin(a))*texel;
     vec2 q=uv+axis*blur*sqrt((float(i)+.5)/8.);
     float front=mix(clipInv.x,clipInv.y,texture2D(depthMap,q).x);
     float w=1.-smoothstep(.12,.6,abs(inv-front));
     acc+=texture2D(hdr,q).rgb*w;weight+=w;
     halo+=min(vec3(5.),max(vec3(0.),texture2D(hdr,uv+axis*(2.+float(i)*1.6)).rgb-1.2));
   }
   return acc/weight*vec3(1.-balance,1.,1.+balance)+halo*(${scatter.toFixed(6)}/8.);
 }`
}
