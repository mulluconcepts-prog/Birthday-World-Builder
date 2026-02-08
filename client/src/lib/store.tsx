import React, { createContext, useContext, useState } from 'react';

type BirthdayContextType = {
  name: string;
  setName: (name: string) => void;
  age: number;
  setAge: (age: number) => void;
  isMusicPlaying: boolean;
  setIsMusicPlaying: (playing: boolean) => void;
};

const BirthdayContext = createContext<BirthdayContextType | undefined>(undefined);

export function BirthdayProvider({ children }: { children: React.ReactNode }) {
  const [name, setName] = useState('Ryka Gupta');
  const [age, setAge] = useState(9);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  return (
    <BirthdayContext.Provider value={{ name, setName, age, setAge, isMusicPlaying, setIsMusicPlaying }}>
      {children}
    </BirthdayContext.Provider>
  );
}

export function useBirthday() {
  const context = useContext(BirthdayContext);
  if (context === undefined) {
    throw new Error('useBirthday must be used within a BirthdayProvider');
  }
  return context;
}
