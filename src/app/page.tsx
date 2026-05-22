"use client";

import React, { useState, useMemo } from "react";
import { Movie } from "@/types/movie";
import MovieCard from "@/components/features/MovieCard";
import { Search, Bell, RotateCcw, Star, Film, Eye, Clapperboard } from "lucide-react";

const INITIAL_MOVIES: Movie[] = [
  {
    id: "1",
    title: "Neon Velocity",
    rating: 8.9,
    genre: "Sci-Fi",
    year: "2024",
    watchedAt: "2026-05-15",
    comment: "Amazing neon visual effects and a spectacular synthwave soundtrack.",
    createdAt: "2026-05-15T12:00:00Z",
    posterUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAJ3Ry1zJNehD1zOUIUvZUkEllpwZ3vGsu-w3kxTuLhBceO6EdlHljbrmrrvcUsPsSqN4tLuu8WW9xpBrvUfHiHARwS13qz_g5n5lMpGK1ymFtqtxhGjFIOavZ0mBVc2N3RQ9CQ29jpyozImJVR7YWzkqYiza3d5oa9kuvwMHi8x-GjQfKjWncE8QEcNwVC6aoWnoqpHMyezcnZ3YtIibp2tNp_vvENEdl6mCxWVFToEGZKG5yn9tOgA8f4JsGU6znzMh5wXaaaoHvv"
  },
  {
    id: "2",
    title: "Desert Silence",
    rating: 7.4,
    genre: "Action",
    year: "2023",
    watchedAt: "2026-04-20",
    comment: "A tense and contemplative experience in barren landscapes. Solid performances.",
    createdAt: "2026-04-20T14:30:00Z",
    posterUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAzA3Cgit3ocMA-tJ76MCkw76JW0puMr8w8O6vwZ91O8fRx3hWD8QNlOQMuudjMDlsQPBmhclPcHzVbYzzrz1pcW6hD7mlaVShg3jrRGbpYGXmfkKtEAF8ghw6iit9Zmyv8zg8spsrfyZZbWxAKKJSLZYr5SMpRuVtIH1jDb7bLwpvCRg3Te2DiTJUUYJMG_yYBsV3xK6R7Hx8_bXx0qEI0Pcy8bt8DB008gNlUearTERZUVCp5lB9tzMw74tYa1KXmwlqGY_3O_b64"
  },
  {
    id: "3",
    title: "Beyond Horizon",
    rating: 9.1,
    genre: "Sci-Fi",
    year: "2024",
    watchedAt: "2026-05-18",
    comment: "A masterpiece of space exploration cinema. Visually perfect.",
    createdAt: "2026-05-18T09:15:00Z",
    posterUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuCOWLj8BAmWFzVzLnx6015Jfipxv6J6MFWAEoev006SeNE25PpwRImCacaVnevf99jfFw9sUlLXZMzL-NolrZBoP7HV1Ic9ZJyf12SFmkh7QqsHwpU0U8zutA5snm1aH4gJmEsIq1okIvRIqsSBo2MvYlvqFgeel8BlqN6SAyPET--0Cqlw9p3GSJDlbzZJVdsLJbg-vezs8jWqQTVXfBaj9Ylto_fNj3yN_BJ8b8ItmlHDKOmKrDhRs0kd1gyjdLVcj_2yoIUUs9QS"
  },
  {
    id: "4",
    title: "Iron Core",
    rating: 8.2,
    genre: "Action",
    year: "2024",
    watchedAt: "2026-05-10",
    comment: "Non-stop action with a fascinating industrial production design.",
    createdAt: "2026-05-10T18:00:00Z",
    posterUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBw1Tvke6oP9yJi14Lsifl6FGVXnpqDRvol2h8zEy3qEKXpNcvlwZzRTv4rNLwsf8hPVdKvKcKMH68urKDra4ktJWPk1fkKCuwkHB4JNGV8_m-QuVWBM0BoqpD7j8dln8bUWiAWUrBESTjYdP0RqE18w_cjw5AVB7NOCCiwMOLBsWf6pUBGXpPcMkC4VhFe4hO-c8OeLb-lFSpmaiJUfp9NCUMI52_TI7e68SYdO6hvnavOxTNvxevWZGkS8i_JrUJjZsBdQ-1k2t3Z"
  },
  {
    id: "5",
    title: "Shadow Protocol",
    rating: 7.8,
    genre: "Thriller",
    year: "2022",
    watchedAt: "2026-03-05",
    comment: "Intrigue and conspiracy in the streets of London. Keeps the suspense high until the end.",
    createdAt: "2026-03-05T21:10:00Z",
    posterUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDvRmXUiSkOG4q__SU-bSTJOZk7uRjHhDBs7Wn2VwzDFfCGkJtM5XGGyf2CMS9dUQj0yzWBz2aml688gIDYMTtkMOtz6XqN2rHj47_uLe-qxBYp15E7K6IsaJzhFQeqTiNAblvXc6hPfI7GICTVWbkmmCkiTBo4PCjbA0niT7RH4WAOtqrusw-lboi1vjGfo6tPtEBzzVacXEBEt4PrKmtOOWQNEHS8hMp34EmTGb7zSlptTH2huvwlRs92-0tJxm6fYjTz1OjIhmz_"
  },
  {
    id: "6",
    title: "Abyssal Echoes",
    rating: 8.5,
    genre: "Drama",
    year: "2023",
    watchedAt: "2026-05-01",
    comment: "A touching story about nature and human connection.",
    createdAt: "2026-05-01T15:45:00Z",
    posterUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuANOhb7AK94ktk2VYgrqxC6sOo67StC7NhKPI5NGnKEXtt9iQhTD8TgzqsY-jgymuavgQ8ErSQ6cgYuSO9kFrqlJLiTxu15WatYuXxfyXzOLt04wuTmyTQKoQA4OZJWJdKN2E6GbcOU7P4EB0-_NSluKNVXmwXCBOJo2jSfBl6xbUzkn6IbUBDL0tTxXoOTRFpEUKpUDw6rKe_TexckztEoSo-TjVSz2m7LB661QzuYJs_NcpgwI26Ry3AK-vH5EryOBfH9aE9iZccv"
  },
  {
    id: "7",
    title: "Unnamed Cinema (Failed Poster)",
    rating: 6.0,
    genre: "Drama",
    year: "1999",
    watchedAt: "2026-02-12",
    comment: "No poster image provided to test card fallback.",
    createdAt: "2026-02-12T10:00:00Z"
  },
  {
    id: "8",
    title: "Broken Link (Load Error)",
    rating: 5.5,
    genre: "Horror",
    year: "2021",
    watchedAt: "2026-01-20",
    comment: "Poster with invalid URL to test image onError handling.",
    createdAt: "2026-01-20T22:30:00Z",
    posterUrl: "https://example.com/broken-link-poster.jpg"
  }
];

