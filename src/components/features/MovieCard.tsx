"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Movie } from "@/types/movie";
import StarRating from "@/components/ui/StarRating";
import { Trash2, Edit, Film, Calendar, MessageSquare } from "lucide-react";

interface MovieCardProps {
  movie: Movie;
  onDelete?: (id: string) => void;
  onEdit?: (movie: Movie) => void;
}

export default function MovieCard({ movie, onDelete, onEdit }: MovieCardProps) {
  const [imageError, setImageError] = useState(false);

  // Format watched date (e.g., "22 May 2026")
  const formatDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      // Fallback if date is invalid
      if (isNaN(date.getTime())) return dateStr;
      return date.toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onEdit) onEdit(movie);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onDelete) onDelete(movie.id);
  };

  return (
    <div className="group relative aspect-[2/3] rounded-lg overflow-hidden glass-card transition-all duration-300 hover:-translate-y-2 hover:shadow-[0px_10px_30px_rgba(0,0,0,0.5)]">
      {/* Visual Poster / Fallback */}
      {!movie.posterUrl || imageError ? (
        <div className="w-full h-full bg-gradient-to-br from-surface-container-high via-surface-container to-surface-container-lowest flex flex-col items-center justify-center p-md text-center border border-white/5 select-none">
          <Film className="w-12 h-12 text-on-surface-variant/20 mb-sm" />
          <h4 className="font-headline-md text-sm md:text-body-md px-sm text-on-surface/80 line-clamp-3">
            {movie.title}
          </h4>
        </div>
      ) : (
        <div className="relative w-full h-full">
          <img
            src={movie.posterUrl}
            alt={movie.title}
            onError={() => setImageError(true)}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
        </div>
      )}

      {/* Top Floating Actions (Edit / Delete) */}
      {(onEdit || onDelete) && (
        <div className="absolute top-sm right-sm flex gap-xs z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          {onEdit && (
            <button
              onClick={handleEdit}
              className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center text-on-surface hover:bg-white/10 hover:border-white/20 transition-all cursor-pointer"
              title="Edit movie"
              type="button"
            >
              <Edit className="w-3.5 h-3.5" />
            </button>
          )}
          {onDelete && (
            <button
              onClick={handleDelete}
              className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center text-error hover:bg-primary-container hover:text-on-primary-container hover:border-transparent transition-all cursor-pointer"
              title="Delete movie"
              type="button"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}

      {/* Scrim and Details Overlay */}
      <div className="absolute inset-0 scrim-gradient flex flex-col justify-end p-sm md:p-md translate-y-6 group-hover:translate-y-0 transition-transform duration-300 z-10 pointer-events-none">
        
        {/* Rating Block */}
        <div className="flex items-center gap-xs mb-xs">
          <StarRating rating={movie.rating} maxRating={10} compact={true} />
        </div>

        {/* Title */}
        <h3 className="font-headline-md text-sm md:text-body-md leading-tight text-white mb-xs truncate select-text pointer-events-auto">
          {movie.title}
        </h3>

        {/* Additional Tags (Genre / Year) */}
        <div className="flex flex-wrap gap-xs mb-sm">
          {movie.genre && (
            <span className="text-[10px] uppercase font-bold text-on-surface-variant bg-surface/80 px-2 py-0.5 rounded border border-white/5">
              {movie.genre}
            </span>
          )}
          {movie.year && (
            <span className="text-[10px] uppercase font-bold text-on-surface-variant bg-surface/80 px-2 py-0.5 rounded border border-white/5">
              {movie.year}
            </span>
          )}
        </div>

        {/* Dynamic Detail Reveal on Hover (Watched date / Comments) */}
        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-xs border-t border-white/5 pt-xs flex flex-col gap-1 select-text pointer-events-auto">
          <div className="flex items-center gap-xs text-[11px] text-on-surface-variant/80">
            <Calendar className="w-3 h-3 flex-shrink-0" />
            <span>Watched: {formatDate(movie.watchedAt)}</span>
          </div>

          {movie.comment && (
            <div className="flex items-start gap-xs text-[11px] text-on-surface-variant/70 mt-0.5">
              <MessageSquare className="w-3 h-3 flex-shrink-0 mt-0.5" />
              <p className="italic line-clamp-2 leading-tight">
                "{movie.comment}"
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
