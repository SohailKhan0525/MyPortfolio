import Link from "next/link";
import ReaderArt from "./ReaderArt";

type ReaderProps = {
  page: "privacy" | "terms" | "missing";
  title: string;
  children: string;
};

export default function ReaderPage({ page, title, children }: ReaderProps) {
  return (
    <main className="not-found reader" data-reader={page}>
      <ReaderArt page={page} />
      <h1>{title}</h1>
      <p>{children}</p>
      <Link className="button button-primary" href="/">
        <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m10 5-7 7 7 7M3 12h18" />
        </svg>
        Back to portfolio
      </Link>
    </main>
  );
}
