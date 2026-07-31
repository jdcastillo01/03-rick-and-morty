import { create } from 'zustand';

export const useRickStore = create((set) => ({
  searchTerm: '',
  status: '',      // alive, dead, unknown
  species: '',     // human, alien, etc.
  gender: '',      // female, male, genderless, unknown
  currentPage: 1,

  setSearchTerm: (term) => set({ searchTerm: term, currentPage: 1 }),
  setStatus: (status) => set({ status: status, currentPage: 1 }),
  setSpecies: (species) => set({ species: species, currentPage: 1 }),
  setGender: (gender) => set({ gender: gender, currentPage: 1 }),
  setCurrentPage: (page) => set({ currentPage: page }),

  resetFilters: () => set({
    searchTerm: '',
    status: '',
    species: '',
    gender: '',
    currentPage: 1
  }),
}));