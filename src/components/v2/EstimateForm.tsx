"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, ShieldCheck } from "lucide-react";
import { SMS_BRAND, SMS_NUMBER_DISPLAY, SMS_NUMBER_E164, SMS_PURPOSE, SMS_SUPPORT_EMAIL } from "@/lib/smsProgram";
import { trackV2 } from "./analytics";
import styles from "./EstimateForm.module.css";

const services = [
  { name: "Paver Installation", detail: "Driveways, patios & walkways" },
  { name: "Pool Decks & Outdoor Living", detail: "More room to enjoy the outdoors" },
  { name: "Kitchen Remodeling", detail: "A kitchen that works for you" },
  { name: "Bathroom Remodeling", detail: "Comfort in every detail" },
  { name: "Interior Improvements", detail: "Flooring, finishes & more" },
  { name: "Not sure yet", detail: "Let’s find the right starting point" },
];
const titles = ["What do you have in mind?", "Tell us a little about the project.", "How can we reach you?"];
const descriptions = ["Choose a service. We’ll help with the details.", "This helps our team prepare for your conversation.", "We’ll follow up to discuss your project and next steps."];

type Fields = { location: string; message: string; timeline: string; name: string; email: string; phone: string };
export default function EstimateForm() {
  const [step, setStep] = useState(0);
  const [service, setService] = useState("");
  const [fields, setFields] = useState<Fields>({ location: "", message: "", timeline: "", name: "", email: "", phone: "" });
  const [privacy, setPrivacy] = useState(false);
  const [sms, setSms] = useState(false);
  const [status, setStatus] = useState<"idle" | "pending" | "success" | "error" | "partial">("idle");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const heading = useRef<HTMLHeadingElement>(null);
  const busy = useRef(false);
  const previousStep = useRef(step);

  useEffect(() => {
    if (previousStep.current !== step) {
      previousStep.current = step;
      heading.current?.focus();
    }
  }, [step]);

  useEffect(() => {
    const select = (event: Event) => {
      if (busy.current) return;
      const detail = (event as CustomEvent<string | { service: string }>).detail;
      const value = typeof detail === "string" ? detail : detail?.service;
      const mapped = value === "Outdoor Living" || value === "Patio & Pool Deck" ? "Pool Decks & Outdoor Living" : value === "LVP Flooring" ? "Interior Improvements" : value;
      if (services.some(item => item.name === mapped)) {
        setService(mapped); setStep(0); setStatus("idle"); setError(""); setFieldErrors({});
      }
    };
    window.addEventListener("faith:service", select);
    return () => window.removeEventListener("faith:service", select);
  }, []);

  const update = (key: keyof Fields, value: string) => {
    setFields(current => ({ ...current, [key]: value }));
    setFieldErrors(current => ({ ...current, [key]: "" }));
  };

  const validate = () => {
    const errors: Record<string, string> = {};
    if (step === 0 && !service) errors.service = "Choose a service, or select ‘Not sure yet’.";
    if (step === 1 && !fields.location.trim()) errors.location = "Enter your city or ZIP code.";
    if (step === 2) {
      if (!fields.name.trim()) errors.name = "Enter your name.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) errors.email = "Enter a valid email address.";
      if (sms && !fields.phone.trim()) errors.phone = "Enter your phone number to receive text messages.";
      if (!privacy) errors.privacy = "Please agree to the Privacy Policy so we can respond.";
    }
    setFieldErrors(errors);
    if (Object.keys(errors).length) {
      setError("Please check the highlighted fields.");
      window.requestAnimationFrame(() => document.getElementById(`v2-${Object.keys(errors)[0]}`)?.focus());
      return false;
    }
    setError("");
    return true;
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (busy.current || status === "success" || status === "partial" || !validate()) return;
    if (step < 2) { trackV2(step === 0 ? "v2_estimate_start" : "v2_estimate_step", step + 1); setStep(current => current + 1); return; }
    busy.current = true; setStatus("pending");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 25000);
    try {
      const response = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" }, signal: controller.signal,
        body: JSON.stringify({ name: fields.name.trim(), email: fields.email.trim(), phone: fields.phone.trim(), service,
          timeline: fields.timeline, budget: "", message: `City / ZIP: ${fields.location.trim()}\n\n${fields.message.trim()}\n\nSubmitted from /v2`,
          source: "/v2", privacyAccepted: privacy, smsConsent: sms, marketingOptIn: false }),
      });
      const data = await response.json().catch(() => null);
      if (response.status === 207 || data?.warning) {
        trackV2("v2_estimate_error");
        setStatus("partial");
        setError("Your confirmation email was sent, but we could not confirm delivery to our team. Please call or email us to complete your request.");
      } else if (!response.ok || data?.ok !== true) {
        throw new Error("We couldn’t send your request. Your details are still here. Please try again, or contact us directly.");
      } else { trackV2("generate_lead"); setStatus("success"); }
    } catch (err) {
      trackV2("v2_estimate_error");
      setStatus("error");
      setError(err instanceof Error && err.name === "AbortError"
        ? "The request took longer than expected. We couldn’t confirm whether it arrived. Please call or email us before sending again."
        : "We couldn’t confirm your request. Your details are still here. Please try again, or contact us directly.");
    } finally { window.clearTimeout(timeout); busy.current = false; }
  };

  const err = (key: string) => fieldErrors[key] ? <span id={`v2-${key}-error`} className={styles.fieldError}>{fieldErrors[key]}</span> : null;

  if (status === "success") return <div className={styles.panel} role="status">
    <CheckCircle2 className={styles.successIcon} aria-hidden="true" size={44} />
    <p className={styles.eyebrow}>REQUEST RECEIVED</p><h3 className={styles.title}>Your project starts here.</h3>
    <p className={styles.description}>Thank you, {fields.name.split(" ")[0]}. We’ve sent a confirmation to {fields.email}. Our team will follow up to discuss your project.</p>
    <a className={styles.primary} href={`tel:${SMS_NUMBER_E164}`}>Prefer to talk? {SMS_NUMBER_DISPLAY}</a>
  </div>;

  return <div className={styles.panel}>
    <div className={styles.progressLabel}><span>YOUR PROJECT</span><span>Step {step + 1} <span className={styles.of}>of 3</span></span></div>
    <div className={styles.progress} aria-hidden="true">{titles.map((_, i) => <span key={i} className={i <= step ? styles.progressActive : ""} />)}</div>
    <h3 ref={heading} tabIndex={-1} className={styles.title}>{titles[step]}</h3>
    <p className={styles.description}>{descriptions[step]}</p>
    <form onSubmit={submit} noValidate aria-busy={status === "pending"}>
      {step === 0 && <fieldset className={styles.fieldset} disabled={status === "pending"} aria-describedby={fieldErrors.service ? "v2-service-error" : undefined}>
        <legend className={styles.srOnly}>Type of service (required)</legend>
        <div className={styles.choices}>{services.map((item, i) => <label className={`${styles.choice} ${service === item.name ? styles.selected : ""}`} key={item.name}>
          <input id={i === 0 ? "v2-service" : `v2-service-${i}`} type="radio" name="v2-service" value={item.name} checked={service === item.name} onChange={() => { setService(item.name); setFieldErrors({}); setError(""); }} required />
          <span><strong>{item.name}</strong><small>{item.detail}</small></span><Check className={styles.choiceCheck} size={17} aria-hidden="true" />
        </label>)}</div>{err("service")}
      </fieldset>}
      {step === 1 && <div className={styles.fields}>
        <label className={styles.field} htmlFor="v2-location"><span>City or ZIP code <span aria-hidden="true">*</span></span>
          <input id="v2-location" value={fields.location} onChange={e => update("location", e.target.value)} maxLength={120} required autoComplete="address-level2" placeholder="e.g. Jacksonville or 32223" aria-invalid={!!fieldErrors.location} aria-describedby={fieldErrors.location ? "v2-location-error" : undefined} />{err("location")}</label>
        <label className={styles.field} htmlFor="v2-timeline"><span>When are you looking to start? <small>Optional</small></span><select id="v2-timeline" value={fields.timeline} onChange={e => update("timeline", e.target.value)}><option value="">Choose a timeframe</option><option value="asap">As soon as possible</option><option value="1-3mo">In 1–3 months</option><option value="3-6mo">In 3–6 months</option><option value="planning">Just exploring ideas</option></select></label>
        <label className={styles.field} htmlFor="v2-message"><span>Anything you’d like us to know? <small>Optional</small></span><textarea id="v2-message" rows={3} maxLength={3000} value={fields.message} onChange={e => update("message", e.target.value)} placeholder="Tell us about your space, ideas or materials you like." /></label>
      </div>}
      {step === 2 && <fieldset className={styles.fieldset} disabled={status === "pending" || status === "partial"}>
        <legend className={styles.srOnly}>Your contact details</legend>
        <div className={styles.fields}>
          <label className={styles.field} htmlFor="v2-name"><span>Full name <span aria-hidden="true">*</span></span><input id="v2-name" autoComplete="name" required maxLength={120} value={fields.name} onChange={e => update("name", e.target.value)} aria-invalid={!!fieldErrors.name} aria-describedby={fieldErrors.name ? "v2-name-error" : undefined} />{err("name")}</label>
          <div className={styles.twoFields}>
            <label className={styles.field} htmlFor="v2-email"><span>Email <span aria-hidden="true">*</span></span><input id="v2-email" type="email" autoComplete="email" required maxLength={200} value={fields.email} onChange={e => update("email", e.target.value)} aria-invalid={!!fieldErrors.email} aria-describedby={fieldErrors.email ? "v2-email-error" : undefined} />{err("email")}</label>
            <label className={styles.field} htmlFor="v2-phone"><span>Phone <small>Optional</small></span><input id="v2-phone" type="tel" autoComplete="tel" maxLength={40} value={fields.phone} onChange={e => update("phone", e.target.value)} aria-invalid={!!fieldErrors.phone} aria-describedby={fieldErrors.phone ? "v2-phone-error" : undefined} />{err("phone")}</label>
          </div>
          <div><label className={styles.consent}><input id="v2-privacy" type="checkbox" checked={privacy} required onChange={e => { setPrivacy(e.target.checked); setFieldErrors(current => ({ ...current, privacy: "" })); }} aria-invalid={!!fieldErrors.privacy} aria-describedby={fieldErrors.privacy ? "v2-privacy-error" : undefined} /><span>I agree to the <a href="/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a> and authorize Faith Construction One to contact me about my project.</span></label>{err("privacy")}</div>
          <label className={styles.consent}><input type="checkbox" name="smsConsent" checked={sms} onChange={e => setSms(e.target.checked)} /><span>Text messages (optional): I agree to receive text messages from {SMS_BRAND} {SMS_PURPOSE}, at the phone number provided above. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for help. Consent is not a condition of purchase. We will not share your mobile information with third parties for promotional or marketing purposes. See our <a href="/sms-terms" target="_blank" rel="noopener noreferrer">SMS Terms</a> and <a href="/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>.</span></label>
        </div>
      </fieldset>}
      {error && <div className={styles.error} role="alert">{error}{(status === "error" || status === "partial") && <div className={styles.fallback}><a href={`tel:${SMS_NUMBER_E164}`}>Call {SMS_NUMBER_DISPLAY}</a><a href={`mailto:${SMS_SUPPORT_EMAIL}`}>Email our team</a></div>}</div>}
      <div className={styles.actions}>
        {step > 0 && <button className={styles.back} type="button" disabled={status === "pending" || status === "partial"} onClick={() => { setStep(current => current - 1); setError(""); setFieldErrors({}); setStatus("idle"); }}><ArrowLeft size={17} aria-hidden="true" /> Back</button>}
        <button className={styles.primary} type="submit" disabled={status === "pending" || status === "partial"}>{status === "pending" ? "Sending your request…" : step < 2 ? "Continue" : "Request my free estimate"}{status !== "pending" && <ArrowRight size={18} aria-hidden="true" />}</button>
      </div>
      <p className={styles.note}><ShieldCheck size={16} aria-hidden="true" /> {step < 2 ? "No commitment. Just a conversation about your home." : "Your details help us respond to your project request."}</p>
    </form>
  </div>;
}
