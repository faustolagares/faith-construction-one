import type { Metadata } from "next";
import { SmsTermsPage } from "@/views/SmsTermsPage";

export const metadata: Metadata = {
  title: "SMS Terms",
  description: "The terms of the Faith Construction One text message program: what we send, how often, and how to stop.",
  alternates: { canonical: "/sms-terms" },
};

export default function Page() {
  return <SmsTermsPage />;
}
