import { create } from 'zustand'

interface UiState {
  isMobileNavOpen: boolean
  isCartDrawerOpen: boolean
  setMobileNavOpen: (open: boolean) => void
  setCartDrawerOpen: (open: boolean) => void
  toggleMobileNav: () => void
  toggleCartDrawer: () => void
}

export const useUiStore = create<UiState>((set) => ({
  isMobileNavOpen: false,
  isCartDrawerOpen: false,
  setMobileNavOpen: (open) => set({ isMobileNavOpen: open }),
  setCartDrawerOpen: (open) => set({ isCartDrawerOpen: open }),
  toggleMobileNav: () =>
    set((state) => ({ isMobileNavOpen: !state.isMobileNavOpen })),
  toggleCartDrawer: () =>
    set((state) => ({ isCartDrawerOpen: !state.isCartDrawerOpen })),
}))
