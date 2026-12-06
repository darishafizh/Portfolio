'use client';
import { useState } from 'react';
export default function ContactForm() {
    const [status, setStatus] = useState('idle');
    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('sending');
        const form = e.currentTarget;
        try {
            const response = await fetch('https://formspree.io/f/xeerqjwq', {
                method: 'POST',
                body: new FormData(form),
                headers: { Accept: 'application/json' },
            });
            if (response.ok) {
                setStatus('sent');
                form.reset();
                setTimeout(() => setStatus('idle'), 3000);
            }
            else {
                throw new Error('Failed');
            }
        }
        catch {
            setStatus('error');
            setTimeout(() => setStatus('idle'), 3000);
        }
    };
    const buttonText = {
        idle: 'Send Message',
        sending: 'Sending...',
        sent: 'Message Sent ✓',
        error: 'Failed — Try Again',
    };
    const buttonStyle = status === 'sent'
        ? { backgroundColor: '#6d5a43', borderColor: '#6d5a43' }
        : {};
    return (<form className="contact__form" id="contact-form" onSubmit={handleSubmit}>
      <input type="hidden" name="_subject" value="New message from Portfolio Website"/>
      <div className="form-group">
        <label htmlFor="name">Name</label>
        <input type="text" id="name" name="name" placeholder="Your name" required/>
      </div>
      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input type="email" id="email" name="email" placeholder="Your email" required/>
      </div>
      <div className="form-group">
        <label htmlFor="subject">Subject</label>
        <input type="text" id="subject" name="subject" placeholder="Subject"/>
      </div>
      <div className="form-group">
        <label htmlFor="message">Message</label>
        <textarea id="message" name="message" placeholder="Tell me about your project..." required/>
      </div>
      <button type="submit" className="form-submit" id="form-submit" disabled={status === 'sending'} style={buttonStyle}>
        {buttonText[status]}
      </button>
    </form>);
}
