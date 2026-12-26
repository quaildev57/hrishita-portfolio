import { useEffect, useRef, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Code2, Github, Sparkles, Boxes, Globe2, Orbit } from 'lucide-react'

const worlds = [
  {
    id: 'employee', label: 'EMPLOYEE SYSTEM', short: '01', name: 'Employee Management System',
    note: 'A dependable backbone for people operations.',
    description: 'Multi-tier employee records and secure CRUD APIs, supported by role-based access and a carefully layered backend.',
    stack: 'ASP.NET CORE · C# · SQL SERVER · DAPPER',
    repo: 'https://github.com/quaildev57/EmployeeManagementSystem', color: 0xbee77a,
  },
  {
    id: 'placement', label: 'PLACEMENT PORTAL', short: '02', name: 'Placement Management Portal',
    note: 'A clearer route from application to interview.',
    description: 'A centralized recruitment workflow for applications, eligibility checks, administrative approvals, and interviews.',
    stack: 'PYTHON · DJANGO · POSTGRESQL · BOOTSTRAP',
    repo: null, color: 0xb8a6ed,
  },
  {
    id: 'krishi', label: 'KRISHISCORE / ML', short: '03', name: 'KrishiScore',
    note: 'Making model decisions easier to read.',
    description: 'An explainable farmer credit scoring pipeline using predictive analytics and feature attribution for transparent risk assessment.',
    stack: 'PYTHON · XGBOOST · SHAP · PANDAS',
    repo: 'https://github.com/quaildev57/KrishiScore', color: 0xefb78b,
  },
]

function makeProjectGlyph(THREE, id) {
  const group = new THREE.Group()
  if (id === 'employee') {
    const materials = [0xe3edc8, 0xbee77a, 0x83985a]
    for (let i = 0; i < 3; i++) {
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.82 + i * 0.18, 0.24), new THREE.MeshStandardMaterial({ color: materials[i], roughness: 0.35, metalness: 0.48, emissive: materials[i], emissiveIntensity: 0.07 }))
      box.position.set((i - 1) * 0.4, (i - 1) * 0.13, 0)
      box.rotation.z = (i - 1) * -0.09
      group.add(box)
    }
    const lineMaterial = new THREE.MeshBasicMaterial({ color: 0x344238 })
    for (let i = 0; i < 3; i++) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.018, 0.018), lineMaterial)
      bar.position.set((i - 1) * 0.4, (i - 1) * 0.13, 0.13)
      group.add(bar)
    }
  } else if (id === 'placement') {
    const globe = new THREE.Mesh(new THREE.IcosahedronGeometry(0.56, 1), new THREE.MeshStandardMaterial({ color: 0x9b87dc, wireframe: true, roughness: 0.3, emissive: 0x65519d, emissiveIntensity: 0.2 }))
    group.add(globe)
    const points = [[-0.36, 0.35, 0.22], [0.42, 0.18, -0.12], [-0.18, -0.42, -0.28], [0.22, -0.25, 0.42]]
    points.forEach(([x, y, z], i) => {
      const dot = new THREE.Mesh(new THREE.SphereGeometry(i === 0 ? 0.1 : 0.07, 14, 12), new THREE.MeshStandardMaterial({ color: i % 2 ? 0xd4c5ff : 0xf5eebd, emissive: 0x4a386d, emissiveIntensity: 0.35 }))
      dot.position.set(x, y, z)
      group.add(dot)
    })
  } else {
    const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 1), new THREE.MeshStandardMaterial({ color: 0xe7b489, roughness: 0.24, metalness: 0.4, emissive: 0xb76c38, emissiveIntensity: 0.25 }))
    group.add(core)
    for (let i = 0; i < 3; i++) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.68 + i * 0.13, 0.008, 6, 96), new THREE.MeshBasicMaterial({ color: [0xf4d5ad, 0xd18c5d, 0xffe8c9][i], transparent: true, opacity: 0.62 - i * 0.12 }))
      ring.rotation.x = Math.PI * (0.24 + i * 0.28)
      ring.rotation.y = Math.PI * (0.2 + i * 0.21)
      group.add(ring)
    }
  }
  return group
}

