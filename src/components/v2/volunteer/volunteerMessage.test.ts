import { describe, expect, it } from 'vitest';
import { getVolunteerWhatsAppUrl } from './volunteerMessage';

const fields = [
  { name: 'name', label: 'Full name' },
  { name: 'email', label: 'Email' },
  { name: 'interests', label: 'Seva' },
];

const readUrl = (data: FormData) =>
  new URL(
    getVolunteerWhatsAppUrl({ heading: 'Volunteer enrolment', fields, data })
  );

describe('getVolunteerWhatsAppUrl', () => {
  it('addresses the volunteer WhatsApp number', () => {
    const url = readUrl(new FormData());

    expect(`${url.origin}${url.pathname}`).toBe('https://wa.me/19097609765');
  });

  it('lists each answer under its label', () => {
    const data = new FormData();
    data.append('name', 'ਹਰਲੀਨ & Co');
    data.append('email', 'harleen@example.com');
    data.append('interests', 'Camps');
    data.append('interests', 'Online teaching');

    expect(readUrl(data).searchParams.get('text')).toBe(
      '*Volunteer enrolment*\n\nFull name: ਹਰਲੀਨ & Co\nEmail: harleen@example.com\nSeva: Camps, Online teaching'
    );
  });

  it('omits blank answers', () => {
    const data = new FormData();
    data.append('name', ' Harleen ');
    data.append('email', '  ');

    expect(readUrl(data).searchParams.get('text')).toBe(
      '*Volunteer enrolment*\n\nFull name: Harleen'
    );
  });
});
