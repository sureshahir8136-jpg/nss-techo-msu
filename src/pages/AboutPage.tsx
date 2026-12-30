import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Leaf,
  HeartHandshake,
  Megaphone,
  Users,
  ArrowRight,
  Quote,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { MsuBarodaLogoSlot, NssTechoLogoSlot } from '../components/BrandLogos';
import { RevealOnScroll } from '../components/RevealOnScroll';

const TIMELINE_MILESTONES = [
  {
    year: '1890',
    description:
      'Maharaja Sayajirao Gaekwad establishes Kala Bhavan Technical Institute, the historical foundation of our institution.',
    tone: 'alt' as const,
  },
  {
    year: '1949',
    description:
      'The Maharaja Sayajirao University of Baroda is established.',
    tone: 'light' as const,
  },
  {
    year: '1969',
    description:
      'The National Service Scheme (NSS) is launched across India.',
    tone: 'alt' as const,
  },
  {
    year: '24 September',
    description:
      'NSS Day is observed every year to celebrate the spirit of volunteering and community service.',
    tone: 'light' as const,
  },
];

const INITIATIVES = [
  {
    title: 'Self Defence Awareness Camp',
    description:
      'Focused on personal safety awareness, situational readiness, and building confidence among students.',
    icon: ShieldCheck,
    accent: 'from-[#1769D2]/15 to-[#42C6D9]/20 text-[#1769D2]',
    span: 'lg:col-span-2',
  },
  {
    title: 'Environmental Awareness',
    description:
      'Encouraging eco-conscious habits, campus greening efforts, and responsible stewardship of nature.',
    icon: Leaf,
    accent: 'from-[#0B1F46]/10 to-[#42C6D9]/25 text-[#0f5eb8]',
    span: 'lg:col-span-2',
  },
  {
    title: 'Community Development',
    description:
      'Supporting inclusive grassroots engagement and collaborative welfare initiatives alongside local residents.',
    icon: HeartHandshake,
    accent: 'from-[#1769D2]/15 to-[#EAF4FF] text-[#1769D2]',
    span: 'lg:col-span-2',
  },
  {
    title: 'Social Awareness Campaigns',
    description:
      'Promoting civic values, health consciousness, and informed participation on meaningful social themes.',
    icon: Megaphone,
    accent: 'from-[#42C6D9]/20 to-[#1769D2]/12 text-[#0B1F46]',
    span: 'sm:col-span-1 lg:col-span-3',
  },
  {
    title: 'Student Volunteering',
    description:
      'Uniting engineering students through teamwork, empathy, and purposeful service beyond the classroom.',
    icon: Users,
    accent: 'from-[#1769D2]/15 to-[#42C6D9]/20 text-[#1769D2]',
    span: 'sm:col-span-2 lg:col-span-3',
  },
];

