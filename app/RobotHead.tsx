"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "./gsap";
import "./robot-head.css";

/** Original procedural head. The greeting stands alone until a live frame exists. */
export default function RobotHead() {
  const host = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const node = host.current;
    const heading = node?.closest("h1");
    if (!node || !heading) return;
    let disposed = false;
    let release = () => {};
    const prepare = async () => {
      // Let Strict Mode discard its probe before allocating a GPU context.
      await Promise.resolve();
      if (disposed) return;
      const canvas = document.createElement("canvas");
      const options = { alpha: true, antialias: true, powerPreference: "low-power" } as const;
      const context = canvas.getContext("webgl2", { ...options });
      if (!context) {
        node.dataset.renderer = "unavailable";
        return;
      }
      // No Three.js download for browsers with WebGL disabled.
      const [T, { RoundedBoxGeometry }, { RoomEnvironment }] = await Promise.all([
        import("three"),
        import("three/addons/geometries/RoundedBoxGeometry.js"),
        import("three/addons/environments/RoomEnvironment.js"),
      ]);
      if (disposed) return;
      const renderer = new T.WebGLRenderer({ canvas, context, ...options });
      release = () => renderer.dispose();
      const scene = new T.Scene();
      scene.fog = new T.Fog(0xffffff, 7, 17);
      const camera = new T.PerspectiveCamera(35, 1, .1, 50);
      camera.position.set(0, .18, 5.9); camera.lookAt(0, .08, 0);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.toneMapping = T.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1;
      renderer.outputColorSpace = T.SRGBColorSpace;
      renderer.setClearColor(0xffffff, 0);
      const pmrem = new T.PMREMGenerator(renderer), room = new RoomEnvironment();
      // The head occupies less than 200 CSS pixels. Retain the same lights and
      // reflection blur, with a quarter of the environment texels to prefilter.
      const environment = pmrem.fromScene(room, .04, .1, 100, { size: 128 });
      scene.environment = environment.texture;
      room.dispose(); pmrem.dispose();
      const geometries: import("three").BufferGeometry[] = [], materials: import("three").Material[] = [];
      const material = (color: number, roughness = .3, metalness = .1) => {
        const m = new T.MeshPhysicalMaterial({ color, roughness, metalness, clearcoat: .55, clearcoatRoughness: .22 }); materials.push(m); return m;
      };
      const ceramic = material(0xf4f5f7, .3, .04), visor = material(0x080b10, .22, .25), blue = material(0x3269ce, .27, .24), green = material(0x39a866), yellow = material(0xe1b52b), seam = material(0x7c838c, .36, .65);
      visor.clearcoat = .23;
      const glow = new T.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 1.5 }); materials.push(glow);
      const head = new T.Group();scene.add(head);
      function mesh(g: import("three").BufferGeometry, m: import("three").Material, p: import("three").Object3D, x=0,y=0,z=0) { const object = new T.Mesh(g,m); geometries.push(g); object.position.set(x,y,z); p.add(object);return object; }
      // Keep the shell smooth. Vents, screws and grilles are only a few pixels
      // across and do not need the same subdivision count as the shell.
      const rounded=(w:number,h:number,d:number,r:number,m:import("three").Material,p:import("three").Object3D,x=0,y=0,z=0)=>mesh(new RoundedBoxGeometry(w,h,d,r < .04 ? 1 : 6,r),m,p,x,y,z);
      const sphere=(r:number,m:import("three").Material,p:import("three").Object3D,x=0,y=0,z=0)=>mesh(new T.SphereGeometry(r,r < .06 ? 12 : 32,r < .06 ? 8 : 24),m,p,x,y,z);
      rounded(2.18,1.69,1.38,.49,ceramic,head);
      // The face has a much wider corner radius than the depth of the glass.
      // Extrude its outline so thin panels don't end up looking rectangular.
      const panel = (w:number, h:number, radius:number, front:number, surface:import("three").Material) => {
        const path = new T.Shape();
        const a = w / 2, b = h / 2, r = radius;
        path.moveTo(-a+r,-b);
        path.lineTo(a-r,-b); path.quadraticCurveTo(a,-b,a,-b+r);
        path.lineTo(a,b-r); path.quadraticCurveTo(a,b,a-r,b);
        path.lineTo(-a+r,b); path.quadraticCurveTo(-a,b,-a,b-r);
        path.lineTo(-a,-b+r); path.quadraticCurveTo(-a,-b,-a+r,-b);
        const slab = new T.ExtrudeGeometry(path, {
          depth:.09, bevelSize:.022, bevelThickness:.025, bevelSegments:4, curveSegments:10,
        });
        mesh(slab,surface,head,0,-.01,front-.115);
      };
      panel(1.98,1.44,.40,.745,seam);
      panel(1.92,1.38,.38,.785,ceramic);
      panel(1.76,1.18,.34,.895,visor);
      const face=new T.Group(); head.add(face);
      const eye = (x:number) => {
        const pupil = mesh(new T.CapsuleGeometry(.116,.125,8,24),glow,face,x,.09,.91);
        pupil.scale.z = .21;
        return pupil;
      };
      const eyeL=eye(-.39), eyeR=eye(.39);
      const smile=Array.from({length:24},(_,i)=>{const t=i/23;return new T.Vector3((t-.5)*.36,-.20-Math.sin(t*Math.PI)*.105,.915);});
      mesh(new T.TubeGeometry(new T.CatmullRomCurve3(smile),30,.022,10,false),glow,face);
      for(const side of [-1,1]) {
        const ear=mesh(new T.CylinderGeometry(.33,.33,.23,48),seam,head,side*1.09,0,-.03);ear.rotation.z=Math.PI/2;
        const cap=mesh(new T.CylinderGeometry(.29,.29,.26,48),blue,head,side*1.14,0,-.03);cap.rotation.z=Math.PI/2;
        const disk=mesh(new T.CylinderGeometry(.18,.18,.27,40),ceramic,head,side*1.16,0,-.03);disk.rotation.z=Math.PI/2;
        for(let i=0;i<3;i++){const port=rounded(.025,.065,.014,.01,visor,head,side*.75,-.56+i*.065,.72);port.rotation.z=side*.1;}
        const cheek=sphere(.08,side<0?yellow:green,face,side*.66,-.18,.907);cheek.scale.set(1,.38,.2);
      }
      const antenna=new T.Group();antenna.position.set(.12,.78,-.06);antenna.rotation.z=-.2;head.add(antenna);
      mesh(new T.CylinderGeometry(.045,.055,.28,20),seam,antenna,0,.12,0);
      sphere(.12,yellow,antenna,0,.3,0);
      sphere(.045,ceramic,antenna,-.025,.34,.08);
      rounded(.3,.048,.22,.02,blue,head,-.3,.823,.02);
      rounded(.1,.048,.22,.02,green,head,-.06,.823,.02);
      // Recessed rear cooling fins and lower assembly details.
      for(let i=0;i<5;i++)rounded(.055,.3,.025,.02,seam,head,-.24+i*.12,.02,-.695);
      for(const side of [-1,1]){const bolt=mesh(new T.CylinderGeometry(.026,.026,.014,12),seam,head,side*.75,-.53,.7);bolt.rotation.x=Math.PI/2;}
      // Machined ear rings, inset screws, front sensor and speaker perforations.
      for (const side of [-1, 1]) {
        const ring = mesh(new T.TorusGeometry(.245, .018, 10, 48), seam, head, side * 1.305, 0, -.03);
        ring.rotation.y = Math.PI / 2;
        const inset = sphere(.028, visor, head, side * .79, -.57, .725); inset.scale.z = .2;
        rounded(.035,.008,.012,.003,ceramic,head,side*.79,-.57,.737);
      }
      const sensor = sphere(.046, visor, face, 0, .48, .902); sensor.scale.z = .3;
      const lens = sphere(.025, blue, face, 0, .48, .918); lens.scale.z = .35;
      for (let i=0;i<7;i++) rounded(.028,.012,.016,.005,visor,head,-.15+i*.05,-.705,.64);
      const ambient = new T.HemisphereLight(0xffffff,0x44516a,.9); scene.add(ambient);
      const key = new T.DirectionalLight(0xffffff,2.6);key.position.set(-3,4,5);scene.add(key);
      const rim = new T.DirectionalLight(0x729bff,2.2);rim.position.set(3,2,-3);scene.add(rim);
      const fill = new T.DirectionalLight(0xffffff,.7);fill.position.set(3,0,4);scene.add(fill);
      const updateTheme = () => {
        const dark = document.documentElement.dataset.theme === "dark";
        (scene.fog as import("three").Fog).color.set(dark ? 0x0c0c0c : 0xffffff);
        renderer.setClearColor(dark ? 0x0c0c0c : 0xffffff,0);
        renderer.toneMappingExposure = dark ? .9 : 1;
        scene.environmentIntensity = dark ? .65 : .8;
        ambient.intensity = dark ? .55 : .9;
        key.intensity = dark ? 2.2 : 2.6;
        rim.intensity = dark ? 3 : 1.7;
        fill.intensity = dark ? .45 : .7;
        glow.emissiveIntensity = dark ? .8 : 1.1;
      };
      updateTheme();
      const themeObserver = new MutationObserver(updateTheme);
      themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

      // Share the clock with ScrollTrigger and Lenis. Rendering stops when the
      // greeting leaves the screen, including the head's own GSAP playheads.
      const idle = gsap.timeline({ paused: true });
      idle.fromTo(head.position, { y: -.045 }, {
        y: .045, duration: 3.1, repeat: -1, yoyo: true, ease: "sine.inOut",
      }, 0).fromTo(head.rotation, { z: .062 }, {
        z: .138, duration: 4.4, repeat: -1, yoyo: true, ease: "sine.inOut",
      }, 0).fromTo(antenna.rotation, { z: -.24 }, {
        z: -.16, duration: 2.5, repeat: -1, yoyo: true, ease: "sine.inOut",
      }, 0);
      const blink = gsap.timeline({ paused: true, repeat: -1 })
        .to([eyeL.scale, eyeR.scale], { y: .055, ease: "power2.in", duration: .1 }, 4.55)
        .to([eyeL.scale, eyeR.scale], { y: 1, ease: "power2.out", duration: .15 });
      let entry: gsap.core.Timeline | undefined;
      let visible = false, ready = false, active = false, sized = false;
      let previous = 0, px = 0, py = 0;
      const coarse = window.matchMedia("(pointer: coarse)");
      const draw = (time: number) => {
        const elapsed = time - previous;
        // Give touch gestures priority over a small decorative WebGL surface.
        if (coarse.matches && ScrollTrigger.isScrolling() && elapsed < .031) return;
        previous = time;
        const follow = 1 - Math.exp(-Math.min(elapsed, .05) * 6);
        head.rotation.y += (-.12 + px * .16 - head.rotation.y) * follow;
        head.rotation.x += (-py * .08 - head.rotation.x) * follow;
        renderer.render(scene, camera);
        if (node.dataset.renderer !== "webgl" && !context.isContextLost()) {
          node.dataset.renderer = "webgl";
          if (!canvas.isConnected) node.appendChild(canvas);
          entry = gsap.timeline()
            .fromTo(heading, { "--robot-inset": 1 }, {
              "--robot-inset": 0, duration: .55, ease: "power3.out",
            }, 0)
            .fromTo(canvas, { opacity: 0, scale: .45, rotation: -12 }, {
              opacity: 1, scale: 1, rotation: 0, duration: .66,
              ease: "back.out(1.35)", clearProps: "transform,opacity",
            }, .07);
        }
      };
      const sync = () => {
        const run = !disposed && visible && ready && sized && !document.hidden && !context.isContextLost();
        if (run === active) return;
        active = run;
        idle.paused(!run);
        blink.paused(!run);
        entry?.paused(!run);
        if (run) gsap.ticker.add(draw);
        else gsap.ticker.remove(draw);
      };
      const resize = new ResizeObserver(([entry]) => {
        const { width, height } = entry.contentRect;
        sized = width > 0 && height > 0;
        if (sized) {
          renderer.setSize(width, height, false);
          camera.aspect = width / height;
          camera.position.z = Math.max(4.65, 4.8 / camera.aspect);
          camera.updateProjectionMatrix();
        }
        sync();
      });
      resize.observe(node);
      const intersection = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        sync();
      });
      intersection.observe(node);
      const move = (event: PointerEvent) => {
        if (!active || event.pointerType === "touch") return;
        const bounds = node.getBoundingClientRect();
        px = gsap.utils.clamp(-1, 1, 2 * (event.clientX - bounds.left) / bounds.width - 1);
        py = gsap.utils.clamp(-1, 1, 2 * (event.clientY - bounds.top) / bounds.height - 1);
      };
      const reset = () => { px = 0; py = 0; };
      const compact = () => {
        entry?.kill();
        entry = undefined;
        heading.style.removeProperty("--robot-inset");
        node.dataset.renderer = "unavailable";
        canvas.remove();
      };
      const lost = (event: Event) => {
        event.preventDefault();
        compact();
        sync();
      };
      const events = new AbortController();
      const { signal } = events;
      window.addEventListener("pointermove", move, { passive: true, signal });
      window.addEventListener("blur", reset, { signal });
      document.addEventListener("visibilitychange", sync, { signal });
      canvas.addEventListener("webglcontextlost", lost, { signal });
      canvas.addEventListener("webglcontextrestored", sync, { signal });
      release = () => {
        events.abort();
        gsap.ticker.remove(draw);
        idle.kill();
        blink.kill();
        compact();
        themeObserver.disconnect();
        resize.disconnect();
        intersection.disconnect();
        geometries.forEach(g => g.dispose());
        materials.forEach(m => m.dispose());
        environment.dispose();
        renderer.dispose();
      };
      await renderer.compileAsync(scene, camera);
      if (!disposed) {
        ready = true;
        sync();
      }
    };
    prepare().catch(() => {
      if (disposed) return;
      release();
      release = () => {};
      node.dataset.renderer = "unavailable";
    });
    return () => { disposed = true; release(); };
  }, []);
  return <span className="studio-head" ref={host} aria-hidden="true" />;
}
