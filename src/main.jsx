import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import { ClerkProvider } from "@clerk/clerk-react";
import { shadesOfPurple } from "@clerk/themes";

// Import your publishable key
const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

const REQUIRED_ENV_VARS = {
  VITE_CLERK_PUBLISHABLE_KEY: PUBLISHABLE_KEY,
  VITE_SUPABASE_URL: import.meta.env.VITE_SUPABASE_URL,
  VITE_SUPABASE_ANON_KEY: import.meta.env.VITE_SUPABASE_ANON_KEY,
};
const missingEnvVars = Object.entries(REQUIRED_ENV_VARS)
  .filter(([, value]) => !value)
  .map(([name]) => name);

function MissingConfig() {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <div style={{ maxWidth: "520px", textAlign: "center" }}>
        <h1 style={{ fontSize: "1.75rem", marginBottom: "12px" }}>
          Job Helper isn&apos;t configured yet
        </h1>
        <p style={{ lineHeight: 1.6, opacity: 0.85 }}>
          This deployment is missing some environment variables, so sign-in and
          job data can&apos;t load. Add the following variables (see{" "}
          <code>.env.example</code> in the repository) and redeploy:
        </p>
        <ul
          style={{
            textAlign: "left",
            display: "inline-block",
            marginTop: "16px",
            lineHeight: 1.8,
            fontFamily: "monospace",
          }}
        >
          {missingEnvVars.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    </main>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {missingEnvVars.length > 0 ? (
      <MissingConfig />
    ) : (
      <ClerkProvider
        appearance={{
          baseTheme: shadesOfPurple,
        }}
        publishableKey={PUBLISHABLE_KEY}
        afterSignOutUrl="/"
      >
        <App />
      </ClerkProvider>
    )}
  </React.StrictMode>
);
