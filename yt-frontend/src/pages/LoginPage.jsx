import React from "react";
import Seo from "../components/Seo";
import "./MarketingPage.css";

// The login window itself is opened by the site header on this route.
export default function LoginPage() {
  return (
    <main className="marketing-page">
      <div className="mk-wrap">
        <Seo title="Log in" path="/login" noindex />
        <p className="mk-eyebrow">Log in</p>
        <h1>Your YarrowTech <em>account</em></h1>
        <p className="marketing-intro">Use the Login button in the menu to sign in.</p>
        <div className="mk-body"><p><a href="/">Back to home</a></p></div>
      </div>
    </main>
  );
}
