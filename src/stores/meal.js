import { defineStore } from 'pinia'

export const useMealStore = defineStore('meal', {
  state: () => ({
    // 家里就餐
    selectedIngredients: [],
    preference: {
      category: '',
      cookType: '',
      diet:     '',
    },

    // 外出就餐
    selectedCuisine: '',
    selectedPrice:   'mid',
    sortBy:          'distance',
  }),

  actions: {
    addIngredient(id) {
      if (!this.selectedIngredients.includes(id)) {
        this.selectedIngredients.push(id)
      }
    },
    removeIngredient(id) {
      this.selectedIngredients = this.selectedIngredients.filter(i => i !== id)
    },
    clearIngredients() {
      this.selectedIngredients = []
      this.preference = { category: '', cookType: '', diet: '' }
    },
    setPreference(pref) {
      this.preference = { ...this.preference, ...pref }
    },
    resetOut() {
      this.selectedCuisine = ''
      this.selectedPrice   = 'mid'
      this.sortBy          = 'distance'
    },
  },
})