import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  MapPin,
  HeartHandshake,
  Sprout,
} from 'lucide-react';
import {
  IMPACT_STATS,
  SITE_IMAGES,
  SITE_INFO,
  UNIFIED_EVENTS_DATA,
} from '../data/siteData';
import { ResilientImage } from '../components/ResilientImage';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { MsuBarodaLogoSlot, NssTechoLogoSlot } from '../components/BrandLogos';

export function HomePage() {
  const previewEvents = UNIFIED_EVENTS_DATA.filter(
    (ev) => ev.status === 'Upcoming' || ev.status === 'Ongoing'
  );
  const featuredUnified = UNIFIED_EVENTS_DATA.filter(
    (ev) => ev.id !== previewEvents[0]?.id
  ).slice(0, 6);

  return (
    <div className="space-y-20 pb-20">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[640px] lg:min-h-[700px] flex items-center overflow-hidden bg-[#0B1F46] text-white">
        {/* Background MSU Baroda Heritage Campus Imagery + Contrast Scrim */}
        <div className="absolute inset-0">
          <ResilientImage
            src={SITE_IMAGES.heroCampus}
            alt="Faculty of Technology and Engineering, The Maharaja Sayajirao University of Baroda heritage building, Vadodara"
            className="h-full w-full object-cover object-[center_35%]"
            eager
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0B1F46]/90 via-[#0B1F46]/68 to-[#0B1F46]/25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0B1F46]/80 via-transparent to-[#0B1F46]/30"
          />
        </div>

        <div className="relative mx-auto max-w-[1360px] w-full px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Primary Message */}
            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs sm:text-sm font-medium tracking-wide text-[#42C6D9]">
                {SITE_INFO.unitName} · {SITE_INFO.universityName} · Vadodara
              </p>

              <div className="space-y-3">
                <h1 className="font-display text-4xl sm:text-5xl lg:text-[60px] font-extrabold tracking-tight text-white leading-[1.08]">
                  Not Me, But You
                </h1>
                <p className="font-display text-xl sm:text-2xl lg:text-[26px] font-semibold text-[#EAF4FF] leading-snug max-w-2xl">
                  {SITE_INFO.heroSubheading}
                </p>
              </div>

              <p className="text-base sm:text-[17px] text-sky-100/90 leading-relaxed max-w-2xl">
                {SITE_INFO.heroDescription}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/events"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F4A340] px-6 py-3.5 text-[15px] font-semibold text-[#0B1F46] shadow-lg transition-all duration-150 hover:bg-[#e5932d] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white whitespace-nowrap"
                >
                  <span>Explore Events</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  to="/about"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/35 bg-white/12 backdrop-blur-md px-6 py-3.5 text-[15px] font-semibold text-white transition-all duration-150 hover:bg-white/22 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#42C6D9] whitespace-nowrap"
                >
                  <span>About NSS</span>
                </Link>
              </div>
            </div>

            {/* Floating Glassmorphism Showcase Cards */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <div className="glass-dark rounded-2xl p-6 space-y-4 transition-transform duration-200 hover:-translate-y-1">
                <div className="flex items-center justify-between gap-4">
                  <NssTechoLogoSlot size="md" variant="dark" />
                  <MsuBarodaLogoSlot size="md" variant="dark" />
                </div>
                <div className="space-y-1.5 pt-1 border-t border-white/15">
                  <p className="text-xs font-medium text-[#42C6D9]">
                    Faculty of Technology &amp; Engineering
                  </p>
                  <h2 className="font-display text-lg font-semibold text-white">
                    Youth Leadership in Action
                  </h2>
                  <p className="text-sm text-sky-100/80 leading-relaxed">
                    Bridging engineering students with grassroots community service across Vadodara.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="glass-dark rounded-2xl p-5 space-y-2 transition-transform duration-200 hover:-translate-y-1">
                  <HeartHandshake className="h-5 w-5 text-[#F4A340]" />
                  <h3 className="font-display text-sm font-semibold text-white">
                    Civic Outreach
                  </h3>
                  <p className="text-xs text-sky-100/75 leading-relaxed">
                    Education, health, and rural camp initiatives.
                  </p>
                </div>

                <div className="glass-dark rounded-2xl p-5 space-y-2 transition-transform duration-200 hover:-translate-y-1">
                  <Sprout className="h-5 w-5 text-[#42C6D9]" />
                  <h3 className="font-display text-sm font-semibold text-white">
                    Green Campus
                  </h3>
                  <p className="text-xs text-sky-100/75 leading-relaxed">
                    Tree plantation and clean campus stewardship.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. IMPACT STATISTICS WITH ANIMATED COUNTERS */}
      <section aria-label="Unit Impact Statistics" className="-mt-12 relative z-10">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="glass-card rounded-3xl p-6 sm:p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-[#1769D2]/12">
              {IMPACT_STATS.map((stat, idx) => (
                <div
                  key={stat.id}
                  className={`space-y-1.5 sm:text-center ${idx > 0 ? 'pt-5 sm:pt-0 sm:pl-8' : ''}`}
                >
                  <div className="font-display text-3xl sm:text-4xl font-bold text-[#1769D2]">
                    <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="text-sm font-semibold text-[#0B1F46]">
                    {stat.label}
                  </p>
                  <p className="text-xs text-[#0B1F46]/60">{stat.note}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 pt-4 border-t border-[#1769D2]/10 text-xs text-[#0B1F46]/60">
              Indicative annual volunteering impact · Faculty of Technology &amp; Engineering, MSU Baroda.
            </p>
          </div>
        </div>
      </section>

      {/* 3. ABOUT NSS PREVIEW SECTION */}
      <section className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-3xl p-7 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="space-y-2.5">
                <p className="text-xs sm:text-sm font-semibold text-[#1769D2]">
                  About NSS Techo · MSU Baroda
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F46] leading-tight">
                  Service, Teamwork, and Responsible Citizenship
                </h2>
              </div>

              <div className="space-y-4 text-[15.5px] text-[#0B1F46]/80 leading-relaxed max-w-2xl">
                <p>
                  The National Service Scheme (NSS) empowers university students to understand
                  social realities and apply their education toward meaningful community welfare.
                  At NSS Techo, students of The Maharaja Sayajirao University of Baroda come
                  together beyond classrooms to serve neighborhoods, schools, and rural communities.
                </p>
                <p>
                  Through structured campus drives, awareness campaigns, and special outreach camps,
                  volunteers cultivate empathy, organizational leadership, and lifelong civic spirit.
                </p>
              </div>

              <div className="pt-1">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0B1F46] px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#1769D2] whitespace-nowrap"
                >
                  <span>Read About NSS Techo</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#1769D2]/18 bg-[#EAF4FF] shadow-md">
                <ResilientImage
                  src="/assets/aistudio/nss_techo_group_cropped.jpg"
                  alt="NSS Techo MSU Baroda team members gathered together"
                  className="block w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. LATEST – UPCOMING & ONGOING EVENTS */}
      {previewEvents.length > 0 && (
        <section
          id="latest"
          className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-8 scroll-mt-28"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs sm:text-sm font-semibold text-[#1769D2]">
                Latest Highlight
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F46]">
                Upcoming &amp; Ongoing Events
              </h2>
              <p className="text-[15px] text-[#0B1F46]/75">
                Featured upcoming camp schedule for NSS Techo volunteers and students.
              </p>
            </div>
            <Link
              to="/events"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1769D2] hover:text-[#0B1F46] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Explore All Events</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {previewEvents.length === 1 && (
            <article className="group glass-card rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch transition-all duration-200 hover:shadow-xl">
              <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto lg:min-h-[320px] overflow-hidden bg-[#EAF4FF]">
                <ResilientImage
                  src={previewEvents[0].coverImage}
                  alt={previewEvents[0].coverAlt}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-3.5">
                  <div className="flex items-center gap-2 text-xs sm:text-sm text-[#1769D2] font-semibold">
                    {previewEvents[0].status && <span>{previewEvents[0].status}</span>}
                    {previewEvents[0].status && <span aria-hidden="true">·</span>}
                    <span>{previewEvents[0].category}</span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F46] leading-snug">
                    {previewEvents[0].title}
                  </h3>

                  <div className="space-y-2 text-sm text-[#0B1F46]/75">
                    {previewEvents[0].date && (
                      <div className="flex items-center gap-2.5">
                        <Calendar className="h-4 w-4 text-[#1769D2] shrink-0" />
                        <span>{previewEvents[0].date}</span>
                      </div>
                    )}
                    {previewEvents[0].location && (
                      <div className="flex items-center gap-2.5">
                        <MapPin className="h-4 w-4 text-[#1769D2] shrink-0" />
                        <span>{previewEvents[0].location}</span>
                      </div>
                    )}
                  </div>

                  <p className="text-[15.5px] text-[#0B1F46]/80 leading-relaxed pt-1">
                    {previewEvents[0].description}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link
                    to={`/events?event=${previewEvents[0].id}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0B1F46] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1769D2] whitespace-nowrap"
                  >
                    <span>View Photos</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          )}
        </section>
      )}

      {/* 5. UNIFIED EVENTS & ACTIVITIES PREVIEW */}
      <section className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] text-[#1769D2]">
              Our Journey, Our Memories
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F46]">
              Events &amp; Activities
            </h2>
            <p className="text-[15px] text-[#0B1F46]/75">
              Every event tells a story of service, togetherness and meaningful change. Explore
              our journey through moments captured over the years.
            </p>
          </div>
          <Link
            to="/events"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1769D2] hover:text-[#0B1F46] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Open Events Gallery</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredUnified.map((item) => (
            <Link
              key={item.id}
              to={`/events?event=${item.id}`}
              className="group glass-card rounded-3xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#EAF4FF]">
                <ResilientImage
                  src={item.coverImage}
                  alt={item.coverAlt}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0B1F46]/70 via-transparent to-transparent"
                />
                <span className="absolute top-3 left-3 inline-flex rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-[#0B1F46] shadow-sm">
                  {item.category}
                </span>
                {item.coverOverlayText && (
                  <span className="absolute bottom-3 left-3.5 right-3.5 font-display text-xl font-extrabold italic tracking-tight text-white drop-shadow-[0_2px_10px_rgba(6,19,44,0.85)] leading-tight">
                    {item.coverOverlayText}
                  </span>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1.5">
                  <h3 className="font-display text-lg font-bold text-[#0B1F46] leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#0B1F46]/75 leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1769D2] group-hover:text-[#0B1F46] transition-colors pt-2 border-t border-[#1769D2]/10">
                  <span>View Photos</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
