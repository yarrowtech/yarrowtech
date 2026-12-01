import React, { useEffect } from "react";
import Seo from "../components/Seo";
import "./MarketingPage.css";
import "./PrivacyPage.css";

const EMAIL = "yarrowtech@yarrowtech.in";

// Describes what the website and its forms actually collect. Update this page
// whenever a form, tracker or outside service changes.
const SECTIONS = [
  ["Who we are", [
    "This website is run by YarrowTech, 3A, Bertram St, Esplanade, Kolkata. This policy explains what information we collect through this website and how it is used.",
  ]],
  ["Information you give us", [
    "What we receive depends on what you use:",
  ], [
    "Contact form: your name, email address and message.",
    "Demo request: your name, email address, company name and message.",
    "Job application: your name, email address, message and the resume you upload.",
    "Website account: your name, email address and password (stored in hashed form). If you sign in with Google, we receive your Google account identifier and basic profile details.",
    "EFNBMMS sign-up: business or vendor name, email address, phone number, business address, PAN and GST numbers, a login password and your chosen plan.",
  ]],
  ["Information collected as you browse", [
    "We measure how the website is used. This includes the pages you open, buttons and links you click, the site or campaign that brought you here, and a random visitor identifier saved in your browser. On product pages we also record the time spent, your browser type, and your time zone when you open a product demo.",
  ]],
  ["Browser storage", [
    "We use your browser's local and session storage to remember your colour theme, keep you signed in and count visits. You can clear it in your browser settings; doing so signs you out.",
  ]],
  ["How we use information", [
    "We use it to reply to enquiries, arrange demonstrations, consider job applications, create and secure accounts, process subscriptions, prevent abuse and improve the website.",
  ]],
  ["Services that help us run the website", [
    "Some information is handled by outside providers when you use the relevant feature:",
  ], [
    "Website hosting, which receives technical details such as your IP address.",
    "Cloudinary, for storing uploaded files such as resumes.",
    "Resend, for sending email.",
    "Razorpay, for payments. Payment details are entered with Razorpay.",
    "Cloudflare Turnstile, for checking that a form is sent by a person.",
    "Google, for sign-in, web fonts and the office map.",
    "Content delivery services such as jsDelivr and Unsplash, which supply scripts, icons and images.",
  ]],
  ["Your choices", [
    "To ask what information we hold about you, or to have it corrected or deleted, email us. We may need to confirm who you are first, and some records may have to be kept where the law requires it.",
  ]],
  ["Changes and contact", [
    "We will update this page when our practices change. Questions about privacy can be sent to the address below.",
  ]],
];

export default function PrivacyPage() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <main className="marketing-page">
      <Seo
        title="Privacy Policy"
        description="How YarrowTech collects and uses information from website visitors, enquiries, job applications, accounts and subscriptions."
        path="/privacy"
      />
      <div className="mk-wrap">
        <p className="mk-eyebrow">Legal</p>
        <h1>Privacy <em>Policy</em></h1>
        <p className="marketing-intro">Last updated: 1 December 2026</p>
        <div className="mk-body privacy-body">
          {SECTIONS.map(([heading, paragraphs, items]) => (
            <section className="privacy-section" key={heading}>
              <h2>{heading}</h2>
              {paragraphs.map((text) => <p key={text}>{text}</p>)}
              {items && <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>}
            </section>
          ))}
          <p className="privacy-contact"><a href={`mailto:${EMAIL}`}>{EMAIL}</a> · <a href="tel:+916293764220">+91 6293764220</a></p>
        </div>
      </div>
    </main>
  );
}
