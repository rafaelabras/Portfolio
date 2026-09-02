import { useState } from 'react';
import { SectionTitle } from '../components/SectionTitle';
import { useLanguage } from '../i18n/LanguageContext';
import { submitContact, validateContact } from '../utils/contact';

const initialValues = { name: '', email: '', message: '', website: '' };

// TODO(lucas): substituir pelos perfis reais quando disponíveis.
const LUCAS_GITHUB_URL = 'https://github.com/lucasduarte';
const LUCAS_LINKEDIN_URL = 'https://www.linkedin.com/in/lucas-duarte';

const contactMethods = [
  {
    type: 'email',
    label: 'lucasbatistasuarte@gmail.com',
    href: 'mailto:lucasbatistasuarte@gmail.com',
  },
  {
    type: 'whatsapp',
    label: '+55 (31) 98267-8631',
    href: 'https://wa.me/5531982678631',
    external: true,
  },
  {
    type: 'github',
    label: 'GitHub',
    href: LUCAS_GITHUB_URL,
    external: true,
  },
  {
    type: 'linkedin',
    label: 'LinkedIn',
    href: LUCAS_LINKEDIN_URL,
    external: true,
  },
];

const iconPaths = {
  email: <path d="M3 6.5 12 13l9-6.5M5 19h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2Z" />,
  whatsapp: (
    <path
      d="M12 2.2a9.7 9.7 0 0 0-8.4 14.6L2.2 22l5.3-1.4A9.7 9.7 0 1 0 12 2.2Zm0 1.8a8 8 0 0 1 0 16 8 8 0 0 1-4-1.1l-.4-.2-3 .8.8-2.9-.2-.4A8 8 0 0 1 12 4Zm-3.3 3.6c-.2 0-.5.1-.7.3-.2.2-.7.7-.7 1.6s.7 1.9.8 2c.1.2 1.4 2.2 3.4 3 1.7.7 2 .6 2.4.5.4 0 1.2-.5 1.4-1 .2-.5.2-.9.1-1 0-.1-.2-.2-.5-.3l-1.5-.7c-.2-.1-.4-.1-.5.1l-.6.8c-.1.2-.3.2-.5.1-.3-.1-1.1-.4-2-1.3-.8-.7-1.3-1.5-1.4-1.7-.1-.2 0-.4.1-.5l.4-.5c.1-.2.1-.3 0-.5l-.6-1.5c-.2-.4-.4-.4-.5-.4h-.1Z"
      fill="currentColor"
      stroke="none"
    />
  ),
  github: <path d="M9 19c-4.5 1.4-4.5-2.5-6.2-3m12.4 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.8-1.4 5.8-6.2 0-1.4-.5-2.5-1.3-3.4.2-1-.1-2.1-.3-3.1 0 0-1-.3-3.5 1.3a12 12 0 0 0-6.4 0C6.6 2.5 5.5 2.8 5.5 2.8c-.2 1-.5 2.1-.2 3.1A4.9 4.9 0 0 0 4 9.3c0 4.8 3 5.9 5.8 6.2-.5.5-.7 1.2-.6 2V21" />,
  linkedin: <path d="M7 9v10M7 5.5v.1M11 19v-5.5a4 4 0 0 1 8 0V19M11 9v10" />,
};

function ContactIcon({ type }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {iconPaths[type]}
    </svg>
  );
}

export function Contact({ sendContact = submitContact }) {
  const { language, content } = useLanguage();
  const contact = content.contact;
  const [values, setValues] = useState(initialValues);
  const [errorFields, setErrorFields] = useState([]);
  const [submission, setSubmission] = useState('idle');
  const currentValidation = validateContact(values, language);
  const errors = Object.fromEntries(
    errorFields
      .filter((field) => currentValidation[field])
      .map((field) => [field, currentValidation[field]]),
  );

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrorFields((current) => current.filter((field) => field !== name));
    if (submission !== 'sending') {
      setSubmission('idle');
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const nextErrors = validateContact(values, language);
    setErrorFields(Object.keys(nextErrors));
    setSubmission('idle');

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setSubmission('sending');

    try {
      await sendContact(values);
      setValues(initialValues);
      setErrorFields([]);
      setSubmission('success');
    } catch {
      setSubmission('error');
    }
  }

  return (
    <section id="contato" className="section-block section-muted">
      <div className="container">
        <SectionTitle subtitle={contact.subtitle}>
          {contact.title}
        </SectionTitle>

        <div className="contact-grid">
          <div className="contact-copy">
            <p>
              {contact.intro}
            </p>

            <ul className="contact-methods" aria-label={contact.methodsLabel}>
              {contactMethods.map((method) => (
                <li key={method.type}>
                  <a
                    href={method.href}
                    target={method.external ? '_blank' : undefined}
                    rel={method.external ? 'noopener noreferrer' : undefined}
                  >
                    <span className="contact-icon"><ContactIcon type={method.type} /></span>
                    <span>{method.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="name">{contact.nameLabel}</label>
              <input
                id="name"
                name="name"
                value={values.name}
                onChange={handleChange}
                placeholder={contact.namePlaceholder}
                autoComplete="name"
                maxLength="100"
                required
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'name-error' : undefined}
              />
              {errors.name ? <span className="field-error" id="name-error">{errors.name}</span> : null}
            </div>

            <div className="form-field">
              <label htmlFor="email">{contact.emailLabel}</label>
              <input
                id="email"
                name="email"
                type="email"
                value={values.email}
                onChange={handleChange}
                placeholder={contact.emailPlaceholder}
                autoComplete="email"
                maxLength="254"
                required
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'email-error' : undefined}
              />
              {errors.email ? <span className="field-error" id="email-error">{errors.email}</span> : null}
            </div>

            <div className="form-field">
              <label htmlFor="message">{contact.messageLabel}</label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={values.message}
                onChange={handleChange}
                placeholder={contact.messagePlaceholder}
                maxLength="5000"
                required
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'message-error' : undefined}
              />
              {errors.message ? <span className="field-error" id="message-error">{errors.message}</span> : null}
            </div>

            <div className="honeypot-field" aria-hidden="true">
              <label htmlFor="website">{contact.websiteLabel}</label>
              <input
                id="website"
                name="website"
                value={values.website}
                onChange={handleChange}
                tabIndex="-1"
                autoComplete="off"
              />
            </div>

            <button
              className="button button-primary"
              type="submit"
              disabled={submission === 'sending'}
            >
              {submission === 'sending' ? contact.sending : contact.send}
            </button>
            <small>{contact.deliveryNote}</small>
            {submission === 'success' ? (
              <p className="form-feedback form-feedback-success" role="status">
                {contact.success}
              </p>
            ) : null}
            {submission === 'error' ? (
              <p className="form-feedback form-feedback-error" role="alert">
                {contact.error}
              </p>
            ) : null}
          </form>
        </div>
      </div>
    </section>
  );
}
