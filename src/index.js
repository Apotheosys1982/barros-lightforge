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
