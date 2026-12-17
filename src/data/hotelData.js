
export const hotelInfo = {
  name: "Gino Tourist Home",
  tagline: "A Comfortable Stay in the Heart of Kakkanad",
  city: "Kakkanad, Kochi, Kerala",
  established: "1998",
  address: "Near Civil Station, Kakkanad, Kochi, Kerala – 682030",
  phone: "+91 9656277733",
  whatsapp: "+91 9656277733",
  email: "reservations@ginotouristhome.com",
  checkIn: "12:00 PM",
  checkOut: "11:00 AM",
  extraPersonRate: 350,
  taxNote: "Taxes as applicable by law",
  googleRating: "4.5",
  reviewCount: "480+",
  googleMapsUrl:
    "https://www.google.com/maps/place/Gino+Tourist+Home/@10.0290537,76.3423798,15z/data=!4m9!3m8!1s0x3b080c8a64324037:0x5def2ec1d347ff3!5m2!4m1!1i2!8m2!3d10.0216846!4d76.3476906!16s%2Fg%2F11c6r22lhl?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D",

  nearbyPoints: [
    { name: "Kakkanad Civil Station & Collectorate", distance: "2 mins (400 m)" },
    { name: "InfoPark Kochi Phase 1 & 2", distance: "6 mins (2.4 km)" },
    { name: "SmartCity Kochi", distance: "7 mins (2.8 km)" },
    { name: "Ernakulam North / South Railway Stations", distance: "20 mins (8.5 km)" },
    { name: "Cochin International Airport (COK)", distance: "45 mins (23 km)" }
  ]
};

/* =========================================
   ROOM CATEGORIES
========================================= */

export const roomCategories = [
  {
    id: "standard-double-non-ac",
    name: "Standard Non-A/C",
    type: "Rooms & Suites",
    price: 1150,
    bed: "Comfort Double Bed",
    climate: "High-Speed Ceiling Fan",
    climateType: "non-ac",
    capacity: "Up to 2 Guests",
    size: "190 sq.ft (18 m²)",
    description:
      "An affordable and comfortable room for travellers looking for a clean, convenient place to stay.",
    longDescription:
      "Enjoy simple, dependable comfort in our Standard Double Non-A/C Room. Ideal for short stays, interviews and budget-conscious travellers, the room features a comfortable double bed, ceiling fan, clean linen, wardrobe storage and an attached private bathroom.",
    image: "/images/gino/gino_12_1RBxeRq3.jpg",
    gallery: [
      "/images/gino/gino_12_1RBxeRq3.jpg",
      "/images/gino/gino_07_1cm-ZdUl.jpg",
      "/images/gino/gino_08_1wW__zvz.jpg"
    ],
    features: [
      "Comfortable double bed",
      "High-speed ceiling fan",
      "Attached private bathroom",
      "Clean linen and fresh towels",
      "Wardrobe and mirror",
      "Regular housekeeping"
    ]
  },
  {
    id: "deluxe-king-ac",
    name: "Deluxe King A/C Room",
    type: "Rooms & Suites",
    price: 1850,
    bed: "King Size Comfort Bed",
    climate: "Split Air Conditioning",
    climateType: "ac",
    capacity: "Up to 3 Guests",
    size: "240 sq.ft (22 m²)",
    description:
      "Relax in a spacious, air-conditioned room designed for a comfortable and refreshing stay.",
    longDescription:
      "Experience a relaxing stay in our Deluxe King A/C Room, thoughtfully arranged for business travellers and families visiting Kochi. Enjoy a comfortable king-size bed, fresh linen, split air conditioning, a dedicated work desk, wardrobe, flat-screen television and a clean attached bathroom with 24/7 hot water.",
    image: "/images/gino/gino_07_1cm-ZdUl.jpg",
    gallery: [
      "/images/gino/gino_07_1cm-ZdUl.jpg",
      "/images/gino/gino_12_1RBxeRq3.jpg",
      "/images/gino/gino_08_1wW__zvz.jpg"
    ],
    features: [
      "Comfortable king-size bed with fresh linen",
      "Split air conditioning with individual controls",
      "Private attached bathroom with hot water",
      "Flat-screen LED television",
      "Dedicated work desk and wardrobe",
      "Daily housekeeping service"
    ]
  },
  // {
  //   id: "executive-double-ac",
  //   name: "Executive Double A/C Room",
  //   type: "Rooms & Suites",
  //   price: 1650,
  //   bed: "Queen Double Bed",
  //   climate: "Split Air Conditioning",
  //   climateType: "ac",
  //   capacity: "Up to 2 Guests",
  //   size: "210 sq.ft (19 m²)",
  //   description:
  //     "A thoughtfully furnished air-conditioned room offering practical comfort for business and leisure travellers.",
  //   longDescription:
  //     "Our Executive Double A/C Room offers a welcoming space for guests visiting InfoPark, SmartCity and other destinations in Kochi. Featuring a comfortable double bed, split air conditioning, bedside lighting, work-friendly seating, television and an attached bathroom, it is a convenient choice for a relaxing stay.",
  //   image: "/images/gino/gino_13_1WbnGoOR.jpg",
  //   gallery: [
  //     "/images/gino/gino_13_1WbnGoOR.jpg",
  //     "/images/gino/gino_12_1RBxeRq3.jpg",
  //     "/images/gino/gino_08_1wW__zvz.jpg"
  //   ],
  //   features: [
  //     "Comfortable queen-size double bed",
  //     "Split air conditioning",
  //     "Complimentary Wi-Fi access",
  //     "Attached private bathroom",
  //     "Bedside lighting and charging access",
  //     "Room service and housekeeping"
  //   ]
  // },
  {
    id: "family-suite-ac",
    name: "Suite Room",
    type: "Rooms & Suites",
    price: 2450,
    bed: "King Bed + Extra Single Bed",
    climate: "Split Air Conditioning",
    climateType: "ac",
    capacity: "Up to 4 Guests",
    size: "340 sq.ft (31 m²)",
    description:
      "A spacious family-friendly stay with flexible bedding and room to unwind together.",
    longDescription:
      "Make your family visit to Kochi comfortable with our Family Comfort A/C Suite. Designed with additional space and flexible sleeping arrangements, this room offers a king-size bed, an extra single bed, air conditioning, television and an attached bathroom. It is a convenient option for families and small groups.",
    image: "/images/gino/suiteroom.jpeg",
    gallery: [
      "/images/gino/suiteroom.jpeg",
      "/images/gino/gino_07_1cm-ZdUl.jpg",
      "/images/gino/gino_10_152UIg0c.jpg",
      "/images/gino/gino_08_1wW__zvz.jpg"
    ],
    features: [
      "Spacious family-friendly room layout",
      "King bed with additional single bed",
      "Split air conditioning",
      "Private attached bathroom with hot water",
      "Flat-screen LED television",
      "Complimentary Wi-Fi access"
    ]
  }
];

