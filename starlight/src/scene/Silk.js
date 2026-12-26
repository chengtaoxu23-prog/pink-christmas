import * as T from 'three';

// Woven gold edges and a pleated, translucent organza centre.
export function silk(s) {
  const arcs=new T.Group();
  s.scene.add(arcs);
  for(let i=0;i<22;i++){
    const geom=new T.PlaneGeometry(1,1,160,1);
    const mat=new T.ShaderMaterial({uniforms:{fade:{value:1},phase:{value:i},p:{value:0}},transparent:true,
      depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,
      vertexShader:`uniform float phase,p; varying vec2 st;
        void main(){
          st=uv; float t=p-.23*(1.-uv.x);
          float a=phase*.9-13.*t+.09*sin(phase*81.);
          float r=8.*pow(1.-t,2.)+.39+.23*sin(phase);
          float y=.5+5.*t+sin(a*.8+phase*.24)*(1.-t)*1.95;
          vec4 pos=modelViewMatrix*vec4(r*cos(a),y,r*sin(a),1.);
          pos.y+=(uv.y-.5)*(.049+.23*mod(phase,2.))*uv.x;
          gl_Position=projectionMatrix*pos;
        }`,
      fragmentShader:`varying vec2 st; uniform float p,fade;
        void main(){
          float f=pow(1.-abs(st.y*2.-1.),3.)*st.x*st.x*(1.-smoothstep(.90,1.,st.x));
          gl_FragColor=vec4(4.4,2.21,1.09,fade*f*smoothstep(.01,.25,p)*(1.-smoothstep(.74,1.,p)));
        }`});
    const arc=new T.Mesh(geom,mat);arc.frustumCulled=false;arcs.add(arc);
  }
  return (t,p)=>{
arcs.visible=p>0&&p<1;
    if(arcs.visible)for(const a of arcs.children){a.material.uniforms.p.value=p;a.material.uniforms.fade.value=.26*(1-s.heart)**3;}
  };
}
