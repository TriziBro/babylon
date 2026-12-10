import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'

function safeGetStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw !== null ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function safeSetStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch (err) {
    console.warn(`Не удалось сохранить "${key}" в localStorage:`, err)
  }
}

export const useBudgetStore = defineStore('budget', () => {
  const categoriesConfig = [
    { key: 'expenses', label: 'Основные расходы', percent: 0.50, color: '#4ade80' },
    { key: 'entertainment', label: 'Развлечения', percent: 0.30, color: '#60a5fa' },
    { key: 'debt', label: 'Долг', percent: 0.10, color: '#fbbf24' },
    { key: 'savings', label: 'Отложить', percent: 0.10, color: '#c084fc' }
  ]

  const defaultBalances = {
    expenses: 0,
    entertainment: 0,
    debt: 0,
    savings: 0
  }

  const balances = ref(safeGetStorage('budget-balances', { ...defaultBalances }))
  const history = ref(safeGetStorage('budget-history', []))

  const totalSum = computed(() => {
    const sum = Object.values(balances.value).reduce((acc, val) => acc + Number(val || 0), 0)
    return Math.round(sum * 100) / 100
  })

  watch(balances, (newVal) => {
    safeSetStorage('budget-balances', newVal)
  }, { deep: true })

  watch(history, (newVal) => {
    safeSetStorage('budget-history', newVal)
  }, { deep: true })

  const round = (num) => Math.round(num * 100) / 100

  function addIncome(amount) {
    const num = Number(String(amount).replace(',', '.'))
    if (!num || num <= 0) return

    const parts = {
      expenses: round(num * 0.50),
      entertainment: round(num * 0.30),
      debt: round(num * 0.10),
      savings: round(num * 0.10)
    }

    balances.value.expenses = round(balances.value.expenses + parts.expenses)
    balances.value.entertainment = round(balances.value.entertainment + parts.entertainment)
    balances.value.debt = round(balances.value.debt + parts.debt)
    balances.value.savings = round(balances.value.savings + parts.savings)

    history.value.unshift({
      id: Date.now(),
      type: 'income',
      total: round(num),
      parts,
      date: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
    })
  }

  function depositToCategory(categoryKey, amount) {
    const num = Number(String(amount).replace(',', '.'))
    if (!num || num <= 0 || !(categoryKey in balances.value)) return

    balances.value[categoryKey] = round(balances.value[categoryKey] + num)

    const cat = categoriesConfig.find(c => c.key === categoryKey)
    history.value.unshift({
      id: Date.now(),
      type: 'deposit',
      categoryKey,
      categoryLabel: cat ? cat.label : categoryKey,
      amount: round(num),
      date: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
    })
  }

  function subtractFromCategory(categoryKey, amount) {
    const num = Number(String(amount).replace(',', '.'))
    if (!num || num <= 0 || !(categoryKey in balances.value)) return

    balances.value[categoryKey] = round(balances.value[categoryKey] - num)

    const cat = categoriesConfig.find(c => c.key === categoryKey)
    history.value.unshift({
      id: Date.now(),
      type: 'expense',
      categoryKey,
      categoryLabel: cat ? cat.label : categoryKey,
      amount: round(num),
      date: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })
    })
  }

  function deleteIncomeItem(id) {
    const index = history.value.findIndex(item => item.id === id)
    if (index === -1) return

    const item = history.value[index]
    if (item.type === 'income' && item.parts) {
      balances.value.expenses = round(balances.value.expenses - item.parts.expenses)
      balances.value.entertainment = round(balances.value.entertainment - item.parts.entertainment)
      balances.value.debt = round(balances.value.debt - item.parts.debt)
      balances.value.savings = round(balances.value.savings - item.parts.savings)
    } else if (item.type === 'deposit' && item.categoryKey) {
      balances.value[item.categoryKey] = round(balances.value[item.categoryKey] - item.amount)
    } else if (item.type === 'expense' && item.categoryKey) {
      balances.value[item.categoryKey] = round(balances.value[item.categoryKey] + item.amount)
    }

    history.value.splice(index, 1)
  }

  function clearHistory() {
    history.value = []
  }

  function clearAll() {
    balances.value = { ...defaultBalances }
    history.value = []
  }

  return {
    categoriesConfig,
    balances,
    history,
    totalSum,
    addIncome,
    depositToCategory,
    subtractFromCategory,
    deleteIncomeItem,
    clearHistory,
    clearAll
  }
})
