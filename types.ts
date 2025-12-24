
export interface WrapData {
  userName: string;
  totalRides: string;
  totalKm: string;
  totalTime: string;
  totalTimeRaw: number;

  // Longest Ride details
  longestRideKm: string;
  longestRidePickup: string;
  longestRideDrop: string;
  longestRideDuration: string;
  longestRideDate: string;
  longestRideService: string;

  // Captains
  uniqueCaptains: string;
  avgRating: string;

  // Services
  favouriteService: string;

  // Added missing fields to resolve errors in Story3, Story8, and Story9
  uniqueCities: string;
  favouriteCity: string;
  favoritePickup: string;
  favoriteDrop: string;
  favoriteTime: string;
  favoriteWeekendWeekday: string;
}

export const DEFAULT_DATA: WrapData = {
  userName: "Rider",
  totalRides: "248",
  totalKm: "1420",
  totalTime: "1250", 
  totalTimeRaw: 1250,
  longestRideKm: "42.5",
  longestRidePickup: "Indiranagar Metro",
  longestRideDrop: "Airport Terminal 2",
  longestRideDuration: "75", 
  longestRideDate: "20251014", 
  longestRideService: "Rapido Cab",
  uniqueCaptains: "142",
  avgRating: "4.9",
  favouriteService: "Bike Taxi",
  // Default values for new fields
  uniqueCities: "12",
  favouriteCity: "Bengaluru",
  favoritePickup: "Indiranagar 12th Main",
  favoriteDrop: "HSR Sector 7",
  favoriteTime: "8:00 AM - 10:00 AM",
  favoriteWeekendWeekday: "Weekday Warrior"
};
