import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { defaultConfig } from '../weddingConfig';
import type { WeddingConfig } from '../weddingConfig';

function loadFromStorage(): WeddingConfig {
  try {
    const saved = localStorage.getItem('weddingConfig');
    if (saved) {
      const parsed = JSON.parse(saved) as Partial<WeddingConfig>;
      return {
        ...defaultConfig,
        ...parsed,
        palace: { ...defaultConfig.palace, ...(parsed.palace ?? {}) },
        southIndian: { ...defaultConfig.southIndian, ...(parsed.southIndian ?? {}) },
      };
    }
  } catch {
    // ignore malformed localStorage
  }
  return defaultConfig;
}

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
  const [config, setConfig] = useState<WeddingConfig>(loadFromStorage);

  useEffect(() => {
    localStorage.setItem('weddingConfig', JSON.stringify(config));
  }, [config]);

  // Sync across browser tabs when localStorage changes in another tab
  const handleStorage = useCallback((e: StorageEvent) => {
    if (e.key === 'weddingConfig') {
      setConfig(loadFromStorage());
    }
  }, []);

  useEffect(() => {
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [handleStorage]);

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
