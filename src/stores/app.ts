import { defineStore } from 'pinia'
import { useLocalStorage, useToggle } from '@vueuse/core'
import { NAVIGATION_ENABLEDE } from '@/utils/constants'

export const useAppStore = defineStore('app', () => {
  const navigationEnabled = useLocalStorage(NAVIGATION_ENABLEDE, true)

  const toggleNavigationEnabled = useToggle(navigationEnabled)

  return {
    navigationEnabled,
    toggleNavigationEnabled,
  }
})
