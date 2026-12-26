import * as T from 'three';

// Woven gold edges and a pleated, translucent organza centre.
export function silk(s) {
  const fabric = new T.Group();
  s.treeGroup.add(fabric);
  fabric.renderOrder=2;
  const uniforms = {wand:{value:new T.Vector3()}, theme:{value:0},wind:{value:0},reveal:{value:0}, clock:{value:0} };
  for (let k=0;k<2;k++) {
    const xyz=[],uv=[],indices=[];
    for(let i=0;i<=512;i++){
      const u=i/512, a=21.4*u+.1+k*.065;
      const h=.025+.93*u+.016*Math.sin(2*a+.6)+.008*Math.sin(a*4)+k*.027;
      for(let j=0;j<=12;j++){
        const v=j/12-.5, w=v*(.26-.16*u)*(k?.38:1), twist=Math.sin(a*1.7)*.94;
        const r=1.98*Math.pow(1-h,.9)+.43-.31*u+.054*Math.sin(a*4)+w*Math.sin(twist)+.02*Math.sin(13*v+a);
        xyz.push(r*Math.cos(a), .62+4.7*h+w*Math.cos(twist), r*Math.sin(a));
        uv.push(u,v+.5);
        const b=i*13+j;
        if(i*j) indices.push(b-14,b-13,b,b-14,b,b-1);
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
    g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
    g.setIndex(indices);
    const mat=new T.ShaderMaterial({uniforms,transparent:true,depthWrite:false,side:T.DoubleSide,
      vertexShader:`varying vec2 st;uniform vec3 wand;uniform float wind,clock;
      void main(){
        st=uv;
        float a=uv.x*21.4;
        float v=uv.y-.5;
        float phase=clock*1.7-a*1.37;
        vec3 pos=position;
        float lift=wind*(.34+.66*sin(uv.x*3.14159));
        pos.xz+=vec2(cos(a),sin(a))*lift*(.36+.16*sin(phase)+.04*cos(phase*3.+v*4.));
        pos.y+=lift*(.16*sin(phase+.7)+v*.115*cos(phase*3.));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
        vec2 d=gl_Position.xy/gl_Position.w-wand.xy;
        gl_Position.xy+=gl_Position.w*.052*wand.z*exp(-20.*dot(d,d))*vec2(cos(phase),sin(phase));
      }`,
      fragmentShader:`varying vec2 st; uniform float reveal,clock,theme;
      void main(){
        float v=st.y, d=min(v,1.-v);
        float seam=1.-smoothstep(.012,.036,d);
        float fold=sin(v*18.+st.x*93.);
        float spark=pow(max(0.,cos(st.x*116.-clock*1.6)),16.);
        vec3 c=mix(vec3(.92,.56,.71),vec3(2.6,1.68,.93),seam);
        float silk=exp(-abs(v-.5-.14*sin(st.x*56.+clock))*16.);
        float alpha=.075+.1*fold+.12*cos(v*89.)+.55*seam+.51*silk;
        c+=vec3(.77,.31,.27)*silk*(1.+spark*2.);
        if(theme>.5 && theme<1.5)c=mix(c,vec3(1.3,.89,.46),.78);
        if(theme>2.5)c=mix(vec3(.85,.055,.07),vec3(1.4,.96,.44),max(seam,silk));else if(theme>1.5)c=mix(c,vec3(.39,.75,1.6),.44+.36*sin(st.x*37.+clock));
        gl_FragColor=vec4(c*(1.+spark*1.7+.14*fold),alpha*smoothstep(st.x,st.x+.08,reveal));
      }`});
    fabric.add(new T.Mesh(g,mat));
  }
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
    uniforms.wand.value=s.wand;fabric.rotation.y=s.orbit;uniforms.theme.value=s.theme||0;uniforms.wind.value=s.wind;uniforms.clock.value=t;uniforms.reveal.value=(p-.46)*2.2;
    arcs.visible=p>0&&p<1;
    if(arcs.visible)for(const a of arcs.children){a.material.uniforms.p.value=p;a.material.uniforms.fade.value=.26*(1-s.heart)**3;}
  };
}
