/**
 * The text message (SMS) program, in one place: the contact form, the SMS Terms page and the contact API all read it,
 * so the words a person agrees to and the words carriers review never drift apart.
 */
export const SMS_PROGRAM_NAME = "Faith Construction One Text Messages";
export const SMS_BRAND = "Faith Construction One";
/** The number texts come from (E.164 and display). */
export const SMS_NUMBER_E164 = "+19047987300";
export const SMS_NUMBER_DISPLAY = "(904) 798-7300";
export const SMS_SUPPORT_EMAIL = "hello@faithconstructionone.com";
/** Bump when the consent wording below changes: the lead notification records which wording the person saw. */
export const SMS_CONSENT_VERSION = "2026-12-16";

/** What the messages are for, as the consent and the SMS Terms state it. */
export const SMS_PURPOSE =
  "about my project request, including estimate follow-ups, appointment scheduling and reminders, and customer support";
