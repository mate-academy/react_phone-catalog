import { useState, FormEvent } from 'react';
import styles from './ContactsPage.module.scss';

export const ContactsPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSent(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const sanitized = e.target.value.replace(
      /[^a-zA-Zа-яА-ЯёЁіІїЇєЄґҐ\s'-]/g,
      '',
    );

    setName(sanitized);
  };

  return (
    <section className={styles.contactspage}>
      <div className={styles.contactspage__header}>
        <h1 className={styles.contactspage__title}>Contacts</h1>
        <p className={styles.contactspage__subtitle}>
          Nice Gadgets store support, partnership, and project inquiries.
        </p>
      </div>

      <div className={styles.contactspage__info}>
        <div className={styles.contactspage__card}>
          <span className={styles.contactspage__label}>Email</span>
          <a
            href="mailto:support@nicegadgets.example"
            className={styles.contactspage__link}
          >
            support@nicegadgets.example
          </a>
        </div>

        <div className={styles.contactspage__card}>
          <span className={styles.contactspage__label}>GitHub</span>
          <a
            href="https://github.com/stasparubets/react_phone-catalog"
            target="_blank"
            rel="noreferrer"
            className={styles.contactspage__link}
          >
            stasparubets/react_phone-catalog
          </a>
        </div>

        <div className={styles.contactspage__card}>
          <span className={styles.contactspage__label}>Working hours</span>
          <p className={styles.contactspage__text}>Mon–Fri, 09:00–18:00 EET</p>
        </div>

        <div className={styles.contactspage__card}>
          <span className={styles.contactspage__label}>Location</span>
          <p className={styles.contactspage__text}>Kyiv, Ukraine</p>
        </div>
      </div>

      <div className={styles.contactspage__formWrapper}>
        <h2 className={styles.contactspage__formTitle}>Send us a message</h2>

        {isSent ? (
          <div className={styles.contactspage__success}>
            <p>Thanks for reaching out! We&apos;ll get back to you soon.</p>
            <button
              type="button"
              className={styles.contactspage__button}
              onClick={() => setIsSent(false)}
            >
              Send another message
            </button>
          </div>
        ) : (
          <form className={styles.contactspage__form} onSubmit={handleSubmit}>
            <label className={styles.contactspage__field}>
              <span>Your name</span>
              <input
                type="text"
                required
                placeholder="John Doe"
                value={name}
                onChange={handleNameChange}
                pattern="[a-zA-Zа-яА-ЯёЁіІїЇєЄґҐ\s'\-]+"
                title="Only letters are allowed"
              />
            </label>

            <label className={styles.contactspage__field}>
              <span>Email</span>
              <input
                type="email"
                required
                placeholder="john@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
            </label>

            <label className={styles.contactspage__field}>
              <span>Message</span>
              <textarea
                rows={4}
                required
                placeholder="How can we help you?"
                value={message}
                onChange={e => setMessage(e.target.value)}
              />
            </label>

            <button type="submit" className={styles.contactspage__button}>
              Send message
            </button>
          </form>
        )}
      </div>
    </section>
  );
};
