'use client';

import Image from 'next/image';
import { useState } from 'react';
import { TEAM_MEMBERS } from '@/components/team/teamMemberData';
import type { TeamMember } from '@/components/team/teamMemberData';
import { Dialog } from '@/components/v2/Dialog';

const MEMBER_TITLE_ID = 'team-member-dialog-title';

function getInitials(name: string) {
  return name
    .split(' ')
    .map((part) => part.charAt(0))
    .join('');
}

function MemberPortrait(props: { member: TeamMember }) {
  if (props.member.image === undefined) {
    return (
      <span
        aria-hidden
        className="plate flex aspect-4/5 w-full items-center justify-center rounded-sm bg-lapis font-display text-3xl text-gold-light"
      >
        {getInitials(props.member.name)}
      </span>
    );
  }

  return (
    <Image
      src={props.member.image}
      alt=""
      width={480}
      height={600}
      sizes="200px"
      className="plate aspect-4/5 w-full rounded-sm object-cover object-top"
    />
  );
}

function MemberSubtitle(props: { member: TeamMember }) {
  return [props.member.role, props.member.zone].filter(Boolean).join(' · ');
}

function MemberPhone(props: { phone: string }) {
  return (
    <a
      href={`tel:${props.phone.replaceAll(' ', '')}`}
      className="relative inline-block text-lg text-rust underline decoration-rust/40 underline-offset-4 transition-colors duration-300 hover:decoration-rust"
    >
      {props.phone}
    </a>
  );
}

function MemberCard(props: { member: TeamMember; onOpen: () => void }) {
  return (
    <article className="group relative grid grid-cols-[6.5rem_1fr] items-center gap-5 sm:grid-cols-[9rem_1fr] sm:gap-7">
      <MemberPortrait member={props.member} />
      <div>
        <h2 className="font-display text-2xl leading-display font-medium md:text-3xl">
          {props.member.bio ? (
            <button
              type="button"
              onClick={props.onOpen}
              className="cursor-pointer text-left decoration-rust/60 decoration-1 underline-offset-4 group-hover:underline after:absolute after:inset-0"
            >
              {props.member.name}
            </button>
          ) : (
            props.member.name
          )}
        </h2>
        <p className="mt-1 text-lg text-lapis">
          <MemberSubtitle member={props.member} />
        </p>
        {props.member.summary ? (
          <p className="mt-2 text-lg leading-relaxed text-charcoal/80">
            {props.member.summary}
          </p>
        ) : null}
        {props.member.phone ? (
          <p className="mt-2">
            <MemberPhone phone={props.member.phone} />
          </p>
        ) : null}
      </div>
    </article>
  );
}

export function TeamMembers() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  return (
    <>
      <ul className="grid gap-x-12 gap-y-10 md:grid-cols-2 md:gap-y-14">
        {TEAM_MEMBERS.map((member) => (
          <li key={member.name}>
            <MemberCard
              member={member}
              onOpen={() => {
                setSelectedMember(member);
              }}
            />
          </li>
        ))}
      </ul>

      {selectedMember ? (
        <Dialog
          labelledBy={MEMBER_TITLE_ID}
          closeLabel="Close"
          onClose={() => {
            setSelectedMember(null);
          }}
        >
          <div className="grid items-start gap-8 md:grid-cols-[16rem_1fr] md:gap-12">
            <div className="w-40 md:w-full">
              <MemberPortrait member={selectedMember} />
            </div>
            <div>
              <h2
                id={MEMBER_TITLE_ID}
                className="font-display text-4xl leading-display"
              >
                {selectedMember.name}
              </h2>
              <p className="mt-2 text-lg text-lapis">
                <MemberSubtitle member={selectedMember} />
              </p>
              {selectedMember.phone ? (
                <p className="mt-2">
                  <MemberPhone phone={selectedMember.phone} />
                </p>
              ) : null}
              <div className="mt-6 max-w-xl space-y-5 text-lg text-charcoal/90">
                {selectedMember.bio?.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </Dialog>
      ) : null}
    </>
  );
}