const GENRES = ["All", "Action", "Drama", "Sci-Fi", "Thriller", "Horror"];

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>(INITIAL_MOVIES);
  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [minRating, setMinRating] = useState(0);
  const [notification, setNotification] = useState<string | null>(null);

  const showNotification = (message: string) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleEditMovie = (movie: Movie) => {
    showNotification(`Edit movie clicked: "${movie.title}"`);
  };

  const handleDeleteMovie = (id: string) => {
    const movie = movies.find((m) => m.id === id);
    if (movie) {
      setMovies(movies.filter((m) => m.id !== id));
      showNotification(`Deleted: "${movie.title}" (Simulated)`);
    }
  };

  const handleResetFilters = () => {
    setSearch("");
    setSelectedGenre("All");
    setMinRating(0);
    setMovies(INITIAL_MOVIES);
    showNotification("Filters reset");
  };

  // Filter movies based on search text, genre, and minimum rating
  const filteredMovies = useMemo(() => {
    return movies.filter((movie) => {
      const matchesSearch = movie.title.toLowerCase().includes(search.toLowerCase());
      const matchesGenre = selectedGenre === "All" || movie.genre === selectedGenre;
      const matchesRating = movie.rating >= minRating;
      return matchesSearch && matchesGenre && matchesRating;
    });
  }, [movies, search, selectedGenre, minRating]);

  return (
    <div className="min-h-screen bg-background text-on-surface font-body-md flex flex-col">
      {/* Dynamic Toast Notification */}
      {notification && (
        <div className="fixed bottom-md right-md z-50 px-md py-sm bg-primary-container text-on-primary-container text-sm font-bold rounded-lg shadow-lg border border-white/10 animate-fade-in animate-duration-300">
          {notification}
        </div>
      )}

      {/* Top Navigation Bar */}
      <header className="bg-surface/80 backdrop-blur-md shadow-lg shadow-black/50 sticky top-0 z-40 border-b border-white/5">
        <div className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop py-4 max-w-[1440px] mx-auto">
          <div className="flex items-center gap-md md:gap-xl">
            <span className="flex items-center gap-xs font-display-lg text-headline-md tracking-tighter text-primary-container uppercase font-bold">
              <Clapperboard className="w-6 h-6 text-primary-container" />
              CineScore
            </span>
            <nav className="hidden md:flex gap-md">
              <span className="text-primary-container font-bold border-b-2 border-primary-container pb-1 font-body-md cursor-pointer">
                Explore
              </span>
              <span className="text-on-surface/60 hover:text-on-surface transition-colors font-body-md cursor-pointer">
                My list
              </span>
              <span className="text-on-surface/60 hover:text-on-surface transition-colors font-body-md cursor-pointer">
                Statistics
              </span>
            </nav>
          </div>

          <div className="flex items-center gap-md">
            {/* Nav Search Box */}
            <div className="relative group hidden sm:block">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/70" />
              <input
                className="bg-surface-container-high border-none rounded-full py-1.5 pl-10 pr-4 text-sm text-on-surface w-48 md:w-64 focus:ring-1 focus:ring-primary-container transition-all outline-none"
                placeholder="Search movies..."
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button className="text-on-surface hover:bg-white/5 p-2 rounded-full transition-all cursor-pointer relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-primary-container"></span>
            </button>
            <img
              alt="User Profile"
              className="w-8 h-8 rounded-full border border-outline-variant object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3wNS80KzuglRJIXGaBAQ8d9WlfGS3q99jz0pVfJWyLV-BF8MfqBJIcdtw0xUzbTRiolc3plmOZyMo1G6eC9KSXFoOoqZWSPEfmBdlNzAraD2nvbp8DFJWR00G07PBqPm8snGxdF9AW_zSt7nHWrtGtitcH9bSZeIR1Z9hyWHhyZz6EnTdbrcCscIDk1_kYCNtfQ-JmxG9zNyStv68rt9ghGXaZWZYqSh15GqiOuW0cfZ1dT0AT72-1VLQogBNb712BEQkWMwlAdKD"
            />
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-[1440px] w-full mx-auto px-margin-mobile md:px-margin-desktop py-md flex-1">
        <div className="flex flex-col lg:flex-row gap-gutter">
          
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-64 flex-shrink-0 space-y-md lg:space-y-lg">
            <div className="bg-surface-container-low/40 border border-white/5 p-md rounded-lg backdrop-blur-sm lg:sticky lg:top-24">
              <div className="flex justify-between items-center mb-md">
                <h2 className="font-headline-md text-headline-md text-white">Filters</h2>
                <button
                  onClick={handleResetFilters}
                  className="text-label-sm font-label-sm text-primary uppercase hover:opacity-80 flex items-center gap-xs cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset
                </button>
              </div>

              {/* Mobile Search Input */}
              <div className="sm:hidden mb-md relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/70" />
                <input
                  className="w-full bg-surface-container-high border-none rounded-lg py-2 pl-10 text-sm text-on-surface focus:ring-1 focus:ring-primary-container outline-none"
                  placeholder="Search..."
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              {/* Genres filter */}
              <section className="mb-md lg:mb-lg">
                <h3 className="text-label-sm font-label-sm text-on-surface-variant uppercase tracking-widest mb-xs">
                  Genres
                </h3>
                <div className="flex flex-wrap gap-xs">
                  {GENRES.map((genre) => {
                    const isSelected = selectedGenre === genre;
                    return (
                      <button
                        key={genre}
                        onClick={() => setSelectedGenre(genre)}
                        className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                          isSelected
                            ? "bg-primary-container text-on-primary-container shadow-md"
                            : "bg-surface-container-high text-on-surface-variant/80 hover:bg-surface-bright hover:text-white"
                        }`}
                      >
                        {genre}
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Min Rating filter */}
              <section className="mb-md">
                <h3 className="text-label-sm font-label-sm text-on-surface-variant uppercase tracking-widest mb-sm">
                  Minimum Rating
                </h3>
                <div className="space-y-sm">
                  <div className="flex items-center gap-sm">
                    <input
                      className="w-full h-1 bg-surface-container-highest rounded-lg appearance-none cursor-pointer accent-primary-container"
                      max="10"
                      min="0"
                      step="0.5"
                      type="range"
                      value={minRating}
                      onChange={(e) => setMinRating(parseFloat(e.target.value))}
                    />
                  </div>
                  <div className="flex justify-between items-center text-xs text-on-surface-variant">
                    <span>Any</span>
                    <span className="font-bold text-secondary-fixed flex items-center gap-0.5">
                      <Star className="w-3.5 h-3.5 fill-secondary-fixed text-secondary-fixed" />
                      {minRating.toFixed(1)}+
                    </span>
                  </div>
                </div>
              </section>
            </div>
          </aside>

          {/* Movie Grid Section */}
          <div className="flex-1">
            <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-md mb-lg">
              <div>
                <p className="text-on-surface-variant font-label-sm uppercase tracking-widest mb-xs">
                  Catalog
                </p>
                <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg leading-none text-white">
                  {selectedGenre === "All" ? "Watched Movies" : `${selectedGenre} Movies`}
                </h1>
              </div>
              <div className="text-xs text-on-surface-variant self-start sm:self-auto">
                Showing <span className="text-white font-semibold">{filteredMovies.length}</span> movies
              </div>
            </header>

            {filteredMovies.length === 0 ? (
              <div className="w-full aspect-[2/1] bg-surface-container-low/20 border border-white/5 rounded-lg flex flex-col items-center justify-center p-lg text-center">
                <Film className="w-12 h-12 text-on-surface-variant/20 mb-sm" />
                <p className="text-on-surface-variant font-body-lg">No movies found</p>
                <button
                  onClick={handleResetFilters}
                  className="mt-sm px-md py-2 bg-surface-container-high hover:bg-surface-bright text-white rounded-lg text-xs font-bold transition-all cursor-pointer"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-md md:gap-gutter">
                {filteredMovies.map((movie) => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    onEdit={handleEditMovie}
                    onDelete={handleDeleteMovie}
                  />
                ))}
              </div>
            )}
          </div>

        </div>
      </main>

      {/* Footer Section */}
      <footer className="bg-surface-container-lowest border-t border-white/10 mt-xl">
        <div className="flex flex-col md:flex-row justify-between items-center w-full px-margin-desktop py-lg max-w-[1440px] mx-auto gap-md md:gap-0">
          <div className="flex flex-col items-center md:items-start gap-xs">
            <span className="font-display-lg text-headline-md text-white uppercase tracking-tighter font-bold">
              CineScore
            </span>
            <p className="text-on-surface-variant/60 text-xs">
              © 2026 CineScore. All rights reserved.
            </p>
          </div>
          <nav className="flex flex-wrap justify-center gap-md md:gap-lg text-xs">
            <span className="text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer">About</span>
            <span className="text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer">Privacy</span>
            <span className="text-on-surface-variant hover:text-on-surface transition-colors cursor-pointer">Support</span>
          </nav>
        </div>
      </footer>
    </div>
  );
}
