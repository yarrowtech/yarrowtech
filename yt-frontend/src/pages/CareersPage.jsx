import React, { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";
import Seo from "../components/Seo";
import CareerForm from "../components/CareerForm";
import "./CareersPage.css";

// The /careers page: the job application form in the home page's style.
export default function CareersPage() {
  const [sent, setSent] = useState(false);
  // The form calls onClose both after a successful submit and on Cancel.
  const submitted = useRef(false);
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const showToast = (type, message) => {
    if (type !== "success") return toast.error(message);
    submitted.current = true;
    return toast.success(message);
  };
  const handleClose = () => {
    if (submitted.current) setSent(true);
    else window.location.assign("/");
  };

  return (
    <main className="careers-page">
      <Seo
        title="Careers in Software Development"
        description="Apply to join YarrowTech. Send us your details and resume to be considered for our engineering and software team."
        path="/careers"
      />
      <div className="careers-wrap">
        <div>
          <p className="careers-eyebrow">Careers</p>
          <h1>Build what&rsquo;s next <em>with us</em></h1>
          <p className="careers-lead">
            Tell us about yourself and upload your resume (PDF or Word, up to 5 MB). Our team will get back to you.
          </p>
        </div>
        {sent ? (
          <div className="careers-done" role="status">
            <h2>Application received</h2>
            <p>Thank you for applying to YarrowTech.</p>
            <a href="/">Back to home</a>
          </div>
        ) : (
          <CareerForm open onClose={handleClose} showToast={showToast} />
        )}
      </div>
    </main>
  );
}
