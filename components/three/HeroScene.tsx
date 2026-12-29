"use client"

import { useEffect, useRef, useState } from "react"
import * as THREE from "three"

export default function HeroScene() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [fallback, setFallback] = useState(false)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      })
    } catch {
      setFallback(true)
      return
    }

    const width = container.clientWidth || window.innerWidth
    const height = container.clientHeight || window.innerHeight

    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x02040a, 0.045)

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100)
    camera.position.set(0, 0.3, 9.5)

    // Lighting for metallic crystalline core
    const ambientLight = new THREE.AmbientLight(0x94a3b8, 0.55)
    scene.add(ambientLight)

    const cyanLight = new THREE.PointLight(0x22d3ee, 45, 30, 1.4)
    cyanLight.position.set(5, 4, 6)
    scene.add(cyanLight)

    const violetLight = new THREE.PointLight(0x818cf8, 38, 30, 1.4)
    violetLight.position.set(-6, -3, 4)
    scene.add(violetLight)

    const rimLight = new THREE.DirectionalLight(0xe0f2fe, 1.2)
    rimLight.position.set(0, 8, -4)
    scene.add(rimLight)

    // Master sculpture group positioned slightly right on desktop via offset
    const sculpture = new THREE.Group()
    scene.add(sculpture)

    const disposables: Array<{ dispose: () => void }> = []

    // 1. Inner glowing energy core (solid faceted icosahedron)
    const coreGeo = new THREE.IcosahedronGeometry(1.45, 1)
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x0b1730,
      emissive: 0x0891b2,
      emissiveIntensity: 0.42,
      metalness: 0.88,
      roughness: 0.18,
      flatShading: true,
      transparent: true,
      opacity: 0.92,
    })
    const coreMesh = new THREE.Mesh(coreGeo, coreMat)
    sculpture.add(coreMesh)
    disposables.push(coreGeo, coreMat)

    // 2. Inner crisp neon wireframe overlay
    const wireGeo = new THREE.IcosahedronGeometry(1.52, 1)
    const wireMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
      blending: THREE.AdditiveBlending,
    })
    const wireMesh = new THREE.Mesh(wireGeo, wireMat)
    sculpture.add(wireMesh)
    disposables.push(wireGeo, wireMat)

    // 3. Outer geodesic lattice shell
    const shellGeo = new THREE.IcosahedronGeometry(2.35, 2)
    const shellWire = new THREE.WireframeGeometry(shellGeo)
    const shellMat = new THREE.LineBasicMaterial({
      color: 0x818cf8,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
    })
    const shellMesh = new THREE.LineSegments(shellWire, shellMat)
    sculpture.add(shellMesh)
    disposables.push(shellGeo, shellWire, shellMat)

    // 4. Vertex glow nodes on outer geodesic shell
    const nodeGeo = new THREE.BufferGeometry()
    const shellPos = shellGeo.attributes.position
    const nodeMat = new THREE.PointsMaterial({
      color: 0x67e8f9,
      size: 0.085,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    nodeGeo.setAttribute("position", shellPos.clone())
    const nodes = new THREE.Points(nodeGeo, nodeMat)
    sculpture.add(nodes)
    disposables.push(nodeGeo, nodeMat)

    // 5. Three counter-rotating orbital gyro rings
    const ringConfigs = [
      { radius: 3.1, tube: 0.018, color: 0x22d3ee, opacity: 0.65, rotX: 1.15, rotY: 0.3 },
      { radius: 3.65, tube: 0.014, color: 0x818cf8, opacity: 0.48, rotX: -0.75, rotY: 0.9 },
      { radius: 4.2, tube: 0.01, color: 0x38bdf8, opacity: 0.28, rotX: 0.45, rotY: -1.1 },
    ]
    const rings: THREE.Mesh[] = []
    ringConfigs.forEach((cfg) => {
      const rGeo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 12, 128)
      const rMat = new THREE.MeshBasicMaterial({
        color: cfg.color,
        transparent: true,
        opacity: cfg.opacity,
        blending: THREE.AdditiveBlending,
      })
      const ring = new THREE.Mesh(rGeo, rMat)
      ring.rotation.set(cfg.rotX, cfg.rotY, 0)
      sculpture.add(ring)
      rings.push(ring)
      disposables.push(rGeo, rMat)
    })

    // 6. Floating crystalline satellite shards orbiting the core
    const satGeo = new THREE.OctahedronGeometry(0.16, 0)
    const satMatCyan = new THREE.MeshStandardMaterial({
      color: 0x22d3ee,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.85,
      metalness: 0.9,
      roughness: 0.15,
    })
    const satMatViolet = new THREE.MeshStandardMaterial({
      color: 0xa5b4fc,
      emissive: 0x6366f1,
      emissiveIntensity: 0.75,
      metalness: 0.9,
      roughness: 0.15,
    })
    disposables.push(satGeo, satMatCyan, satMatViolet)

    const satellites: Array<{
      mesh: THREE.Mesh
      radius: number
      speed: number
      offset: number
      yAmp: number
      tilt: number
    }> = []

    const satCount = 14
    for (let i = 0; i < satCount; i++) {
      const mesh = new THREE.Mesh(satGeo, i % 2 === 0 ? satMatCyan : satMatViolet)
      const scale = 0.55 + Math.random() * 0.95
      mesh.scale.setScalar(scale)
      const radius = 2.9 + Math.random() * 2.1
      const speed = (0.18 + Math.random() * 0.25) * (i % 2 === 0 ? 1 : -1)
      const offset = (i / satCount) * Math.PI * 2
      const yAmp = 0.6 + Math.random() * 1.4
      const tilt = (Math.random() - 0.5) * 0.9
      sculpture.add(mesh)
      satellites.push({ mesh, radius, speed, offset, yAmp, tilt })
    }

    // 7. Ambient 3D starfield / cosmic dust around hero
    const starCount = 900
    const starPositions = new Float32Array(starCount * 3)
    const starColors = new Float32Array(starCount * 3)
    const cCyan = new THREE.Color(0x22d3ee)
    const cViolet = new THREE.Color(0x818cf8)
    const cWhite = new THREE.Color(0xe2e8f0)

    for (let i = 0; i < starCount; i++) {
      const r = 6 + Math.random() * 18
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      starPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      starPositions[i * 3 + 2] = r * Math.cos(phi) - 3

      const pick = Math.random()
      const col = pick < 0.45 ? cCyan : pick < 0.78 ? cViolet : cWhite
      starColors[i * 3] = col.r
      starColors[i * 3 + 1] = col.g
      starColors[i * 3 + 2] = col.b
    }

    const starGeo = new THREE.BufferGeometry()
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3))
    starGeo.setAttribute("color", new THREE.BufferAttribute(starColors, 3))
    const starMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const starField = new THREE.Points(starGeo, starMat)
    scene.add(starField)
    disposables.push(starGeo, starMat)

    // 8. Subtle perspective energy floor grid below the sculpture
    const gridHelper = new THREE.GridHelper(32, 32, 0x22d3ee, 0x1e293b)
    gridHelper.position.y = -4.2
    const gridMat = gridHelper.material as THREE.Material
    gridMat.transparent = true
    gridMat.opacity = 0.22
    scene.add(gridHelper)
    disposables.push(gridHelper.geometry, gridMat)

    // Interactive state
    const targetMouse = { x: 0, y: 0 }
    const smoothMouse = { x: 0, y: 0 }
    let scrollProgress = 0
    let rafId = 0
    let isVisible = true
    let isInViewport = true
    const clock = new THREE.Clock()

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isInViewport = entries[0]?.isIntersecting ?? true
        if (isInViewport) clock.getDelta()
      },
      { threshold: 0.02 }
    )
    intersectionObserver.observe(container)

    const handleMouseMove = (e: MouseEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1
      targetMouse.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }

    const handleScroll = () => {
      scrollProgress = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1.5)
    }

    const handleVisibility = () => {
      isVisible = !document.hidden
      if (isVisible) clock.getDelta()
    }

    const updateLayoutPosition = (w: number) => {
      if (w >= 1024) {
        sculpture.position.set(2.35, 0.15, 0)
        sculpture.scale.setScalar(1.0)
      } else if (w >= 640) {
        sculpture.position.set(0, 0.1, -0.6)
        sculpture.scale.setScalar(0.88)
      } else {
        sculpture.position.set(0, 0.3, -1.2)
        sculpture.scale.setScalar(0.72)
      }
    }

    updateLayoutPosition(width)

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (!entry) return
      const w = entry.contentRect.width
      const h = entry.contentRect.height
      if (w <= 0 || h <= 0) return
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
      updateLayoutPosition(w)
    })
    resizeObserver.observe(container)

    window.addEventListener("mousemove", handleMouseMove, { passive: true })
    window.addEventListener("scroll", handleScroll, { passive: true })
    document.addEventListener("visibilitychange", handleVisibility)

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      if (!isVisible || !isInViewport) return

      const t = clock.getElapsedTime()

      // Smooth damped pointer tracking
      smoothMouse.x += (targetMouse.x - smoothMouse.x) * 0.055
      smoothMouse.y += (targetMouse.y - smoothMouse.y) * 0.055

      if (!prefersReducedMotion) {
        coreMesh.rotation.y = t * 0.32
        coreMesh.rotation.x = t * 0.18
        wireMesh.rotation.y = -t * 0.24
        wireMesh.rotation.z = t * 0.14

        shellMesh.rotation.y = t * 0.1
        shellMesh.rotation.x = Math.sin(t * 0.22) * 0.16
        nodes.rotation.copy(shellMesh.rotation)

        rings[0].rotation.z = t * 0.35
        rings[1].rotation.x = -0.75 + Math.sin(t * 0.28) * 0.22
        rings[1].rotation.z = -t * 0.28
        rings[2].rotation.y = -1.1 + t * 0.18

        // Pulse core gently
        const pulse = 1 + Math.sin(t * 1.9) * 0.035
        coreMesh.scale.setScalar(pulse)
        wireMesh.scale.setScalar(pulse * 1.01)

        // Orbit satellites
        satellites.forEach((sat) => {
          const angle = t * sat.speed + sat.offset
          sat.mesh.position.set(
            Math.cos(angle) * sat.radius,
            Math.sin(angle * 1.4 + sat.tilt) * sat.yAmp,
            Math.sin(angle) * sat.radius
          )
          sat.mesh.rotation.x = t * 0.9 + sat.offset
          sat.mesh.rotation.y = t * 1.1
        })

        starField.rotation.y = t * 0.025 + smoothMouse.x * 0.08
        starField.rotation.x = smoothMouse.y * 0.05
      }

      // Interactive tilt & scroll drift
      sculpture.rotation.y = smoothMouse.x * 0.32
      sculpture.rotation.x = -smoothMouse.y * 0.22 + scrollProgress * 0.45
      camera.position.z = 9.5 + scrollProgress * 2.2
      camera.position.y = 0.3 - scrollProgress * 1.1
      camera.lookAt(0, 0, 0)

      renderer.render(scene, camera)
    }

    animate()

    return () => {
      cancelAnimationFrame(rafId)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("scroll", handleScroll)
      document.removeEventListener("visibilitychange", handleVisibility)
      disposables.forEach((d) => d.dispose())
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  if (fallback) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="animate-pulse-glow absolute right-[12%] top-[22%] h-80 w-80 rounded-full bg-accent/20 blur-[110px]" />
        <div className="animate-pulse-glow absolute bottom-[20%] right-[25%] h-64 w-64 rounded-full bg-indigo-500/20 blur-[100px]" />
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-95"
    />
  )
}
