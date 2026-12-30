const VOLUNTEER_WHATSAPP_URL = 'https://wa.me/19097609765';

/**
 * Builds the WhatsApp link that opens a chat with the enrolment details already typed in.
 *
 * @param options Message heading, labelled form fields in display order, and the submitted form data.
 * @returns WhatsApp URL with the message prefilled; blank fields are left out.
 */
export function getVolunteerWhatsAppUrl(options: {
  heading: string;
  fields: { name: string; label: string }[];
  data: FormData;
}) {
  const lines = options.fields.flatMap((field) => {
    const value = options.data
      .getAll(field.name)
      .filter((entry) => typeof entry === 'string')
      .map((entry) => entry.trim())
      .filter(Boolean)
      .join(', ');

    return value ? [`${field.label}: ${value}`] : [];
  });
  const message = [`*${options.heading}*`, '', ...lines].join('\n');

  return `${VOLUNTEER_WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}
