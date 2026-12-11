"use client";
import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "./gsap";

/** Procedural geometry only. Demand rendered, with no external assets. */
export default function DataSculpture() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = host.current;
    if (!node) return;
    let disposed = false;
    let release = () => {};
    import("three").then(THREE => {
      if (disposed) return;
      let renderer: import("three").WebGLRenderer;
      try { renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" }); }
      catch { return; }
      renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
      renderer.setClearColor(0x101411, 0);
      node.appendChild(renderer.domElement);
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(36, 1, .1, 100);
      camera.position.set(0, 0, 8.7);
      const group = new THREE.Group(); scene.add(group);
      const material = new THREE.LineBasicMaterial({ color: 0xb9f59b, transparent: true, opacity: .5 });
      const geometries: import("three").BufferGeometry[] = [];
      function point(u: number, v: number, scale = 1) {
        const r = 1.38 + .48 * Math.cos(v);
        return new THREE.Vector3(r * Math.cos(u) * scale, .48 * Math.sin(v) * scale, r * Math.sin(u) * scale);
      }
      for (let j = 0; j < 24; j++) {
        const pts = Array.from({ length: 160 }, (_, i) => {
          const u = i / 160 * Math.PI * 2;
          const v = j / 24 * Math.PI * 2 + u * 3;
          return point(u, v);
        });
        const geometry = new THREE.BufferGeometry().setFromPoints(pts); geometries.push(geometry);
        group.add(new THREE.LineLoop(geometry, material));
      }
      const count = innerWidth < 700 ? 700 : 1400;
      const positions = new Float32Array(count * 3), targets = new Float32Array(count * 3), scattered = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        const u = i * 2.399963, v = i * 1.618;
        const p = point(u, v, 1.015);
        targets.set([p.x, p.y, p.z], i * 3);
        scattered.set([Math.sin(i * 31.7) * 3.2, Math.cos(i * 13.1) * 2.6, Math.sin(i * 7.9) * 2], i * 3);
      }
      const pg = new THREE.BufferGeometry(); geometries.push(pg);
      pg.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const pm = new THREE.PointsMaterial({ color: 0xd7ffc8, size: .018, transparent: true, opacity: .85 });
      group.add(new THREE.Points(pg, pm));
      const coreGeo = new THREE.TorusGeometry(1.38, .36, 24, 100); geometries.push(coreGeo);
      const coreMat = new THREE.MeshStandardMaterial({ color: 0x263c2c, metalness: .65, roughness: .38, transparent: true, opacity: .48 });
      const core = new THREE.Mesh(coreGeo, coreMat); core.rotation.x = Math.PI / 2; group.add(core);
      scene.add(new THREE.HemisphereLight(0xe2ffd3, 0x111511, 2));
      const light = new THREE.DirectionalLight(0xbbff99, 4); light.position.set(2, 4, 3); scene.add(light);
      const state = { assembly: 0, scroll: 0 };
      let inView = true;
      const draw = () => {
        if (disposed || document.hidden || !inView) return;
        for (let i = 0; i < positions.length; i++) positions[i] = scattered[i] + (targets[i] - scattered[i]) * state.assembly;
        pg.attributes.position.needsUpdate = true;
        group.rotation.set(.72 + state.scroll * .6, -.3 + state.scroll * 1.15, -.48 + state.scroll * .2);
        material.opacity = .5 * state.assembly;
        coreMat.opacity = .48 * state.assembly;
        renderer.render(scene, camera);
      };
      const resize = () => { const { width, height } = node.getBoundingClientRect(); if (!width || !height) return; renderer.setSize(width, height); camera.aspect = width / height; camera.updateProjectionMatrix(); draw(); };
      const observer = new ResizeObserver(resize); observer.observe(node);
      const intersection = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; if (inView) draw(); }); intersection.observe(node);
      document.addEventListener("visibilitychange", draw);
      const intro = gsap.to(state, { assembly: 1, duration: 2.4, ease: "power3.out", onUpdate: draw });
      const scroll = gsap.to(state, { scroll: 1, ease: "none", onUpdate: draw, scrollTrigger: { trigger: "#intro", start: "top top", end: "bottom top", scrub: 1 } });
      const lost = (event: Event) => { event.preventDefault(); delete node.dataset.rendered; };
      const restored = () => { node.dataset.rendered = "true"; resize(); };
      renderer.domElement.addEventListener("webglcontextlost", lost);
      renderer.domElement.addEventListener("webglcontextrestored", restored);
      resize(); node.dataset.rendered = "true";
      release = () => { intro.kill(); scroll.scrollTrigger?.kill(); scroll.kill(); observer.disconnect(); intersection.disconnect(); document.removeEventListener("visibilitychange", draw); geometries.forEach(g => g.dispose()); material.dispose(); pm.dispose(); coreMat.dispose(); renderer.domElement.removeEventListener("webglcontextlost", lost); renderer.domElement.removeEventListener("webglcontextrestored", restored); renderer.dispose(); renderer.domElement.remove(); delete node.dataset.rendered; };
      ScrollTrigger.refresh();
    }).catch(() => { /* Keep the authored SVG fallback. */ });
    return () => { disposed = true; release(); };
  }, []);
  return <div ref={host} className="data-sculpture" data-illustration aria-hidden="true"><svg className="sculpture-fallback" viewBox="0 0 600 600"><g transform="translate(300 300) rotate(-28)" fill="none" stroke="currentColor">{Array.from({length: 22}, (_, i) => <ellipse key={i} rx={190 - i * 2.6} ry={60 + i * 4.2} opacity={.18 + i * .015} />)}</g></svg></div>;
}
