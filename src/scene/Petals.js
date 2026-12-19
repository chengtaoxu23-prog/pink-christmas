import * as THREE from 'three';

// A curved, cleft cherry petal. Its origin sits at the calyx so flowers
// unfold from a shared point even though the petals fly independently.
function petalGeometry() {
  const geo = new THREE.InstancedBufferGeometry();
  const points = [], uv = [], indices = [];
  for (let j = 0; j <= 4; j++) {
    const v = j / 4;
    for (let i = 0; i <= 6; i++) {
      const x = (i - 3) / 3;
      const width = [0.045, 0.23, 0.345, 0.36, 0.235][j];
      const y = v - Math.pow(v, 4) * (0.105 * x ** 4 + (i === 3 ? 0.09 : 0));
      points.push(x * width, y, v * (0.19 * x * x + 0.06 * x) + 0.24 * Math.sin(y * 2.4) - 0.12 * y);
      uv.push(x, v);
      const a = 7 * j + i;
      if (i && j) indices.push(a - 8, a - 7, a, a - 8, a, a - 1);
    }
  }
  geo.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export function buildPetals(s) {
  const geo = petalGeometry();
  const roots = [], axes = [], colors = [], seeds = [];
  let state = 57688;
  function random() {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 4294967296;
  }
  const tau = Math.PI * 2;
  const count = s.qualityName === 'low' ? 3100 : 4450;
  for (let i = 0; i < count + 600; i++) {
    const core = i >= count;
    const a = random() * tau;
    const h = 1 - Math.sqrt(1 - random());
    const r = 1.95 * (1 - h) ** 0.9 + 0.025;
    const x = Math.cos(a), z = Math.sin(a);
    // Interference between oblique waves breaks the silhouette into sprays.
    const tuft = 0.45 * Math.sin(a * 9 + h * 25 + Math.sin(a * 4 - h * 22) * 3)
      + 0.32 * Math.sin(a * 15 - h * 51) + 0.23 * Math.cos(a * 22 + h * 68);
    const depth = random() ** 2 * 0.51;
    const edge = Math.min(1, (1 - h) * 6);
    const radius = core ? r * Math.sqrt(random()) * .84 : r + edge * (0.115 + 0.185 * tuft - depth);
    const y = 0.62 + 4.7 * h + edge * (depth * 0.31 - 0.095 * tuft - 0.055 * random());
    const size = (0.115 + random() * 0.105) * (0.68 + 0.32 * edge);
    const pitch = 0.46 + (random() - 0.5) * 1.7;
    const yaw = a + (random() - 0.5) * 1.65;
    const phase = random() * tau;
    const tone = THREE.MathUtils.clamp(0.1 + 0.37 * h + 0.43 * random() + tuft * 0.32 - depth, 0, 1);
    const color = new THREE.Color('#cf1659').lerp(new THREE.Color('#ff7eaf'), Math.min(tone * 2, 1))
      .lerp(new THREE.Color('#ffebdc'), Math.max(0, tone * 2 - 1));
    color.multiplyScalar((1.18 + tuft * 0.43) * Math.exp(-4.8 * depth) *
      (0.79 + 0.21 * x + 0.15 * Math.sin(h * 16 + 4 * a)));
    if (core) color.multiplyScalar(.35);
    const petals = random() < 0.7 ? 5 : 3;
    for (let j = 0; j < petals; j++) {
      roots.push(radius * x, y, radius * z, size * (0.8 + 0.4 * random()));
      axes.push(yaw, pitch, phase + tau * j / petals + 0.23 * random(), random() * 0.72);
      colors.push(color.r, color.g, color.b);
      seeds.push(random(), random(), random(), random());
    }
  }
  for (const [name, data, n] of [['root', roots, 4], ['axis', axes, 4], ['tint', colors, 3], ['seed', seeds, 4]]) {
    geo.setAttribute(name, new THREE.InstancedBufferAttribute(new Float32Array(data), n));
  }
  geo.instanceCount = roots.length / 4;
  const uniforms = { start: { value: 0 }, time: {value: 0}, progress: {value: 0}, palette: {value: new THREE.Color()} };
  const material = new THREE.ShaderMaterial({
    uniforms, side: THREE.DoubleSide,
    vertexShader: `
      uniform float time, progress, start;
      attribute vec4 root, axis, seed;
      attribute vec3 tint;
      varying vec2 coord;
      varying vec3 shade, N, V;
      mat2 turn(float a) { float c=cos(a), b=sin(a); return mat2(c,b,-b,c); }
      void main(){
        coord = uv;
        vec3 center = root.xyz;
        float flight = 0.;
        float breeze = sin(time*1.6+root.y*4.+axis.x*3.)*.055;
        if(progress < 1.){
          float delay = 0.23*seed.w + 0.36*(root.y-0.5)/5.;
          flight = 1.-smoothstep(delay*.63, .53+delay*.78, progress);
          float wide = smoothstep(.15, .96, flight);
          float speed = .14+.18*seed.w;
          float angle = atan(root.z,root.x) + flight*(7.+3.*seed.x)
            + wide*(mod(start*speed+6.28*seed.y,6.2831853)+(time-start)*speed);
          float radial = length(root.xz) + flight*(1.6+seed.y*2.1) + wide*seed.z*9.;
          center.xz = radial*vec2(cos(angle),sin(angle));
          center.y = mix(root.y, 3.+9.*(seed.x-.5)+sin(time+10.*seed.z), wide)
            + flight*(1.-flight)*sin(seed.w*27.+time)*4.;
        }
        vec3 front = vec3(cos(axis.x)*cos(axis.y),sin(axis.y),sin(axis.x)*cos(axis.y));
        vec3 right = vec3(sin(axis.x),0.,-cos(axis.x));
        mat3 basis = mat3(right,cross(front,right),front);
        vec3 pos = position, n = normal;
        mat2 tilt = turn(axis.w+breeze+flight*(mod(start*1.9,6.2831853)+(time-start)*1.9+seed.x*9.));
        mat2 spin = turn(axis.z+flight*(seed.y*7.+mod(start,6.2831853)+time-start));
        pos.yz = tilt*pos.yz; n.yz = tilt*n.yz;
        pos.xy = spin*pos.xy; n.xy = spin*n.xy;
        float size = root.w * (1.-.42*flight*(1.-seed.y)) * (1.-smoothstep(.1,.94,flight)*(.96-.63*pow(seed.w,5.)));
        vec4 view = modelViewMatrix*vec4(center+basis*pos*size,1.);
        N = normalMatrix*basis*n;
        V = -view.xyz;
        shade = mix(tint, vec3(1.3,.26,.49)+vec3(.5)*seed.z, flight*.65);
        gl_Position = projectionMatrix*view;
      }`,
    fragmentShader: `
      uniform vec3 palette;
      varying vec2 coord;
      varying vec3 shade, N, V;
      void main(){
        vec3 n = normalize(N), v = normalize(V);
        if(dot(n,v)<0.) n = -n;
        vec3 l = normalize(vec3(.62,.74,.52));
        float silk = pow(max(dot(n,normalize(l+v)),0.),14.);
        float light = .57+.57*max(dot(n,l),0.)+.24*abs(dot(n,l));
        float edge = smoothstep(.91,1.,max(abs(coord.x),coord.y));
        float vein = cos(28.*coord.x+2.*sin(coord.y*5.+coord.x*3.));
        vec3 c = shade * light * (.31+.89*coord.y+.04*vein);
        c += sqrt(shade)*vec3(.36,.24,.19)*(silk+.53*edge+pow(1.-dot(n,v),3.));
        gl_FragColor = vec4(c*palette,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  const flowers = new THREE.Mesh(geo, material);
  flowers.frustumCulled = false;
  s.treeGroup.add(flowers);
  return (time, p) => {
    uniforms.progress.value = p;
    uniforms.time.value = s.reducedMotion ? 0 : time;
    if (p === 0) uniforms.start.value = uniforms.time.value;
    if (s._paletteTint) uniforms.palette.value.copy(s._paletteTint);
  };
}
