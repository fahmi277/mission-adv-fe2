import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { FilterState } from '../types/course';

interface AppState {
  favorites: string[];
  filters: FilterState;
  searchQuery: string;
}

interface AppActions {
  // Favorites
  addToFavorites: (courseId: string) => void;
  removeFromFavorites: (courseId: string) => void;
  isFavorite: (courseId: string) => boolean;
  
  // Filters
  setFilters: (filters: FilterState) => void;
  updateFilters: (filterUpdate: Partial<FilterState>) => void;
  clearFilters: () => void;
  
  // Search
  setSearchQuery: (query: string) => void;
  clearSearchQuery: () => void;
}

interface AppStore extends AppState, AppActions {}

const initialFilters: FilterState = {
  bidangStudi: [],
  harga: [],
  durasi: []
};

export const useAppStore = create<AppStore>()(
  persist(
    (set, get) => ({
      // Initial state
      favorites: [],
      filters: initialFilters,
      searchQuery: '',

      // Favorites actions
      addToFavorites: (courseId: string) => {
        const { favorites } = get();
        if (!favorites.includes(courseId)) {
          set({ favorites: [...favorites, courseId] });
        }
      },

      removeFromFavorites: (courseId: string) => {
        const { favorites } = get();
        set({ favorites: favorites.filter(id => id !== courseId) });
      },

      isFavorite: (courseId: string) => {
        const { favorites } = get();
        return favorites.includes(courseId);
      },

      // Filters actions
      setFilters: (filters: FilterState) => {
        set({ filters });
      },

      updateFilters: (filterUpdate: Partial<FilterState>) => {
        const { filters } = get();
        set({ 
          filters: { 
            ...filters, 
            ...filterUpdate 
          } 
        });
      },

      clearFilters: () => {
        set({ filters: initialFilters });
      },

      // Search actions
      setSearchQuery: (query: string) => {
        set({ searchQuery: query });
      },

      clearSearchQuery: () => {
        set({ searchQuery: '' });
      }
    }),
    {
      name: 'app-storage',
      partialize: (state) => ({
        favorites: state.favorites,
        filters: state.filters,
        searchQuery: state.searchQuery
      }),
    }
  )
);
