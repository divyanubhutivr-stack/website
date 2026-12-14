/**
 * Active stations. Source: Divyanubhuti decks (32 centres, 9 states).
 * Fields set to null render as "to be added" on the locator.
 * lat/lng are approximate city/site coordinates used for map pins — refine with exact site coordinates.
 */
export type Center = {
  id: string;
  name: string;
  city: string;
  state: string;
  lat: number;
  lng: number;
  status: "active" | "upcoming";
  venueType: string;
  address: string | null;
  landmark: string | null;
  hours: string | null;
  phone: string | null;
  shows: string[] | null; // currently screening
  flagship?: boolean;
};

const c = (
  id: string,
  name: string,
  city: string,
  state: string,
  lat: number,
  lng: number,
  venueType: string,
  extra: Partial<Center> = {}
): Center => ({
  id,
  name,
  city,
  state,
  lat,
  lng,
  venueType,
  status: "active",
  address: null,
  landmark: null,
  hours: null,
  phone: null,
  shows: null,
  ...extra,
});

export const centers: Center[] = [
  // Rajasthan — 16
  c("jsm-fort", "Jaisalmer Fort (Sonar Qila)", "Jaisalmer", "Rajasthan", 26.912, 70.912, "Fort", { flagship: true }),
  c("jsm-kuldhara", "Kuldhara Heritage Village", "Jaisalmer", "Rajasthan", 26.82, 70.8, "Heritage village", { flagship: true }),
  c("jsm-gadisar", "Gadisar Lake", "Jaisalmer", "Rajasthan", 26.905, 70.93, "Lake / tourist spot", { flagship: true }),
  c("ndw-belief", "Statue of Belief (Vishwas Swaroopam)", "Nathdwara", "Rajasthan", 24.93, 73.82, "Monument"),
  c("ndw-grace", "Museum of Grace", "Nathdwara", "Rajasthan", 24.94, 73.81, "Museum"),
  c("udr-karni", "Karni Mata Ropeway", "Udaipur", "Rajasthan", 24.574, 73.68, "Ropeway"),
  c("udr-neemach", "Neemach Mata Ropeway", "Udaipur", "Rajasthan", 24.6, 73.67, "Ropeway"),
  c("udr-aquarium", "Under the Sun Aquarium", "Udaipur", "Rajasthan", 24.59, 73.72, "Aquarium"),
  c("udr-dhaba", "Jammu Himachal Dhaba", "Udaipur", "Rajasthan", 24.56, 73.74, "Restaurant"),
  c("jpr-albert", "Albert Hall Museum", "Jaipur", "Rajasthan", 26.912, 75.82, "Museum"),
  c("jpr-chokhi", "Chokhi Dhani", "Jaipur", "Rajasthan", 26.77, 75.83, "Resort / cultural village"),
  c("jpr-saras", "Saras Parlour", "Jaipur", "Rajasthan", 26.9, 75.8, "Food & beverage"),
  c("csd-sanwariya", "Sanwariya Seth Temple", "Mandaphiya, Chittorgarh", "Rajasthan", 24.79, 74.58, "Temple"),
  c("skr-jeen", "Jeen Mata Temple", "Sikar", "Rajasthan", 27.37, 75.23, "Temple"),
  c("skr-khatu", "Khatu Shyam Mandir", "Sikar", "Rajasthan", 27.36, 75.4, "Temple"),
  c("pushkar", "Pushkar", "Pushkar", "Rajasthan", 26.49, 74.55, "Pilgrimage town"),
  // Gujarat — 5
  c("amd-savani", "Savani Heritage", "Ahmedabad", "Gujarat", 23.03, 72.58, "Heritage experience"),
  c("jnd-fort", "Junagadh Fort (Uparkot)", "Junagadh", "Gujarat", 21.52, 70.47, "Fort"),
  c("gir", "Sasan Gir", "Sasan Gir", "Gujarat", 21.17, 70.6, "Wildlife / tourism"),
  c("dwk-shivrajpur", "Shivrajpur Beach", "Dwarka", "Gujarat", 22.33, 68.95, "Beach"),
  c("dwk-nageshwar", "Nageshwar Jyotirlinga", "Dwarka", "Gujarat", 22.34, 69.09, "Temple"),
  // Himachal Pradesh — 3
  c("shimla", "Shimla", "Shimla", "Himachal Pradesh", 31.1, 77.17, "Hill station"),
  c("baglamukhi", "Baglamukhi Temple", "Kangra", "Himachal Pradesh", 31.93, 76.24, "Temple"),
  c("jwaladevi", "Jwala Devi Temple", "Kangra", "Himachal Pradesh", 31.88, 76.32, "Temple"),
  // Uttar Pradesh — 2
  c("lko-dome", "Lucknow 7D Dome", "Lucknow", "Uttar Pradesh", 26.85, 80.95, "Immersive dome"),
  c("ayodhya", "Ayodhya", "Ayodhya", "Uttar Pradesh", 26.8, 82.2, "Pilgrimage city"),
  // Maharashtra — 2
  c("shirdi", "Shirdi Sai Baba", "Shirdi", "Maharashtra", 19.77, 74.48, "Temple"),
  c("gondia", "Gondia", "Gondia", "Maharashtra", 21.46, 80.19, "City centre"),
  // Karnataka · Chhattisgarh · Madhya Pradesh · Jharkhand — 4
  c("blr-snow", "Snow Park", "Bengaluru", "Karnataka", 12.97, 77.59, "Snow park"),
  // TODO: confirm city for "Dugarmata" (pin placed at Dongargarh)
  c("dugarmata", "Dugarmata", "Dongargarh", "Chhattisgarh", 21.19, 80.76, "Temple"),
  c("jabalpur", "Jabalpur", "Jabalpur", "Madhya Pradesh", 23.18, 79.99, "City centre"),
  c("deoghar", "Deoghar", "Deoghar", "Jharkhand", 24.48, 86.7, "Pilgrimage city"),
];

export const states = Array.from(new Set(centers.map((x) => x.state)));
