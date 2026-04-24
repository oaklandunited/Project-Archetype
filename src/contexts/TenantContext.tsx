import React, { createContext, useContext, useEffect, useState } from 'react';
import { collection, limit, onSnapshot, query } from 'firebase/firestore';
import { db } from '../lib/firebase';

export interface TenantConfig {
  id: string;
  appName: string;
  primaryColor: string;
  logoUrl: string;
  customCss?: string;
}

interface TenantContextType {
  tenant: TenantConfig | null;
  loading: boolean;
}

const TenantContext = createContext<TenantContextType>({
  tenant: null,
  loading: true,
});

export const TenantProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tenant, setTenant] = useState<TenantConfig | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // There should only be one active tenant config for this simple setup
    const q = query(collection(db, 'tenants'), limit(1));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (!snapshot.empty) {
        const doc = snapshot.docs[0];
        setTenant({ id: doc.id, ...doc.data() } as TenantConfig);
      } else {
        setTenant(null); // Document doesn't exist
      }
      setLoading(false);
    }, (error) => {
      console.error("Error fetching tenant config:", error);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  return (
    <TenantContext.Provider value={{ tenant, loading }}>
      {!loading && children}
    </TenantContext.Provider>
  );
};

export const useTenant = () => useContext(TenantContext);
