
// import React, { useState } from 'react';
// import {
//   Bed,
//   Users,
//   Maximize2,
//   Check,
//   ArrowUpRight,
//   Sparkles,
// } from 'lucide-react';

// import { roomCategories, hotelInfo } from '../data/hotelData';

// export default function RoomsDesignPreview({ onSelectRoom }) {
//   const [design, setDesign] = useState('3');

//   const tabs = [
//     { id: '1', name: 'Editorial', number: '01' },
//     { id: '2', name: 'Horizontal', number: '02' },
//     { id: '3', name: 'Gallery', number: '03' },
//   ];

//   const RoomInfo = ({ room }) => (
//     <>
//       <div className="grid grid-cols-3 divide-x divide-[#E9E2D6] border-y border-[#E9E2D6] py-4">
//         <div className="flex flex-col items-center gap-2 px-2 text-center">
//           <Bed size={17} strokeWidth={1.5} className="text-[#8A7955]" />
//           <span className="text-[10px] font-medium text-[#62665C]">
//             {room.bed}
//           </span>
//         </div>

//         <div className="flex flex-col items-center gap-2 px-2 text-center">
//           <Users size={17} strokeWidth={1.5} className="text-[#8A7955]" />
//           <span className="text-[10px] font-medium text-[#62665C]">
//             {room.capacity}
//           </span>
//         </div>

//         <div className="flex flex-col items-center gap-2 px-2 text-center">
//           <Maximize2 size={17} strokeWidth={1.5} className="text-[#8A7955]" />
//           <span className="text-[10px] font-medium text-[#62665C]">
//             {room.size}
//           </span>
//         </div>
//       </div>

//       <p className="mt-5 text-sm leading-7 text-[#77776D]">
//         {room.description}
//       </p>

//       <div className="mt-5 space-y-3">
//         {room.features.slice(0, 3).map((feature, i) => (
//           <div
//             key={i}
//             className="flex items-center gap-2 text-xs text-[#596052]"
//           >
//             <Check size={14} className="shrink-0 text-[#87916E]" />
//             <span>{feature}</span>
//           </div>
//         ))}
//       </div>

//       <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#E9E2D6] pt-6">
//         <div>
//           <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#918979]">
//             Direct tariff
//           </p>
//           <p className="mt-1 font-editorial text-3xl text-[#354637]">
//             ₹{room.price.toLocaleString('en-IN')}
//             <span className="ml-1 text-xs text-[#88877D]">/ night</span>
//           </p>
//         </div>

//         <button
//           type="button"
//           onClick={() => onSelectRoom?.(room)}
//           className="flex items-center gap-2 bg-[#354637] px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-white transition hover:bg-[#253528]"
//         >
//           View Room
//           <ArrowUpRight size={15} />
//         </button>
//       </div>
//     </>
//   );

//   const SectionHeader = () => (
//     <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
//       <div className="max-w-2xl">
//         <div className="mb-5 flex items-center gap-3">
//           <span className="h-px w-9 bg-[#A58A56]" />
//           <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#8A754A]">
//             Accommodation
//           </span>
//         </div>

//         <h2 className="font-editorial text-4xl leading-tight text-[#263126] sm:text-5xl">
//           A Comfortable Stay,
//           <span className="block italic text-[#849078]">
//             Thoughtfully Arranged.
//           </span>
//         </h2>

//         <p className="mt-5 max-w-xl text-sm leading-7 text-[#77766D]">
//           Explore our room options and find the right space for your stay
//           in Kakkanad, Kochi.
//         </p>
//       </div>

//       <div className="border-l-2 border-[#B39A68] bg-white px-5 py-4">
//         <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#91846B]">
//           Direct desk information
//         </p>
//         <p className="mt-2 text-sm font-semibold text-[#354637]">
//           Extra Bed: ₹{hotelInfo.extraPersonRate}
//         </p>
//         <p className="mt-1 text-xs text-[#88857B]">
//           {hotelInfo.taxNote}
//         </p>
//       </div>
//     </div>
//   );

//   return (
//     <section
//       id="rooms"
//       className="bg-[#FAF7F2] py-20 lg:py-28"
//     >
//       <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">

