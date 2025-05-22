import { defineStore } from 'pinia'
import json from './demo.json'

export const useHomeStore = defineStore('home', () => {
  const homeData = ref(json)

  return {
    homeData,
  }
})
