
import React, { useState } from 'react';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WelcomeStory from './components/WelcomeStory';
import AmenitiesShowcase from './components/AmenitiesShowcase';
import RoomsSection from './components/RoomsSection';
import DiningSection from './components/DiningSection';
import BanquetsSection from './components/BanquetsSection';
import GallerySection from './components/GallerySection';
import ReviewsSection from './components/ReviewsSection';
import FaqSection from './components/FaqSection';
import CtaBanner from './components/CtaBanner';
import Footer from './components/Footer';
import RoomModal from './components/RoomModal';
import BookingModal from './components/BookingModal';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingRoomId, setBookingRoomId] = useState(null);
  const [bookingDates, setBookingDates] = useState(null);

  const handleOpenBooking = (roomId = null, dates = null) => {
    setBookingRoomId(roomId);

    if (dates) setBookingDates(dates);

    setBookingOpen(true);
  };

  const handleCloseBooking = () => {
    setBookingOpen(false);
    setBookingRoomId(null);
    setBookingDates(null);
  };

  const handleCheckAvailability = (searchParams) => {
    setBookingRoomId(searchParams.roomId);

    setBookingDates({
      checkIn: searchParams.checkIn,
      checkOut: searchParams.checkOut,
      guests: searchParams.guests,
    });

    setBookingOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1E251E] font-sans">

      {/* Navbar */}
      <Navbar onOpenBooking={() => handleOpenBooking()} />

      {/* Floating WhatsApp Button */}
      <FloatingWhatsApp />

      <main className="flex-1">

        {/* Hero */}
        <Hero
          onCheckAvailability={handleCheckAvailability}
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* Welcome Story */}
        <WelcomeStory onOpenBooking={() => handleOpenBooking()} />

        {/* Accommodations */}
        <RoomsSection
          onSelectRoom={(room) => setSelectedRoom(room)}
        />

        {/* Amenities */}
        <AmenitiesShowcase
          onOpenBooking={() => handleOpenBooking()}
        />

        {/* Restaurant & Dining */}
        <DiningSection
          onOpenBooking={(type) => handleOpenBooking(type)}
        />

        {/* Banquets & Conferences */}
        <BanquetsSection
          onOpenBooking={(type) => handleOpenBooking(type)}
        />

        {/* Gallery */}
        <GallerySection />

        {/* Reviews */}
        <ReviewsSection />

        {/* Frequently Asked Questions */}
        <FaqSection />

        {/* Call to Action */}
        <CtaBanner
          onOpenBooking={() => handleOpenBooking()}
        />

      </main>

      {/* Footer */}
      <Footer />

      {/* Room Details Modal */}
      {selectedRoom && (
        <RoomModal
          room={selectedRoom}
          onClose={() => setSelectedRoom(null)}
          onBookRoom={(roomId) => {
            setSelectedRoom(null);
            handleOpenBooking(roomId);
          }}
        />
      )}

      {/* Booking Modal */}
      {bookingOpen && (
        <BookingModal
          initialRoomId={bookingRoomId}
          initialDates={bookingDates}
          onClose={handleCloseBooking}
        />
      )}

    </div>
  );
}
