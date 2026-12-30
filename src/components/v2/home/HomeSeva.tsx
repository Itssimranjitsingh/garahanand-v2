'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { useState } from 'react';
import { buttonStyles } from '@/components/v2/home/buttonStyles';
import { HomeSection } from '@/components/v2/home/HomeSection';
import { Link } from '@/libs/I18nNavigation';

const PRESETS = ['501', '1101', '2101'];
const WHATSAPP_RECEIPT_URL = 'https://wa.me/919115551699';
const MONTHLY_LABEL_ID = 'seva-monthly-label';

function AmountButton(props: {
  isActive: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={props.isActive}
      onClick={props.onClick}
      className={`min-h-12 cursor-pointer rounded-sm border text-lg font-medium transition-colors duration-300 ${
        props.isActive
          ? 'border-charcoal bg-charcoal text-paper'
          : 'border-charcoal/30 hover:bg-charcoal/5'
      }`}
    >
      {props.children}
    </button>
  );
}

function AmountPicker() {
  const t = useTranslations('HomeSeva');
  const [amount, setAmount] = useState('1101');
  const [custom, setCustom] = useState('');
  const [isMonthly, setIsMonthly] = useState(false);

  return (
    <div>
      <h3 className="font-display text-2xl">{t('choose_amount')}</h3>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {PRESETS.map((preset) => (
          <AmountButton
            key={preset}
            isActive={amount === preset}
            onClick={() => {
              setAmount(preset);
              setCustom('');
            }}
          >
            ₹{preset}
          </AmountButton>
        ))}
        <AmountButton
          isActive={amount === 'custom'}
          onClick={() => {
            setAmount('custom');
          }}
        >
          {t('other_amount')}
        </AmountButton>
      </div>

      {amount === 'custom' ? (
        <input
          type="number"
          min="1"
          inputMode="numeric"
          aria-label={t('amount_placeholder')}
          placeholder={t('amount_placeholder')}
          value={custom}
          onChange={(event) => {
            setCustom(event.target.value);
          }}
          className="mt-3 min-h-12 w-full rounded-sm border border-charcoal/40 px-4 text-lg placeholder:text-charcoal/70"
        />
      ) : null}

      <div className="mt-5 flex items-center gap-4">
        <button
          type="button"
          role="switch"
          aria-checked={isMonthly}
          aria-labelledby={MONTHLY_LABEL_ID}
          onClick={() => {
            setIsMonthly(!isMonthly);
          }}
          className={`h-7 w-12 shrink-0 cursor-pointer rounded-full p-1 transition-colors duration-300 ${
            isMonthly ? 'bg-slate' : 'bg-charcoal/45'
          }`}
        >
          <span
            className={`block size-5 rounded-full bg-white transition-transform duration-300 ${
              isMonthly ? 'translate-x-5' : ''
            }`}
          />
        </button>
        <span id={MONTHLY_LABEL_ID} className="text-lg leading-snug">
          {t('monthly_label')}
        </span>
      </div>
    </div>
  );
}

function BankDetails() {
  const t = useTranslations('HomeSeva');
  const details = [
    { label: t('account_name_label'), value: t('account_name_value') },
    { label: t('account_number_label'), value: t('account_number_value') },
    { label: t('ifsc_label'), value: t('ifsc_value') },
  ];

  return (
    <div className="grid items-center gap-8 border-t border-charcoal/15 pt-8 sm:grid-cols-[1fr_auto]">
      <div>
        <h3 className="font-display text-2xl">{t('bank_heading')}</h3>
        <dl className="mt-4 space-y-3">
          {details.map((detail) => (
            <div key={detail.label}>
              <dt className="text-base text-charcoal/75">{detail.label}</dt>
              <dd className="text-xl leading-snug wrap-anywhere tabular-nums">
                {detail.value}
              </dd>
            </div>
          ))}
        </dl>
        <a
          href={WHATSAPP_RECEIPT_URL}
          target="_blank"
          rel="noreferrer noopener"
          className="mt-5 inline-block text-lg text-rust underline decoration-rust/40 underline-offset-4 transition-colors duration-300 hover:decoration-rust"
        >
          {t('whatsapp_receipt')}
        </a>
      </div>
      <Image
        src="/assets/others/qr.jpeg"
        alt={t('qr_alt')}
        width={806}
        height={1600}
        sizes="224px"
        className="mx-auto aspect-3/4 w-56 rounded-sm object-cover object-[50%_30%]"
      />
    </div>
  );
}

function SevaThanks(props: { onReturn: () => void }) {
  const t = useTranslations('HomeSeva');

  return (
    <HomeSection id="seva" tone="light">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-display text-4xl leading-display tracking-display md:text-5xl">
          {t('success_title')}
        </h2>
        <p className="mt-6 text-xl text-charcoal/80">{t('success_message')}</p>
        <figure className="mt-10">
          <blockquote className="font-display text-2xl leading-relaxed italic">
            “{t('success_quote')}”
          </blockquote>
          <figcaption className="mt-2 text-lg text-rust">
            {t('success_quote_source')}
          </figcaption>
        </figure>
        <button
          type="button"
          onClick={props.onReturn}
          className={`mt-10 ${buttonStyles.outlineLight}`}
        >
          {t('return')}
        </button>
      </div>
    </HomeSection>
  );
}

export function HomeSeva() {
  const t = useTranslations('HomeSeva');
  const supports = [t('supports.0'), t('supports.1'), t('supports.2')];
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (isSubmitted) {
    return (
      <SevaThanks
        onReturn={() => {
          setIsSubmitted(false);
        }}
      />
    );
  }

  return (
    <HomeSection id="seva" tone="light">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-20">
        <div>
          <p className="mb-2 font-display text-lg text-rust italic">
            {t('eyebrow')}
          </p>
          <h2 className="font-display text-4xl leading-display tracking-display text-balance md:text-5xl">
            {t('title')}
          </h2>
          <p className="mt-6 text-lg text-charcoal/80">{t('description')}</p>

          <h3 className="mt-10 font-display text-2xl">
            {t('supports_heading')}
          </h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-lg text-charcoal/80 marker:text-rust">
            {supports.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h3 className="mt-10 font-display text-2xl">
            {t('volunteer_heading')}
          </h3>
          <p className="mt-3 text-lg text-charcoal/80">
            {t('volunteer_description')}
          </p>
          <Link
            href="/v2/volunteer"
            className={`mt-5 ${buttonStyles.outlineLight}`}
          >
            {t('volunteer_link')}
          </Link>
        </div>

        <div className="space-y-8 rounded-sm bg-white px-5 py-8 sm:p-10">
          <AmountPicker />
          <BankDetails />
          <div>
            <button
              type="button"
              onClick={() => {
                setIsSubmitted(true);
              }}
              className={`w-full ${buttonStyles.primary}`}
            >
              {t('submit')}
            </button>
            <p className="mt-3 text-center text-base text-charcoal/75">
              {t('payment_note')}
            </p>
          </div>
        </div>
      </div>
    </HomeSection>
  );
}
