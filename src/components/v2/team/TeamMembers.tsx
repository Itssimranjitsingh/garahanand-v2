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
        className="flex aspect-4/5 w-full items-center justify-center rounded-sm bg-slate font-display text-3xl text-gold-light"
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
      className="aspect-4/5 w-full rounded-sm object-cover object-top"
    />
  );
}

export function TeamMembers() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  return (
    <>
      <ul className="grid gap-x-12 gap-y-10 md:grid-cols-2 md:gap-y-14">
        {TEAM_MEMBERS.map((member) => (
          <li key={member.name}>
            <button
              type="button"
              onClick={() => {
                setSelectedMember(member);
              }}
              className="group grid w-full cursor-pointer grid-cols-[6.5rem_1fr] items-center gap-5 text-left sm:grid-cols-[9rem_1fr] sm:gap-7"
            >
              <MemberPortrait member={member} />
              <span>
                <span className="block font-display text-2xl leading-display font-medium decoration-rust/60 decoration-1 underline-offset-4 group-hover:underline md:text-3xl">
                  {member.name}
                </span>
                <span className="mt-1 block text-lg text-slate">
                  {member.role}
                </span>
                <span className="mt-2 block text-lg leading-relaxed text-charcoal/80">
                  {member.summary}
                </span>
              </span>
            </button>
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
              <p className="mt-2 text-lg text-slate">{selectedMember.role}</p>
              <div className="mt-6 max-w-xl space-y-5 text-lg text-charcoal/90">
                {selectedMember.bio.map((paragraph) => (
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
