
import React from 'react';
import {
  Bed,
  Users,
  Maximize2,
  Check,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';

import { roomCategories, hotelInfo } from '../data/hotelData';

export default function RoomsSection({ onSelectRoom }) {
  return (
    <section
      id="rooms"
      className="bg-[#FAF7F2] py-16 font-sans lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

        {/* SECTION HEADER */}
        <div className="mb-10 flex flex-col justify-between gap-6 lg:mb-12 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-9 bg-[#A58A56]" />
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#8A754A]">
                Accommodation
              </span>
            </div>

            <h2 className="text-4xl font-semibold leading-tight tracking-tight text-[#263126] sm:text-5xl lg:text-6xl">
              A Comfortable Stay,
              <span className="block text-[#849078]">
                Thoughtfully Arranged.
              </span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#77766D] sm:text-base">
              Explore our room options and find the right space for your
              stay in Kakkanad, Kochi.
            </p>
          </div>

          {/* DIRECT TARIFF BOX */}
          <div className="flex items-center gap-3 rounded-xl border border-[#E8E0D2] bg-white p-4 shadow-sm lg:min-w-[250px]">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F1EBDD] text-[#806B42]">
              <Sparkles size={18} strokeWidth={1.5} />
            </div>

            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#91846B]">
                Direct Desk Tariff
              </p>
              <p className="mt-1 text-sm font-semibold text-[#354637]">
                Extra Bed: ₹{hotelInfo.extraPersonRate}
              </p>
              <p className="mt-1 text-[10px] text-[#88857B]">
                {hotelInfo.taxNote}
              </p>
            </div>
          </div>
        </div>

        {/* ROOM CARDS */}
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
          {roomCategories.map((room, index) => (
            <article
              key={room.id}
              className="group overflow-hidden rounded-2xl border border-[#E5DDCE] bg-white p-2 shadow-[0_5px_25px_rgba(40,48,34,0.06)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_14px_35px_rgba(40,48,34,0.12)]"
            >
              {/* ROOM IMAGE */}
              <div className="relative h-[200px] overflow-hidden rounded-xl bg-[#EAE5DA] sm:h-[220px]">
                <img
                  src={room.image}
                  alt={room.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10" />

                <span className="absolute left-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/40 bg-black/20 text-[10px] font-semibold text-white backdrop-blur-md">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <span
                  className={`absolute right-3 top-3 rounded-full px-3 py-1.5 text-[8px] font-bold uppercase tracking-wider ${
                    room.climateType === 'ac'
                      ? 'bg-[#354637]/95 text-white'
                      : 'bg-[#F2E8D5]/95 text-[#725E3B]'
                  }`}
                >
                  {room.climate}
                </span>

                <div className="absolute bottom-4 left-4 right-4">
                  <p className="mb-1 text-[8px] font-semibold uppercase tracking-[0.18em] text-white/75">
                    Gino Tourist Home
                  </p>
                  <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                    {room.name}
                  </h3>
                </div>
              </div>

              {/* ROOM DETAILS BOX */}
              <div className="flex flex-col p-4 sm:p-5">

                {/* SPECIFICATIONS */}
                <div className="grid grid-cols-3 divide-x divide-[#EAE4D9] rounded-xl border border-[#EEE8DD] bg-[#FAF8F3] py-3">
                  <div className="flex flex-col items-center gap-1.5 px-1 text-center">
                    <Bed size={17} strokeWidth={1.5} className="text-[#8A7955]" />
                    <span className="text-[10px] font-medium text-[#62665C]">
                      {room.bed}
                    </span>
                  </div>

                  <div className="flex flex-col items-center gap-1.5 px-1 text-center">
                    <Users size={17} strokeWidth={1.5} className="text-[#8A7955]" />
                    <span className="text-[10px] font-medium text-[#62665C]">
                      {room.capacity}
                    </span>
                  </div>

                  <div className="flex flex-col items-center gap-1.5 px-1 text-center">
                    <Maximize2 size={17} strokeWidth={1.5} className="text-[#8A7955]" />
                    <span className="text-[10px] font-medium text-[#62665C]">
                      {room.size}
                    </span>
                  </div>
                </div>

                {/* DESCRIPTION */}
                <p className="mt-4 min-h-[55px] text-xs leading-6 text-[#77766D]">
                  {room.description}
                </p>

                {/* FEATURES */}
                <div className="mt-3 space-y-2">
                  {room.features.slice(0, 2).map((feature, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-2 text-[11px] leading-5 text-[#596052]"
                    >
                      <Check size={14} className="mt-0.5 shrink-0 text-[#87916E]" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                {/* PRICE BOX */}
                <div className="mt-5 flex items-end justify-between gap-3 border-t border-[#EAE5DB] pt-4">
                  <div>
                    <p className="text-[8px] font-bold uppercase tracking-[0.17em] text-[#999184]">
                      Direct Room Tariff
                    </p>
                    <div className="mt-1 flex items-baseline gap-1.5">
                      <span className="text-2xl font-semibold tracking-tight text-[#354637]">
                        ₹{room.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-[10px] text-[#89877E]">
                        / night
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectRoom?.(room)}
                    className="flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#354637] px-4 py-3 text-[9px] font-bold uppercase tracking-[0.1em] text-white transition-all duration-300 hover:bg-[#253528] active:scale-[0.98]"
                  >
                    Explore
                    <ArrowUpRight size={14} />
                  </button>
                </div>

              </div>
            </article>
          ))}
        </div>

        {/* BOTTOM NOTE */}
        <div className="mt-10 border-t border-[#E5DED1] pt-6 text-center">
          <p className="text-[10px] uppercase tracking-[0.18em] text-[#898579]">
            Gino Tourist Home · Kakkanad, Kochi
          </p>
        </div>

      </div>
    </section>
  );
}
