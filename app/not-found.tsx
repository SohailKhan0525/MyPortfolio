import ReaderPage from "./ReaderPage";

export default function NotFound() {
  return (
    <ReaderPage page="missing" title="That page does not exist.">
      The portfolio is still here. Use the link below to return to the main page.
    </ReaderPage>
  );
}
