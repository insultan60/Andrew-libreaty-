"use client";

import { useState } from "react";
import { ArrowRight } from "../components/icons";
import { createLead } from "@/lib/idx";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  /* Saved to IDX as a lead; the IDX proxy route also emails Andrew a copy. */
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("Please enter a valid email address.");
      return;
    }
    setStatus("Signing you up…");
    try {
      const leadId = await createLead({
        firstName: "Newsletter",
        lastName: "Subscriber",
        email: email.trim(),
        comments: "Blog newsletter sign-up (Liberty Brief)",
      });
      if (!leadId) throw new Error("no lead");
      setStatus("You're on the list — watch for the next Liberty Brief.");
      setEmail("");
    } catch {
      setStatus("Something went wrong. Please try again, or call (310) 709-0581.");
    }
  };

  return (
    <div>
      <form className="bl-news-form" onSubmit={submit} noValidate>
        <input
          type="email"
          placeholder="Your email address"
          value={email}
          aria-label="Email address"
          onChange={(e) => setEmail(e.target.value)}
        />
        <button type="submit" className="btn btn-gold btn-magnetic">
          <span>Subscribe</span>
          <ArrowRight />
        </button>
      </form>
      <p className="bl-news-note">
        No spam, ever. Unsubscribe anytime. <a href="/blog">Read the Blog</a>
      </p>
      <p className="bl-news-status" role="status" aria-live="polite">{status}</p>
    </div>
  );
}