function buildScene(THREE, container, onSelect, getSelected, reducedMotion) {
  const width = Math.max(container.clientWidth, 320)
  const height = Math.max(container.clientHeight, 320)
  const scene = new THREE.Scene()
  scene.fog = new THREE.FogExp2(0x101b19, 0.037)
  const camera = new THREE.PerspectiveCamera(37, width / height, 0.1, 100)
  camera.position.set(0, 0.15, 10.2)
  camera.lookAt(0, 0, 0)

  let renderer
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' })
  } catch {
    return null
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8))
  renderer.setSize(width, height)
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.15
  renderer.domElement.setAttribute('aria-hidden', 'true')
  renderer.domElement.className = 'systems-canvas'
  container.prepend(renderer.domElement)

  scene.add(new THREE.AmbientLight(0xc9e7d1, 1.5))
  const key = new THREE.PointLight(0xd8f2a6, 34, 22)
  key.position.set(-2.4, 3.2, 4.5)
  scene.add(key)
  const fill = new THREE.PointLight(0x9782d9, 26, 18)
  fill.position.set(3.7, -1.8, 2.5)
  scene.add(fill)

  const world = new THREE.Group()
  scene.add(world)
  const objects = []
  const positions = {
    core: new THREE.Vector3(0, -0.04, 0.2),
    employee: new THREE.Vector3(-3.25, 0.95, -0.12),
    placement: new THREE.Vector3(3.25, 0.95, -0.12),
    krishi: new THREE.Vector3(0, -1.95, 0),
  }

  const core = new THREE.Group()
  core.position.copy(positions.core)
  const coreShell = new THREE.Mesh(new THREE.IcosahedronGeometry(0.84, 2), new THREE.MeshStandardMaterial({ color: 0x35493c, roughness: 0.22, metalness: 0.55, wireframe: true, emissive: 0x16241d, emissiveIntensity: 0.55 }))
  core.add(coreShell)
  const coreInner = new THREE.Mesh(new THREE.IcosahedronGeometry(0.57, 1), new THREE.MeshStandardMaterial({ color: 0xd5f36e, roughness: 0.22, metalness: 0.15, emissive: 0x9eb949, emissiveIntensity: 0.38 }))
  core.add(coreInner)
  const coreOrbit = new THREE.Mesh(new THREE.TorusGeometry(1.16, 0.009, 6, 128), new THREE.MeshBasicMaterial({ color: 0xd6f36a, transparent: true, opacity: 0.65 }))
  coreOrbit.rotation.x = 1.05
  coreOrbit.rotation.y = -0.38
  core.add(coreOrbit)
  const coreOrbit2 = new THREE.Mesh(new THREE.TorusGeometry(1.38, 0.006, 5, 128), new THREE.MeshBasicMaterial({ color: 0x9ba992, transparent: true, opacity: 0.28 }))
  coreOrbit2.rotation.x = 1.88
  coreOrbit2.rotation.y = 0.54
  core.add(coreOrbit2)
  world.add(core)

  const lineMaterial = new THREE.LineBasicMaterial({ color: 0x8f9e81, transparent: true, opacity: 0.33 })
  const pathways = {}
  worlds.forEach((item, index) => {
    const pos = positions[item.id]
    const path = new THREE.QuadraticBezierCurve3(
      positions.core,
      new THREE.Vector3((positions.core.x + pos.x) / 2, (positions.core.y + pos.y) / 2 + 0.48, -0.8),
      pos,
    )
    const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(path.getPoints(40)), lineMaterial)
    world.add(line)
    pathways[item.id] = path

    const node = new THREE.Group()
    node.position.copy(pos)
    node.userData.worldId = item.id
    const shell = new THREE.Mesh(new THREE.SphereGeometry(0.68, 36, 30), new THREE.MeshStandardMaterial({ color: item.color, roughness: 0.22, metalness: 0.48, transparent: true, opacity: 0.24, emissive: item.color, emissiveIntensity: 0.1 }))
    const wire = new THREE.Mesh(new THREE.IcosahedronGeometry(0.75, 1), new THREE.MeshStandardMaterial({ color: item.color, roughness: 0.3, metalness: 0.65, wireframe: true, transparent: true, opacity: 0.58 }))
    const glyph = makeProjectGlyph(THREE, item.id)
    node.add(shell, wire, glyph)
    world.add(node)
    objects.push({ item, node, shell, wire, glyph, index })

    const bead = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), new THREE.MeshBasicMaterial({ color: item.color }))
    world.add(bead)
    objects.at(-1).bead = bead
  })

  const floor = new THREE.GridHelper(18, 36, 0x506257, 0x34433a)
  floor.position.y = -2.75
  floor.material.transparent = true
  floor.material.opacity = 0.19
  world.add(floor)

  const starGeometry = new THREE.BufferGeometry()
  const starPositions = new Float32Array(330 * 3)
  for (let i = 0; i < 330; i++) {
    starPositions[i * 3] = (Math.random() - 0.5) * 14
    starPositions[i * 3 + 1] = (Math.random() - 0.5) * 9
    starPositions[i * 3 + 2] = (Math.random() - 0.5) * 5 - 2
  }
  starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3))
  const stars = new THREE.Points(starGeometry, new THREE.PointsMaterial({ color: 0xdcebd1, size: 0.018, transparent: true, opacity: 0.68, sizeAttenuation: true }))
  world.add(stars)

  const raycaster = new THREE.Raycaster()
  const pointer = new THREE.Vector2()
  const onPointerDown = event => {
    container.dataset.dragging = 'true'
    container.dataset.pointerX = String(event.clientX)
    container.dataset.pointerY = String(event.clientY)
    container.dataset.didDrag = 'false'
  }
  const onPointerMove = event => {
    if (event.buttons === 1) {
      const dx = event.clientX - Number(container.dataset.pointerX || event.clientX)
      const dy = event.clientY - Number(container.dataset.pointerY || event.clientY)
      if (Math.abs(dx) + Math.abs(dy) > 2) container.dataset.didDrag = 'true'
      world.rotation.y += dx * 0.003
      world.rotation.x = THREE.MathUtils.clamp(world.rotation.x + dy * 0.0024, -0.22, 0.24)
      container.dataset.pointerX = String(event.clientX)
      container.dataset.pointerY = String(event.clientY)
    } else {
      const rect = renderer.domElement.getBoundingClientRect()
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1
      raycaster.setFromCamera(pointer, camera)
      const hit = raycaster.intersectObjects(objects.map(object => object.shell), false)[0]
      renderer.domElement.style.cursor = hit ? 'pointer' : 'grab'
    }
  }
  const onPointerUp = event => {
    if (container.dataset.didDrag !== 'true') {
      const rect = renderer.domElement.getBoundingClientRect()
      pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1
      raycaster.setFromCamera(pointer, camera)
      const hit = raycaster.intersectObjects(objects.map(object => object.shell), false)[0]
      if (hit) {
        onSelect(hit.object.parent.userData.worldId)
      }
    }
    container.dataset.dragging = 'false'
  }
  const onResize = () => {
    const nextWidth = Math.max(container.clientWidth, 320)
    const nextHeight = Math.max(container.clientHeight, 320)
    camera.aspect = nextWidth / nextHeight
    camera.position.z = nextWidth < 560 ? 12.6 : 10.2
    camera.updateProjectionMatrix()
    renderer.setSize(nextWidth, nextHeight)
  }
  renderer.domElement.addEventListener('pointerdown', onPointerDown)
  renderer.domElement.addEventListener('pointermove', onPointerMove)
  renderer.domElement.addEventListener('pointerup', onPointerUp)
  renderer.domElement.addEventListener('pointercancel', onPointerUp)
  window.addEventListener('resize', onResize)

  let frame = 0
  let elapsed = 0
  let lastTime = 0
  const render = time => {
    frame = requestAnimationFrame(render)
    const delta = Math.min((time - lastTime) / 1000 || 0, 0.04)
    lastTime = time
    elapsed += delta
    if (!reducedMotion) {
      core.rotation.y += delta * 0.18
      core.rotation.x += delta * 0.08
      coreOrbit.rotation.z += delta * 0.16
      coreOrbit2.rotation.z -= delta * 0.12
      stars.rotation.y += delta * 0.006
    }
    objects.forEach(({ item, node, wire, glyph, bead, index }) => {
      if (!reducedMotion) {
        node.rotation.y += delta * (0.09 + index * 0.018)
        wire.rotation.x += delta * 0.08
        glyph.rotation.y = Math.sin(elapsed * 0.52 + index) * 0.06
        node.position.y = positions[item.id].y + Math.sin(elapsed * 0.67 + index * 1.8) * 0.07
        bead.position.copy(pathways[item.id].getPoint(((elapsed * 0.12 + index * 0.29) % 1)))
      }
      const isActive = getSelected() === item.id
      node.scale.setScalar(isActive ? 1.11 : 1)
      wire.material.opacity = isActive ? 0.92 : 0.58
      shellState(node, item.id, isActive)
    })
    renderer.render(scene, camera)
  }
  // Cache inner shells so a selected world gets a soft, physical highlight.
  objects.forEach(({ node }) => { node.userData.inner = node.children[0] })
  frame = requestAnimationFrame(render)

  return () => {
    cancelAnimationFrame(frame)
    window.removeEventListener('resize', onResize)
    renderer.domElement.removeEventListener('pointerdown', onPointerDown)
    renderer.domElement.removeEventListener('pointermove', onPointerMove)
    renderer.domElement.removeEventListener('pointerup', onPointerUp)
    renderer.domElement.removeEventListener('pointercancel', onPointerUp)
    scene.traverse(object => {
      object.geometry?.dispose()
      if (Array.isArray(object.material)) object.material.forEach(material => material.dispose())
      else object.material?.dispose()
    })
    renderer.dispose()
    renderer.domElement.remove()
  }
}

