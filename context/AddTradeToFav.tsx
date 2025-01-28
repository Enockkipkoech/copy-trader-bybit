import React, { createContext, useContext, useEffect, useState } from "react";

interface FavoritesContextType {
  favoriteTraders: Set<string>;
  toggleFavoriteTrader: (id: string) => void;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(
  undefined
);

export const useFavoriteTraders = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error(
      "useFavoriteTraders must be used within a FavoritesTradersProvider"
    );
  }
  return context;
};

export const FavoritesTradersProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const [favoriteTraders, setFavoriteTraders] = useState<Set<string>>(() => {
    const storedFavorites = localStorage.getItem("favoriteTraders");
    return storedFavorites ? new Set(JSON.parse(storedFavorites)) : new Set();
  });

  // Toggle favorite trader
  const toggleFavoriteTrader = (id: string) => {
    setFavoriteTraders((prevFavorites) => {
      const updatedFavorites = new Set(prevFavorites);
      if (updatedFavorites.has(id)) {
        updatedFavorites.delete(id);
      } else {
        updatedFavorites.add(id);
      }
      localStorage.setItem(
        "favoriteTraders",
        JSON.stringify(Array.from(updatedFavorites))
      );
      return updatedFavorites;
    });
  };

  // Sync favorites across tabs
  useEffect(() => {
    const handleStorageChange = () => {
      const storedFavorites = localStorage.getItem("favoriteTraders");
      setFavoriteTraders(
        storedFavorites ? new Set(JSON.parse(storedFavorites)) : new Set()
      );
    };

    window.addEventListener("storage", handleStorageChange);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  // Debugging: Log favorite traders on update
  useEffect(() => {
    // console.log("Favorite traders updated:", Array.from(favoriteTraders));
  }, [favoriteTraders]);

  return (
    <FavoritesContext.Provider
      value={{ favoriteTraders, toggleFavoriteTrader }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};