//         {/* DESIGN SELECTOR */}
//         <div className="mb-12 flex flex-col gap-5 border-b border-[#E5DED1] pb-6 sm:flex-row sm:items-center sm:justify-between">
//           <div>
//             <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8A7955]">
//               Design exploration
//             </p>
//             <p className="mt-1 text-sm text-[#77766D]">
//               Compare three room presentation styles.
//             </p>
//           </div>

//           <div className="flex flex-wrap gap-2">
//             {tabs.map((tab) => (
//               <button
//                 key={tab.id}
//                 type="button"
//                 onClick={() => setDesign(tab.id)}
//                 className={`px-4 py-3 text-[10px] font-bold uppercase tracking-wider transition ${
//                   design === tab.id
//                     ? 'bg-[#354637] text-white'
//                     : 'border border-[#DED7CA] bg-white text-[#64685D] hover:border-[#354637]'
//                 }`}
//               >
//                 {tab.number} / {tab.name}
//               </button>
//             ))}
//           </div>
//         </div>

//         <SectionHeader />

//         {/* DESIGN 1: LUXURY EDITORIAL */}
//         {design === '1' && (
//           <div className="space-y-12 lg:space-y-16">
//             {roomCategories.map((room, index) => (
//               <article
//                 key={room.id}
//                 className="grid overflow-hidden border border-[#E8E1D5] bg-white lg:grid-cols-2"
//               >
//                 <div
//                   className={`relative min-h-[280px] overflow-hidden sm:min-h-[380px] ${
//                     index % 2 === 1 ? 'lg:order-2' : ''
//                   }`}
//                 >
//                   <img
//                     src={room.image}
//                     alt={room.name}
//                     loading="lazy"
//                     className="absolute inset-0 h-full w-full object-cover transition duration-700 hover:scale-105"
//                   />

//                   <span className="absolute left-6 top-6 bg-white/90 px-4 py-2 text-[10px] font-bold tracking-widest text-[#354637]">
//                     ROOM 0{index + 1}
//                   </span>
//                 </div>

//                 <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-12">
//                   <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A18A5C]">
//                     {room.climate}
//                   </p>

//                   <h3 className="mt-3 font-editorial text-3xl text-[#29352A] sm:text-4xl">
//                     {room.name}
//                   </h3>

//                   <div className="mt-7">
//                     <RoomInfo room={room} />
//                   </div>
//                 </div>
//               </article>
//             ))}
//           </div>
//         )}

//         {/* DESIGN 2: PREMIUM HORIZONTAL */}
//         {design === '2' && (
//           <div className="space-y-7">
//             {roomCategories.map((room, index) => (
//               <article
//                 key={room.id}
//                 className="grid overflow-hidden border border-[#E6DFD3] bg-white md:grid-cols-[0.9fr_1.1fr]"
//               >
//                 <div className="relative min-h-[250px] overflow-hidden sm:min-h-[320px]">
//                   <img
//                     src={room.image}
//                     alt={room.name}
//                     loading="lazy"
//                     className="absolute inset-0 h-full w-full object-cover transition duration-700 hover:scale-105"
//                   />

//                   <span className="absolute bottom-5 left-5 bg-[#263A2B]/90 px-4 py-2 text-xs font-semibold text-white">
//                     0{index + 1}
//                   </span>
//                 </div>

//                 <div className="p-6 sm:p-9">
//                   <div className="flex items-start justify-between gap-3">
//                     <div>
//                       <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#A18A5C]">
//                         {room.climate}
//                       </p>

//                       <h3 className="mt-2 font-editorial text-3xl text-[#29352A]">
//                         {room.name}
//                       </h3>
//                     </div>

//                     <Sparkles
//                       size={19}
//                       className="shrink-0 text-[#A58A56]"
//                     />
//                   </div>

//                   <div className="mt-6">
//                     <RoomInfo room={room} />
//                   </div>
//                 </div>
//               </article>
//             ))}
//           </div>
//         )}

//         {/* DESIGN 3: PREMIUM THREE-COLUMN GALLERY */}
//         {design === '3' && (
//           <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">

//             {roomCategories.map((room, index) => (
//               <article
//                 key={room.id}
//                 className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E8E0D2] bg-white shadow-[0_5px_25px_rgba(40,48,34,0.045)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_45px_rgba(40,48,34,0.12)]"
//               >

//                 {/* IMAGE */}
//                 <div className="relative h-[250px] overflow-hidden bg-[#EAE5DA]">
//                   <img
//                     src={room.image}
//                     alt={room.name}
//                     loading="lazy"
//                     className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
//                   />

