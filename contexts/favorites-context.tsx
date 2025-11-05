// contexts/favorites-context.tsx
import React, { createContext, ReactNode, useContext, useState } from 'react';

interface FavoritesContextType {
    favorites: Set<string>;
    toggleFavorite: (wallpaperId: string) => void;
    isFavorite: (wallpaperId: string) => boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesProvider({ children }: { children: ReactNode }) {
    const [favorites, setFavorites] = useState<Set<string>>(new Set());

    const toggleFavorite = (wallpaperId: string) => {
        setFavorites(prev => {
            const newFavorites = new Set(prev);
            if (newFavorites.has(wallpaperId)) {
                newFavorites.delete(wallpaperId);
            } else {
                newFavorites.add(wallpaperId);
            }
            return newFavorites;
        });
    };

    const isFavorite = (wallpaperId: string) => {
        return favorites.has(wallpaperId);
    };

    return (
        <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
            {children}
        </FavoritesContext.Provider>
    );
}

export function useFavorites() {
    const context = useContext(FavoritesContext);
    if (context === undefined) {
        throw new Error('useFavorites must be used within a FavoritesProvider');
    }
    return context;
}