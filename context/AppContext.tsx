
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Appointment, Review } from '../types';
import { REVIEWS } from '../constants';

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  appointments: Appointment[];
  setAppointments: React.Dispatch<React.SetStateAction<Appointment[]>>;
  reviews: Review[];
  setReviews: React.Dispatch<React.SetStateAction<Review[]>>;
  isAuthModalOpen: boolean;
  setAuthModalOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [reviews, setReviews] = useState<Review[]>(REVIEWS);
  const [isAuthModalOpen, setAuthModalOpen] = useState(false);

  // Initialize with dummy data if needed
  useEffect(() => {
    // Check localStorage for user session (optional)
  }, []);

  return (
    <AppContext.Provider value={{
      user, setUser,
      appointments, setAppointments,
      reviews, setReviews,
      isAuthModalOpen, setAuthModalOpen
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};
