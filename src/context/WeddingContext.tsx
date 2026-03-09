import { createContext, useContext, useEffect, useState } from 'react';
import { defaultConfig } from '../weddingConfig';
import type { WeddingConfig } from '../weddingConfig';

interface WeddingContextValue {
  config: WeddingConfig;
  setConfig: React.Dispatch<React.SetStateAction<WeddingConfig>>;
  resetConfig: () => void;
}

const WeddingContext = createContext<WeddingContextValue>({
  config: defaultConfig,
  setConfig: () => {},
  resetConfig: () => {},
});

export function WeddingProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<WeddingConfig>(() => {
    try {
      const saved = localStorage.getItem('weddingConfig');
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<WeddingConfig>;
        return { ...defaultConfig, ...parsed };
      }
    } catch {
      // ignore malformed localStorage
    }
    return defaultConfig;
  });

  useEffect(() => {
    localStorage.setItem('weddingConfig', JSON.stringify(config));
  }, [config]);

  const resetConfig = () => {
    setConfig(defaultConfig);
    localStorage.removeItem('weddingConfig');
  };

  return (
    <WeddingContext.Provider value={{ config, setConfig, resetConfig }}>
      {children}
    </WeddingContext.Provider>
  );
}

export const useWedding = () => useContext(WeddingContext);
