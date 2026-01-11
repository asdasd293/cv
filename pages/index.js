import Home from "../components/Home";

export default function Index() {
  // `Home` renders the full-screen image and the two action buttons.
  return (
    <>
      <Home />
      <noscript>
        <main
          style={{
            maxWidth: 800,
            margin: "0 auto",
            padding: "2rem",
            fontFamily: "system-ui, sans-serif",
          }}
        >
          <h1>Enable JavaScript to use interactive buttons</h1>
        </main>
      </noscript>
    </>
  );
}
