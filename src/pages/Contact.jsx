import { useState } from 'react';
import emailjs from '@emailjs/browser';
import LocalTime from '../components/LocalTime';
import Reveal from '../components/Reveal';
import { personalInfo } from '../data/resumeData';

// ── Fill these in from your EmailJS dashboard ──
const EMAILJS_SERVICE_ID = 'service_a0ipnkl';
const EMAILJS_TEMPLATE_ID = 'template_yr3hjvj';
const EMAILJS_PUBLIC_KEY = 'CFa0aIm1ZCaW5n1Oh';

const contactItems = [
    {
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
            </svg>
        ),
        label: 'Email',
        value: personalInfo.email,
        href: `mailto:${personalInfo.email}`,
    },
    {
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13.6 19.79 19.79 0 0 1 1.61 5 2 2 0 0 1 3.6 2.77h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 10a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
        ),
        label: 'Phone',
        value: personalInfo.phone,
        href: `tel:${personalInfo.phone}`,
    },
    {
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
            </svg>
        ),
        label: 'Location',
        value: personalInfo.location,
        href: null,
    },
    {
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
        ),
        label: 'LinkedIn',
        value: 'ridham-44-patel',
        href: personalInfo.linkedin,
    },
    {
        icon: (
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
        ),
        label: 'GitHub',
        value: 'ridham44',
        href: personalInfo.github,
    },
];

export default function Contact() {
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [status, setStatus] = useState('idle'); // idle | sending | sent | error

    const handleChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('sending');
        try {
            await emailjs.send(
                EMAILJS_SERVICE_ID,
                EMAILJS_TEMPLATE_ID,
                {
                    name:     form.name,
                    email:    'ridhampaems@gmail.com',
                    reply_to: form.email,
                    subject:  form.subject,
                    message:  form.message,
                },
                EMAILJS_PUBLIC_KEY,
            );
            setStatus('sent');
            setForm({ name: '', email: '', subject: '', message: '' });
        } catch (err) {
            console.error('EmailJS error:', err?.text ?? err?.message ?? err);
            setStatus('error');
        }
    };

    return (
        <div className="wrap page">
            <Reveal as="header">
                <h1>Contact</h1>
                <p className="lead">Hiring, a project or a question: send a message and I’ll reply by email.</p>
            </Reveal>

            <div className="contact">
                <Reveal className="sheet contact__form" delay={80}>
                    {status === 'sent' ? (
                        <div role="status">
                            <svg className="tick" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><circle cx="24" cy="24" r="21" pathLength="1" /><path d="m15 25 6.500 6.500L34 18" pathLength="1" /></svg>
                            <h2>Message sent</h2>
                            <p>Thanks for reaching out. I’ll get back to you soon.</p>
                            <button type="button" className="btn" onClick={() => setStatus('idle')}>Send another</button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit}>
                            <h2>Send a message</h2>
                            <div className="contact__pair">
                                <label>Name<input type="text" name="name" autoComplete="name" value={form.name} onChange={handleChange} required /></label>
                                <label>Email<input type="email" name="email" autoComplete="email" value={form.email} onChange={handleChange} required /></label>
                            </div>
                            <label>Subject<input type="text" name="subject" value={form.subject} onChange={handleChange} required /></label>
                            <label>Message<textarea name="message" rows={6} value={form.message} onChange={handleChange} required /></label>
                            {status === 'error' && (
                                <p className="contact__error" role="alert">
                                    Your message wasn’t sent. Try again, or email me at {personalInfo.email}.
                                </p>
                            )}
                            <button type="submit" className="btn btn--solid" disabled={status === 'sending'}>
                                {status === 'sending' ? 'Sending…' : 'Send message'}
                            </button>
                        </form>
                    )}
                </Reveal>

                <div className="contact__side">
                    <Reveal as="dl" className="titleblock" delay={170}>
                        {contactItems.map(({ icon, label, value, href }) => (
                            <div key={label}>
                                <dt>{icon}{label}</dt>
                                <dd>
                                    {href ? (
                                        <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">{value}</a>
                                    ) : value}
                                </dd>
                            </div>
                        ))}
                    </Reveal>
                    <Reveal className="sheet clock" delay={240}><LocalTime /></Reveal>
                </div>
            </div>
        </div>
    );
}
