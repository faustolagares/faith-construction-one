import { LegalPageLayout } from "@/components/LegalPageLayout";
import {
  LegalLink,
  LegalList,
  LegalParagraph,
  LegalSection,
} from "@/components/LegalProse";
import {
  SMS_BRAND,
  SMS_NUMBER_DISPLAY,
  SMS_NUMBER_E164,
  SMS_PROGRAM_NAME,
  SMS_SUPPORT_EMAIL,
} from "@/lib/smsProgram";

const LAST_UPDATED = "December 16, 2026";

export const SmsTermsPage = () => (
  <LegalPageLayout
    badge="Legal"
    title="SMS Terms"
    description="The terms of the Faith Construction One text message program: what we send, how often, and how to stop."
    lastUpdated={LAST_UPDATED}
  >
    <LegalParagraph>
      These SMS Terms apply to the {SMS_PROGRAM_NAME} program operated by {SMS_BRAND}, a licensed and
      insured contractor at 10777 Scott Mill Rd, Jacksonville, FL 32223. They are part of our{" "}
      <LegalLink to="/terms">Terms of Service</LegalLink> and should be read with our{" "}
      <LegalLink to="/privacy">Privacy Policy</LegalLink>.
    </LegalParagraph>

    <LegalSection title="What You Will Receive">
      <LegalParagraph>
        When you opt in, {SMS_BRAND} sends text messages from {SMS_NUMBER_DISPLAY} about your project:
      </LegalParagraph>
      <LegalList
        items={[
          "Replies to your estimate request and follow-up questions about your project",
          "Appointment scheduling, confirmations, and reminders for site visits and estimates",
          "Project updates, such as start dates and schedule changes",
          "Customer support when you text us",
        ]}
      />
      <LegalParagraph>
        We do not send marketing or promotional text messages.
      </LegalParagraph>
    </LegalSection>

    <LegalSection title="How You Opt In">
      <LegalParagraph>
        You opt in by checking the optional text message box on our{" "}
        <LegalLink to="/contact">contact form</LegalLink> and submitting your phone number, or by texting us first at{" "}
        {SMS_NUMBER_DISPLAY}. The box is never checked for you, and you can request an estimate without it. Consent
        to receive text messages is not a condition of purchase.
      </LegalParagraph>
    </LegalSection>

    <LegalSection title="Message Frequency and Cost">
      <LegalParagraph>
        Message frequency varies with your project. Message and data rates may apply, according to your mobile carrier plan. {SMS_BRAND} does not charge for
        text messages.
      </LegalParagraph>
    </LegalSection>

    <LegalSection title="How to Stop">
      <LegalParagraph>
        Reply <strong>STOP</strong> to any message to opt out. We will send one message confirming you are unsubscribed,
        and you will receive no further text messages from us. You can also reply UNSUBSCRIBE, CANCEL, END or QUIT. To
        opt back in, reply <strong>START</strong>.
      </LegalParagraph>
    </LegalSection>

    <LegalSection title="Help">
      <LegalParagraph>
        Reply <strong>HELP</strong> to any message for help, call or text{" "}
        <LegalLink href={`tel:${SMS_NUMBER_E164}`}>{SMS_NUMBER_DISPLAY}</LegalLink>, or email{" "}
        <LegalLink href={`mailto:${SMS_SUPPORT_EMAIL}`}>{SMS_SUPPORT_EMAIL}</LegalLink>.
      </LegalParagraph>
    </LegalSection>

    <LegalSection title="Privacy">
      <LegalParagraph>
        We will not share your mobile information with third parties or affiliates for promotional or marketing
        purposes. Text messaging opt-in data and consent are never shared with any third parties, except the service
        providers that deliver our messages. See our <LegalLink to="/privacy">Privacy Policy</LegalLink>.
      </LegalParagraph>
    </LegalSection>

    <LegalSection title="Carriers">
      <LegalParagraph>
        Mobile carriers are not liable for delayed or undelivered messages.
      </LegalParagraph>
    </LegalSection>

    <LegalSection title="Changes">
      <LegalParagraph>
        We may update these SMS Terms. The &ldquo;Last updated&rdquo; date at the top shows the latest version.
        Questions? Email <LegalLink href={`mailto:${SMS_SUPPORT_EMAIL}`}>{SMS_SUPPORT_EMAIL}</LegalLink>.
      </LegalParagraph>
    </LegalSection>
  </LegalPageLayout>
);