/* =========================================
   FEATURED EXPERIENCES
========================================= */

export const interactiveExperiences = [
  {
    id: 1,
    tag: "A Convenient Location",
    title: "Stay Close to Everything",
    description:
      "Discover the convenience of staying in Kakkanad, close to the Civil Station, InfoPark and SmartCity. An ideal base for business visits and city travel.",
    image: "/images/gino/gino-exterior.png",
    subtitle: "Prime Kakkanad Location"
  },
  {
    id: 2,
    tag: "Comfortable Accommodation",
    title: "Rooms Designed for Rest",
    description:
      "Unwind in clean and thoughtfully furnished AC and Non-AC rooms, featuring comfortable beds, attached bathrooms and everyday essentials.",
    image: "/images/gino/gino-exterior1.png",
    subtitle: "Relax & Recharge"
  },
  {
    id: 3,
    tag: "Dining Experience",
    title: "Good Food, Conveniently Close",
    description:
      "Enjoy the convenience of in-house dining with a selection of freshly prepared meals, local favourites and refreshing beverages.",
    image: "/images/gino/gino_04_1eCHsywG.jpg",
    subtitle: "In-House Dining"
  },
  {
    id: 4,
    tag: "Thoughtful Hospitality",
    title: "Here Whenever You Need Us",
    description:
      "Our front desk team is available around the clock to assist with check-ins, guest enquiries and travel arrangements.",
    image: "/images/gino/gino_02_1Euqs07q.jpg",
    subtitle: "24/7 Guest Assistance"
  }
];

/* =========================================
   PROPERTY AMENITIES
========================================= */

