
import React from "react";
import { Star, ExternalLink, Quote, MapPin } from "lucide-react";
import { hotelInfo } from "../data/hotelData";

const reviews = [
  {
    name: "Manu Mamachan",
    rating: 5,
    date: "11 months ago",
    text: "It was a perfect place at a very affordable price.",
  },
  {
    name: "Sebil Joseph",
    rating: 5,
    date: "4 years ago",
    text: "Clean and tidy rooms. Polite staffs.",
  },
  {
    name: "Jojo Shaji",
    rating: 5,
    date: "2 years ago",
    text: "The Of The Hotels I Have Ever Seen.",
  },
  {
    name: "Sharon Salim",
    rating: 5,
    date: "",
    text: "Nice service and facilities. A peaceful place to hang in at Ernakulam. Good quality of food at a cheap price.",
  },
  {
    name: "Jijith VS",
    rating: 5,
    date: "",
    text: "Nice but it's a local bar, which is less expensive. Nice staffs. New AC bar opened on the second floor.",
  },
  {
    name: "Sandeep James",
    rating: 5,
    date: "",
    text: "Cool place to have beer and wine. Good service and ambience. But they need to reduce the price of beer.",
  },
  {
    name: "Dani Paulson",
    rating: 5,
    date: "",
    text: "Really good place with hopefully their own brewery. Local access and service till 11. Outside service too.",
  },
  {
    name: "Avinash H",
    rating: 5,
    date: "",
    text: "Love the environment and peace for party and drinking.",
  },
  {
    name: "Praveen Kumar",
    rating: 5,
    date: "",
    text: "Only beer and wine, pork fry is very tasty.",
  },
  {
    name: "ARUL MURALIDHARAN",
    rating: 5,
    date: "",
    text: "Cheap rate, good room and beer and wine.",
  },
];

function ReviewCard({ review }) {
  return (
    <article className="review-card group relative flex flex-col justify-between rounded-2xl border border-[#EAE6DF] bg-white p-6 shadow-[0_8px_30px_rgba(4,34,69,0.05)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(4,34,69,0.10)]">
      
      <div>
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-1">
            {[...Array(review.rating)].map((_, index) => (
              <Star
                key={index}
                size={17}
                className="fill-[#D6A85C] text-[#D6A85C]"
              />
            ))}
          </div>

          <Quote
            size={27}
            className="text-[#E9E2D6]"
          />
        </div>

        <p className="min-h-[105px] text-[14px] leading-7 text-[#646464]">
          "{review.text}"
        </p>
      </div>

      <div className="mt-7 flex items-center justify-between border-t border-[#F0EDE8] pt-5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#173D35] text-sm font-semibold uppercase text-white">
            {review.name.charAt(0)}
          </div>

          <div className="min-w-0">
            <h4 className="truncate text-sm font-semibold text-[#173D35]">
              {review.name}
            </h4>

            {review.date && (
              <p className="mt-1 text-xs text-gray-400">
                {review.date}
              </p>
            )}
          </div>
        </div>

        <div className="ml-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F5F7F5]">
          <span className="text-lg font-bold text-[#4285F4]">G</span>
        </div>
      </div>
    </article>
  );
}

export default function ReviewsSection() {
  // Duplicate the same reviews for a seamless infinite loop.
  const reviewGroups = [reviews, reviews];

  return (
    <section
      id="reviews"
      className="overflow-hidden bg-[#FAF7F2] py-20 md:py-24"
    >
      <div className="mx-auto mb-12 max-w-3xl px-6 text-center">
        <span className="mb-4 inline-block text-xs font-bold uppercase tracking-[0.25em] text-[#B18A4A]">
          Guest Experiences
        </span>

        <h2 className="font-serif text-3xl font-semibold leading-tight text-[#173D35] md:text-5xl">
          What Our Guests Say
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#77736C] md:text-base">
          Every stay tells a story. Discover what our guests have shared
          about their experiences at Gino Tourist Home.
        </p>

        <div className="mt-6 flex items-center justify-center gap-2">
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, index) => (
              <Star
                key={index}
                size={17}
                className="fill-[#D6A85C] text-[#D6A85C]"
              />
            ))}
          </div>

          <span className="text-sm font-semibold text-[#173D35]">
            5.0
          </span>

          <span className="text-sm text-[#99938A]">
            Guest reviews
          </span>
        </div>
      </div>

      {/* Horizontal infinite review carousel */}
      <div className="review-viewport mx-auto max-w-[1400px] px-6">
        <div className="review-track">
          {reviewGroups.map((group, groupIndex) => (
            <div
              key={groupIndex}
              className="review-group"
              aria-hidden={groupIndex === 1}
            >
              {group.map((review, index) => (
                <ReviewCard
                  key={`${groupIndex}-${index}`}
                  review={review}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 text-center">
        <a
          href={
            hotelInfo.googleMapsUrl ||
            "https://www.google.com/maps/search/?api=1&query=Gino+Tourist+Home+Kochi"
          }
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-[#173D35] px-7 py-3 text-sm font-semibold text-[#173D35] transition-all duration-300 hover:bg-[#173D35] hover:text-white"
        >
          Explore on Google
          <ExternalLink size={15} />
        </a>
      </div>

      

<style>{`
  .review-viewport {
    width: 100%;
    overflow: hidden;
    position: relative;
  }

  .review-track {
    display: flex;
    width: max-content;
    animation: review-infinite-scroll 40s linear infinite;
    will-change: transform;
  }

  .review-group {
    display: flex;
    flex: 0 0 auto;
    gap: 16px;
    padding-right: 16px;
  }

  .review-card {
    box-sizing: border-box;
    flex: 0 0 auto;
    width: calc(100vw - 80px);
    min-height: 260px;
  }

  /* Tablet: 2 cards */
  @media (min-width: 640px) {
    .review-card {
      width: calc((100vw - 80px) / 2);
    }
  }

  /* Desktop: 4 cards */
  @media (min-width: 1024px) {
    .review-card {
      width: calc((min(100vw, 1400px) - 128px) / 4);
    }
  }

  /* Pause on hover */
  .review-viewport:hover .review-track {
    animation-play-state: paused;
  }

  /* Infinite horizontal movement */
  @keyframes review-infinite-scroll {
    from {
      transform: translateX(0);
    }

    to {
      transform: translateX(-50%);
    }
  }

  /* Accessibility */
  @media (prefers-reduced-motion: reduce) {
    .review-track {
      animation: none;
    }
  }
`}</style>
</section>
  );
}
