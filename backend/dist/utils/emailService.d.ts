import { Attachment } from 'nodemailer/lib/mailer';
type SendArgs = {
    from: string;
    to: string | string[];
    subject: string;
    html: string;
    attachments?: Attachment[];
};
export declare function sendEmail({ from, to, subject, html, attachments }: SendArgs): Promise<{
    ok: boolean;
    error: any;
    info?: undefined;
} | {
    ok: boolean;
    info: import("resend").CreateEmailResponseSuccess;
    error?: undefined;
}>;
export {};
