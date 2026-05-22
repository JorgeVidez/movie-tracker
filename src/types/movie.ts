export interface Movie {
  id: string;
  title: string;
  watchedAt: string; 
  rating: number;    
  comment?: string;
  createdAt: string;
  posterUrl?: string;
  genre?: string;
  year?: string;
}