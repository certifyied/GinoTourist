
import React, { useState } from 'react';
import {
  BedDouble,
  CalendarDays,
  Users,
  ArrowRight,
  ShieldCheck,
  MessageCircle,
  Phone,
  Car,
  Bath,
  ConciergeBell,
  Tag,
  CheckCircle2,
} from 'lucide-react';

import { roomCategories } from '../data/hotelData';

export default function Hero({ onCheckAvailability, onOpenBooking }) {
  const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const today = formatDate(new Date());

  const tomorrowDate = new Date();
  tomorrowDate.setDate(tomorrowDate.getDate() + 1);

  const [selectedRoom, setSelectedRoom] = useState(roomCategories[0].id);
  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(formatDate(tomorrowDate));
  const [guests, setGuests] = useState('2');

  const handleCheckIn = (value) => {
    if (!value) return;

    setCheckIn(value);

    if (value >= checkOut) {
      const nextDate = new Date(`${value}T12:00:00`);
      nextDate.setDate(nextDate.getDate() + 1);
      setCheckOut(formatDate(nextDate));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (checkIn < today) {
      alert('Check-in date cannot be in the past.');
      return;
    }

    if (checkOut <= checkIn) {
      alert('Check-out must be after check-in.');
      return;
    }

    onCheckAvailability?.({
      roomId: selectedRoom,
      checkIn,
      checkOut,
      guests: parseInt(guests, 10),
    });
  };

  const highlights = [
    {
      icon: Bath,
      title: 'Clean Attached Bathrooms',
    },
    {
      icon: Car,
      title: 'On-Site Vehicle Parking',
    },
    {
      icon: ConciergeBell,
      title: '24/7 Front Desk',
    },
  ];

  return (
    <section
      id="hero"
      className="relative w-full min-h-[850px] lg:min-h-[100svh] flex items-center overflow-hidden bg-[#202A20]"
    >
      {/* Background Image */}
      <img
        src="/images/gino/gino_01_1dUKQXr5.jpg"
        alt="Gino Tourist Home"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Background Overlay */}
      <div className="absolute inset-0 bg-black/45" />

      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/50 to-black/30" />

      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-32 pb-16 lg:pt-36 lg:pb-20">

        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-16 items-center">

          {/* LEFT SIDE - HOTEL INTRODUCTION */}
          <div className="max-w-[620px]">

            {/* Welcome Label */}
            <div className="flex items-center gap-3 mb-6">
              <span className="w-10 h-[1px] bg-[#D8BD8C]" />

              <p className="text-[#E6D2AC] text-[10px] sm:text-xs font-semibold tracking-[0.25em] uppercase">
                Welcome to Gino Tourist Home
              </p>
            </div>

            {/* Main Heading */}
            <h1 className="text-white text-4xl sm:text-5xl lg:text-[64px] leading-[1.1] font-semibold tracking-tight">
              A Comfortable Stay,
              <span className="block text-[#E6D2AC] mt-2">
                A Memorable Experience.
              </span>
            </h1>

            {/* Description */}
            <p className="text-white/80 text-sm sm:text-base leading-7 mt-6 max-w-[490px]">
              Experience thoughtful hospitality, relaxing comfort and a
              welcoming atmosphere at Gino Tourist Home. Make every stay
              comfortable, convenient and memorable.
            </p>

            {/* Original CTA Items */}
            <div className="flex flex-wrap items-center gap-3 mt-8">

              <button
                type="button"
                onClick={() => onOpenBooking?.()}
                className="group inline-flex items-center gap-3 bg-[#D8BD8C] hover:bg-[#C8AA76] text-[#263326] px-6 py-3.5 rounded-full text-[10px] sm:text-xs font-bold tracking-[0.12em] uppercase transition-all duration-300 shadow-lg"
              >
                Check Rates & Book

                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="https://wa.me/919847012345?text=Hello%20Gino%20Tourist%20Home%2C%20I%20would%20like%20to%20inquire%20about%20room%20availability."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/40 hover:border-white text-white px-5 py-3.5 rounded-full text-[10px] sm:text-xs font-semibold tracking-wide transition-all duration-300 hover:bg-white/10"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Desk
              </a>

              <a
                href="tel:+919847012345"
                className="inline-flex items-center gap-2 text-white/90 hover:text-[#E6D2AC] px-2 py-3 text-xs font-semibold transition-colors"
              >
                <Phone className="w-4 h-4" />
                Call: +91 98470 12345
              </a>

            </div>

            {/* Original Hotel Highlights */}
            <div className="mt-9 pt-6 border-t border-white/20">

              <div className="flex items-center gap-2 mb-5">
                <Tag className="w-4 h-4 text-[#D8BD8C]" />

                <p className="text-[#E6D2AC] text-[10px] font-bold tracking-[0.18em] uppercase">
                  Direct Desk Pricing
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

                {highlights.map((item, index) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={index}
                      className="flex items-center gap-3"
                    >
                      <div className="w-9 h-9 shrink-0 rounded-full bg-white/10 border border-white/15 flex items-center justify-center">
                        <Icon className="w-4 h-4 text-[#E6D2AC]" />
                      </div>

                      <p className="text-white/90 text-[11px] sm:text-xs font-medium leading-5">
                        {item.title}
                      </p>
                    </div>
                  );
                })}

              </div>
            </div>

          </div>

          {/* RIGHT SIDE - BOOKING CONTAINER */}
          <div className="w-full max-w-[440px] lg:ml-auto">

            <div className="relative bg-[#FAF8F2]/95 backdrop-blur-xl border border-white/60 rounded-2xl shadow-[0_25px_70px_rgba(0,0,0,0.3)] p-5 sm:p-7">

              {/* Top Accent */}
              <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-[#B69A66] to-transparent" />

              {/* Header */}
              <div className="flex justify-between items-center mb-6">

                <div>
                  <p className="text-[#929083] text-[9px] font-bold tracking-[0.2em] uppercase mb-1">
                    Your stay starts here
                  </p>

                  <h2 className="text-[#293329] text-2xl font-semibold">
                    Check Availability
                  </h2>
                </div>

                <div className="w-11 h-11 rounded-full bg-[#EAEDE4] flex items-center justify-center">
                  <BedDouble className="w-5 h-5 text-[#53664C]" />
                </div>

              </div>

              <form onSubmit={handleSubmit} className="space-y-4">

                {/* Room */}
                <div>
                  <label className="block text-[9px] font-bold tracking-[0.16em] text-[#85857A] uppercase mb-2">
                    Room Category
                  </label>

                  <div className="relative">
                    <BedDouble className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#75816D] pointer-events-none" />

                    <select
                      value={selectedRoom}
                      onChange={(e) => setSelectedRoom(e.target.value)}
                      className="w-full appearance-none bg-white border border-[#E8E4DA] rounded-lg py-3.5 pl-10 pr-3 text-sm font-medium text-[#293329] outline-none focus:border-[#71836A]"
                    >
                      <optgroup label="Room Categories">
                        {roomCategories.map((room) => (
                          <option key={room.id} value={room.id}>
                            {room.name} — ₹{room.price.toLocaleString('en-IN')}/night
                          </option>
                        ))}
                      </optgroup>

                      <optgroup label="Other Reservations">
                        <option value="grand-banquet">
                          Conference & Meeting Hall
                        </option>
                        <option value="dining-reservation">
                          Dining Reservation
                        </option>
                      </optgroup>
                    </select>
                  </div>
                </div>

                {/* Check-in and Check-out */}
                <div className="grid grid-cols-2 gap-3">

                  <div>
                    <label className="block text-[9px] font-bold tracking-[0.16em] text-[#85857A] uppercase mb-2">
                      Check-In
                    </label>

                    <div className="relative">
                      <CalendarDays className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#75816D] pointer-events-none" />

                      <input
                        type="date"
                        min={today}
                        value={checkIn}
                        onChange={(e) => handleCheckIn(e.target.value)}
                        required
                        className="w-full min-w-0 bg-white border border-[#E8E4DA] rounded-lg py-3.5 pl-9 pr-1 text-xs font-medium text-[#293329] outline-none focus:border-[#71836A]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[9px] font-bold tracking-[0.16em] text-[#85857A] uppercase mb-2">
                      Check-Out
                    </label>

                    <div className="relative">
                      <CalendarDays className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#75816D] pointer-events-none" />

                      <input
                        type="date"
                        min={checkIn || today}
                        value={checkOut}
                        onChange={(e) => setCheckOut(e.target.value)}
                        required
                        className="w-full min-w-0 bg-white border border-[#E8E4DA] rounded-lg py-3.5 pl-9 pr-1 text-xs font-medium text-[#293329] outline-none focus:border-[#71836A]"
                      />
                    </div>
                  </div>

                </div>

                {/* Guests */}
                <div>
                  <label className="block text-[9px] font-bold tracking-[0.16em] text-[#85857A] uppercase mb-2">
                    Guests
                  </label>

                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#75816D] pointer-events-none" />

                    <select
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full appearance-none bg-white border border-[#E8E4DA] rounded-lg py-3.5 pl-10 pr-3 text-sm font-medium text-[#293329] outline-none focus:border-[#71836A]"
                    >
                      <option value="1">1 Guest</option>
                      <option value="2">2 Guests</option>
                      <option value="3">3 Guests</option>
                      <option value="4">4 Guests</option>
                    </select>
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="group w-full bg-[#40543F] hover:bg-[#30432F] text-white rounded-lg py-4 px-5 flex items-center justify-center gap-3 text-[10px] sm:text-xs font-bold tracking-[0.14em] uppercase shadow-md hover:shadow-lg transition-all duration-300 active:scale-[0.98]"
                >
                  Check Rates & Availability

                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

              </form>

              {/* Trust Footer */}
              <div className="flex items-center justify-center gap-2 mt-5 pt-4 border-t border-[#EAE6DE]">
                <ShieldCheck className="w-4 h-4 text-[#71836A]" />

                <p className="text-[9px] text-[#77796F] tracking-wide">
                  DIRECT BOOKING · PERSONALIZED SERVICE
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
