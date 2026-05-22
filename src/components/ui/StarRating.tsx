"use client";

import React, { useState } from "react";
import { Star } from "lucide-react";

interface StarRatingProps {
  rating: number; // Current rating (e.g., 0-5 or 0-10)
  maxRating?: 5 | 10; // Maximum rating scale
  interactive?: boolean; // Allow user to click to change rating
  onChange?: (rating: number) => void; // Callback when rating changes
  size?: "sm" | "md" | "lg"; // Size presets
  showNumber?: boolean; // Show numerical rating text
  compact?: boolean; // If true, only render 1 star and the text value (like in the movie card)
}

export default function StarRating({
  rating,
  maxRating = 10,
  interactive = false,
  onChange,
  size = "md",
  showNumber = true,
  compact = false,
}: StarRatingProps) {
  const [hoverRating, setHoverRating] = useState<number | null>(null);

  // Convert rating to 5-star scale for visual rendering
  const activeRating = hoverRating !== null ? hoverRating : rating;
  const ratingOutOf5 = maxRating === 10 ? activeRating / 2 : activeRating;

  // Determine size classes
  const sizeClasses = {
    sm: "w-4 h-4 text-xs",
    md: "w-5 h-5 text-sm md:text-body-md",
    lg: "w-6 h-6 text-lg",
  };

  const starSizeClass = sizeClasses[size].split(" ")[0];

  const handleStarClick = (starIndex: number) => {
    if (!interactive || !onChange) return;
    // Map index (1-5) back to rating scale (1-5 or 1-10)
    const newRating = maxRating === 10 ? starIndex * 2 : starIndex;
    onChange(newRating);
  };

  // Compact Mode: 1 Gold Star + Score text (used inside MovieCard)
  if (compact) {
    return (
      <div className="flex items-center gap-xs">
        <Star
          className={`${starSizeClass} fill-secondary-fixed text-secondary-fixed`}
        />
        {showNumber && (
          <span className="font-bold text-sm md:text-body-md text-secondary-fixed">
            {rating.toFixed(1)}
          </span>
        )}
      </div>
    );
  }

  // Full 5-Star Row Mode
  return (
    <div className="flex items-center gap-sm select-none">
      <div className="flex items-center gap-xs">
        {[1, 2, 3, 4, 5].map((starIndex) => {
          // Check if star should be filled, half-filled, or empty
          const isFull = ratingOutOf5 >= starIndex;
          const isHalf = !isFull && ratingOutOf5 >= starIndex - 0.75;
          const isEmpty = !isFull && !isHalf;

          return (
            <button
              key={starIndex}
              type="button"
              disabled={!interactive}
              onClick={() => handleStarClick(starIndex)}
              onMouseEnter={() => interactive && setHoverRating(maxRating === 10 ? starIndex * 2 : starIndex)}
              onMouseLeave={() => interactive && setHoverRating(null)}
              className={`transition-transform duration-150 focus:outline-none ${
                interactive ? "cursor-pointer hover:scale-110 active:scale-95" : "cursor-default"
              }`}
            >
              {isFull ? (
                <Star className={`${starSizeClass} fill-secondary-fixed text-secondary-fixed`} />
              ) : isHalf ? (
                // Custom half-filled star using gradient mask/clip path or a dual composition
                <div className="relative inline-block">
                  <Star className={`${starSizeClass} text-on-surface-variant/40`} />
                  <div className="absolute inset-0 overflow-hidden w-[50%]">
                    <Star className={`${starSizeClass} fill-secondary-fixed text-secondary-fixed`} />
                  </div>
                </div>
              ) : (
                <Star className={`${starSizeClass} text-on-surface-variant/40`} />
              )}
            </button>
          );
        })}
      </div>

      {showNumber && (
        <span className="font-bold text-on-surface">
          {rating.toFixed(1)}
          <span className="text-on-surface-variant/50 text-xs font-normal">
            /{maxRating}
          </span>
        </span>
      )}
    </div>
  );
}
