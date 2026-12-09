import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Send } from 'lucide-react';
import { profile, type Copy } from '../data/content';

export function Contact({ t }: { t: Copy }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'failed' | 'required'>(
    'idle',
  );
  const [slow, setSlow] = useState(false);
  const [gmailUrl, setGmailUrl] = useState('');
  useEffect(() => {
    setSlow(false);
    if (status !== 'sending') return;
    const timer = setTimeout(() => setSlow(true), 6000);
    return () => clearTimeout(timer);
  }, [status]);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();
    if (!name || !email || !message) {
      setStatus('required');
      return;
    }
    // FormData evita a requisição CORS prévia, que sozinha levava vários segundos no FormSubmit.
    data.set('name', name);
    data.set('email', email);
    data.set('message', message);
    data.set('_replyto', email);
    data.set('_subject', 'Contato pelo portfólio');
    data.set('_template', 'table');
    const draft = new URLSearchParams({
      view: 'cm',
      fs: '1',
      to: profile.email,
      su: 'Contato pelo portfólio',
      body: `${message}\n\n${name}\n${email}`,
    });
    // Endereços muito longos são recusados; nesse caso o rascunho abre sem o texto.
    if (draft.toString().length > 1900) draft.delete('body');
    setGmailUrl(`https://mail.google.com/mail/?${draft}`);
    setStatus('sending');
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        // O FormSubmit entrega, mas já levou quase 40 s para responder.
        signal: AbortSignal.timeout(90000),
        body: data,
      });
      if (!response.ok) throw new Error('Contact failed');
      const result: unknown = await response.json();
      if (
        !result ||
        typeof result !== 'object' ||
        !('success' in result) ||
        (result.success !== true && result.success !== 'true')
      )
        throw new Error('Contact rejected');
      setStatus('success');
      form.reset();
    } catch {
      setStatus('failed');
    }
  }
  return (
    <section id="contact" className="section container contact-layout">
      <div>
        <span className="section-label">06 / {t.nav[5]}</span>
        <h2>{t.contactTitle}</h2>
        <p className="section-description">{t.contactIntro}</p>
        <a className="contact-email" href={`mailto:${profile.email}`}>
          {profile.email}
          <ArrowUpRight size={20} />
        </a>
        <div className="social-links">
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
      </div>
      <form onSubmit={submit} className="contact-form" aria-busy={status === 'sending'}>
        <div className="form-row">
          <label>
            {t.name}
            <input name="name" autoComplete="name" required maxLength={120} />
          </label>
          <label>
            {t.email}
            <input name="email" type="email" autoComplete="email" required maxLength={254} />
          </label>
        </div>
        <label>
          {t.message}
          <textarea name="message" rows={5} required maxLength={5000} />
        </label>
        <div className="form-bottom">
          <button className="button primary" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? t.sending : t.submit}
            <Send size={16} />
          </button>
          <small>{t.formNote}</small>
        </div>
        <p className={`form-feedback ${status}`} role="status">
          {status === 'sending' ? (slow ? t.slow : '') : status !== 'idle' ? t[status] : ''}
        </p>
        {status === 'failed' && (
          <a className="button secondary" href={gmailUrl} target="_blank" rel="noreferrer">
            {t.gmail}
            <ArrowUpRight size={16} />
          </a>
        )}
      </form>
    </section>
  );
}
