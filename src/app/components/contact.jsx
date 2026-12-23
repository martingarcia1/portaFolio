import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { useTranslation } from 'react-i18next';
import { profile } from '../../data/profile';

const fieldClass = 'w-full rounded-lg border border-[#5d6f8d] bg-night px-3.5 py-3 text-ink focus:border-sky focus:outline-2 focus:outline-offset-0 focus:outline-sky';

const Contact = () => {
    const { t } = useTranslation();
    const formRef = useRef(null);
    const [status, setStatus] = useState('idle'); // 'idle' | 'sending' | 'success' | 'error'

    const handleSubmit = async (event) => {
        event.preventDefault();
        setStatus('sending');

        try {
            await emailjs.sendForm(
                import.meta.env.VITE_EMAILJS_SERVICE_ID,
                import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
                formRef.current,
                { publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY },
            );
            formRef.current.reset();
            setStatus('success');
        } catch (error) {
            console.error('EmailJS:', error);
            setStatus('error');
        }
    };

    return (
        <section id="contact" className="py-15 lg:py-21">
            <div className="wrap grid items-start gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
                <div>
                    <h2 className="text-3xl leading-tight font-bold tracking-tight sm:text-4xl">{t('contact.title')}</h2>
                    <p className="mt-3 max-w-[44ch] text-lg text-soft">{t('contact.description')}</p>
                    <dl className="mt-8 grid gap-5">
                        <div>
                            <dt className="font-semibold">{t('contact.email')}</dt>
                            <dd className="text-soft"><a href={`mailto:${profile.email}`} className="text-link wrap-anywhere">{profile.email}</a></dd>
                        </div>
                        <div>
                            <dt className="font-semibold">{t('contact.phone')}</dt>
                            <dd className="text-soft"><a href={profile.phoneLink} className="text-link">{profile.phone}</a></dd>
                        </div>
                        <div>
                            <dt className="font-semibold">{t('contact.location')}</dt>
                            <dd className="text-soft">{t('contact.locationValue')}</dd>
                        </div>
                    </dl>
                </div>

                <form ref={formRef} onSubmit={handleSubmit} className="grid gap-5 rounded-2xl border border-line bg-panel p-6 sm:p-8">
                    <label className="grid gap-2 font-semibold">
                        {t('contact.name')}
                        <input type="text" name="user_name" autoComplete="name" required className={`${fieldClass} font-normal`} />
                    </label>
                    <label className="grid gap-2 font-semibold">
                        {t('contact.email')}
                        <input type="email" name="user_email" autoComplete="email" required className={`${fieldClass} font-normal`} />
                    </label>
                    <label className="grid gap-2 font-semibold">
                        {t('contact.message')}
                        <textarea name="message" rows="5" required className={`${fieldClass} resize-y font-normal`} />
                    </label>
                    <button type="submit" disabled={status === 'sending'} className="btn btn-primary">
                        {t(status === 'sending' ? 'contact.sending' : 'contact.send')}
                    </button>
                    <div role="status" className="empty:hidden">
                        {status === 'success' && <p className="text-green-300">{t('contact.success')}</p>}
                        {status === 'error' && <p className="text-red-300">{t('contact.error', { email: profile.email })}</p>}
                    </div>
                </form>
            </div>
        </section>
    );
};

export default Contact;
