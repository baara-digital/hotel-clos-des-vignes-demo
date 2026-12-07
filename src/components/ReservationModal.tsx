import { useEffect, useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, Copy, Mail, Phone, ShieldCheck } from 'lucide-react';
import { ALL_ROOM_OFFERINGS, HOTEL_INFO } from '../data/hotelData';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedRoomId?: string;
}

function addDaysISO(baseDateStr: string, days: number): string {
  const date = new Date(`${baseDateStr}T12:00:00`);
  date.setDate(date.getDate() + days);
  return date.toISOString().split('T')[0];
}

function getTomorrowISO(): string {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  return date.toISOString().split('T')[0];
}

function computeNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0;
  const start = new Date(`${checkIn}T12:00:00`).getTime();
  const end = new Date(`${checkOut}T12:00:00`).getTime();
  const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 0;
}

export function ReservationModal({
  isOpen,
  onClose,
  preselectedRoomId,
}: ReservationModalProps) {
  const initialCheckIn = getTomorrowISO();
  const [checkIn, setCheckIn] = useState(initialCheckIn);
  const [checkOut, setCheckOut] = useState(() => addDaysISO(initialCheckIn, 2));
  const [roomId, setRoomId] = useState(preselectedRoomId || ALL_ROOM_OFFERINGS[0].id);
  const [adults, setAdults] = useState('2');
  const [children, setChildren] = useState('0');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedRoomId) {
      setRoomId(preselectedRoomId);
    }
  }, [preselectedRoomId]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const selectedRoom =
    ALL_ROOM_OFFERINGS.find((r) => r.id === roomId) ?? ALL_ROOM_OFFERINGS[0];
  const nightsCount = computeNights(checkIn, checkOut);

  const estimatedTotal = selectedRoom.isPackage
    ? selectedRoom.nightlyRate
    : nightsCount > 0
      ? selectedRoom.nightlyRate * nightsCount
      : selectedRoom.nightlyRate;

  const handleCheckInChange = (nextCheckIn: string) => {
    setCheckIn(nextCheckIn);
    if (nextCheckIn && (!checkOut || computeNights(nextCheckIn, checkOut) < 1)) {
      setCheckOut(addDaysISO(nextCheckIn, selectedRoom.packageNights ?? 2));
    }
  };

  const formattedMessage = () => {
    const childrenLabel =
      children === '0' ? '0 enfant' : `${children} ${children === '1' ? 'enfant' : 'enfants'}`;
    const stayDuration =
      nightsCount > 0 ? `${nightsCount} ${nightsCount === 1 ? 'nuit' : 'nuits'}` : 'À préciser';

    return [
      `Demande de réservation en direct — ${HOTEL_INFO.name}`,
      `Hébergement : ${selectedRoom.name} (${selectedRoom.priceLabel})`,
      `Arrivée (Check-in ${HOTEL_INFO.checkIn}) : ${checkIn}`,
      `Départ (Check-out ${HOTEL_INFO.checkOut}) : ${checkOut} (${stayDuration})`,
      `Voyageurs : ${adults} ${adults === '1' ? 'adulte' : 'adultes'}, ${childrenLabel}`,
      `Tarif direct estimé (sans commission) : ${estimatedTotal} €`,
      `Nom : ${name}`,
      `E-mail : ${email}`,
      notes ? `Précisions : ${notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');
  };

  const mailtoHref = () => {
    const subject = encodeURIComponent(
      `Réservation directe — ${selectedRoom.name} · ${checkIn} au ${checkOut} (${name || 'Voyageur'})`
    );
    const body = encodeURIComponent(formattedMessage());
    return `mailto:${HOTEL_INFO.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!checkIn || !checkOut) {
      setError("Veuillez sélectionner vos dates d'arrivée et de départ.");
      return;
    }
    if (nightsCount < 1) {
      setError('La date de départ doit être postérieure à la date d’arrivée.');
      return;
    }
    if (!name.trim() || !email.trim()) {
      setError('Merci de renseigner votre nom complet et votre adresse e-mail.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Veuillez saisir une adresse e-mail valide.');
      return;
    }

    setSubmitted(true);
    window.location.href = mailtoHref();
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B1614]/88 backdrop-blur-sm overflow-y-auto"
          onClick={resetAndClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="reservation-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl bg-[#12221F] text-[#F6F4EF] border border-[#D4AF37]/40 p-6 sm:p-10 shadow-2xl my-auto"
          >
            <button
              type="button"
              onClick={resetAndClose}
              aria-label="Fermer la fenêtre de réservation"
              className="absolute top-5 right-5 w-10 h-10 flex items-center justify-center text-[#F6F4EF]/75 hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <p className="text-xs tracking-[0.22em] uppercase text-[#D4AF37] font-medium">
              {HOTEL_INFO.address} · {HOTEL_INFO.postalCity}
            </p>
            <h2
              id="reservation-modal-title"
              className="mt-2 font-serif text-2xl sm:text-3xl text-[#D4AF37]"
            >
              Réserver votre Séjour
            </h2>
            <p className="mt-2 flex items-center gap-2 text-xs sm:text-sm text-[#D4AF37] font-medium">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Réservation en direct — Meilleur tarif garanti sans commission</span>
            </p>
            <p className="mt-1 text-xs text-[#F6F4EF]/70 tabular-nums">
              Check-in {HOTEL_INFO.checkIn} · Check-out {HOTEL_INFO.checkOut}
            </p>

            {submitted ? (
              <div className="mt-7 space-y-6">
                <div className="p-5 bg-[#0B1614] border border-[#D4AF37]/40">
                  <div className="flex items-center gap-2.5 text-[#D4AF37] font-medium">
                    <Check className="w-5 h-5 text-[#D4AF37]" />
                    <span>Votre demande de séjour direct est prête</span>
                  </div>
                  <p className="mt-2 text-sm text-[#F6F4EF]/85 leading-relaxed">
                    Votre messagerie a été sollicitée vers{' '}
                    <span className="font-medium text-[#D4AF37]">{HOTEL_INFO.email}</span>.
                    Vous pouvez également copier ce récapitulatif ou joindre la réception.
                  </p>
                  <pre className="mt-4 p-3.5 bg-[#12221F] text-xs text-[#F6F4EF]/90 whitespace-pre-wrap font-sans border border-[#D4AF37]/20">
                    {formattedMessage()}
                  </pre>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={mailtoHref()}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#D4AF37] text-[#0B1614] text-sm font-medium hover:bg-[#E2C258] transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Renvoyer par e-mail</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#0B1614] border border-[#D4AF37]/30 text-sm text-[#F6F4EF] font-medium hover:border-[#D4AF37] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Copy className="w-4 h-4" />
                    <span>{copied ? 'Copié' : 'Copier le récapitulatif'}</span>
                  </button>
                  <a
                    href={HOTEL_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-[#D4AF37] hover:underline tabular-nums whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{HOTEL_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="stay-checkin"
                      className="block text-xs font-medium text-[#F6F4EF]/85 mb-1.5"
                    >
                      Date d&apos;arrivée
                    </label>
                    <input
                      id="stay-checkin"
                      type="date"
                      required
                      min={getTomorrowISO()}
                      value={checkIn}
                      onChange={(e) => handleCheckInChange(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#0B1614] border border-[#D4AF37]/25 text-sm text-[#F6F4EF] [color-scheme:dark] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="stay-checkout"
                      className="block text-xs font-medium text-[#F6F4EF]/85 mb-1.5"
                    >
                      Date de départ
                    </label>
                    <input
                      id="stay-checkout"
                      type="date"
                      required
                      min={checkIn ? addDaysISO(checkIn, 1) : getTomorrowISO()}
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#0B1614] border border-[#D4AF37]/25 text-sm text-[#F6F4EF] [color-scheme:dark] focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="stay-room"
                    className="block text-xs font-medium text-[#F6F4EF]/85 mb-1.5"
                  >
                    Choix de la chambre ou offre
                  </label>
                  <select
                    id="stay-room"
                    value={roomId}
                    onChange={(e) => setRoomId(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-[#0B1614] border border-[#D4AF37]/25 text-sm text-[#F6F4EF] focus:outline-none focus:border-[#D4AF37]"
                  >
                    {ALL_ROOM_OFFERINGS.map((room) => (
                      <option key={room.id} value={room.id}>
                        {room.name} — {room.priceLabel}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="stay-adults"
                      className="block text-xs font-medium text-[#F6F4EF]/85 mb-1.5"
                    >
                      Nombre d&apos;adultes
                    </label>
                    <select
                      id="stay-adults"
                      value={adults}
                      onChange={(e) => setAdults(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#0B1614] border border-[#D4AF37]/25 text-sm text-[#F6F4EF] focus:outline-none focus:border-[#D4AF37]"
                    >
                      {['1', '2', '3', '4'].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === '1' ? 'adulte' : 'adultes'}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="stay-children"
                      className="block text-xs font-medium text-[#F6F4EF]/85 mb-1.5"
                    >
                      Nombre d&apos;enfants
                    </label>
                    <select
                      id="stay-children"
                      value={children}
                      onChange={(e) => setChildren(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#0B1614] border border-[#D4AF37]/25 text-sm text-[#F6F4EF] focus:outline-none focus:border-[#D4AF37]"
                    >
                      {['0', '1', '2', '3'].map((n) => (
                        <option key={n} value={n}>
                          {n === '0' ? 'Aucun enfant' : `${n} ${n === '1' ? 'enfant' : 'enfants'}`}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="stay-name"
                      className="block text-xs font-medium text-[#F6F4EF]/85 mb-1.5"
                    >
                      Nom complet
                    </label>
                    <input
                      id="stay-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Élise Bernard"
                      className="w-full px-3.5 py-2.5 bg-[#0B1614] border border-[#D4AF37]/25 text-sm text-[#F6F4EF] placeholder:text-[#F6F4EF]/40 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="stay-email"
                      className="block text-xs font-medium text-[#F6F4EF]/85 mb-1.5"
                    >
                      E-mail
                    </label>
                    <input
                      id="stay-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="elise@exemple.fr"
                      className="w-full px-3.5 py-2.5 bg-[#0B1614] border border-[#D4AF37]/25 text-sm text-[#F6F4EF] placeholder:text-[#F6F4EF]/40 focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="stay-notes"
                    className="block text-xs font-medium text-[#F6F4EF]/85 mb-1.5"
                  >
                    Précisions (heure d&apos;arrivée, lit bébé, attention particulière)
                  </label>
                  <textarea
                    id="stay-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Arrivée souhaitée vers 16h30, préférence côté jardin..."
                    className="w-full px-3.5 py-2.5 bg-[#0B1614] border border-[#D4AF37]/25 text-sm text-[#F6F4EF] placeholder:text-[#F6F4EF]/40 focus:outline-none focus:border-[#D4AF37]"
                  />
                </div>

                {/* Live Direct Fare Summary */}
                <div className="px-4 py-3 bg-[#0B1614] border border-[#D4AF37]/25 flex items-center justify-between gap-4 text-xs">
                  <span className="text-[#F6F4EF]/80 tabular-nums">
                    {selectedRoom.isPackage
                      ? `${selectedRoom.name}`
                      : `${nightsCount > 0 ? nightsCount : 1} ${nightsCount === 1 ? 'nuit' : 'nuits'} · Tarif direct`}
                  </span>
                  <span className="font-serif text-lg text-[#D4AF37] tabular-nums shrink-0">
                    {estimatedTotal} €
                  </span>
                </div>

                {error && (
                  <p className="text-xs text-[#F2B8B5] font-medium" role="alert">
                    {error}
                  </p>
                )}

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="px-6 py-3.5 bg-[#D4AF37] text-[#0B1614] text-sm font-medium tracking-wide hover:bg-[#E2C258] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Confirmer la demande de séjour
                  </button>
                  <a
                    href={HOTEL_INFO.phoneHref}
                    className="text-xs text-[#F6F4EF]/80 hover:text-[#D4AF37] transition-colors tabular-nums whitespace-nowrap"
                  >
                    Ou appeler le {HOTEL_INFO.phoneDisplay}
                  </a>
                </div>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
