import { useToastStore } from '@/stores/toastStore'
import type { ToastVariant } from '@/types/ui.types'

export function useToast() {
  const addToast = useToastStore((state) => state.addToast)

  return {
    toast: (message: string, variant: ToastVariant = 'info') =>
      addToast(message, variant),
    success: (message: string) => addToast(message, 'success'),
    error: (message: string) => addToast(message, 'error'),
    warning: (message: string) => addToast(message, 'warning'),
    info: (message: string) => addToast(message, 'info'),
  }
}