export function AboutPage() {
  return (
    <div className="relative overflow-hidden space-y-16 sm:space-y-20 pb-20">
      {/* Subtle decorative ambient orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[460px] -left-32 h-96 w-96 rounded-full bg-[#42C6D9]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[980px] -right-32 h-96 w-96 rounded-full bg-[#1769D2]/10 blur-3xl"
      />

      <PageHeader
        kicker="About Us · National Service Scheme"
        title="Serving Society Through Youth Leadership"
        description="Learn about the National Service Scheme, NSS TECHO at the Faculty of Technology & Engineering, The Maharaja Sayajirao University of Baroda, and the motto that guides us."
      />

      {/* 1. TWO-COLUMN LAYOUT: LEFT (About NSS & NSS TECHO) + RIGHT (Historical Timeline) */}
      <section className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* LEFT SIDE – ABOUT NSS & ABOUT NSS TECHO */}
          <RevealOnScroll className="lg:col-span-7 flex">
            <div className="relative glass-card rounded-3xl p-7 sm:p-10 lg:p-11 flex flex-col justify-between w-full overflow-hidden">
              {/* Soft corner glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#1769D2]/10 blur-3xl"
              />

              <div className="relative space-y-8">
                {/* Institutional Logos Pair */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#1769D2]/15">
                  <div className="flex flex-wrap items-center gap-4">
                    <NssTechoLogoSlot size="md" variant="light" />
                    <div className="h-9 w-px bg-[#0B1F46]/12" aria-hidden="true" />
                    <MsuBarodaLogoSlot size="md" variant="light" />
                  </div>
                  <p className="text-xs font-semibold tracking-wide text-[#1769D2]">
                    MSU Baroda · FTE
                  </p>
                </div>

                {/* About National Service Scheme */}
                <div className="space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1769D2]">
                    Our Foundation
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F46] leading-snug">
                    About National Service Scheme
                  </h2>
                  <div className="space-y-3.5 text-[15.5px] text-[#0B1F46]/82 leading-[1.75]">
                    <p>
                      The National Service Scheme (NSS) is a Government of India-sponsored public
                      service programme under the Ministry of Youth Affairs and Sports.
                    </p>
                    <p>
                      NSS encourages students to actively participate in social activities,
                      community development and nation-building.
                    </p>
                    <p>
                      Inspired by the powerful motto{' '}
                      <span className="font-semibold text-[#1769D2]">&ldquo;NOT ME, BUT YOU&rdquo;</span>,
                      NSS teaches students the values of selflessness, leadership, empathy,
                      responsibility and social commitment.
                    </p>
                  </div>
                </div>

                {/* Divider */}
                <div
                  aria-hidden="true"
                  className="h-px bg-gradient-to-r from-[#1769D2]/25 via-[#42C6D9]/25 to-transparent"
                />

                {/* About NSS TECHO */}
                <div className="relative pl-5 border-l-[3px] border-[#1769D2] space-y-3.5">
                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#0B1F46]">
                    About NSS TECHO
                  </h3>
                  <div className="space-y-3 text-[15.5px] text-[#0B1F46]/82 leading-[1.75]">
                    <p>
                      At the Faculty of Technology and Engineering, The Maharaja Sayajirao
                      University of Baroda, NSS TECHO provides students with opportunities to
                      connect with society beyond classrooms.
                    </p>
                    <p>
                      Through meaningful initiatives, awareness campaigns, volunteering activities
                      and community engagement, NSS TECHO aims to develop responsible citizens
                      and future leaders.
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Links */}
              <div className="relative flex flex-wrap items-center gap-3 pt-8 mt-8 border-t border-[#1769D2]/12">
                <Link
                  to="/events"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0B1F46] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#1769D2] hover:-translate-y-0.5 whitespace-nowrap"
                >
                  <span>View Our Events</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/team"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#1769D2]/25 bg-white/80 px-5 py-2.5 text-sm font-semibold text-[#0B1F46] transition-all duration-150 hover:bg-[#EAF4FF] hover:-translate-y-0.5 whitespace-nowrap"
                >
                  <Users className="h-4 w-4 text-[#1769D2]" />
                  <span>Meet Our Team</span>
                </Link>
              </div>
            </div>
          </RevealOnScroll>

          {/* RIGHT SIDE – HISTORICAL TIMELINE */}
          <RevealOnScroll delayMs={100} className="lg:col-span-5 flex">
            <div className="relative glass-card rounded-3xl p-7 sm:p-10 w-full flex flex-col overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#42C6D9]/12 blur-3xl"
              />

              <div className="relative space-y-1.5 mb-8">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1769D2]">
                  Our Heritage
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0B1F46]">
                  Historical Timeline
                </h2>
                <p className="text-sm text-[#0B1F46]/68">
                  Key milestones of our institution and the National Service Scheme.
                </p>
              </div>

              <div className="relative flex-1 pl-9 sm:pl-11">
                {/* Continuous Vertical Timeline Line */}
                <div
                  aria-hidden="true"
                  className="absolute left-[11px] sm:left-[13px] top-3 bottom-3 w-[2.5px] rounded-full bg-gradient-to-b from-[#0B1F46] via-[#1769D2] to-[#42C6D9]"
                />

                <ol className="space-y-5">
                  {TIMELINE_MILESTONES.map((item, idx) => (
                    <li key={item.year} className="relative">
                      <RevealOnScroll delayMs={idx * 75}>
                        {/* Circular Milestone Indicator */}
                        <span
                          aria-hidden="true"
                          className={`absolute -left-9 sm:-left-11 top-5 flex h-6 w-6 sm:h-7 sm:w-7 items-center justify-center rounded-full border-2 border-white shadow-md ${
                            item.tone === 'alt'
                              ? 'bg-[#1769D2] ring-4 ring-[#1769D2]/18'
                              : 'bg-[#0B1F46] ring-4 ring-[#42C6D9]/25'
                          }`}
                        >
                          <span className="h-2 w-2 rounded-full bg-white" />
                        </span>

                        {/* Alternating Subtle Blue Card */}
                        <div
                          className={`rounded-2xl border p-4 sm:p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${
                            item.tone === 'alt'
                              ? 'bg-gradient-to-br from-[#EAF4FF]/90 to-[#dceeff]/70 border-[#1769D2]/18'
                              : 'bg-white/85 border-[#1769D2]/12'
                          }`}
                        >
                          <p
                            className={`font-display font-extrabold tracking-tight leading-none ${
                              item.year.length > 6
                                ? 'text-2xl sm:text-[26px] text-[#0B1F46]'
                                : 'text-3xl sm:text-[34px] text-[#1769D2] font-mono-num'
                            }`}
                          >
                            {item.year}
                          </p>
                          <p className="mt-2.5 text-sm text-[#0B1F46]/80 leading-relaxed">
                            {item.description}
                          </p>
                        </div>
                      </RevealOnScroll>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 2. OUR MOTTO – NOT ME, BUT YOU (Emotional Highlight) */}
      <section className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#0B1F46] via-[#103472] to-[#1769D2] p-8 sm:p-12 lg:p-16 text-white shadow-2xl">
            {/* Soft decorative gradient blurs */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-16 h-80 w-80 rounded-full bg-[#42C6D9]/28 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-[#EAF4FF]/15 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.09),transparent_60%)]"
            />

            {/* Subtle Glass Quote Inner Frame */}
            <div className="relative mx-auto max-w-4xl rounded-3xl border border-white/18 bg-white/[0.08] backdrop-blur-xl px-6 py-10 sm:px-12 sm:py-14 text-center shadow-inner">
              <Quote
                aria-hidden="true"
                className="mx-auto mb-4 h-9 w-9 text-[#42C6D9]/80"
              />

              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] text-[#42C6D9]">
                Our Motto
              </p>

              <blockquote className="mt-4 font-display text-4xl sm:text-5xl lg:text-[62px] font-extrabold tracking-tight text-white leading-[1.08]">
                NOT ME, BUT YOU
              </blockquote>

              <div
                aria-hidden="true"
                className="mx-auto my-6 h-[2px] w-24 rounded-full bg-gradient-to-r from-transparent via-[#42C6D9] to-transparent"
              />

              <p className="mx-auto max-w-2xl text-base sm:text-lg lg:text-[19px] text-sky-50/90 leading-relaxed font-normal">
                &ldquo;True service begins when we put the needs of others before ourselves. Not
                Me, But You represents the spirit of unity, compassion and collective
                responsibility.&rdquo;
              </p>
            </div>
          </div>
        </RevealOnScroll>
      </section>

      {/* 3. NSS TECHO INITIATIVES – Beyond Classrooms, Towards Community */}
      <section
        id="initiatives"
        className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-10 scroll-mt-28"
      >
        <RevealOnScroll>
          <div className="max-w-2xl space-y-2.5">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#1769D2]">
              NSS TECHO Initiatives
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F46] leading-tight">
              Beyond Classrooms, Towards Community
            </h2>
            <p className="text-[15.5px] text-[#0B1F46]/75 leading-relaxed">
              Core focus areas guiding NSS TECHO&rsquo;s student-led community engagement and
              awareness efforts at MSU Baroda.
            </p>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6">
          {INITIATIVES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <RevealOnScroll
                key={item.title}
                delayMs={idx * 75}
                className={`${item.span} flex`}
              >
                <article className="group glass-card rounded-3xl p-7 flex flex-col justify-between space-y-5 w-full transition-all duration-200 hover:-translate-y-1.5 hover:shadow-xl hover:border-[#1769D2]/25">
                  <div className="space-y-4">
                    <div
                      className={`inline-flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br ${item.accent} border border-white/80 shadow-sm transition-transform duration-200 group-hover:scale-105`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#0B1F46] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm sm:text-[15px] text-[#0B1F46]/76 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div
                    aria-hidden="true"
                    className="h-[2px] w-10 rounded-full bg-gradient-to-r from-[#1769D2]/50 to-[#42C6D9]/40 transition-all duration-200 group-hover:w-20"
                  />
                </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </section>
    </div>
  );
}
