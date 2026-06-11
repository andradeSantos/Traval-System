export interface Destination {
  id: string;
  name: string;
  image: string;
  baseCostPerDay: number;
}

export type AccommodationType = 'Hotel' | 'Hostel' | 'Airbnb' | 'Resort';

export interface PreferencesState {
  breakfast: boolean;
  pool: boolean;
  gym: boolean;
  petFriendly: boolean;
}

export interface TravelContextType {
  destination: Destination | null;
  accommodation: AccommodationType | null;
  budget: number;
  days: number;
  preferences: PreferencesState;
  setDestination: (destination: Destination | null) => void;
  setAccommodation: (accommodation: AccommodationType | null) => void;
  setBudget: (budget: number) => void;
  setDays: (days: number) => void;
  togglePreference: (key: keyof PreferencesState) => void;
}
