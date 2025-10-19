// AppContext.js placeholder
import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

// Export the hook
export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

// Export the provider
export const AppProvider = ({ children }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });

  const clearFilters = () => {
    setSearchTerm('');
    setCategoryFilter('');
    setSortBy('name');
    setPriceRange({ min: '', max: '' });
  };

  const value = {
    searchTerm,
    setSearchTerm,
    categoryFilter,
    setCategoryFilter,
    sortBy,
    setSortBy,
    priceRange,
    setPriceRange,
    clearFilters
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

// Export default as well
export default AppContext;