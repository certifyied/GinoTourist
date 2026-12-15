
import React, { useState } from 'react';
import {
  BedDouble,
  CalendarDays,
  Users,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { roomCategories } from '../data/hotelData';

export default function BookingBar({ onCheckAvailability }) {

  const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const today = formatDate(new Date());

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  const [selectedRoom, setSelectedRoom] = useState(roomCategories[0].id);
  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(formatDate(tomorrow));
  const [guests, setGuests] = useState('2');

  // Handle check-in changes
  const handleCheckIn = (value) => {
    if (!value) return;

    setCheckIn(value);

    if (value >= checkOut) {
      const nextDate = new Date(`${value}T12:00:00`);
      nextDate.setDate(nextDate.getDate() + 1);
      setCheckOut(formatDate(nextDate));
    }
  };

  // Handle booking submission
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

    onCheckAvailability({
      roomId: selectedRoom,
      checkIn,
      checkOut,
      guests: parseInt(guests, 10),
    });
  };

  const fieldClass =
    "w-full bg-transparent text-sm font-semibold text-[#293329] focus:outline-none cursor-pointer";

  const labelClass =
    "block text-[9px] font-bold tracking-[0.16em] text-[#8A887E] uppercase mb-1.5";

  return (
    <section className="relative z-30 w-full px-4 sm:px-6 -mt-14 sm:-mt-16 lg:-mt-[58px] -mb-14 sm:-mb-16 lg:-mb-[58px]">

      <div className="max-w-6xl mx-auto">

        {/* Premium Floating Booking Panel */}
        <div className="relative bg-white rounded-[16px] border border-[#E9E2D6] shadow-[0_15px_45px_rgba(35,42,32,0.12)] p-3 sm:p-4 lg:px-5 lg:py-4">

          {/* Champagne Accent */}
          <div className="absolute top-0 left-8 right-8 h-[2px] bg-gradient-to-r from-transparent via-[#B69A66] to-transparent rounded-full" />

          <form onSubmit={handleSubmit}>

            <div className="grid grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_0.85fr_auto] items-center gap-y-4 lg:gap-y-0">

              {/* Room Type */}
              <div className="col-span-2 lg:col-span-1 flex items-center gap-3 px-2 sm:px-3 lg:border-r border-[#EAE6DE] min-w-0">

                <div className="w-9 h-9 rounded-full bg-[#F4F2EB] flex items-center justify-center shrink-0">
                  <BedDouble className="w-[17px] h-[17px] text-[#68765D]" />
                </div>

                <div className="flex-1 min-w-0">
                  <label className={labelClass}>
                    Accommodation
                  </label>

                  <select
                    value={selectedRoom}
                    onChange={(e) => setSelectedRoom(e.target.value)}
                    className={fieldClass}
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
                        In-House Dining Reservation
                      </option>
                    </optgroup>
                  </select>
                </div>
              </div>

              {/* Check-In */}
              <div className="flex items-center gap-2.5 px-2 sm:px-3 lg:border-r border-[#EAE6DE] min-w-0">

                <CalendarDays className="w-[17px] h-[17px] text-[#68765D] shrink-0" />

                <div className="flex-1 min-w-0">
                  <label className={labelClass}>
                    Check-In
                  </label>

                  <input
                    type="date"
                    min={today}
                    value={checkIn}
                    onChange={(e) => handleCheckIn(e.target.value)}
                    required
                    className={fieldClass + " text-xs sm:text-sm"}
                  />
                </div>
              </div>

              {/* Check-Out */}
              <div className="flex items-center gap-2.5 px-2 sm:px-3 lg:border-r border-[#EAE6DE] min-w-0">

                <CalendarDays className="w-[17px] h-[17px] text-[#68765D] shrink-0" />

                <div className="flex-1 min-w-0">
                  <label className={labelClass}>
                    Check-Out
                  </label>

                  <input
                    type="date"
                    min={checkIn || today}
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    required
                    className={fieldClass + " text-xs sm:text-sm"}
                  />
                </div>
              </div>

              {/* Guests */}
              <div className="flex items-center gap-2.5 px-2 sm:px-3 lg:border-r border-[#EAE6DE] min-w-0">

                <Users className="w-[17px] h-[17px] text-[#68765D] shrink-0" />

                <div className="flex-1 min-w-0">
                  <label className={labelClass}>
                    Guests
                  </label>

                  <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className={fieldClass}
                  >
                    <option value="1">1 Adult</option>
                    <option value="2">2 Adults</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                  </select>
                </div>
              </div>

              {/* Availability Button */}
              <div className="col-span-2 lg:col-span-1 px-1 sm:px-2 lg:pl-4 lg:pr-0">

                <button
                  type="submit"
                  className="group w-full lg:min-w-[175px] px-5 py-3.5 bg-[#40543F] hover:bg-[#30432F] text-white rounded-[10px] flex items-center justify-center gap-3 text-[10px] sm:text-[11px] font-bold tracking-[0.12em] uppercase shadow-sm transition-all duration-300 hover:shadow-lg active:scale-[0.98] cursor-pointer"
                >
                  <span>Check Availability</span>

                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </button>

              </div>

            </div>

            {/* Trust Footer */}
            <div className="mt-3 pt-3 border-t border-[#F0EDE7] flex flex-wrap items-center justify-center sm:justify-between gap-2 px-2">

              <span className="flex items-center gap-1.5 text-[9px] sm:text-[10px] text-[#77796F] tracking-wide">
                <ShieldCheck className="w-3.5 h-3.5 text-[#71836A]" />
                DIRECT RESERVATIONS · PERSONALIZED SERVICE
              </span>

              <span className="text-[9px] sm:text-[10px] text-[#77796F] tracking-wide">
                CHECK-IN 12:00 PM · CHECK-OUT 11:00 AM
              </span>

            </div>

          </form>
        </div>
      </div>
    </section>
  );
}
