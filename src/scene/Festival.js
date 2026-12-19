import * as T from 'three';
export function festival(s){
  const g=new T.BufferGeometry(),data=[];
  for(let i=0;i<14500;i++) data.push(Math.random(),Math.random(),Math.random());
  g.setAttribute('position',new T.Float32BufferAttribute(data,3));
  const uniforms={time:{value:0},theme:{value:0},aspect:{value:1},size:{value:1}};
  const points=new T.Points(g,new T.ShaderMaterial({
    uniforms,transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`
      uniform float theme,time,aspect,size;
      varying vec3 c;
      void main(){
        float k=floor(position.z*7.);
        float t=fract(time*.28+k*.317);
        float a=floor(position.x*72.)*6.283/72.+position.y*.016;
        float trail=fract(position.x*72.);
        vec2 pos;
        if(theme>1.5){
          float id=floor(time*.28+k*.317)+k*21.;
          vec2 origin=vec2(sign(sin(id+1.))*(.37+.45*fract(id*.376)),.21+.61*fract(id*.754));
          float r=(1.-exp(-t*4.))*(.16+.22*step(.65,position.y)+.09*fract(sin(floor(position.x*72.)*87.17)*467.))*(.68+.32*trail)*(.79+.22*sin(id));
          pos=origin+vec2(cos(a)*r/aspect,sin(a)*r-.36*t*t);
          c=(.6+.5*cos(vec3(0.,2.,4.)+id))*(1.-smoothstep(.23,.91,t))*(.15+1.44*pow(trail,4.))*(.5+.5*position.y);
        }else{
          pos=vec2(position.x*2.-1.+.03*sin(time+position.y*50.),fract(position.y+time*.046)*1.8-.82);
          c=vec3(1.,.52,.08)*(.22+.2*sin(time+position.x*48.));
        }
        gl_Position=vec4(pos,.9999,1.);
        gl_PointSize=size*(theme>1.5?1.3+trail*2.9:3.+15.*pow(position.z,6.));
      }`,
    fragmentShader:`varying vec3 c;void main(){vec2 d=gl_PointCoord-.5;gl_FragColor=vec4(c*exp(-dot(d,d)*21.),1.);}`
  }));
  points.frustumCulled=false;points.renderOrder=-5;s.scene.add(points);
  return t=>{
    points.visible=s.theme===1||s.theme===2;
    g.setDrawRange(0,s.theme===1?420:14500);
    uniforms.theme.value=s.theme||0;
    uniforms.time.value=s.reducedMotion?1:t;
    uniforms.aspect.value=s.camera.aspect;
    uniforms.size.value=s.height*s.dpr/870;
  };
}
