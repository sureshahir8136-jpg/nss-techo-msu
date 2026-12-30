import { useEffect, useMemo, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Calendar,
  Camera,
  ChevronLeft,
  ChevronRight,
  Compass,
  Images,
  Landmark,
  MapPin,
  Maximize2,
  X,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { RevealOnScroll } from '../components/RevealOnScroll';
import { UNIFIED_EVENTS_DATA, UnifiedEvent } from '../data/siteData';

const FIXED_YEARS = ['2026', '2025', '2024', '2023'];

export function EventsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeFilter, setActiveFilter] = useState<string>('ALL');
  const [selectedEvent, setSelectedEvent] = useState<UnifiedEvent | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Dynamically computed statistics from actual available event data
  const stats = useMemo(() => {
    const totalEvents = UNIFIED_EVENTS_DATA.length;
    const totalPhotos = UNIFIED_EVENTS_DATA.reduce(
      (sum, ev) => sum + ev.photos.length,
      0
    );
    const uniqueCategories = new Set(UNIFIED_EVENTS_DATA.map((ev) => ev.category)).size;
    return [
      {
        label: 'Total Events',
        value: String(totalEvents),
        icon: Calendar,
        note: 'Documented events & activities',
      },
      {
        label: 'Moments Captured',
        value: String(totalPhotos),
        icon: Camera,
        note: 'Photos across event galleries',
      },
      {
        label: 'Areas of Service',
        value: String(uniqueCategories),
        icon: Compass,
        note: 'Distinct focus areas',
      },
      {
        label: 'NSS Since',
        value: '1969',
        icon: Landmark,
        note: 'Serving India through youth',
      },
    ];
  }, []);

  // Build filter options: ALL | 2026 | 2025 | 2024 | 2023 | OTHER
  const filterOptions = useMemo(() => {
    const extraYears = Array.from(
      new Set(
        UNIFIED_EVENTS_DATA.map((ev) => ev.year)
          .filter((y): y is number => typeof y === 'number')
          .map(String)
          .filter((y) => !FIXED_YEARS.includes(y))
      )
    ).sort((a, b) => Number(b) - Number(a));
    return ['ALL', ...FIXED_YEARS, ...extraYears, 'OTHER'];
  }, []);

  const filteredEvents = useMemo(() => {
    if (activeFilter === 'ALL') return UNIFIED_EVENTS_DATA;
    if (activeFilter === 'OTHER') {
      return UNIFIED_EVENTS_DATA.filter(
        (ev) => ev.year === null || !FIXED_YEARS.includes(String(ev.year))
      );
    }
    return UNIFIED_EVENTS_DATA.filter((ev) => String(ev.year) === activeFilter);
  }, [activeFilter]);

  // Open an event modal automatically if linked via /events?event=<id>
  useEffect(() => {
    const linkedId = searchParams.get('event');
    if (linkedId) {
      const match = UNIFIED_EVENTS_DATA.find((ev) => ev.id === linkedId);
      if (match) {
        setSelectedEvent(match);
        setLightboxIndex(null);
      }
    }
  }, [searchParams]);

  const closeEventModal = useCallback(() => {
    setSelectedEvent(null);
    setLightboxIndex(null);
    if (searchParams.has('event')) {
      const next = new URLSearchParams(searchParams);
      next.delete('event');
      setSearchParams(next, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const activePhotos = selectedEvent?.photos ?? [];

  const handleNextPhoto = useCallback(() => {
    if (activePhotos.length === 0) return;
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % activePhotos.length));
  }, [activePhotos.length]);

  const handlePrevPhoto = useCallback(() => {
    if (activePhotos.length === 0) return;
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + activePhotos.length) % activePhotos.length
    );
  }, [activePhotos.length]);

  useEffect(() => {
    if (!selectedEvent) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxIndex !== null) {
          setLightboxIndex(null);
        } else {
          closeEventModal();
        }
      }
      if (lightboxIndex !== null && e.key === 'ArrowRight') handleNextPhoto();
      if (lightboxIndex !== null && e.key === 'ArrowLeft') handlePrevPhoto();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedEvent, lightboxIndex, closeEventModal, handleNextPhoto, handlePrevPhoto]);

  return (
    <div id="events" className="space-y-14 sm:space-y-16 pb-20">
      {/* A. Events Header */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0B1F46] via-[#113675] to-[#1769D2] text-white py-14 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#42C6D9]/22 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-10 h-60 w-60 rounded-full bg-[#EAF4FF]/12 blur-3xl"
        />

        <div className="relative mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#42C6D9]">
              Our Journey, Our Memories
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.12]">
              Events &amp; Activities
            </h1>
            <p className="text-base sm:text-lg text-sky-100/88 leading-relaxed max-w-2xl">
              Every event tells a story of service, togetherness and meaningful change. Explore
              our journey through moments captured over the years.
            </p>
          </div>
        </div>
      </section>

      {/* B. Dynamic Statistics Row (4 Cards) */}
      <section aria-label="Events Statistics" className="-mt-12 relative z-10">
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {stats.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="glass-card rounded-3xl p-6 flex items-start gap-4 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl"
                  >
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#1769D2]/15 to-[#42C6D9]/20 text-[#1769D2] shrink-0">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 space-y-0.5">
                      <p className="font-display text-3xl font-extrabold tracking-tight text-[#0B1F46] font-mono-num leading-none">
                        {stat.value}
                      </p>
                      <p className="text-sm font-semibold text-[#1769D2] pt-1">
                        {stat.label}
                      </p>
                      <p className="text-xs text-[#0B1F46]/62">{stat.note}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* C. Year-Wise Filter System & D. Event Cards Grid */}
      <section className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Horizontally scrollable on mobile */}
          <div className="overflow-x-auto pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
            <div
              role="tablist"
              aria-label="Filter events by year"
              className="inline-flex flex-nowrap items-center gap-2"
            >
              {filterOptions.map((option) => {
                const isActive = activeFilter === option;
                return (
                  <button
                    key={option}
                    role="tab"
                    aria-selected={isActive}
                    type="button"
                    onClick={() => setActiveFilter(option)}
                    className={`rounded-xl px-5 py-2.5 text-sm font-semibold tracking-wide transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#1769D2] text-white shadow-md shadow-[#1769D2]/25 border border-[#1769D2]'
                        : 'bg-white text-[#0B1F46] border border-[#1769D2]/25 hover:bg-[#EAF4FF] hover:border-[#1769D2]/50'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="text-xs sm:text-sm font-medium text-[#0B1F46]/68 font-mono-num shrink-0">
            Showing {filteredEvents.length}{' '}
            {filteredEvents.length === 1 ? 'event' : 'events'}
          </p>
        </div>

        {filteredEvents.length === 0 ? (
          <RevealOnScroll>
            <div className="glass-card rounded-3xl p-10 sm:p-14 text-center space-y-3">
              <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF4FF] text-[#1769D2]">
                <Calendar className="h-6 w-6" />
              </div>
              <h2 className="font-display text-xl font-bold text-[#0B1F46]">
                No Events Listed for {activeFilter}
              </h2>
              <p className="text-sm text-[#0B1F46]/70 max-w-md mx-auto">
                No verified records are assigned to {activeFilter} yet. Browse{' '}
                <button
                  type="button"
                  onClick={() => setActiveFilter('ALL')}
                  className="font-semibold text-[#1769D2] hover:underline cursor-pointer"
                >
                  ALL
                </button>{' '}
                or{' '}
                <button
                  type="button"
                  onClick={() => setActiveFilter('OTHER')}
                  className="font-semibold text-[#1769D2] hover:underline cursor-pointer"
                >
                  OTHER
                </button>{' '}
                to explore all available events and activities.
              </p>
            </div>
          </RevealOnScroll>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {filteredEvents.map((event, idx) => (
              <RevealOnScroll key={event.id} delayMs={Math.min(idx * 60, 240)} className="flex">
                <article className="group glass-card rounded-3xl overflow-hidden flex flex-col w-full transition-all duration-200 hover:-translate-y-1.5 hover:shadow-xl hover:border-[#1769D2]/28">
                  {/* Cover Image (clickable to launch slide-wise photo viewer directly) */}
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedEvent(event);
                      setLightboxIndex(0);
                    }}
                    aria-label={`View ${event.title} photos in slideshow`}
                    className="relative block w-full aspect-[16/10] overflow-hidden bg-[#EAF4FF] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1769D2]"
                  >
                    <ResilientImage
                      src={event.coverImage}
                      alt={event.coverAlt}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0B1F46]/82 via-[#0B1F46]/20 to-transparent"
                    />

                    {/* Top metadata overlays */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center rounded-full bg-white/90 backdrop-blur-md px-3 py-1 text-[11px] font-semibold text-[#0B1F46] shadow-sm">
                        {event.category}
                      </span>
                      {event.year !== null && (
                        <span className="inline-flex items-center rounded-full bg-[#1769D2]/95 px-2.5 py-1 text-[11px] font-semibold text-white font-mono-num shadow-sm">
                          {event.year}
                        </span>
                      )}
                    </div>

                    {/* Bold italic overlay title inside photo + Photo count */}
                    <div className="absolute bottom-3 left-3.5 right-3.5 space-y-1 text-white">
                      {event.coverOverlayText && (
                        <p className="font-display text-2xl font-extrabold italic tracking-tight text-white drop-shadow-[0_2px_10px_rgba(6,19,44,0.85)] leading-tight">
                          {event.coverOverlayText}
                        </p>
                      )}
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-100">
                          <Images className="h-3.5 w-3.5 text-[#42C6D9]" />
                          <span className="font-mono-num">
                            {event.photos.length}{' '}
                            {event.photos.length === 1 ? 'Photo' : 'Photos'}
                          </span>
                        </span>
                        {event.status && (
                          <span className="text-[11px] font-semibold text-[#42C6D9]">
                            {event.status}
                          </span>
                        )}
                      </div>
                    </div>
                  </button>

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-2.5">
                      <h2 className="font-display text-xl font-bold text-[#0B1F46] leading-snug">
                        {event.title}
                      </h2>
                      {event.date && (
                        <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1769D2]">
                          <Calendar className="h-3.5 w-3.5 shrink-0" />
                          <span>{event.date}</span>
                        </p>
                      )}
                      <p className="text-sm text-[#0B1F46]/76 leading-relaxed line-clamp-3">
                        {event.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedEvent(event);
                        setLightboxIndex(null);
                      }}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B1F46] px-5 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#1769D2] cursor-pointer"
                    >
                      <Images className="h-4 w-4" />
                      <span>View Photos</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        )}
      </section>

      {/* E. Event Photo Gallery Modal */}
      {selectedEvent && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedEvent.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1F46]/78 backdrop-blur-md p-4 sm:p-6 animate-[fadeIn_180ms_ease-out]"
          onClick={closeEventModal}
        >
          <div
            className="glass-card bg-white/95 rounded-3xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl border border-white/80"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-[#1769D2]/12 bg-white/95 backdrop-blur-md px-6 sm:px-8 py-5 rounded-t-3xl">
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#1769D2]">
                  <span>{selectedEvent.category}</span>
                  {selectedEvent.year !== null && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-num">{selectedEvent.year}</span>
                    </>
                  )}
                  {selectedEvent.status && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{selectedEvent.status}</span>
                    </>
                  )}
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1F46] leading-tight">
                  {selectedEvent.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={closeEventModal}
                aria-label="Close event gallery"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF4FF] text-[#0B1F46] hover:bg-[#1769D2] hover:text-white transition-colors shrink-0 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8 space-y-7">
              {/* Metadata (only rendered if real values exist) */}
              {(selectedEvent.date || selectedEvent.location) && (
                <div className="flex flex-wrap items-center gap-4 text-sm text-[#0B1F46]/78">
                  {selectedEvent.date && (
                    <span className="inline-flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-[#1769D2]" />
                      <span>{selectedEvent.date}</span>
                    </span>
                  )}
                  {selectedEvent.location && (
                    <span className="inline-flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-[#1769D2]" />
                      <span>{selectedEvent.location}</span>
                    </span>
                  )}
                </div>
              )}

              <p className="text-[15.5px] text-[#0B1F46]/82 leading-relaxed">
                {selectedEvent.description}
              </p>

              {selectedEvent.highlights && selectedEvent.highlights.length > 0 && (
                <div className="rounded-2xl bg-[#EAF4FF]/65 border border-[#1769D2]/15 p-5 space-y-2.5">
                  <h3 className="font-display text-sm font-bold text-[#0B1F46]">
                    Key Focus &amp; Highlights
                  </h3>
                  <ul className="space-y-2">
                    {selectedEvent.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#0B1F46]/80"
                      >
                        <CheckCircle2 className="h-4 w-4 text-[#1769D2] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Event Photos Grid (strictly isolated to selectedEvent.photos) */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-[#0B1F46]">
                    Event Photos
                  </h3>
                  <span className="text-xs font-medium text-[#0B1F46]/65 font-mono-num">
                    {selectedEvent.photos.length}{' '}
                    {selectedEvent.photos.length === 1 ? 'photo' : 'photos'} · Click to expand
                  </span>
                </div>

                <div
                  className={`grid gap-4 ${
                    selectedEvent.photos.length === 1
                      ? 'grid-cols-1'
                      : selectedEvent.photos.length === 2
                        ? 'grid-cols-1 sm:grid-cols-2'
                        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                  }`}
                >
                  {selectedEvent.photos.map((photo, idx) => (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="group relative aspect-[16/10] rounded-2xl overflow-hidden bg-[#EAF4FF] border border-[#1769D2]/15 shadow-sm text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1769D2]"
                    >
                      <ResilientImage
                        src={photo.src}
                        alt={photo.alt}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#0B1F46]/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                      />
                      <span className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#0B1F46] opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                        <Maximize2 className="h-4 w-4" />
                      </span>
                      {photo.caption && (
                        <span className="absolute bottom-3 left-3 right-3 text-xs font-medium text-white opacity-0 group-hover:opacity-100 transition-opacity">
                          {photo.caption}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen Lightbox */}
      {selectedEvent && lightboxIndex !== null && activePhotos[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full screen photo viewer"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#06132c]/95 backdrop-blur-lg p-4"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-5xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between text-white">
              <div className="text-xs sm:text-sm text-sky-200">
                <span className="font-semibold text-white">{selectedEvent.title}</span>
                <span className="mx-2" aria-hidden="true">·</span>
                <span className="font-mono-num">
                  {lightboxIndex + 1} / {activePhotos.length}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close fullscreen photo"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative rounded-3xl overflow-hidden bg-[#06132c] border border-white/15 shadow-2xl">
              <div className="aspect-[16/10] w-full flex items-center justify-center relative">
                <ResilientImage
                  src={activePhotos[lightboxIndex].src}
                  alt={activePhotos[lightboxIndex].alt}
                  className="h-full w-full object-contain"
                />
                {selectedEvent.coverOverlayText && (
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#06132c]/85 via-[#06132c]/30 to-transparent px-6 pb-5 pt-12 text-center">
                    <p className="font-display text-2xl sm:text-3xl font-extrabold italic tracking-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)]">
                      {selectedEvent.coverOverlayText}
                    </p>
                  </div>
                )}
              </div>

              {activePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrevPhoto}
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0B1F46]/80 text-white border border-white/25 hover:bg-[#1769D2] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextPhoto}
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0B1F46]/80 text-white border border-white/25 hover:bg-[#1769D2] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Slide Indicator Dots */}
            {activePhotos.length > 1 && (
              <div className="flex items-center justify-center gap-2 pt-1">
                {activePhotos.map((p, i) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setLightboxIndex(i)}
                    aria-label={`Go to slide ${i + 1}`}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      i === lightboxIndex
                        ? 'w-7 bg-[#42C6D9]'
                        : 'w-2.5 bg-white/40 hover:bg-white/70'
                    }`}
                  />
                ))}
              </div>
            )}

            {activePhotos[lightboxIndex].caption && !selectedEvent.coverOverlayText && (
              <div className="glass-dark rounded-2xl px-5 py-3.5 text-center text-sm text-sky-100">
                {activePhotos[lightboxIndex].caption}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
