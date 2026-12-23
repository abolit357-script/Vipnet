import { useState } from 'react'
import { ActionButton } from './Buttons'
import { PlaceholderText } from './PlaceholderText'
import styles from './ContactForm.module.css'

export function ContactForm({ submitLabel = 'Envoyer le message', idPrefix = 'contact' }) {
  const [form, setForm] = useState({
    nom: '',
    email: '',
    objet: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const onChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    if (submitted) setSubmitted(false)
  }

  const onSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <form className={styles.form} onSubmit={onSubmit}>
      <div className={styles.row}>
        <div className={styles.field}>
          <label className={styles.label} htmlFor={`${idPrefix}-nom`}>
            Nom
          </label>
          <input
            id={`${idPrefix}-nom`}
            name="nom"
            type="text"
            required
            className={styles.input}
            value={form.nom}
            onChange={onChange}
            autoComplete="name"
          />
        </div>

        <div className={styles.field}>
          <label className={styles.label} htmlFor={`${idPrefix}-email`}>
            E-mail
          </label>
          <input
            id={`${idPrefix}-email`}
            name="email"
            type="email"
            required
            className={styles.input}
            value={form.email}
            onChange={onChange}
            autoComplete="email"
          />
        </div>
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor={`${idPrefix}-objet`}>
          Objet
        </label>
        <input
          id={`${idPrefix}-objet`}
          name="objet"
          type="text"
          required
          className={styles.input}
          value={form.objet}
          onChange={onChange}
        />
      </div>

      <div className={styles.field}>
        <label className={styles.label} htmlFor={`${idPrefix}-message`}>
          Message
        </label>
        <textarea
          id={`${idPrefix}-message`}
          name="message"
          required
          className={styles.textarea}
          value={form.message}
          onChange={onChange}
        />
      </div>

      <div className={styles.footerRow}>
        <ActionButton type="submit" variant="primary" arrow>
          {submitLabel}
        </ActionButton>
        <span className={styles.notice}>
          Service d&apos;envoi : <PlaceholderText text="[À COMPLÉTER]" />
        </span>
      </div>

      {submitted && (
        <div className={styles.status} role="status">
          Votre message a bien été préparé ({form.objet || 'sans objet'}). Le
          connecteur d&apos;envoi serveur est marqué{' '}
          <PlaceholderText text="[À COMPLÉTER]" />.
        </div>
      )}
    </form>
  )
}
