'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { buttonStyles } from '@/components/v2/home/buttonStyles';
import {
  CheckboxGroup,
  SelectField,
  TextAreaField,
  TextField,
} from '@/components/v2/volunteer/VolunteerFields';
import { getVolunteerWhatsAppUrl } from '@/components/v2/volunteer/volunteerMessage';

/** International number: `+`, country code, then 7 to 15 digits in total with optional spaces, hyphens or brackets. */
const PHONE_PATTERN = String.raw`\+[1-9](?:[\-\(\) ]*[0-9]){6,14}`;

export function VolunteerForm() {
  const t = useTranslations('VolunteerPage');
  const [whatsAppUrl, setWhatsAppUrl] = useState('');
  const fields = [
    { name: 'name', label: t('name_label') },
    { name: 'phone', label: t('phone_label') },
    { name: 'email', label: t('email_label') },
    { name: 'city', label: t('city_label') },
    { name: 'country', label: t('country_label') },
    { name: 'age', label: t('age_label') },
    { name: 'interests', label: t('interests_label') },
    { name: 'availability', label: t('availability_label') },
    { name: 'message', label: t('message_label') },
  ];

  return (
    <form
      onChange={() => {
        setWhatsAppUrl('');
      }}
      onSubmit={(event) => {
        event.preventDefault();
        const url = getVolunteerWhatsAppUrl({
          heading: t('whatsapp_heading'),
          fields,
          data: new FormData(event.currentTarget),
        });
        setWhatsAppUrl(url);
        window.open(url, '_blank', 'noopener,noreferrer');
      }}
      className="space-y-8 rounded-sm bg-cream px-5 py-8 sm:p-10"
    >
      <p className="text-base text-pine/75">{t('required_note')}</p>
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
      <CheckboxGroup
        name="interests"
        label={t('interests_label')}
        options={[
          t('interests_options.0'),
          t('interests_options.1'),
          t('interests_options.2'),
          t('interests_options.3'),
          t('interests_options.4'),
        ]}
      />
      <CheckboxGroup
        name="availability"
        label={t('availability_label')}
        options={[
          t('availability_options.0'),
          t('availability_options.1'),
          t('availability_options.2'),
          t('availability_options.3'),
        ]}
      />
      <TextAreaField
        name="message"
        label={t('message_label')}
        hint={t('message_hint')}
      />
      <div>
        <button type="submit" className={`w-full ${buttonStyles.solidLight}`}>
          {t('submit')}
        </button>
        <div
          aria-live="polite"
          className="mt-3 text-center text-base text-pine/75"
        >
          {whatsAppUrl ? (
            <>
              <p>{t('sent_note')}</p>
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="mt-2 inline-block text-lg text-bronze underline decoration-bronze/40 underline-offset-4 transition-colors duration-300 hover:decoration-bronze"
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
