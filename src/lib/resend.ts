import { Resend } from 'resend';

const resendKey = process.env.RESEND_API_KEY || '';

export const resend = new Resend(resendKey);
