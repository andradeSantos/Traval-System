import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Destination, AccommodationType, PreferencesState, TravelContextType } from '../types/travel';

const TravelContext = createContext<TravelContextType | undefined>(undefined);

export const TravelProvider = ({ children }: { children: ReactNode }) => {
  const [destination, setDestination] = useState<Destination | null>(null);
  const [accommodation, setAccommodation] = useState<AccommodationType | null>(null);
  const [budget, setBudget] = useState<number>(5000);
  const [days, setDays] = useState<number>(5);
  const [preferences, setPreferences] = useState<PreferencesState>({
    breakfast: false,
    pool: false,
    gym: false,
    petFriendly: false,
  });

  const togglePreference = (key: keyof PreferencesState) => {
    setPreferences((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <TravelContext.Provider
      value={{
        destination,
        accommodation,
        budget,
        days,
        preferences,
        setDestination,
        setAccommodation,
        setBudget,
        setDays,
        togglePreference,
      }}
    >
      {children}
    </TravelContext.Provider>
  );
};

export const useTravel = () => {
  const context = useContext(TravelContext);
  if (!context) {
    throw new Error('useTravel deve ser usado dentro de um TravelProvider');
  }
  return context;
};
