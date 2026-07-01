import { Helmet } from "react-helmet-async";

const Capital = () => {
  return (
    <>
      <Helmet>
        <title>Capital | Zenith</title>
        <meta name="description" content="Zenith Capital — Investor matching and deal syndication platform for founders." />
      </Helmet>
      <div className="w-full" style={{ height: "100vh" }}>
        <iframe
          src="https://zenith-capital.vercel.app/capital"
          title="Zenith Capital"
          style={{ width: "100%", height: "100%", border: 0 }}
          allow="fullscreen"
        />
      </div>
    </>
  );
};

export default Capital;
