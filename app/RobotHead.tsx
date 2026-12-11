"use client";

import { useEffect, useId, useRef } from "react";
import { gsap } from "./gsap";

/** Original procedural head. Only the head is geometry; the studio is light. */
export default function RobotHead() {
  const host = useRef<HTMLDivElement>(null);
  const uid = useId().replaceAll(":", "");
  useEffect(() => {
    const node = host.current;
    if (!node) return;
    let disposed = false;
    let release = () => {};
    const posterMotion: gsap.core.Animation[] = [];
    const fallback = gsap.context(() => {
      posterMotion.push(gsap.to(".head-poster-actor", { y: -8, rotation: 2, transformOrigin: "50% 50%", duration: 2.8, ease: "sine.inOut", repeat: -1, yoyo: true }));
      posterMotion.push(gsap.timeline({ repeat: -1, repeatDelay: 4 }).to(".head-poster-eye", { scaleY: .08, transformOrigin: "50% 50%", duration: .09, delay: 3 }).to(".head-poster-eye", { scaleY: 1, duration: .12 }));
    }, node);
    let posterVisible = true;
    const pausePoster = () => posterMotion.forEach(t => t.paused(!posterVisible || document.hidden));
    const posterObserver = new IntersectionObserver(([entry]) => { posterVisible = entry.isIntersecting; pausePoster(); });
    posterObserver.observe(node);
    document.addEventListener("visibilitychange", pausePoster);
    Promise.all([import("three"), import("three/addons/geometries/RoundedBoxGeometry.js"), import("three/addons/environments/RoomEnvironment.js")]).then(([T, { RoundedBoxGeometry }, { RoomEnvironment }]) => {
      if (disposed) return;
      let renderer: import("three").WebGLRenderer;
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "low-power" });
      if (!context) { node.dataset.renderer = "illustration"; return; }
      try { renderer = new T.WebGLRenderer({ canvas, context, alpha: true, antialias: true, powerPreference: "low-power" }); }
      catch { node.dataset.renderer = "illustration"; return; }
      const scene = new T.Scene();
      scene.fog = new T.Fog(0xffffff, 7, 17);
      const camera = new T.PerspectiveCamera(35, 1, .1, 50);
      camera.position.set(0, .18, 5.9); camera.lookAt(0, .08, 0);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = T.PCFSoftShadowMap;
      renderer.toneMapping = T.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1;
      renderer.outputColorSpace = T.SRGBColorSpace;
      renderer.setClearColor(0xffffff, 0);
      node.appendChild(renderer.domElement);
      const pmrem = new T.PMREMGenerator(renderer), room = new RoomEnvironment();
      const environment = pmrem.fromScene(room, .04); scene.environment = environment.texture;
      room.dispose(); pmrem.dispose();
      const geometries: import("three").BufferGeometry[] = [], materials: import("three").Material[] = [];
      const material = (color: number, roughness = .3, metalness = .1) => {
        const m = new T.MeshPhysicalMaterial({ color, roughness, metalness, clearcoat: .55, clearcoatRoughness: .22 }); materials.push(m); return m;
      };
      const ceramic = material(0xf4f5f7, .3, .04), visor = material(0x080b10, .13, .4), blue = material(0x3269ce, .27, .24), green = material(0x39a866), yellow = material(0xe1b52b), seam = material(0x7c838c, .36, .65);
      const glow = new T.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 1.5 }); materials.push(glow);
      const head = new T.Group();scene.add(head);
      // A single bounded studio environment, inspired by the Horizon Grid study.
      const grid = new T.GridHelper(36, 36, 0x3269ce, 0x3269ce);
      grid.position.y = -1.55;
      const gridMaterial = grid.material as import("three").LineBasicMaterial;
      gridMaterial.transparent = true; gridMaterial.opacity = .12;
      scene.add(grid); geometries.push(grid.geometry); materials.push(gridMaterial);
      const floorMaterial = new T.ShadowMaterial({ opacity: .09 }); materials.push(floorMaterial);
      const floor = mesh(new T.PlaneGeometry(40,40), floorMaterial, scene, 0,-1.54,0);
      floor.rotation.x = -Math.PI/2; floor.receiveShadow = true; floor.castShadow = false;
      function mesh(g: import("three").BufferGeometry, m: import("three").Material, p: import("three").Object3D, x=0,y=0,z=0) { const object = new T.Mesh(g,m); geometries.push(g); object.position.set(x,y,z); p.add(object);object.castShadow=true;return object; }
      const rounded=(w:number,h:number,d:number,r:number,m:import("three").Material,p:import("three").Object3D,x=0,y=0,z=0)=>mesh(new RoundedBoxGeometry(w,h,d,6,r),m,p,x,y,z);
      const sphere=(r:number,m:import("three").Material,p:import("three").Object3D,x=0,y=0,z=0)=>mesh(new T.SphereGeometry(r,32,24),m,p,x,y,z);
      rounded(2.18,1.69,1.38,.49,ceramic,head);
      // A fine gasket separates the ceramic front from the deep glass face.
      rounded(1.98,1.44,.25,.38,seam,head,0,-.015,.62);
      rounded(1.92,1.38,.26,.36,ceramic,head,0,-.005,.655);
      rounded(1.76,1.18,.21,.32,visor,head,0,-.025,.79);
      const face=new T.Group(); head.add(face);
      const eyeL=rounded(.24,.35,.06,.115,glow,face,-.39,.09,.908);
      const eyeR=rounded(.24,.35,.06,.115,glow,face,.39,.09,.908);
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
      const key = new T.DirectionalLight(0xffffff,2.6);key.position.set(-3,4,5);key.castShadow=true;key.shadow.mapSize.set(1024,1024);key.shadow.normalBias=.025;key.shadow.radius=4;scene.add(key);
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
        gridMaterial.opacity = dark ? .2 : .12;
        floorMaterial.opacity = dark ? .18 : .1;
        glow.emissiveIntensity = dark ? .8 : 1.1;
      };
      updateTheme();
      const themeObserver = new MutationObserver(updateTheme);
      themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
      let frame=0,visible=true,contextLost=false,px=0,py=0,previous=0,baseX=0;
      const start=performance.now();
      const draw=(now:number)=>{frame=0;if(disposed||!visible||contextLost||document.hidden)return;const t=(now-start)/1000;const dt=Math.min((now-previous)/1000,.05);previous=now;const f=1-Math.exp(-dt*6);
        head.position.x=baseX;head.position.y=Math.sin(t*1.0)*.045;head.rotation.y+=(-.12+px*.16-head.rotation.y)*f;head.rotation.x+=(-py*.08-head.rotation.x)*f;head.rotation.z=Math.sin(t*.55)*.018;
        const blink=t%4.8;const squash=blink>4.55?Math.max(.055,Math.abs(blink-4.675)/.125):1;eyeL.scale.y=eyeR.scale.y=squash;
        antenna.rotation.z=-.2+Math.sin(t*1.25)*.04;renderer.render(scene,camera);frame=requestAnimationFrame(draw);
      };
      const restart=()=>{if(!frame&&visible&&!contextLost&&!document.hidden){previous=performance.now();frame=requestAnimationFrame(draw);}};
      const resize=new ResizeObserver(()=>{const {width,height}=node.getBoundingClientRect();if(!width||!height)return;renderer.setSize(width,height);camera.aspect=width/height;const narrow=window.innerWidth<901;camera.position.z=narrow?Math.max(5.8,2.9/(2*Math.tan(35*Math.PI/360)*camera.aspect)):5.9; baseX=narrow?0:Math.min(1.8,camera.aspect*.92);camera.updateProjectionMatrix();restart();});resize.observe(node);
      const intersection=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)restart();else{cancelAnimationFrame(frame);frame=0;}});intersection.observe(node);
      const move=(e:PointerEvent)=>{if(e.pointerType==='touch')return;const b=node.getBoundingClientRect();px=Math.max(-1,Math.min(1,(e.clientX-b.left-b.width/2)/(b.width/2)));py=Math.max(-1,Math.min(1,(e.clientY-b.top-b.height/2)/(b.height/2)));};
      const reset=()=>{px=0;py=0;};
      const visibility=()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;}else restart();};
      const lost=(e:Event)=>{e.preventDefault();contextLost=true;node.dataset.renderer='illustration';cancelAnimationFrame(frame);frame=0;};
      const restored=()=>{contextLost=false;node.dataset.renderer='webgl';restart();};
      window.addEventListener('pointermove',move,{passive:true});window.addEventListener('blur',reset);document.addEventListener('visibilitychange',visibility);renderer.domElement.addEventListener('webglcontextlost',lost);renderer.domElement.addEventListener('webglcontextrestored',restored);
      node.dataset.renderer='webgl';fallback.revert();restart();
      release=()=>{themeObserver.disconnect();cancelAnimationFrame(frame);resize.disconnect();intersection.disconnect();window.removeEventListener('pointermove',move);window.removeEventListener('blur',reset);document.removeEventListener('visibilitychange',visibility);renderer.domElement.removeEventListener('webglcontextlost',lost);renderer.domElement.removeEventListener('webglcontextrestored',restored);geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());environment.dispose();renderer.dispose();renderer.domElement.remove();};
    }).catch(()=>{if(!disposed)node.dataset.renderer='illustration';});
    return()=>{disposed=true;release();posterObserver.disconnect();document.removeEventListener("visibilitychange",pausePoster);fallback.revert();};
  },[]);
  return <div className="studio-head" ref={host} role="img" aria-label="A cute floating robot head with a glossy white shell, blue ear caps, smiling eyes and a little yellow antenna. It gently floats, blinks, and follows your pointer.">
    <svg className="head-poster" viewBox="0 0 600 500" aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}shell`} x1="0" y1="0" x2=".8" y2="1"><stop stopColor="white"/><stop offset=".55" stopColor="#fff"/><stop offset="1" stopColor="#b8c0cb"/></linearGradient>
        <linearGradient id={`${uid}glass`} x2=".7" y2="1"><stop stopColor="#3d4650"/><stop offset=".38" stopColor="#10151b"/><stop offset="1" stopColor="#000"/></linearGradient>
        <linearGradient id={`${uid}blue`} x2="1" y2=".8"><stop stopColor="#6391ea"/><stop offset=".5" stopColor="#3269ce"/><stop offset="1" stopColor="#244886"/></linearGradient>
        <radialGradient id={`${uid}shade`}><stop stopColor="#000" stopOpacity=".18"/><stop offset="1" stopColor="#000" stopOpacity="0"/></radialGradient>
        <filter id={`${uid}shadow`} x="-30%" y="-30%" width="160%" height="180%"><feDropShadow dx="0" dy="13" stdDeviation="12" floodOpacity=".12"/></filter>
      </defs>
      <ellipse cx="310" cy="430" rx="155" ry="23" fill={`url(#${uid}shade)`}/>
      <g className="head-poster-actor" filter={`url(#${uid}shadow)`}>
        <g transform="rotate(-8 300 240)">
          <rect x="292" y="60" width="11" height="55" rx="5" fill="#87919d"/><circle cx="298" cy="59" r="18" fill="#e1b52b"/><circle cx="293" cy="53" r="5" fill="#fff" opacity=".8"/>
          <ellipse cx="133" cy="240" rx="33" ry="57" fill={`url(#${uid}blue)`}/><ellipse cx="125" cy="237" rx="15" ry="34" fill="#fff"/>
          <ellipse cx="472" cy="240" rx="33" ry="57" fill={`url(#${uid}blue)`}/><ellipse cx="483" cy="238" rx="15" ry="34" fill="#fff"/>
          <rect x="139" y="104" width="329" height="270" rx="87" fill="#afb8c5"/>
          <rect x="132" y="96" width="329" height="268" rx="86" fill={`url(#${uid}shell)`} stroke="#fff" strokeWidth="3"/>
          <rect x="153" y="124" width="287" height="213" rx="65" fill="#8d98a7"/>
          <rect x="157" y="127" width="278" height="204" rx="61" fill={`url(#${uid}glass)`} stroke="#fff" strokeOpacity=".5" strokeWidth="3"/>
          <path d="M183 168Q199 142 235 143H365Q391 143 408 162" fill="none" stroke="#fff" strokeOpacity=".14" strokeWidth="6" strokeLinecap="round"/>
          <circle cx="297" cy="155" r="7" fill="#080b10" stroke="#87919d" strokeWidth="2"/><circle cx="298" cy="154" r="3" fill="#3269ce"/>
          <path d="M168 302Q177 322 200 327M424 178Q430 194 430 220" stroke="#3269ce" strokeOpacity=".45" strokeWidth="2" fill="none"/>
          <rect className="head-poster-eye" x="220" y="196" width="35" height="55" rx="17" fill="#fff"/>
          <rect className="head-poster-eye" x="340" y="196" width="35" height="55" rx="17" fill="#fff"/>
          <path d="M277 270Q298 293 320 270" fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round"/>
          <ellipse cx="202" cy="264" rx="12" ry="4" fill="#e1b52b"/><ellipse cx="393" cy="264" rx="12" ry="4" fill="#39a866"/>
          <rect x="260" y="104" width="40" height="5" rx="2" fill="#3269ce"/><rect x="308" y="104" width="13" height="5" rx="2" fill="#39a866"/>
          <circle cx="192" cy="334" r="4" fill="#536478"/><path d="m190 334h4" stroke="#fff"/><circle cx="405" cy="334" r="4" fill="#536478"/><path d="m403 334h4" stroke="#fff"/>
          <path d="M275 346h8m8 0h8m8 0h8" stroke="#8995a5" strokeWidth="3" strokeLinecap="round"/>
        </g>
      </g>
    </svg>
  </div>;
}
