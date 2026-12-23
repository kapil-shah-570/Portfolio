'use client'

import { useState, type CSSProperties, type ChangeEvent, type FormEvent } from 'react'
import { Loader2, Send } from 'lucide-react'
import { api } from '@/lib/api'

const MESSAGE_LIMIT = 10000
const TOPICS = ['New project', 'Job opportunity', 'Collaboration', 'Just saying hi']
const emptyForm = { name: '', email: '', subject: '', message: '', website: '' }

type Field = keyof typeof emptyForm

const CONFETTI = Array.from({ length: 18 }, (_, index) => index)

export default function ContactForm() {
  const [form, setForm] = useState(emptyForm)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [result, setResult] = useState('')
  const [error, setError] = useState('')

  const update = (field: Field) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((current) => ({ ...current, [field]: event.target.value }))

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('sending')
    setError('')
    try {
      const response = await api.post<{ message: string; emailNotification: string }>('/messages', form)
      setResult(response.emailNotification === 'sent'
        ? 'Thanks for reaching out. I’ll get back to you within 24 hours.'
        : 'Your message was saved and I’ll read it soon. (The email notification could not be sent, but nothing was lost.)')
      setForm(emptyForm)
      setStatus('sent')
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Your message could not be sent. Please try again.')
      setStatus('idle')
    }
  }

  if (status === 'sent') {
    return (
      <div className="sx-card sx-form ct-form ct-sent" role="status">
        <span className="ct-confetti" aria-hidden="true">
          {CONFETTI.map((piece) => <i key={piece} style={{ '--n': piece } as CSSProperties} />)}
        </span>
        <div className="sx-success">
          <svg className="ct-check" viewBox="0 0 52 52" aria-hidden="true">
            <circle cx="26" cy="26" r="23" />
            <path d="m15 27 7 7 15-16" />
          </svg>
          <h2>Message sent</h2>
          <p>{result}</p>
          <button type="button" className="btn btn-ghost btn-sm mt-2" onClick={() => setStatus('idle')}>
            Send another message
          </button>
        </div>
      </div>
    )
  }

  const sending = status === 'sending'
  // How complete the form is: name, a valid-looking email, and a message of a sentence or more.
  const checks = [
    { label: 'Name', done: form.name.trim().length > 1 },
    { label: 'Email', done: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) },
    { label: 'Message', done: form.message.trim().length >= 20 },
  ]
  const progress = checks.filter((check) => check.done).length / checks.length

  return (
    <form className="sx-card sx-form ct-form" onSubmit={submit}>
      <h2>Send a message</h2>
      <p className="sx-form-intro">Share a few details about your project or question and I’ll reply by email.</p>

      <div className="ct-topics" role="group" aria-label="What is this about?">
        {TOPICS.map((topic) => (
          <button
            key={topic}
            type="button"
            aria-pressed={form.subject === topic}
            className={`ct-topic ${form.subject === topic ? 'is-active' : ''}`}
            onClick={() => setForm((current) => ({ ...current, subject: current.subject === topic ? '' : topic }))}
          >
            {topic}
          </button>
        ))}
      </div>

      <div className="sx-form-grid">
        <div className="sx-field">
          <label htmlFor="contact-name">Name</label>
          <input id="contact-name" name="name" required maxLength={120} autoComplete="name" className="input" value={form.name} onChange={update('name')} placeholder="Your full name" />
        </div>
        <div className="sx-field">
          <label htmlFor="contact-email">Email</label>
          <input id="contact-email" name="email" type="email" required maxLength={254} autoComplete="email" className="input" value={form.email} onChange={update('email')} placeholder="you@company.com" />
        </div>
        <div className="sx-field sx-field-full">
          <label htmlFor="contact-subject">Subject <small>Optional</small></label>
          <input id="contact-subject" name="subject" maxLength={200} className="input" value={form.subject} onChange={update('subject')} placeholder="Website, web app, role, collaboration…" />
        </div>
        <div className="sx-field sx-field-full">
          <label htmlFor="contact-message">
            Message <small aria-live="polite">{form.message.length.toLocaleString()} / {MESSAGE_LIMIT.toLocaleString()}</small>
          </label>
          <textarea id="contact-message" name="message" required rows={6} maxLength={MESSAGE_LIMIT} className="input" value={form.message} onChange={update('message')} placeholder="What are you building, what’s the timeline, and how can I help?" />
        </div>
        {/* Spam trap: hidden from people, filled in by bots. */}
        <div className="sx-honeypot" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input id="contact-website" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={update('website')} />
        </div>
      </div>

      <div className="ct-meter" style={{ '--p': progress } as CSSProperties}>
        <div className="ct-meter-bar"><span /></div>
        <ul>
          {checks.map((check) => <li key={check.label} className={check.done ? 'is-done' : undefined}>{check.done ? '✓' : '○'} {check.label}</li>)}
        </ul>
        <strong>{progress === 1 ? 'Ready to send' : `${Math.round(progress * 100)}% ready`}</strong>
      </div>

      {error && <p role="alert" className="sx-alert">{error}</p>}

      <div className="sx-form-footer">
        <p>Your details are only used to reply to you.</p>
        <button type="submit" disabled={sending} className={`btn btn-primary ct-send${sending ? ' is-sending' : ''}${progress === 1 ? ' is-ready' : ''}`}>
          <span className="ct-send-plane" aria-hidden="true"><Send size={16} /></span>
          {sending
            ? <><Loader2 size={17} className="animate-spin" aria-hidden="true" /> Sending…</>
            : <>Send message</>}
        </button>
      </div>
    </form>
  )
}
