"use client"

import { useEffect, useRef } from "react"
import * as THREE from "three"

export default function ContactOrb() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "low-power",
      })
    } catch {
      return
    }

    const w = container.clientWidth || 320
    const h = container.clientHeight || 320
    renderer.setSize(w, h)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
    renderer.setClearColor(0x000000, 0)
    container.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 50)
    camera.position.z = 5.4

    const geo = new THREE.TorusKnotGeometry(1.15, 0.34, 140, 20)
    const wireGeo = new THREE.WireframeGeometry(geo)
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x22d3ee,
      transparent: true,
      opacity: 0.32,
      blending: THREE.AdditiveBlending,
    })
    const knot = new THREE.LineSegments(wireGeo, wireMat)
    scene.add(knot)

    const innerGeo = new THREE.TorusKnotGeometry(1.1, 0.28, 120, 16)
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x818cf8,
      wireframe: true,
      transparent: true,
      opacity: 0.12,
      blending: THREE.AdditiveBlending,
    })
    const innerKnot = new THREE.Mesh(innerGeo, innerMat)
    scene.add(innerKnot)

    let rafId = 0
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

    const animate = () => {
      rafId = requestAnimationFrame(animate)
      if (!isInViewport) return
      const t = clock.getElapsedTime()
      if (!prefersReducedMotion) {
        knot.rotation.x = t * 0.25
        knot.rotation.y = t * 0.35
        innerKnot.rotation.x = -t * 0.18
        innerKnot.rotation.y = -t * 0.22
      }
      renderer.render(scene, camera)
    }

    animate()

    return () => {
      cancelAnimationFrame(rafId)
      intersectionObserver.disconnect()
      geo.dispose()
      wireGeo.dispose()
      wireMat.dispose()
      innerGeo.dispose()
      innerMat.dispose()
      renderer.dispose()
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement)
      }
    }
  }, [])

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none mx-auto h-64 w-64 sm:h-72 sm:w-72"
    />
  )
}
