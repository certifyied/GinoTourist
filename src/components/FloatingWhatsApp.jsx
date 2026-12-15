
import React from 'react';
import { hotelInfo } from '../data/hotelData';

export default function FloatingWhatsApp() {
  const whatsappUrl = `https://wa.me/${hotelInfo.whatsapp.replace(
    /[^0-9]/g,
    ''
  )}?text=${encodeURIComponent(
    'Hello Gino Tourist Home, I would like to inquire about room availability.'
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-6 right-5 z-[60] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_5px_20px_rgba(37,211,102,0.35)] transition-all duration-300 hover:scale-110 hover:bg-[#1FBD5B] active:scale-95 sm:bottom-8 sm:right-8"
    >
      {/* WhatsApp logo with phone */}
      <svg
        viewBox="0 0 32 32"
        className="h-9 w-9 fill-current"
        aria-hidden="true"
      >
        <path d="M16.04 3C9.02 3 3.31 8.7 3.31 15.72c0 2.24.59 4.43 1.71 6.36L3.2 28.8l6.88-1.8a12.7 12.7 0 0 0 5.96 1.48h.01c7.02 0 12.73-5.7 12.73-12.72A12.65 12.65 0 0 0 16.04 3Zm0 23.33c-1.87 0-3.7-.5-5.29-1.45l-.38-.22-4.08 1.07 1.09-3.98-.25-.41a10.56 10.56 0 0 1-1.62-5.62c0-5.82 4.74-10.56 10.57-10.56a10.5 10.5 0 0 1 7.47 3.1 10.5 10.5 0 0 1 3.09 7.47c0 5.82-4.74 10.56-10.6 10.56Zm5.8-7.91c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.71.16-.21.32-.82 1.04-1 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.6-.95-.85-1.6-1.9-1.79-2.22-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.72-.98-2.36-.26-.62-.52-.54-.71-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.11 1.09-1.11 2.65s1.14 3.08 1.3 3.29c.16.21 2.24 3.42 5.43 4.8.76.33 1.35.53 1.81.68.76.24 1.45.21 2 .13.61-.09 1.89-.77 2.15-1.51.27-.74.27-1.37.19-1.51-.08-.13-.29-.21-.61-.37Z" />
      </svg>

      <span className="absolute right-full mr-3 whitespace-nowrap rounded-lg bg-white px-3 py-2 text-xs font-semibold text-[#354637] opacity-0 shadow-md transition-opacity duration-300 group-hover:opacity-100">
        Chat with us
      </span>
    </a>
  );
}