function shellState(node, _id, isActive) {
  const shell = node.userData.inner
  if (shell?.material) {
    shell.material.opacity = isActive ? 0.43 : 0.24
    shell.material.emissiveIntensity = isActive ? 0.22 : 0.1
  }
}

function SystemsFallback({ activeId, onSelect }) {
  const icons = { employee: Boxes, placement: Globe2, krishi: Orbit }
  return <div className="fallback-world" aria-label="Interactive systems map">
    <svg className="fallback-pathways" viewBox="0 0 1000 440" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient id="route-mint"><stop stopColor="#bee77a" stopOpacity=".08"/><stop offset=".5" stopColor="#d6f36a" stopOpacity=".72"/><stop offset="1" stopColor="#bee77a" stopOpacity=".08"/></linearGradient></defs>
      <path d="M500 205 C422 160 342 123 228 142"/><path d="M500 205 C578 160 658 123 772 142"/><path d="M500 214 C500 260 500 280 500 334"/>
    </svg>
    <div className="fallback-core"><span className="fallback-core-ring ring-one"/><span className="fallback-core-ring ring-two"/><span className="fallback-core-orb"><span>HR</span></span><small>THE BUILDER</small><strong>Hrishita<span>.</span></strong><i>COMPUTER SCIENCE · JIIT</i></div>
    {worlds.map((world, index) => {
      const Icon = icons[world.id]
      return <button className={`fallback-node fallback-node-${index + 1} ${activeId === world.id ? 'selected' : ''}`} key={world.id} onClick={() => onSelect(world.id)} aria-pressed={activeId === world.id} aria-label={`Explore ${world.name}`}>
        <span className="fallback-node-halo"/><span className="fallback-node-orb"><Icon size={index === 0 ? 25 : 23}/><i/></span><span className="fallback-node-copy"><small>{world.short} / SYSTEM</small><b>{world.label}</b><em>{activeId === world.id ? 'SELECTED NODE' : 'SELECT TO EXPLORE'} <ArrowUpRight size={11}/></em></span>
      </button>
    })}
    <span className="fallback-world-axis axis-x">X / ARCHITECTURE</span><span className="fallback-world-axis axis-y">DATA FLOW ↗</span>
  </div>
}

