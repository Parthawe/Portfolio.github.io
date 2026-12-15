import * as T from 'three'

/** The archived side view shows a straight back, slatted curved edge and two radial slots. */
export function buildTimeTrap(deck: T.Group, textures: Set<T.Texture>, pick: (m: T.Mesh, i: number) => void) {
  const resin = new T.MeshStandardMaterial({ color: '#333338', roughness: 0.25, metalness: 0.24 })
  const dark = new T.MeshStandardMaterial({ color: '#09090b', roughness: 0.58 })
  const rim = new T.MeshStandardMaterial({ color: '#525254', roughness: 0.23, metalness: 0.65 })
  const ivory = new T.MeshStandardMaterial({ color: '#ecebe6', roughness: 0.34 })
  const block = new T.BoxGeometry()
  function mesh(group: T.Group, geometry: T.BufferGeometry, material: T.Material, x = 0, y = 0, z = 0) {
    const m = new T.Mesh(geometry, material)
    m.position.set(x, y, z)
    m.castShadow = m.receiveShadow = true
    group.add(m)
    return m
  }
  function box(
    group: T.Group,
    m: T.Material,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
  ) {
    const part = mesh(group, block, m, x, y, z)
    part.scale.set(w, h, d)
    return part
  }
  const shape = new T.Shape()
  shape.moveTo(-1.14, 0.39)
  shape.lineTo(1.14, 0.39)
  shape.lineTo(1.14, 0)
  shape.absarc(0, 0, 1.14, 0, -Math.PI, true)
  shape.closePath()
  const plate = new T.ExtrudeGeometry(shape, {
    depth: 0.022,
    bevelThickness: 0.004,
    bevelSize: 0.005,
    bevelSegments: 2,
    curveSegments: 52,
  })
  plate.rotateX(-Math.PI / 2)
  mesh(deck, plate, resin, 0, -0.035, 0)
  const top = new T.MeshStandardMaterial({ color: '#27272b', roughness: 0.19, metalness: 0.28 })
  mesh(deck, plate, top, 0, 0.37, 0)
  const core = mesh(deck, plate, dark, 0, -0.01, 0)
  core.scale.set(0.96, 14, 0.96)
  const slats = new T.InstancedMesh(block, resin, 27)
  const dummy = new T.Object3D()
  for (let i = 0; i < 27; i++) {
    const angle = Math.PI * (i / 26 - 0.5)
    dummy.position.set(1.125 * Math.sin(angle), 0.18, 1.125 * Math.cos(angle))
    dummy.rotation.y = angle
    dummy.scale.set(0.04, 0.38, 0.047)
    dummy.updateMatrix()
    slats.setMatrixAt(i, dummy.matrix)
  }
  deck.add(slats)
  for (const side of [-1, 1]) {
    box(deck, resin, 1.1 * side, 0.18, -0.2, 0.042, 0.38, 0.39)
    box(deck, dark, 0.5 * side, 0.398, 0.125, 0.89, 0.006, 0.019).rotation.y = -side * 0.245
    const bracket = box(deck, rim, side * 0.052, 0.463, 0.02, 0.071, 0.132, 0.027)
    bracket.rotation.z = side * 0.17
    for (const h of [0.426, 0.505])
      mesh(deck, new T.SphereGeometry(0.011, 12, 8), ivory, side * 0.052, h, 0.038)
  }
  mesh(deck, new T.CylinderGeometry(0.018, 0.018, 0.52, 24), resin, 0, 0.67, 0)
  mesh(deck, new T.SphereGeometry(0.126, 48, 32), resin, 0, 0.966, 0)
  const dial = document.createElement('canvas')
  dial.width = dial.height = 512
  const ctx = dial.getContext('2d')!
  ctx.translate(256, 256)
  ctx.fillStyle = '#faf9f3'
  ctx.fillRect(-256, -256, 512, 512)
  ctx.fillStyle = ctx.strokeStyle = '#17171a'
  ctx.textAlign = 'center'
  ctx.font = '54px Georgia'
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.arc(0, 0, 228, 0, Math.PI * 2)
  ctx.stroke()
  const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI']
  for (let i = 0; i < 60; i++) {
    ctx.fillRect(-2, -222, 4, i % 5 === 0 ? 19 : 9)
    if (i % 5 === 0) ctx.fillText(numerals[i / 5], 0, -146)
    ctx.rotate(Math.PI / 30)
  }
  const map = new T.CanvasTexture(dial)
  map.colorSpace = T.SRGBColorSpace
  textures.add(map)
  const face = new T.MeshBasicMaterial({ map, toneMapped: false })
  // Intersect a reflected view ray with the dial planes, stem and ball.
  // This avoids a second camera and render target for a single glossy plate.
  const location = new T.Vector2()
  top.onBeforeCompile = (shader) => {
    shader.uniforms.dialMap = { value: map }
    shader.uniforms.clockCenter = { value: location }
    shader.fragmentShader =
      'uniform sampler2D dialMap;\nuniform vec2 clockCenter;\n' +
      shader.fragmentShader.replace(
        '#include <opaque_fragment>',
        `
      vec3 world = cameraPosition - vViewPosition * mat3(viewMatrix);
      if(world.y>.391) {
        vec3 ray = reflect(normalize(world-cameraPosition), vec3(0.,1.,0.));
        vec3 reflected = vec3(.028,.028,.033) * (1.0 - abs(ray.y));
        float post = abs(world.x-ray.x*world.z/min(-.001,ray.z));
        if(ray.z<0. && world.z>0. && post<.018 && world.y-ray.y*world.z/ray.z<.96) reflected=vec3(.002);
        vec3 v = vec3(0.,.966,0.)-world;
        float dist = length(v-ray*max(0.,dot(v,ray)));
        if(dist<.126) reflected=vec3(.001+.003*dist);
        for (int i=0;i<2;i++){
          vec2 center = i==0 ? vec2(-.85,.2125) : clockCenter;
          float t = (center.y+.085-world.z)/ray.z;
          vec2 local = world.xy+t*ray.xy-vec2(center.x,.62);
          if(t>0. && length(local)<.175){
            reflected=vec3(.002);
            if(length(local)<.16)reflected+=texture2D(dialMap,local/.32+.5).rgb*.085;
          }
        }
        outgoingLight=outgoingLight*.62+reflected;
      }
      #include <opaque_fragment>`,
      )
  }
  const clocks = [-1, 1].map((side) => {
    const c = new T.Group()
    deck.add(c)
    c.position.set(0.85 * side, 0.62, 0.2125)
    const body = mesh(c, new T.CylinderGeometry(0.175, 0.175, 0.164, 64), ivory)
    body.rotation.x = Math.PI / 2
    for (const z of [-0.078, 0.084]) mesh(c, new T.TorusGeometry(0.17, 0.012, 10, 64), resin, 0, 0, z)
    mesh(c, new T.CircleGeometry(0.16, 64), face, 0, 0, 0.085).castShadow = false
    const minute = new T.Group(),
      hand = new T.Group()
    c.add(minute, hand)
    box(minute, dark, 0, 0.041, 0.09, 0.015, 0.115, 0.006)
    box(hand, dark, 0, 0.057, 0.096, 0.009, 0.163, 0.005)
    mesh(c, new T.SphereGeometry(0.019, 20, 12), rim, 0, 0, 0.1)
    box(c, resin, 0, -0.193, 0, 0.079, 0.06, 0.09)
    if (side > 0) {
      const hit = mesh(c, new T.SphereGeometry(0.23, 12, 8), new T.MeshBasicMaterial({ visible: false }))
      hit.castShadow = false
      hit.userData.dragKind = 'clock-distance'
      pick(hit, 1)
    }
    return { c, minute, hand }
  })
  return {
    movable: clocks[1].c,
    update(distance: number, reference: number, adjustable: number) {
      clocks.forEach(({ c, minute, hand }, i) => {
        const phase = i === 0 ? reference : adjustable
        if (i === 1) c.position.set(0.35 + distance * 0.005, 0.62, 0.0875 + distance * 0.00125)
        if (i === 1) location.set(c.position.x, c.position.z)
        minute.rotation.z = -phase / 60 - 0.6
        hand.rotation.z = -phase
      })
    },
  }
}
