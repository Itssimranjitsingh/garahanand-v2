import { useTranslations } from 'next-intl';
import { CheckboxGroup, TextAreaField } from '@/components/v2/form/FormFields';
import { WhatsAppForm } from '@/components/v2/form/WhatsAppForm';

export function LearnForm() {
  const t = useTranslations('LearnPage');

  return (
    <WhatsAppForm
      heading={t('whatsapp_heading')}
      sentNote={t('sent_note')}
      fields={[
        { name: 'topics', label: t('topics_label') },
        { name: 'ways', label: t('ways_label') },
        { name: 'message', label: t('message_label') },
      ]}
    >
      <CheckboxGroup
        name="topics"
        label={t('topics_label')}
        options={[
          t('topics.0.title'),
          t('topics.1.title'),
          t('topics.2.title'),
        ]}
      />
      <CheckboxGroup
        name="ways"
        label={t('ways_label')}
        options={[t('ways.0.title'), t('ways.1.title'), t('ways.2.title')]}
      />
      <TextAreaField
        name="message"
        label={t('message_label')}
        hint={t('message_hint')}
      />
    </WhatsAppForm>
  );
}
