import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ROOM_CATEGORIES, type RoomCategoryId, type RoomOffering } from '../data/hotelData';
import { HotelPhoto } from './HotelPhoto';
import { ScrollReveal } from './ScrollReveal';

interface InteractiveRoomsProps {
  onReserveRoom: (roomId: string) => void;
}

export function InteractiveRooms({ onReserveRoom }: InteractiveRoomsProps) {
  const [activeCategory, setActiveCategory] = useState<RoomCategoryId>('classiques');
  const currentCategory =
    ROOM_CATEGORIES.find((cat) => cat.id === activeCategory) ?? ROOM_CATEGORIES[0];

  const [selectedRoomId, setSelectedRoomId] = useState<string>(currentCategory.items[0].id);

  const handleCategoryChange = (id: RoomCategoryId) => {
    setActiveCategory(id);
    const nextCat = ROOM_CATEGORIES.find((c) => c.id === id);
    if (nextCat && nextCat.items.length > 0) {
      setSelectedRoomId(nextCat.items[0].id);
    }
  };

  const activeRoom: RoomOffering =
    currentCategory.items.find((item) => item.id === selectedRoomId) ?? currentCategory.items[0];

  return (
    <section
      id="chambres"
      className="py-24 lg:py-32 bg-[#0B1614] text-[#F6F4EF] border-t border-[#D4AF37]/15"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        {/* Editorial Heading */}
        <ScrollReveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-10 border-b border-[#D4AF37]/20">
          <div>
            <p className="text-xs tracking-[0.22em] uppercase text-[#D4AF37] font-medium">
              Hébergements &amp; Offres Directes
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#D4AF37]">
              Nos Chambres &amp; Suites
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#F6F4EF]/80 leading-relaxed">
            Explorez chaque catégorie et sélectionnez une chambre ou un coffret séjour pour découvrir ses équipements et réserver sans commission.
          </p>
        </ScrollReveal>

        {/* Interactive Category Tabs */}
        <ScrollReveal delay={80}>
          <div
            className="mt-8 flex flex-wrap items-center gap-2 sm:gap-4 border-b border-[#D4AF37]/15 pb-4"
            role="tablist"
            aria-label="Catégories de chambres et offres séjour"
          >
            {ROOM_CATEGORIES.map((category) => {
              const isActive = category.id === activeCategory;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(category.id)}
                  className={`px-5 py-2.5 text-sm font-medium transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${
                    isActive
                      ? 'bg-[#D4AF37] text-[#0B1614]'
                      : 'bg-[#12221F] text-[#F6F4EF]/80 hover:text-[#F6F4EF] border border-[#D4AF37]/25'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Rooms Grid: Selection on Left, Sticky Room Preview on Right */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <ScrollReveal className="lg:col-span-7" delay={100}>
            <p className="text-xs text-[#F6F4EF]/70 mb-6">{currentCategory.subtitle}</p>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentCategory.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                className="divide-y divide-[#D4AF37]/15 border-t border-b border-[#D4AF37]/15"
              >
                {currentCategory.items.map((room) => {
                  const isSelected = activeRoom.id === room.id;
                  return (
                    <button
                      key={room.id}
                      type="button"
                      onMouseEnter={() => setSelectedRoomId(room.id)}
                      onFocus={() => setSelectedRoomId(room.id)}
                      onClick={() => setSelectedRoomId(room.id)}
                      className={`w-full text-left py-6 px-4 -mx-4 transition-colors duration-200 cursor-pointer block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37] ${
                        isSelected ? 'bg-[#12221F]' : 'hover:bg-[#12221F]/65'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-serif text-lg sm:text-xl text-[#D4AF37] font-medium">
                          {room.name}
                        </h3>
                        <span className="font-serif text-lg sm:text-xl text-[#D4AF37] font-semibold tabular-nums shrink-0">
                          {room.priceLabel}
                        </span>
                      </div>
                      <p className="mt-2 text-sm text-[#F6F4EF]/85 leading-relaxed max-w-xl">
                        {room.summary}
                      </p>
                      <p className="mt-3 text-xs text-[#D4AF37]/90">
                        {room.amenities.join(' · ')}
                      </p>
                    </button>
                  );
                })}
              </motion.div>
            </AnimatePresence>
          </ScrollReveal>

          {/* Sticky Editorial Room Preview Card */}
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <ScrollReveal delay={140}>
              <div className="bg-[#12221F] border border-[#D4AF37]/30 p-4 sm:p-5 text-[#F6F4EF]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeRoom.id}
                    initial={{ opacity: 0.5, scale: 0.99 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.5 }}
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="group">
                      <HotelPhoto
                        photo={activeRoom.photo}
                        hoverZoom
                        className="aspect-[4/3] w-full"
                      />
                    </div>
                    <div className="pt-5 pb-2 px-1">
                      <p className="text-xs text-[#F6F4EF]/65 tabular-nums">
                        {activeRoom.surface}
                        <span className="mx-2" aria-hidden="true">·</span>
                        {activeRoom.capacity}
                      </p>
                      <div className="mt-1.5 flex items-baseline justify-between gap-4">
                        <h4 className="font-serif text-xl text-[#D4AF37]">{activeRoom.name}</h4>
                        <span className="font-serif text-lg text-[#D4AF37] tabular-nums shrink-0">
                          {activeRoom.priceLabel}
                        </span>
                      </div>
                      <p className="mt-2 text-xs sm:text-sm text-[#F6F4EF]/85 leading-relaxed">
                        {activeRoom.summary}
                      </p>
                      <p className="mt-3 pt-3 border-t border-[#D4AF37]/15 text-xs text-[#D4AF37]/90">
                        {activeRoom.amenities.join(' · ')}
                      </p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-5 flex items-center justify-between gap-4 text-xs text-[#F6F4EF]/75">
                <span>Meilleur tarif direct sans commission</span>
                <button
                  type="button"
                  onClick={() => onReserveRoom(activeRoom.id)}
                  className="px-4 py-2 bg-[#D4AF37] text-[#0B1614] font-medium hover:bg-[#E2C258] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {activeRoom.isPackage ? 'Réserver ce séjour' : 'Réserver cette chambre'}
                </button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
