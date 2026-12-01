import React, { useEffect } from "react";
import Seo from "../components/Seo";
import RequestDemoForm from "../components/RequestDemoForm";
import "./RequestDemoPage.css";

// The /request-demo page, styled after the home page (home4/index.html).
export default function RequestDemoPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <main className="demo-page">
      <Seo
        title="Request a Demo"
        description="Tell us about your project and we'll schedule a demo to show how YarrowTech can build your custom software or ERP solution."
        path="/request-demo"
      />
      <div className="demo-page-wrap">
        <p className="demo-page-eyebrow">Free demo</p>
        <h1>Request a YarrowTech <em>demo</em></h1>
        <p className="demo-page-lead">
          Tell us what your business needs, and we will schedule a call to understand your requirements.
        </p>
        <RequestDemoForm />
      </div>
    </main>
  );
}
