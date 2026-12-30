import { useState } from 'react';
import { Phone, User } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { TEAM_DATA, TeamMember, VOLUNTEER_GROUPS } from '../data/siteData';

const ROLE_GROUPS: Array<{
  title: string;
  groups: Array<TeamMember['roleGroup']>;
  subtitle: string;
}> = [
  {
    title: 'Programme Coordinator & Programme Officer',
    groups: ['Programme Coordinator', 'Programme Officer'],
    subtitle: 'University and unit-level NSS leadership at MSU Baroda.',
  },
  {
    title: 'Student Coordinators',
    groups: ['Student Coordinators'],
    subtitle: 'Student leadership managing drives, logistics, and unit activities.',
  },
  {
    title: 'Core Team',
    groups: ['Core Team'],
    subtitle: 'Department heads leading volunteering, design, media, finance, and coordination.',
  },
];

function isSafeUrl(url: string | null): url is string {
  if (!url) return false;
  if (url.startsWith('/') && !url.startsWith('//')) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function TeamCard({ member }: { member: TeamMember }) {
  const [photoError, setPhotoError] = useState(false);
  const telHref = member.phone ? `tel:+91${member.phone.replace(/\s+/g, '')}` : undefined;
  const safePhotoUrl = isSafeUrl(member.photoUrl) ? member.photoUrl : null;

  return (
    <article className="glass-card rounded-3xl p-6 flex flex-col items-start space-y-4 transition-all duration-200 hover:-translate-y-1">
      <div className="flex items-center gap-4 w-full">
        {/* Replaceable Portrait Placeholder */}
        <div className="relative h-20 w-20 rounded-2xl overflow-hidden bg-gradient-to-br from-[#EAF4FF] to-[#cfe5ff] border border-[#1769D2]/20 flex flex-col items-center justify-center shrink-0">
          {safePhotoUrl && !photoError ? (
            <img
              src={safePhotoUrl}
              alt={member.name}
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
              onError={() => setPhotoError(true)}
              className={`h-full w-full object-cover bg-white ${
                member.photoPosition === 'center' ? 'object-center' : 'object-top'
              }`}
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-[#1769D2] text-center p-1">
              <User className="h-6 w-6 opacity-80" />
              <span className="text-[10px] font-semibold mt-0.5">
                {member.initials} · Photo
              </span>
            </div>
          )}
        </div>

        <div className="min-w-0 space-y-1">
          <h3 className="font-display text-lg font-bold text-[#0B1F46] leading-snug">
            {member.name}
          </h3>
          <p className="text-sm font-semibold text-[#1769D2]">
            {member.designation}
          </p>
        </div>
      </div>

      <p className="text-xs font-medium text-[#0B1F46]/70">
        {member.departmentPlaceholder}
      </p>

      {member.bio && (
        <p className="text-sm text-[#0B1F46]/80 leading-relaxed pt-2 border-t border-[#1769D2]/10 w-full">
          {member.bio}
        </p>
      )}

      {member.phone && telHref && (
        <a
          href={telHref}
          className="inline-flex items-center gap-2 rounded-xl border border-[#1769D2]/20 bg-[#EAF4FF]/70 px-3.5 py-2 text-xs font-semibold text-[#0B1F46] font-mono-num transition-colors hover:bg-[#1769D2] hover:text-white"
        >
          <Phone className="h-3.5 w-3.5 shrink-0" />
          <span>+91 {member.phone}</span>
        </a>
      )}
    </article>
  );
}

export function TeamPage() {
  return (
    <div className="space-y-16 pb-20">
      <PageHeader
        kicker="Our Team · NSS Techo MSU Baroda"
        title="Leadership, Core Team & Volunteers"
        description="Meet our Programme Coordinator, NSS Programme Officer, student coordinators, core team heads, and student volunteers at The Maharaja Sayajirao University of Baroda."
      />

      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-14">
        {ROLE_GROUPS.map(({ title, groups, subtitle }) => {
          const members = TEAM_DATA.filter((m) => groups.includes(m.roleGroup));
          const gridClass =
            members.length === 1
              ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'
              : members.length === 2
                ? 'grid grid-cols-1 md:grid-cols-2 gap-6'
                : members.length <= 6
                  ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                  : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6';

          return (
            <section key={title} className="space-y-6">
              <div className="space-y-1.5 pb-3 border-b border-[#1769D2]/12">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F46]">
                  {title}
                </h2>
                <p className="text-sm text-[#0B1F46]/70">{subtitle}</p>
              </div>

              <div className={gridClass}>
                {members.map((member) => (
                  <TeamCard key={member.id} member={member} />
                ))}
              </div>
            </section>
          );
        })}

        {/* Volunteers Column-Wise List Section */}
        <section className="space-y-6">
          <div className="space-y-1.5 pb-3 border-b border-[#1769D2]/12">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F46]">
              Volunteers
            </h2>
            <p className="text-sm text-[#0B1F46]/70">
              Dedicated student volunteers driving NSS Techo initiatives on campus and in the community.
            </p>
          </div>

          <div className="glass-card rounded-3xl p-6 sm:p-8 space-y-8">
            {VOLUNTEER_GROUPS.map((group, groupIndex) => (
              <div
                key={group.title}
                className={
                  groupIndex > 0
                    ? 'space-y-4 pt-6 border-t border-[#1769D2]/12'
                    : 'space-y-4'
                }
              >
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#1769D2] tracking-wide">
                  {group.title}
                </h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {group.members.map((name, index) => (
                    <li
                      key={`${group.title}-${name}-${index}`}
                      className="flex items-center rounded-2xl border border-[#1769D2]/15 bg-white/80 px-4 py-3 transition-colors hover:border-[#1769D2]/35 hover:bg-[#EAF4FF]/70"
                    >
                      <span className="font-display text-[14.5px] font-semibold text-[#0B1F46] leading-snug">
                        {name}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
