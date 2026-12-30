import {
  MapPin,
  Mail,
  Phone,
  ArrowUpRight,
  Map,
  Instagram,
  Youtube,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { CONTACT_INFO, SITE_INFO } from '../data/siteData';

export function ContactPage() {
  return (
    <div className="space-y-16 pb-20">
      <PageHeader
        kicker="Get in Touch"
        title="Contact NSS Techo"
        description="Reach out to NSS Techo at The Maharaja Sayajirao University of Baroda for collaboration, volunteering queries, or community drive proposals."
      />

      <section className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Official Unit Contact Information */}
          <div className="lg:col-span-6 glass-card rounded-3xl p-7 sm:p-9 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#1769D2]">
                  Official Unit Desk
                </p>
                <h2 className="font-display text-2xl font-bold text-[#0B1F46]">
                  Contact Information
                </h2>
              </div>

              <div className="space-y-5 text-sm text-[#0B1F46]/85">
                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF4FF] text-[#1769D2] shrink-0">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#0B1F46]">
                      Campus Address
                    </h3>
                    <p className="text-[#0B1F46]/75 leading-relaxed mt-0.5">
                      {CONTACT_INFO.officePlaceholder}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF4FF] text-[#1769D2] shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#0B1F46]">
                      Official Email
                    </h3>
                    <a
                      href={`mailto:${CONTACT_INFO.emailPlaceholder}`}
                      className="text-[#1769D2] hover:underline break-all mt-0.5 inline-block font-medium"
                    >
                      {CONTACT_INFO.emailPlaceholder}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF4FF] text-[#1769D2] shrink-0">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="space-y-2 w-full">
                    <h3 className="font-semibold text-[#0B1F46]">
                      Coordinator Contacts
                    </h3>
                    <ul className="space-y-2">
                      {CONTACT_INFO.coordinatorContacts.map((person) => (
                        <li
                          key={person.phone}
                          className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm"
                        >
                          <span className="text-[#0B1F46]/80">
                            <span className="font-semibold text-[#0B1F46]">
                              {person.name}
                            </span>{' '}
                            · {person.role}
                          </span>
                          <a
                            href={`tel:+91${person.phone.replace(/\s+/g, '')}`}
                            className="font-mono-num font-semibold text-[#1769D2] hover:underline whitespace-nowrap"
                          >
                            +91 {person.phone}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-[#1769D2]/12 space-y-3">
              <h3 className="text-xs font-semibold text-[#0B1F46]/70">
                Official Social Media
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {CONTACT_INFO.socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#1769D2]/20 bg-[#EAF4FF]/70 px-4 py-2.5 text-xs font-semibold text-[#0B1F46] hover:bg-[#1769D2] hover:text-white transition-colors"
                    aria-label={`Follow NSS Techo on ${social.label} (${social.handle})`}
                  >
                    {social.label === 'YouTube' ? (
                      <Youtube className="h-4 w-4" />
                    ) : (
                      <Instagram className="h-4 w-4" />
                    )}
                    <span>
                      {social.label} ({social.handle})
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Campus Location Card */}
          <div className="lg:col-span-6 glass-card rounded-3xl p-7 sm:p-9 flex flex-col justify-between gap-6">
            <div className="space-y-1">
              <p className="text-xs font-semibold text-[#1769D2]">Visit Us</p>
              <h2 className="font-display text-2xl font-bold text-[#0B1F46]">
                Campus Location
              </h2>
              <p className="text-sm text-[#0B1F46]/70">
                Faculty of Technology and Engineering, {SITE_INFO.universityName}, Vadodara
              </p>
            </div>

            <div className="relative flex-1 min-h-[240px] w-full rounded-2xl border border-[#1769D2]/18 bg-gradient-to-br from-[#EAF4FF] via-[#dceeff] to-[#c9e3ff] flex flex-col items-center justify-center text-center p-6 space-y-3">
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/90 text-[#1769D2] shadow-sm">
                <MapPin className="h-7 w-7" />
              </div>
              <div className="space-y-1 max-w-md">
                <p className="font-display text-base font-bold text-[#0B1F46]">
                  Kalabhavan Campus · Vadodara, Gujarat
                </p>
                <p className="text-xs sm:text-sm text-[#0B1F46]/75">
                  {CONTACT_INFO.officePlaceholder}
                </p>
              </div>
            </div>

            <div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Faculty+of+Technology+and+Engineering+MSU+Baroda+Vadodara"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#0B1F46] px-6 py-3 text-sm font-semibold text-white hover:bg-[#1769D2] transition-colors whitespace-nowrap"
              >
                <Map className="h-4 w-4" />
                <span>Open in Google Maps</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