export const curatedServices = [
  {
    title: "Secure On-Site Parking",
    description:
      "Convenient parking facilities for guest vehicles and two-wheelers within the property.",
    category: "Property Amenity",
    icon: "ShieldCheck"
  },
  {
    title: "Complimentary Wi-Fi",
    description:
      "Stay connected with Wi-Fi access throughout the property, including guest rooms and common areas.",
    category: "Connectivity",
    icon: "Wifi"
  },
  {
    title: "In-House Restaurant & Bar",
    description:
      "Enjoy convenient dining with Kerala favourites, meals, snacks and refreshing beverages.",
    category: "Dining",
    icon: "UtensilsCrossed"
  },
  {
    title: "Hot Water & Power Backup",
    description:
      "Enjoy added convenience with hot water facilities and backup power arrangements.",
    category: "Comfort",
    icon: "Zap"
  },
  {
    title: "Travel & Cab Assistance",
    description:
      "Get assistance arranging local transportation to nearby business hubs, railway stations and the airport.",
    category: "Convenience",
    icon: "Car"
  },
  {
    title: "24/7 Front Desk",
    description:
      "Our front desk is available around the clock to help with check-ins, enquiries and guest assistance.",
    category: "Hospitality",
    icon: "Clock"
  }
];

/* =========================================
   GUEST TESTIMONIALS
========================================= */


export const testimonials = [
  {
    id: 1,
    name: "Manu Mamachan",
    rating: 5,
    quote: "It was a perfect place at a very affordable price.",
    date: "11 months ago",
    source: "Google Review",
  },
  {
    id: 2,
    name: "Sebil Joseph",
    rating: 5,
    quote: "Clean and tidy rooms. Polite staffs",
    date: "4 years ago",
    source: "Google Review",
  },
  {
    id: 3,
    name: "Jojo Shaji",
    rating: 5,
    quote: "The Of The Hotels I Have Ever Seen.",
    tripType: "Solo",
    date: "2 years ago",
    source: "Google Review",
  },
  {
    id: 4,
    name: "Sharon Salim",
    rating: 5,
    quote: "Nice service and facilities. A peaceful place to hang in at ernakulam..Beer and wines are available..Good quality of food in cheap price...",
    date: "6 years ago",
    source: "Google Review",
  },
  {
    id: 5,
    name: "Jijith VS",
    rating: 5,
    quote: "Nice but it's a local bar, which is less expensive. Nice staffs. New ac bar opened in second floor.",
    date: "5 years ago",
    source: "Google Review",
  },
  {
    id: 6,
    name: "Sandeep James",
    rating: 5,
    quote: "Cool place to have beer and wine. Good service and ambience. But they need to reduce the price of beer.",
    date: "7 years ago",
    source: "Google Review",
  },
  {
    id: 7,
    name: "JOMIN JOSE",
    rating: 5,
    quote: "First of all it's not so good for family. as its attached with a bar and people drinks in the bar as well as outside the bar. food they provided were excellent and there services were good.",
    date: "7 years ago",
    source: "Google Review",
  },
  {
    id: 8,
    name: "Krishna Kumar VS",
    rating: 5,
    quote: "Nice place to hangout peacefully",
    date: "4 years ago",
    source: "Google Review",
  },
  {
    id: 9,
    name: "Santhosh Muthukumaran",
    rating: 5,
    quote: "Good place to stay...",
    date: "7 years ago",
    source: "Google Review",
  },
  {
    id: 10,
    name: "n_a_v_e _",
    rating: 5,
    quote: "Good room and clean",
    date: "7 years ago",
    source: "Google Review",
  },
];


/* =========================================
   BANQUET & EVENT FACILITIES
========================================= */

export const banquetFeatures = [
  {
    title: "Event & Meeting Hall",
    description:
      "A versatile indoor space for business meetings, corporate gatherings and private family functions.",
    icon: "Users"
  },
  {
    title: "Projector & AV Facilities",
    description:
      "Presentation-friendly facilities for seminars, meetings and professional gatherings.",
    icon: "Mic"
  },
  {
    title: "In-House Catering",
    description:
      "Food and refreshment arrangements for events, meetings and special occasions.",
    icon: "Utensils"
  },
  {
    title: "Convenient Kakkanad Location",
    description:
      "An accessible location for guests travelling from Kochi, Aluva and other parts of Ernakulam.",
    icon: "Sparkles"
  }
];

