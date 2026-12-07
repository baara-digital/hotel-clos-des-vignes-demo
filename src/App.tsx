import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Volume2, VolumeX, ArrowDown } from 'lucide-react';
import {
  HERO_PHOTO,
  HOTEL_INFO,
  SIGNATURE_SHOWCASE,
  WALK_CHAPTERS,
} from './data/hotelData';
import { HotelPhoto } from './components/HotelPhoto';
import { DoorEntrance } from './components/DoorEntrance';
import { InteractiveRooms } from './components/InteractiveRooms';
import { AnimatedGallery } from './components/AnimatedGallery';
import { ReservationModal } from './components/ReservationModal';
import { SignatureFooter } from './components/SignatureFooter';
import { ScrollReveal } from './components/ScrollReveal';
import { soloPianoAudio } from './utils/pianoAudio';

export default function App() {
  const [isReservationOpen, setIsReservationOpen] = useState(false);
  const [preselectedRoomId, setPreselectedRoomId] = useState<string | undefined>(undefined);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const heroSectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroSectionRef,
    offset: ['start start', 'end start'],
  });
  const heroScale = useTransform(heroScroll, [0, 1], [1, 1.1]);
  const heroTextY = useTransform(heroScroll, [0, 1], ['0%', '18%']);
  const heroOpacity = useTransform(heroScroll, [0, 0.85], [1, 0.15]);

  const handleToggleMusic = async () => {
    const playing = await soloPianoAudio.toggle();
    setIsMusicPlaying(playing);
  };

  const openReservation = (roomId?: string) => {
    setPreselectedRoomId(roomId);
    setIsReservationOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0B1614] text-[#F6F4EF] relative">
      {/* 1. Opening Architectural Doors Screen */}
      <DoorEntrance />

      {/* 2. Discreet Demo Strip + Clean 3-Zone Top Navigation Bar */}
      <header className="fixed top-0 inset-x-0 z-40 bg-[#0B1614]/92 backdrop-blur-md border-b border-[#D4AF37]/20 text-[#F6F4EF]">
        <div className="bg-[#12221F] border-b border-[#D4AF37]/20 px-4 py-1 text-center text-[11px] tracking-wide text-[#F6F4EF]/85 truncate">
          Modèle de démonstration interactif — Personnalisable pour votre hôtel ou maison d&apos;hôtes
        </div>

        <div className="max-w-6xl mx-auto px-6 lg:px-10 h-14 sm:h-16 flex items-center justify-between gap-8">
          <a
            href="#accueil"
            className="font-serif text-lg sm:text-xl tracking-tight text-[#D4AF37] whitespace-nowrap shrink-0 hover:text-[#F6F4EF] transition-colors"
          >
            {HOTEL_INFO.name}
          </a>

          <nav
            className="hidden md:flex items-center gap-7 text-sm text-[#F6F4EF]/85"
            aria-label="Navigation principale"
          >
            <a
              href="#parcours"
              className="hover:text-[#D4AF37] hover:underline underline-offset-8 decoration-[#D4AF37] transition-colors whitespace-nowrap shrink-0"
            >
              La Demeure
            </a>
            <a
              href="#chambres"
              className="hover:text-[#D4AF37] hover:underline underline-offset-8 decoration-[#D4AF37] transition-colors whitespace-nowrap shrink-0"
            >
              Chambres
            </a>
            <a
              href="#galerie"
              className="hover:text-[#D4AF37] hover:underline underline-offset-8 decoration-[#D4AF37] transition-colors whitespace-nowrap shrink-0"
            >
              Galerie
            </a>
            <a
              href="#infos"
              className="hover:text-[#D4AF37] hover:underline underline-offset-8 decoration-[#D4AF37] transition-colors whitespace-nowrap shrink-0"
            >
              Infos
            </a>
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => openReservation()}
              className="px-4 py-2 bg-[#D4AF37] text-[#0B1614] text-xs sm:text-sm font-medium hover:bg-[#E2C258] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
            >
              Réserver
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* 3. Hero Section — Ken Burns + Parallax Depth Reveal */}
        <section
          id="accueil"
          ref={heroSectionRef}
          className="relative min-h-[92vh] w-full flex items-center justify-center overflow-hidden bg-[#0B1614]"
        >
          <motion.div
            style={{ scale: heroScale }}
            className="absolute inset-0 w-full h-full will-change-transform"
          >
            <HotelPhoto
              photo={HERO_PHOTO}
              kenBurns
              loading="eager"
              className="w-full h-full"
            />
          </motion.div>

          {/* Measured Contrast Scrim */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1614]/94 via-[#0B1614]/60 to-[#0B1614]/65 pointer-events-none" />

          <motion.div
            style={{ y: heroTextY, opacity: heroOpacity }}
            className="relative z-10 max-w-4xl mx-auto px-6 text-center text-[#F6F4EF] pt-24"
          >
            <ScrollReveal>
              <p className="text-xs sm:text-sm tracking-[0.26em] uppercase text-[#D4AF37] font-medium">
                {HOTEL_INFO.address} · {HOTEL_INFO.postalCity}
              </p>
              <h1 className="mt-5 font-serif text-4xl sm:text-6xl lg:text-[4.25rem] font-normal leading-[1.08] tracking-tight text-[#D4AF37]">
                {HOTEL_INFO.name}
              </h1>
              <p className="mt-2 text-xs sm:text-sm tracking-[0.24em] uppercase text-[#F6F4EF]/85">
                {HOTEL_INFO.subtitle}
              </p>
              <p className="mt-6 max-w-xl mx-auto text-sm sm:text-base text-[#F6F4EF]/90 leading-relaxed">
                Une demeure de charme en pierre de tuffeau au cœur d&apos;Amboise, entre jardins clos, suites panoramiques et matins paisibles face aux vignes.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-5">
                <button
                  type="button"
                  onClick={() => openReservation()}
                  className="px-7 py-3.5 bg-[#D4AF37] text-[#0B1614] text-sm font-medium tracking-wide hover:bg-[#E2C258] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
                >
                  Réserver en direct
                </button>
                <a
                  href="#parcours"
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm text-[#F6F4EF] bg-[#12221F]/85 border border-[#D4AF37]/35 hover:border-[#D4AF37] hover:text-[#D4AF37] transition-colors whitespace-nowrap"
                >
                  <span>Découvrir le domaine</span>
                  <ArrowDown className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </ScrollReveal>
          </motion.div>
        </section>

        {/* 4. Scrollytelling Walkthrough — 3 Immersive Chapters */}
        <section id="parcours" className="py-24 lg:py-32 bg-[#0B1614] text-[#F6F4EF]">
          <div className="max-w-6xl mx-auto px-6 lg:px-10">
            <ScrollReveal className="max-w-2xl pb-16">
              <p className="text-xs tracking-[0.22em] uppercase text-[#D4AF37] font-medium">
                Visite Immersive · Pas à Pas
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#D4AF37]">
                De l&apos;allée des vignes jusqu&apos;à votre chambre
              </h2>
            </ScrollReveal>

            <div className="space-y-24 lg:space-y-32">
              {WALK_CHAPTERS.map((chapter, idx) => (
                <WalkthroughStage
                  key={chapter.index}
                  chapter={chapter}
                  reversed={idx % 2 === 1}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 5. Signature Accommodations & Escapes Showcase */}
        <section className="py-24 lg:py-32 bg-[#0B1614] text-[#F6F4EF] border-t border-[#D4AF37]/15">
          <div className="max-w-6xl mx-auto px-6 lg:px-10">
            <ScrollReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-[#D4AF37]/20">
              <div>
                <p className="text-xs tracking-[0.22em] uppercase text-[#D4AF37] font-medium">
                  Chambres &amp; Coffrets Sélectionnés
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#D4AF37]">
                  Nos Adresses Signatures
                </h2>
              </div>
              <p className="max-w-md text-sm text-[#F6F4EF]/80 leading-relaxed">
                Des chambres ouvertes sur les jardins aux suites panoramiques, toujours au meilleur tarif en direct sans commission.
              </p>
            </ScrollReveal>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
              {SIGNATURE_SHOWCASE.map((room, i) => (
                <ScrollReveal key={room.id} delay={i * 90}>
                  <article className="group bg-[#12221F] border border-[#D4AF37]/25 p-5 h-full flex flex-col justify-between">
                    <div>
                      <div className="overflow-hidden bg-[#0B1614]">
                        <HotelPhoto
                          photo={room.photo}
                          hoverZoom
                          className="aspect-[4/3] w-full"
                        />
                      </div>
                      <div className="pt-5 flex items-baseline justify-between gap-4">
                        <h3 className="font-serif text-2xl text-[#D4AF37] group-hover:text-[#F6F4EF] transition-colors">
                          {room.name}
                        </h3>
                        <span className="font-serif text-xl text-[#D4AF37] tabular-nums shrink-0">
                          {room.priceLabel}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-[#F6F4EF]/85 leading-relaxed">
                        {room.summary}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#D4AF37]/15 flex flex-wrap items-center justify-between gap-3">
                      <p className="text-xs text-[#D4AF37]/90">
                        {room.amenities.join(' · ')}
                      </p>
                      <button
                        type="button"
                        onClick={() => openReservation(room.id)}
                        className="text-xs font-medium text-[#D4AF37] underline underline-offset-4 decoration-[#D4AF37] hover:text-[#F6F4EF] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        Réserver
                      </button>
                    </div>
                  </article>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Interactive Rooms & Suites Catalog */}
        <InteractiveRooms onReserveRoom={(roomId) => openReservation(roomId)} />

        {/* 7. Animated Photo Gallery */}
        <AnimatedGallery />
      </main>

      {/* 8. Practical Info, Guest Reviews & Animated Golden Calligraphic Signature */}
      <SignatureFooter onReserveClick={() => openReservation()} />

      {/* 9. Discreet Bottom-Right Solo Piano Button */}
      <button
        type="button"
        onClick={handleToggleMusic}
        aria-label={
          isMusicPlaying
            ? 'Mettre en pause la mélodie piano solo'
            : 'Écouter la mélodie piano solo'
        }
        aria-pressed={isMusicPlaying}
        className="fixed bottom-5 right-5 z-40 h-10 px-4 bg-[#12221F]/95 backdrop-blur-md text-[#F6F4EF] border border-[#D4AF37]/50 shadow-lg flex items-center gap-2.5 text-xs font-medium hover:border-[#D4AF37] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
      >
        {isMusicPlaying ? (
          <>
            <span className="flex items-end gap-[2px] h-3.5" aria-hidden="true">
              <span className="w-[2px] h-full bg-[#D4AF37] origin-bottom animate-eq-1" />
              <span className="w-[2px] h-full bg-[#D4AF37] origin-bottom animate-eq-2" />
              <span className="w-[2px] h-full bg-[#D4AF37] origin-bottom animate-eq-3" />
            </span>
            <span>Piano · Pause</span>
            <Volume2 className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
          </>
        ) : (
          <>
            <VolumeX className="w-3.5 h-3.5 text-[#D4AF37]" aria-hidden="true" />
            <span>Piano · Lecture</span>
          </>
        )}
      </button>

      {/* 10. Direct Stay Reservation Modal */}
      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
        preselectedRoomId={preselectedRoomId}
      />
    </div>
  );
}

interface WalkthroughStageProps {
  chapter: (typeof WALK_CHAPTERS)[number];
  reversed: boolean;
}

function WalkthroughStage({ chapter, reversed }: WalkthroughStageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const imageDepthScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.0, 1.07, 1.12]);
  const textShiftY = useTransform(scrollYProgress, [0, 1], [18, -16]);

  return (
    <ScrollReveal>
      <div
        ref={ref}
        className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center bg-[#12221F] border border-[#D4AF37]/25 p-6 lg:p-8"
      >
        <div className={`lg:col-span-7 ${reversed ? 'lg:order-2' : 'lg:order-1'}`}>
          <div className="group overflow-hidden bg-[#0B1614]">
            <motion.div style={{ scale: imageDepthScale }} className="will-change-transform">
              <HotelPhoto
                photo={chapter.photo}
                hoverZoom
                className="aspect-[16/10] w-full"
              />
            </motion.div>
          </div>
        </div>

        <motion.div
          style={{ y: textShiftY }}
          className={`lg:col-span-5 ${reversed ? 'lg:order-1' : 'lg:order-2'}`}
        >
          <ScrollReveal delay={100}>
            <p className="text-xs tracking-[0.2em] uppercase text-[#D4AF37] font-medium tabular-nums">
              {chapter.index}. {chapter.eyebrow}
            </p>
            <h3 className="mt-3 font-serif text-2xl sm:text-3xl text-[#D4AF37] leading-snug">
              {chapter.title}
            </h3>
            <p className="mt-4 text-sm sm:text-base text-[#F6F4EF]/85 leading-relaxed">
              {chapter.description}
            </p>
            <div className="mt-6 pt-4 border-t border-[#D4AF37]/20 text-xs text-[#F6F4EF]/70">
              {chapter.detail}
            </div>
          </ScrollReveal>
        </motion.div>
      </div>
    </ScrollReveal>
  );
}
