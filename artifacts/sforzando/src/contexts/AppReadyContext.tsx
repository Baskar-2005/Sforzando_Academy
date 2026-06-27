import { createContext, useContext, useState, useCallback } from "react";

interface AppReadyContextType {
  ready: boolean;
  markReady: () => void;
}

const AppReadyContext = createContext<AppReadyContextType>({
  ready: false,
  markReady: () => {},
});

export function AppReadyProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const markReady = useCallback(() => setReady(true), []);
  return (
    <AppReadyContext.Provider value={{ ready, markReady }}>
      {children}
    </AppReadyContext.Provider>
  );
}

export function useAppReady() {
  return useContext(AppReadyContext);
}