/* =========================================
   PROPERTY GALLERY
========================================= */

export const galleryItems = [
  {
    id: 1,
    title: "Reception & Welcome Lobby",
    category: "Lobby",
    image: "/images/gino/gino_01_1dUKQXr5.jpg",
    description:
      "A welcoming reception space where guests can begin their stay."
  },
  {
    id: 2,
    title: "Front Desk & Guest Assistance",
    category: "Lobby",
    image: "/images/gino/gino_02_1Euqs07q.jpg",
    description:
      "Our reception area, ready to assist guests with check-ins and enquiries."
  },
  {
    id: 3,
    title: "Guest Waiting Lounge",
    category: "Lobby",
    image: "/images/gino/gino_03_1I5BpHTm.jpg",
    description:
      "A comfortable shared space to relax while waiting or meeting fellow guests."
  },
  {
    id: 4,
    title: "Deluxe King Bedroom",
    category: "Rooms",
    image: "/images/gino/gino_07_1cm-ZdUl.jpg",
    description:
      "A comfortable bedroom with a king-size bed and practical room amenities."
  },
  {
    id: 5,
    title: "Attached Private Bathroom",
    category: "Rooms",
    image: "/images/gino/gino_08_1wW__zvz.jpg",
    description:
      "A clean tiled bathroom with shower and essential guest facilities."
  },
  {
    id: 6,
    title: "Restaurant & Dining Area",
    category: "Dining",
    image: "/images/gino/gino_04_1eCHsywG.jpg",
    description:
      "An inviting dining space for convenient meals during your stay."
  },
  {
    id: 7,
    title: "Interior Garden Corridor",
    category: "Ambience",
    image: "/images/gino/gino_05_1S8IhMJ3.jpg",
    description:
      "An interior walkway with distinctive design details."
  },
  {
    id: 8,
    title: "Dining Hall & Seating",
    category: "Dining",
    image: "/images/gino/gino_06_1MMa731c.jpg",
    description:
      "A relaxed dining environment for guests and visitors."
  },
  {
    id: 9,
    title: "Comfortable Executive Room",
    category: "Rooms",
    image: "/images/gino/gino_12_1RBxeRq3.jpg",
    description:
      "A neatly arranged double bedroom designed for a restful stay."
  },
  {
    id: 10,
    title: "Room Interior & Work Area",
    category: "Rooms",
    image: "/images/gino/gino_13_1WbnGoOR.jpg",
    description:
      "A functional room arrangement with guest essentials and storage."
  },
  {
    id: 11,
    title: "Event & Meeting Hall",
    category: "Events",
    image: "/images/gino/gino_16_1vjke-z8.jpg",
    description:
      "An indoor event space for meetings and selected private functions."
  },
  {
    id: 12,
    title: "Refreshment Counter",
    category: "Dining",
    image: "/images/gino/gino_15_1-sHcFec.jpg",
    description:
      "A convenient counter for beverages and refreshments."
  }
];

/* =========================================
   FREQUENTLY ASKED QUESTIONS
========================================= */

export const faqList = [
  {
    question: "What are the standard check-in and check-out timings?",
    answer:
      "Our standard check-in time is 12:00 PM and check-out time is 11:00 AM. Early check-in and late check-out may be arranged depending on room availability."
  },
  {
    question: "How close is Gino Tourist Home to InfoPark and Civil Station?",
    answer:
      "We are conveniently located near Kakkanad Civil Station. InfoPark Phase 1 & 2 and SmartCity are approximately 5–7 minutes away by car, depending on traffic."
  },
  {
    question: "Are AC and Non-AC rooms available?",
    answer:
      "Yes. We offer air-conditioned and non-air-conditioned room options to suit different budgets and travel requirements. Room facilities include an attached private bathroom."
  },
  {
    question: "Is parking available at the property?",
    answer:
      "Yes. On-site parking is available for staying guests. Please contact our front desk to confirm availability for your vehicle."
  },
  {
    question: "Does the property have an in-house restaurant?",
    answer:
      "Yes. We have an in-house dining facility for guests. Please contact the property for current menu, meal timings and availability."
  },
  {
    question: "How can I book a room directly?",
    answer:
      "You can make a direct reservation through our website booking form, call our front desk or contact us through WhatsApp. Our team can help you with room availability and booking details."
  }
];
