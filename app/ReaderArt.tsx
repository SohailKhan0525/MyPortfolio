type Drawing = "resume" | "privacy" | "terms" | "missing";

// Each drawing has three planes, a separate shadow and three little glints.
// Whole-number edges keep the artwork sharp at small sizes and in print.
function Subject({ page }: { page: Drawing }) {
  switch (page) {
    case "resume":
      return <>
        <g className="reader-layer">
          <path fill="#2155bb" d="M15 3h15v2h2v2h2v2h2v18h-2v2H15v-2h-2V5h2z" />
          <path fill="#fff" d="M15 5h14v6h5v16H15z" />
          <path fill="#dcedff" d="M15 5h2v20h17v2H15z" />
          <path fill="#88c9ff" d="M29 5h2v2h2v2h1v2h-5z" />
        </g>
        <g className="reader-layer">
          <path fill="#337cf0" d="M18 8h8v3h-8zM18 14h12v2H18zM18 18h10v2H18zM18 22h7v2h-7z" />
        </g>
        <g className="reader-layer">
          <path fill="#14734e" d="M29 18h7v2h2v2h1v5h-2v2h-2v1h-6v-1h-2v-2h-1v-6h1v-1h2z" />
          <path fill="#2cb46c" d="M29 18h7v2h2v6h-2v2h-7v-2h-2v-6h2z" />
          <path fill="#fff" d="M29 22h2v2h1v-2h2v-2h2v3h-2v2h-2v1h-2v-2h-1z" />
        </g>
      </>;
    case "privacy":
      return <>
        <g className="reader-layer">
          <path fill="#2155bb" d="M15 16V8h2V5h3V3h8v2h3v3h2v8h-5V9h-2V7h-4v2h-2v7z" />
          <path fill="#337cf0" d="M15 14V8h2V5h3V3h8v2h3v3h1v6h-2V9h-2V7h-2V6h-6v2h-2v6z" />
          <path fill="#88c9ff" d="M17 8h2v3h-2zM19 5h3v2h-3zM22 4h5v1h-5z" />
        </g>
        <g className="reader-layer">
          <path fill="#df9212" d="M14 13h20v2h2v11h-2v2H14v-2h-2V15h2z" />
          <path fill="#ffcd32" d="M14 13h20v12H14v-1h-2v-9h2z" />
          <path fill="#fff" d="M15 15h5v1h-4v2h-1z" />
        </g>
        <g className="reader-layer">
          <path fill="#153770" d="M22 16h4v1h1v4h-1v3h-4v-3h-1v-4h1z" />
          <path fill="#337cf0" d="M23 17h2v1h-2z" />
        </g>
      </>;
    case "terms":
      return <>
        <g className="reader-layer">
          <path fill="#2155bb" d="M8 9h13v2h6V9h13v17H28v2h-8v-2H8z" />
          <path fill="#337cf0" d="M8 9h13v2h3v15h-3v-2H8zM25 11h3V9h12v14H28v2h-3z" />
          <path fill="#88c9ff" d="M10 7h11v2h6V7h11v15H27v2h-6v-2H10z" />
        </g>
        <g className="reader-layer">
          <path fill="#dcedff" d="M11 5h10v2h6V5h10v15H26v2h-5v-2H11z" />
          <path fill="#fff" d="M11 5h9v2h2v12h-2v-1h-9zM26 7h2V5h9v13h-9v1h-2z" />
          <path fill="#337cf0" d="M13 9h7v1h-7zM13 12h7v1h-7zM13 15h5v1h-5zM28 9h7v1h-7zM28 12h7v1h-7zM28 15h5v1h-5z" />
        </g>
        <g className="reader-layer">
          <path fill="#df9212" d="M30 4h5v10h-1v-1h-1v-1h-1v1h-1v1h-1z" />
          <path fill="#ffcd32" d="M30 4h4v8h-1v-1h-1v1h-1v1h-1z" />
        </g>
      </>;
    case "missing":
      return <>
        <g className="reader-layer">
          <path fill="#2155bb" d="M9 8h30v2h2v16h-2v2H9v-2H7V10h2z" />
          <path fill="#337cf0" d="M9 8h30v2h1v14H8V10h1z" />
          <path fill="#dcedff" d="M9 13h30v12H9z" />
          <path fill="#fff" d="M10 13h29v11H10zM10 10h2v2h-2zM14 10h2v2h-2z" />
        </g>
        <g className="reader-layer" fill="#2155bb">
          <path d="M13 15h2v3h2v-3h2v8h-2v-3h-4zM21 15h6v8h-6zm2 2v4h2v-4zM29 15h2v3h2v-3h2v8h-2v-3h-4z" fillRule="evenodd" />
        </g>
        <g className="reader-layer">
          <path fill="#df9212" d="M33 20h2v1h1v1h1v1h1v1h1v1h2v2h-3v2h1v2h-3v-2h-1v-2h-2z" />
          <path fill="#ffcd32" d="M33 20h1v1h1v1h1v1h1v1h1v1h-3v1h-2z" />
        </g>
      </>;
  }
}

export default function ReaderArt({ page }: { page: Drawing }) {
  return (
    <svg viewBox="0 0 48 34" className="reader-art" aria-hidden="true" focusable="false" shapeRendering="crispEdges">
      <g className="reader-layer" fill="currentColor" fillOpacity=".09">
        <path d="M11 31h26v1H11zM15 30h18v3H15z" />
      </g>
      <Subject page={page} />
      <g className="reader-layer" fill="#ffcd32">
        <path d="M4 2h1v2h2v1h2v1H7v1H5v2H4V7H2V6H0V5h2V4h2z" />
        <path fill="#fff" d="M4 5h1v1H4z" />
      </g>
      <g className="reader-layer" fill="#2cb46c">
        <path d="M44 6h1v2h2v1h-2v2h-1V9h-2V8h2z" />
      </g>
      <g className="reader-layer" fill="#337cf0">
        <path d="M3 22h1v1h1v1H4v1H3v-1H2v-1h1z" />
      </g>
    </svg>
  );
}
