"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface ResumeModalContextType {
  isResumeModalOpen: boolean;
  setIsResumeModalOpen: (open: boolean) => void;
}

const ResumeModalContext = createContext<ResumeModalContextType>({
  isResumeModalOpen: false,
  setIsResumeModalOpen: () => {},
});

export function ResumeModalProvider({ children }: { children: ReactNode }) {
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  return (
    <ResumeModalContext.Provider value={{ isResumeModalOpen, setIsResumeModalOpen }}>
      {children}
    </ResumeModalContext.Provider>
  );
}

export const useResumeModalContext = () => useContext(ResumeModalContext);