export default function SystemsWorld() {
  const hostRef = useRef(null)
  const [activeId, setActiveId] = useState('employee')
  const activeRef = useRef('employee')
  const [webglAvailable, setWebglAvailable] = useState(true)
  const active = worlds.find(world => world.id === activeId) || worlds[0]
  const selectWorld = id => {
    activeRef.current = id
    setActiveId(id)
  }

  useEffect(() => {
    if (!hostRef.current) return undefined
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let cancelled = false
    let cleanup
    import('three').then(({ default: THREE }) => {
      if (cancelled || !hostRef.current) return
      cleanup = buildScene(THREE, hostRef.current, selectWorld, () => activeRef.current, reduceMotion)
      if (!cleanup) setWebglAvailable(false)
    }).catch(() => setWebglAvailable(false))
    return () => {
      cancelled = true
      cleanup?.()
    }
  }, [])

  return <section className="systems-section" id="systems-world" aria-labelledby="systems-title">
    <div className="page-shell systems-shell">
      <div className="systems-heading">
        <div><span className="eyebrow"><span className="eyebrow-dot" /> EXPLORE IN THREE DIMENSIONS</span><h2 id="systems-title">A world of<br /><em>working parts.</em></h2></div>
        <div className="systems-intro"><span className="systems-index">INTERACTIVE SYSTEMS / 01</span><p>Projects are more than cards. Move through the systems behind them: data, services, and ideas connected in one small world.</p><span className="systems-hint"><span className="drag-glyph">↔</span> DRAG TO ORBIT <span>·</span> SELECT A NODE</span></div>
      </div>
      <div className={`systems-stage ${webglAvailable ? '' : 'systems-fallback'}`}>
        <div className="systems-stage-top"><span><span className="stage-live-dot" /> SYSTEM MAP / ONLINE</span><span>JIIT · NOIDA <span className="stage-cross">+</span></span></div>
        <div className="systems-scene" ref={hostRef}>
          <div className="systems-starfield" aria-hidden="true" />
          {webglAvailable ? <>
            <div className="scene-center-label"><span className="center-label-kicker">THE BUILDER</span><strong>Hrishita<span>.</span></strong><span className="center-label-role">COMPUTER SCIENCE · JIIT</span></div>
            <div className="scene-label label-employee"><span className="scene-label-num">01</span><span>EMPLOYEE<br />SYSTEM</span><i /></div>
            <div className="scene-label label-placement"><span className="scene-label-num">02</span><span>PLACEMENT<br />PORTAL</span><i /></div>
            <div className="scene-label label-krishi"><span className="scene-label-num">03</span><span>KRISHISCORE<br />/ ML</span><i /></div>
          </> : <SystemsFallback activeId={activeId} onSelect={selectWorld} />}
        </div>
        <div className="systems-stage-bottom"><span>03 PROJECT SYSTEMS</span><span>LIVE NODES <i /> CONNECTED</span><span>ROTATION ENABLED <span className="rotation-mark">⤢</span></span></div>
      </div>
      <div className="systems-controls" role="group" aria-label="Choose a project system">
        {worlds.map(world => <button className={`system-tab ${activeId === world.id ? 'active' : ''}`} key={world.id} onClick={() => selectWorld(world.id)} aria-pressed={activeId === world.id}><span>{world.short}</span><span>{world.label}</span><ArrowUpRight size={14} /></button>)}
      </div>
      <div className="system-detail" aria-live="polite" aria-atomic="true" key={active.id}>
        <div className="system-detail-mark"><Sparkles size={18} /><span>SELECTED NODE / {active.short}</span></div>
        <div className="system-detail-copy"><h3>{active.name}</h3><p>{active.note} {active.description}</p></div>
        <div className="system-detail-stack"><span>BUILT WITH</span><strong>{active.stack}</strong></div>
        {active.repo
          ? <a href={active.repo} target="_blank" rel="noreferrer" className="system-detail-link"><Github size={15} /> Explore project <ArrowUpRight size={14} /></a>
          : <span className="system-detail-stack">Private repository</span>}
      </div>
      <div className="systems-note"><span><Code2 size={14} /> DESIGNED AS A SMALL SYSTEMS MAP</span><span>SCROLL TO KEEP EXPLORING <ArrowDownRight size={14} /></span></div>
    </div>
  </section>
}
