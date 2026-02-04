
import React from 'react';

const REVIEWS = [
  "⭐ [VERIFIED] Stefan M.: 'HacksTM fixed my Windows in 20 minutes! Best in Lugoj.'",
  "⭐ [VERIFIED] Maria P.: 'Transparency is 10/10. I proposed 80 RON and they accepted instantly.'",
  "⭐ [VERIFIED] Adrian D.: 'The bidding system is genius. Saved me 150 RON on hardware diagnostic.'",
  "⭐ [VERIFIED] Ioana C.: 'Finally, a tech service that looks and feels modern. Professional and fast.'",
  "⭐ [VERIFIED] George B.: 'Devirusare complete in under 1 hour. Highly recommend HacksTM.'",
  "⭐ [VERIFIED] Elena T.: 'Friendly staff and very clear communication. Love the neon vibes!'",
  "⭐ [VERIFIED] Radu S.: 'Quick response time. The admin hub is very responsive. 5 stars!'"
];

const ReviewTicker: React.FC = () => {
  // Double the reviews to create a seamless infinite loop
  const displayReviews = [...REVIEWS, ...REVIEWS];

  return (
    <div className="bg-hacks-yellow/10 border-y border-hacks-yellow/30 py-1.5 overflow-hidden whitespace-nowrap z-30 relative backdrop-blur-sm">
      <div className="flex animate-marquee">
        {displayReviews.map((review, idx) => (
          <div key={idx} className="flex items-center px-10">
            <span className="text-hacks-yellow font-mono text-[11px] font-bold tracking-tight uppercase">
              {review}
            </span>
            <span className="mx-6 text-hacks-yellow/30 font-mono text-xs">//</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReviewTicker;
