import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface Profile {
  firstName: string
  lastName: string
  email: string
  phone: string
}

interface ProfileState {
  profile: Profile
  updateProfile: (profile: Partial<Profile>) => void
}

const defaultProfile: Profile = {
  firstName: 'Guest',
  lastName: 'User',
  email: 'guest@luxora.com',
  phone: '',
}

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      profile: defaultProfile,
      updateProfile: (updates) =>
        set((state) => ({
          profile: { ...state.profile, ...updates },
        })),
    }),
    { name: 'luxora-profile' },
  ),
)