//                   <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/10" />

//                   <span className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-black/20 text-[10px] font-semibold text-white backdrop-blur-md">
//                     0{index + 1}
//                   </span>

//                   <span
//                     className={`absolute right-4 top-4 rounded-full px-3 py-1.5 text-[9px] font-bold uppercase tracking-wider shadow-sm ${
//                       room.climateType === 'ac'
//                         ? 'bg-[#354637]/95 text-white'
//                         : 'bg-[#F2E8D5]/95 text-[#725E3B]'
//                     }`}
//                   >
//                     {room.climate}
//                   </span>

//                   <div className="absolute bottom-5 left-5 right-5">
//                     <p className="mb-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-white/75">
//                       Gino Tourist Home
//                     </p>

//                     <h3 className="font-editorial text-2xl font-medium text-white sm:text-3xl">
//                       {room.name}
//                     </h3>
//                   </div>
//                 </div>

//                 {/* CONTENT */}
//                 <div className="flex flex-1 flex-col p-5">

//                   {/* SPECIFICATIONS */}
//                   <div className="grid grid-cols-3 divide-x divide-[#EAE4D9] rounded-xl bg-[#FAF8F3] py-4">
//                     <div className="flex flex-col items-center gap-2 px-1 text-center">
//                       <Bed size={17} strokeWidth={1.5} className="text-[#8A7955]" />
//                       <span className="text-[10px] font-medium text-[#62665C]">
//                         {room.bed}
//                       </span>
//                     </div>

//                     <div className="flex flex-col items-center gap-2 px-1 text-center">
//                       <Users size={17} strokeWidth={1.5} className="text-[#8A7955]" />
//                       <span className="text-[10px] font-medium text-[#62665C]">
//                         {room.capacity}
//                       </span>
//                     </div>

//                     <div className="flex flex-col items-center gap-2 px-1 text-center">
//                       <Maximize2 size={17} strokeWidth={1.5} className="text-[#8A7955]" />
//                       <span className="text-[10px] font-medium text-[#62665C]">
//                         {room.size}
//                       </span>
//                     </div>
//                   </div>

//                   {/* DESCRIPTION */}
//                   <p className="mt-5 min-h-[66px] text-xs leading-6 text-[#77776D]">
//                     {room.description}
//                   </p>

//                   {/* FEATURES */}
//                   <div className="mt-4 space-y-2.5">
//                     {room.features.slice(0, 2).map((feature, i) => (
//                       <div
//                         key={i}
//                         className="flex items-center gap-2 text-[11px] text-[#596052]"
//                       >
//                         <Check
//                           size={14}
//                           className="shrink-0 text-[#87916E]"
//                         />
//                         <span>{feature}</span>
//                       </div>
//                     ))}
//                   </div>

//                   {/* PRICE AND BUTTON */}
//                   <div className="mt-auto mt-6 border-t border-[#EAE5DB] pt-5">
//                     <div className="mb-4">
//                       <p className="text-[9px] font-bold uppercase tracking-[0.17em] text-[#999184]">
//                         Direct Room Tariff
//                       </p>

//                       <div className="mt-1 flex items-baseline gap-1.5">
//                         <span className="font-editorial text-3xl text-[#354637]">
//                           ₹{room.price.toLocaleString('en-IN')}
//                         </span>

//                         <span className="text-[11px] text-[#89877E]">
//                           / night
//                         </span>
//                       </div>
//                     </div>

//                     <button
//                       type="button"
//                       onClick={() => onSelectRoom?.(room)}
//                       className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#354637] px-5 py-3.5 text-[10px] font-bold uppercase tracking-[0.15em] text-white transition-all duration-300 hover:bg-[#253528] active:scale-[0.98]"
//                     >
//                       Explore Room
//                       <ArrowUpRight size={15} />
//                     </button>
//                   </div>

//                 </div>
//               </article>
//             ))}

//           </div>
//         )}

//         {/* FOOTER NOTE */}
//         <div className="mt-12 border-t border-[#E5DED1] pt-7 text-center">
//           <p className="text-[10px] uppercase tracking-[0.18em] text-[#898579]">
//             Gino Tourist Home · Kakkanad, Kochi
//           </p>
//         </div>

//       </div>
//     </section>
//   );
// }
