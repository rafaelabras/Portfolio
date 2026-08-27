import { Resend } from 'resend';
import { createContactHandler } from '../server/contact.js';

const resend = new Resend(process.env.RESEND_API_KEY);

export default createContactHandler({
  recipient: process.env.CONTACT_RECIPIENT,
  fromEmail: process.env.CONTACT_FROM_EMAIL,
  sendEmail: (payload) => resend.emails.send(payload),
});
