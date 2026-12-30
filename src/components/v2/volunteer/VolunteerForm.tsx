import { useTranslations } from 'next-intl';
import { CheckboxGroup, TextAreaField } from '@/components/v2/form/FormFields';
import { WhatsAppForm } from '@/components/v2/form/WhatsAppForm';

export function VolunteerForm() {
  const t = useTranslations('VolunteerPage');

  return (
    <WhatsAppForm
      heading={t('whatsapp_heading')}
      sentNote={t('sent_note')}
      fields={[
        { name: 'interests', label: t('interests_label') },
        { name: 'availability', label: t('availability_label') },
        { name: 'message', label: t('message_label') },
      ]}
    >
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
    </WhatsAppForm>
  );
}
