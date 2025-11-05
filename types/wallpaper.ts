
// types/wallpaper.ts - UPDATED
export interface Wallpaper {
    id: string;
    title: string;
    name: string;
    category: string;
    categoryId: string;
    imageUri: string | number;
    tags: string[];
    description: string;
    isActive?: boolean;
    isFavorite?: boolean;
}

export interface Category {
    id: string;
    name: string;
    description: string;
    wallpaperCount: number;
    imageUri: string;
}