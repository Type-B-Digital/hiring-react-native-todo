import React, { createContext, useContext, useMemo } from 'react';
import { styles } from './styles';

const AppContext = createContext(null);

export const ThemeProvider = ({ children }) => {
  const value = useMemo(() => styles, [styles]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useTheme = () => useContext(AppContext);
