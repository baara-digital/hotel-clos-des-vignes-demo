import { useEffect, useRef, useState } from 'react';
import { Calendar, Clock, Instagram, Facebook, Mail, MapPin, Phone } from 'lucide-react';
import { GUEST_REVIEWS, HOTEL_INFO } from '../data/hotelData';
import { ScrollReveal } from './ScrollReveal';

interface SignatureFooterProps {
  onReserveClick: () => void;
}

export function SignatureFooter({ onReserveClick }: SignatureFooterProps) {
  const signatureRef = useRef<HTMLDivElement>(null);
  const [isSignatureVisible, setIsSignatureVisible] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  useEffect(() => {
    const el = signatureRef.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setIsSignatureVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsSignatureVisible(entry.isIntersecting);
      },
      {
        threshold: 0.25,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <footer id="infos" className="bg-[#0B1614] text-[#F6F4EF] border-t border-[#D4AF37]/15">
      {/* Guest Proof + Direct Stay Reservation & Practical Info */}
      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-24 lg:py-28">
        {/* Authentic Guest Reviews Strip */}
        <div className="pb-16 border-b border-[#D4AF37]/15">
          <ScrollReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs tracking-[0.22em] uppercase text-[#D4AF37] font-medium">
                La Parole de nos Hôtes
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#D4AF37]">
                Plébiscité par nos Voyageurs
              </h2>
            </div>
            <p className="text-sm text-[#F6F4EF]/80 tabular-nums">
              Note moyenne {HOTEL_INFO.rating} · {HOTEL_INFO.reviewCount}
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {GUEST_REVIEWS.map((review, i) => (
              <ScrollReveal key={review.author} delay={i * 90}>
                <blockquote className="p-6 bg-[#12221F] border border-[#D4AF37]/25 flex flex-col justify-between h-full">
                  <p className="font-serif italic text-base text-[#F6F4EF]/90 leading-relaxed">
                    « {review.quote} »
                  </p>
                  <footer className="mt-5 pt-4 border-t border-[#D4AF37]/15 text-xs text-[#F6F4EF]/70">
                    <span className="font-medium text-[#D4AF37]">{review.author}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{review.context}</span>
                  </footer>
                </blockquote>
              </ScrollReveal>
            ))}
          </div>
        </div>

        {/* Practical Details & Direct Reservation CTA */}
        <div className="pt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <ScrollReveal className="lg:col-span-5">
            <p className="text-xs tracking-[0.22em] uppercase text-[#D4AF37] font-medium">
              Réservation en Direct · Sans Commission
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl text-[#D4AF37]">
              Votre Séjour à Amboise
            </h2>
            <p className="mt-4 text-sm text-[#F6F4EF]/80 leading-relaxed max-w-md">
              Réservez directement auprès de notre maison pour bénéficier du meilleur tarif garanti, d’un accueil personnalisé et de conseils sur mesure autour des châteaux de la Loire.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onReserveClick}
                className="inline-flex items-center gap-2.5 px-7 py-4 bg-[#D4AF37] text-[#0B1614] text-sm font-medium tracking-wide hover:bg-[#E2C258] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Réserver en direct</span>
              </button>

              <a
                href={HOTEL_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-4 bg-[#12221F] border border-[#D4AF37]/30 text-sm font-medium text-[#F6F4EF] hover:border-[#D4AF37] transition-colors tabular-nums whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#D4AF37]" aria-hidden="true" />
                <span>{HOTEL_INFO.phoneDisplay}</span>
              </a>
            </div>
          </ScrollReveal>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 lg:pl-8">
            <ScrollReveal delay={80}>
              <div className="p-6 bg-[#12221F] border border-[#D4AF37]/25 space-y-3 h-full">
                <div className="flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#D4AF37] font-medium">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Arrivées &amp; Départs</span>
                </div>
                <div className="space-y-1.5 text-sm text-[#F6F4EF]/85 tabular-nums">
                  <p>
                    <span className="font-medium text-[#F6F4EF]">Check-in :</span>{' '}
                    à partir de {HOTEL_INFO.checkIn}
                  </p>
                  <p>
                    <span className="font-medium text-[#F6F4EF]">Check-out :</span>{' '}
                    jusqu&apos;à {HOTEL_INFO.checkOut}
                  </p>
                </div>
                <p className="text-xs text-[#F6F4EF]/65">
                  {HOTEL_INFO.breakfastHours}
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={140}>
              <div className="p-6 bg-[#12221F] border border-[#D4AF37]/25 space-y-3 h-full">
                <div className="flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#D4AF37] font-medium">
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Adresse &amp; Contact</span>
                </div>
                <p className="text-sm text-[#F6F4EF] font-medium">
                  {HOTEL_INFO.address}
                </p>
                <p className="text-sm text-[#F6F4EF]/85">
                  {HOTEL_INFO.postalCity}
                </p>
                <a
                  href={`mailto:${HOTEL_INFO.email}`}
                  className="inline-flex items-center gap-1.5 text-xs text-[#D4AF37] hover:underline"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{HOTEL_INFO.email}</span>
                </a>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={180} className="sm:col-span-2">
              <div className="pt-4 border-t border-[#D4AF37]/15 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-[#F6F4EF]/70">
                  {HOTEL_INFO.receptionHours} · Parking privé &amp; borne électrique
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={HOTEL_INFO.instagramUrl}
                    aria-label="Instagram Le Clos des Vignes"
                    className="w-10 h-10 flex items-center justify-center bg-[#12221F] border border-[#D4AF37]/30 text-[#F6F4EF]/85 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href={HOTEL_INFO.facebookUrl}
                    aria-label="Facebook Le Clos des Vignes"
                    className="w-10 h-10 flex items-center justify-center bg-[#12221F] border border-[#D4AF37]/30 text-[#F6F4EF]/85 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>

      {/* Reversible Progressive Calligraphic Signature Finale */}
      <div
        ref={signatureRef}
        className="bg-[#0B1614] text-[#F6F4EF] border-t border-[#D4AF37]/15 py-20 sm:py-28 px-6 text-center overflow-hidden"
      >
        <div className="max-w-4xl mx-auto">
          <div
            style={{
              opacity: isSignatureVisible ? 1 : 0,
              transform: isSignatureVisible ? 'scaleX(1)' : 'scaleX(0)',
              transition: 'opacity 0.8s ease-out, transform 0.9s ease-out',
            }}
            className="mx-auto h-px w-24 bg-[#D4AF37]/60 origin-center mb-8"
          />

          <p
            style={{
              fontFamily: 'var(--font-script)',
              clipPath: isSignatureVisible ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)',
              opacity: isSignatureVisible ? 1 : 0,
              transform: isSignatureVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 30px, 0)',
              transition: isSignatureVisible
                ? 'clip-path 2.2s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.8s ease-out, transform 0.8s ease-out'
                : 'clip-path 0.6s ease-out, opacity 0.6s ease-out, transform 0.6s ease-out',
              willChange: 'clip-path, opacity, transform',
            }}
            className="text-5xl sm:text-7xl lg:text-[5.5rem] text-[#D4AF37] leading-tight py-2 select-none"
          >
            Le Clos des Vignes
          </p>

          <div
            style={{
              opacity: isSignatureVisible ? 1 : 0,
              transform: isSignatureVisible ? 'translate3d(0, 0, 0)' : 'translate3d(0, 30px, 0)',
              transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
              transitionDelay: isSignatureVisible ? '450ms' : '0ms',
            }}
            className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-[#F6F4EF]/65"
          >
            <span>{HOTEL_INFO.fullAddress}</span>
            <span aria-hidden="true">·</span>
            <span>{HOTEL_INFO.subtitle}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{HOTEL_INFO.phoneDisplay}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
