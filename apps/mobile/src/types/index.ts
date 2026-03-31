export interface PlateRating {
  id: string;
  dishName: string;
  restaurantName: string;
  restaurantId?: string;
  photoUri?: string;
  presentationRating: number; // 1–5 (plating score)
  tasteRating: number;        // 1–5
  overallRating: number;      // computed or manual
  notes?: string;
  date: string; // ISO string
  userId: string;
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  address?: string;
  averageRating?: number;
  ratingCount?: number;
}

export interface UserProfile {
  id: string;
  username: string;
  displayName: string;
  bio?: string;
  avatarUri?: string;
  ratingsCount: number;
  joinedDate: string;
}
