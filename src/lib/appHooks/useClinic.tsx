'use client';
import React, { ReactNode, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

// Create a context
const TeamContext = React.createContext<string | null>(null);

// Custom hook to access the context
export const useClinic = () => React.useContext(TeamContext);

// WorldProvider component to wrap your app with
export const ClinicProvider = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();

  const [clinicId, setClinicId] = useState<string | null>(null);

  useEffect(() => {
    let temp = pathname.split('/clinic/')[1]?.split('/')[0] || '';
    setClinicId(temp);
  }, [pathname]);

  return <TeamContext.Provider value={ clinicId }>{ children }</TeamContext.Provider>;
};
