'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { SelectField, TextField } from '@/components/v2/form/FormFields';
import { getWhatsAppFormUrl } from '@/components/v2/form/whatsAppMessage';
import { buttonStyles } from '@/components/v2/home/buttonStyles';

/** International number: `+`, country code, then 7 to 15 digits in total with optional spaces, hyphens or brackets. */
const PHONE_PATTERN = String.raw`\+[1-9](?:[\-\(\) ]*[0-9]){6,14}`;

function ContactFields() {
  const t = useTranslations('WhatsAppForm');

  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <TextField
        name="name"
        label={t('name_label')}
        autoComplete="name"
        required
      />
      <SelectField
        name="age"
        label={t('age_label')}
        placeholder={t('age_placeholder')}
        options={[
          t('age_options.0'),
          t('age_options.1'),
          t('age_options.2'),
          t('age_options.3'),
        ]}
        required
      />
      <TextField
        name="phone"
        type="tel"
        label={t('phone_label')}
        hint={t('phone_hint')}
        autoComplete="tel"
        pattern={PHONE_PATTERN}
        required
      />
      <TextField
        name="email"
        type="email"
        label={t('email_label')}
        autoComplete="email"
      />
      <TextField
        name="city"
        label={t('city_label')}
        autoComplete="address-level2"
        required
      />
      <TextField
        name="country"
        label={t('country_label')}
        autoComplete="country-name"
        required
      />
    </div>
  );
}

/**
 * Form that asks for contact details and opens WhatsApp with the answers already typed in.
 *
 * @param props Message heading, note shown once WhatsApp opens, and the page's own fields as `children`. `fields` names and labels those fields in message order.
 * @returns The form.
 */
export function WhatsAppForm(props: {
  heading: string;
  sentNote: string;
  fields: { name: string; label: string }[];
  children: React.ReactNode;
}) {
  const t = useTranslations('WhatsAppForm');
  const [whatsAppUrl, setWhatsAppUrl] = useState('');
  const fields = [
    { name: 'name', label: t('name_label') },
    { name: 'phone', label: t('phone_label') },
    { name: 'email', label: t('email_label') },
    { name: 'city', label: t('city_label') },
    { name: 'country', label: t('country_label') },
    { name: 'age', label: t('age_label') },
    ...props.fields,
  ];

  return (
    <form
      onChange={() => {
        setWhatsAppUrl('');
      }}
      onSubmit={(event) => {
        event.preventDefault();
        const url = getWhatsAppFormUrl({
          heading: props.heading,
          fields,
          data: new FormData(event.currentTarget),
        });
        setWhatsAppUrl(url);
        window.open(url, '_blank', 'noopener,noreferrer');
      }}
      className="space-y-8 rounded-sm bg-vellum px-5 py-8 sm:p-10"
    >
      <p className="text-base text-charcoal/75">{t('required_note')}</p>
      <ContactFields />
      {props.children}
      <div>
        <button type="submit" className={`w-full ${buttonStyles.primary}`}>
          {t('submit')}
        </button>
        <div
          aria-live="polite"
          className="mt-3 text-center text-base text-charcoal/75"
        >
          {whatsAppUrl ? (
            <>
              <p>{props.sentNote}</p>
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-2 inline-block text-lg text-rust underline decoration-rust/40 underline-offset-4 transition-colors duration-300 hover:decoration-rust"
              >
                {t('open_whatsapp')}
              </a>
            </>
          ) : (
            <p>{t('submit_note')}</p>
          )}
        </div>
      </div>
    </form>
  );
}
