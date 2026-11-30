import React from "react";
import Seo from "../components/Seo";

// The login window itself is opened by the site header on this route.
export default function LoginPage() {
  return (
    <main style={{ minHeight: "60vh", padding: "160px 24px 80px", textAlign: "center" }}>
      <Seo title="Log in" path="/login" noindex />
      <h1>Your YarrowTech account</h1>
      <p>Use the Login button in the menu to sign in.</p>
      <p><a href="/">Back to home</a></p>
    </main>
  );
}
