"use client";

import { useId, useRef } from "react";
import { gsap, useGSAP } from "./gsap";

// All coordinates live on one pixel grid. No random values during hydration.
const clouds = [[-22,35,1.25],[46,15,.7],[124,42,.86],[204,13,.6],[266,28,1.36],[318,10,.8]];
const pines = [[-2,126,1.65],[16,129,1],[27,129,.76],[34,129,.96],[51,135,.65],[262,137,.65],[282,129,1.07],[293,123,1.5],[311,120,1.18],[324,122,1.9]];

export default function Meadow() {
  const ref = useRef<SVGSVGElement>(null);
  const id = useId().replaceAll(":", "");
  useGSAP(() => {
    const sky = ref.current;
    if (!sky) return;
    // The narrow SVG crops to the centre of the sky. Keep the plane inside it.
    const compact = () => window.matchMedia("(max-width: 40rem)").matches;
    gsap.timeline({
      defaults: { duration: 1, ease: "none" },
      scrollTrigger: { trigger: sky.parentElement, start: "top bottom", end: "bottom top", scrub: .36, invalidateOnRefresh: true },
    })
      .fromTo(".high-clouds", { x: -9 }, { x: 8 }, 0)
      .fromTo(".low-clouds", { x: 8 }, { x: -15 }, 0)
      .fromTo(".flight", {
        x: () => compact() ? -68 : -32, y: () => compact() ? 0 : 4,
      }, {
        x: () => compact() ? -44 : 46, y: -9, ease: "sine.inOut",
      }, 0)
      .fromTo(".far-hills", { y: -4 }, { y: 4 }, 0)
      .fromTo(".meadow-flowers", { y: 7, opacity: .2 }, {
        y: 0, opacity: 1, duration: .16, stagger: .026, ease: "power2.out",
      }, .42);
  }, { scope: ref });

  return <svg ref={ref} className="meadow-sky" data-illustration="landscape" aria-hidden="true"
    viewBox="0 0 332 160" preserveAspectRatio="xMidYMid slice" shapeRendering="crispEdges">
    <defs>
      <linearGradient id={id+"sky"} x2="0" y2="1">
        <stop stopColor="var(--sky-top)" /><stop offset=".72" stopColor="var(--sky-bottom)" />
      </linearGradient>
      <g id={id+"cloud"}>
        <path fill="var(--cloud-shade)" d="M0 0v-3h4v-3h8v-4h4v-3h4v-2h9v2h4v3h3v3h7v2h4v3h4v3H38v2H9V1H0z"/>
        <path fill="var(--cloud)" d="M0 0v-3h4v-3h8v-4h4v-3h4v-2h9v2h4v3h3v4h-4v2h9v-1h4v2h4v2H17v-2h-5v2H8v1z"/>
        <path fill="var(--cloud)" d="M-6 1h4v1h-4zm55-9h6v1h-6zM9 5h10v1H9z"/>
      </g>
      <g id={id+"tree"}>
        <path fill="var(--leaf-deep)" d="M-1 0v-5h-7v-2h2v-3h2v-2h-2v-2h2v-3h2v-2h-2v-2h2v-3h1v-3h2v3h1v3h2v2H2v2h2v3h2v2H4v2h2v3h2v2H1v5z"/>
        <path fill="var(--leaf)" d="M-8-7h2v-3h2v-2h3v2h-2v2h-2v1zm2-7h2v-3h2v-2h2v3h-2v2zm2-7h2v-3h1v-3h2v4h-2v2z"/>
      </g>
      <g id={id+"flower"}>
        <path d="M0 0v-4h1v4zm1-2h2v1H1z" fill="var(--leaf-deep)" />
        <path d="M-1-4v-2h1v-1h1v1h1v2h-1v1H0v-1z" fill="currentColor"/>
        <path d="M0-6h1v2H0z" fill="#ffba17"/>
      </g>
    </defs>
    <path fill={"url(#"+id+"sky)"} d="M0 0h332v160H0z"/>
    <g className="daylight" transform="translate(53 36)">
      <path fill="#ffdf48" d="M-10-5h2v-3h3v-2H5v2h3v3h2V5H8v3H5v2H-5V8h-3V5h-2z"/>
      <path fill="#fff4a1" d="M-1-16h2v4h-2zm0 28h2v4h-2zM12-1h4v2h-4zm-28 0h4v2h-4zm5-10h2v2h-2zm20 0h2v2H9zm0 20h2v2H9zm-20 0h2v2h-2z"/>
    </g>
    <g className="moonlight" fill="#fff">
      <path d="M56 25h-7v2h-4v4h-2v10h3v3h4v2h9v-2h3v-3h-7v-2h-4v-3h-1v-6h3v-3h3z"/>
      {Array.from({length:72},(_,i)=><rect key={i} x={(i*73)%330} y={(i*i*17)%87} width={i%3?.5:1} height={i%3?.5:1}/>)}
    </g>
    <g className="high-clouds">
      {clouds.map(([x,y,k])=><use href={"#"+id+"cloud"} key={x} transform={`translate(${x} ${y}) scale(${k})`}/>)}
    </g>
    <g className="compact-sky">
      <g className="daylight" transform="translate(139 11) scale(.6)">
        <path fill="#ffdf48" d="M-10-5h2v-3h3v-2H5v2h3v3h2V5H8v3H5v2H-5V8h-3V5h-2z"/>
      </g>
      <path className="moonlight" fill="white" d="M138 4h-2v2h-2v2h-1v4h2v2h6v-1h2v-2h-5v-2h-1V6h1z"/>
      <use href={"#"+id+"cloud"} transform="translate(115 16) scale(.56)"/>
    </g>
    <g transform="translate(224 17)"><g className="flight" fill="#fff">
      <path d="M0 1l22-6-9 12-4-4-4 2 1-3z"/>
      <path d="M5 5l1-3 16-7-13 8z" fill="#739acb"/>
      <path d="M-2 4h-4v1h4zm-8 2h-4v1h4zm-8 1h-4v1h4zm-7-1h-3v1h3z"/>
    </g></g>
    <g className="low-clouds">
      {[[7,72,1.6],[89,66,.84],[197,62,1.65],[297,59,.8]].map(([x,y,k])=><use href={"#"+id+"cloud"} key={x} transform={`translate(${x} ${y}) scale(${k})`}/>)}
    </g>
    <g className="far-hills">
      <path fill="var(--hill)" d="M0 93h10v-5h7v-6h6v-5h8v-6h7v5h8v5h6v6h9v6h8v5h10v5h193v-9h5v-5h7v-8h8v-7h8v-5h6v5h7v6h7v7h7v4h10v62H0z"/>
      <path fill="var(--cloud)" d="M23 77h8v-6h7v5h8v5h-7v-3h-5v5h-4v-3h-7zM292 74h8v-5h6v5h7v6h-6v-3h-5v5h-4v-3h-6z"/>
      <path fill="var(--ridge)" d="M0 90h10v4h11v4h7v4h9v6h27v-8h16v-6h173v3h13v5h16v9h9v-5h11v-6h6v-5h10v-6h12v-4h10v65H0z"/>
    </g>
    <path fill="var(--grass)" d="M0 118h15v4h17v4h23v4h23v4h176v-4h24v-5h20v-5h17v-4h17v60H0z"/>
    {pines.map(([x,y,k])=><use href={"#"+id+"tree"} key={x} transform={`translate(${x} ${y}) scale(${k})`}/>)}
    <path fill="var(--leaf)" d="M0 133h17v3h17v3h19v3h27v2h194v-3h19v-4h17v-4h22v30H0z"/>
    {Array.from({length:63},(_,i)=><path key={i} fill="var(--grass)" d={`M${(i*47)%332} ${144+(i*i%17)}h3v1h-3z`}/>)}
    {Array.from({ length: 7 }, (_, band) => <g className="meadow-flowers" key={band}>
      {Array.from({ length: 5 }, (_, flower) => {
        const i = band * 5 + flower;
        return <use key={i} x={i * 9.5 + 2} y={144 + (i * 29) % 17}
          color={i % 3 ? "#fff" : "#ffe254"} href={"#" + id + "flower"} />;
      })}
    </g>)}
  </svg>;
}
