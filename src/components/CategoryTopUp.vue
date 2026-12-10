<script setup>
import { ref, computed } from 'vue'
import { useBudgetStore } from '@/stores/counter'

const store = useBudgetStore()
const selectedCategory = ref('savings') // например, удобно быстро докинуть в «Отложить»
const number = ref('')
const quickAmounts = [500, 1000, 3000]

const round = (num) => Math.round(num * 100) / 100

const activeCategoryMeta = computed(() => {
  return store.categoriesConfig.find(c => c.key === selectedCategory.value) || store.categoriesConfig[0]
})

const currentBalance = computed(() => {
  return round(store.balances[selectedCategory.value] || 0)
})

const parsedDeposit = computed(() => {
  const val = Number(String(number.value || '').replace(',', '.'))
  return Number.isFinite(val) && val > 0 ? val : 0
})

const afterBalance = computed(() => {
  return round(currentBalance.value + parsedDeposit.value)
})

const handleDeposit = () => {
  if (parsedDeposit.value > 0) {
    store.depositToCategory(selectedCategory.value, parsedDeposit.value)
    number.value = ''
  }
}
</script>

<template>
  <div class="mobile-card">
    <h2 class="card-title">Внести в категорию</h2>

    <div class="category-selector">
      <button
        v-for="cat in store.categoriesConfig"
        :key="cat.key"
        type="button"
        class="cat-pill"
        :class="{ active: selectedCategory === cat.key }"
        :style="{ '--accent': cat.color }"
        @click="selectedCategory = cat.key"
      >
        <span class="cat-pill-title">{{ cat.label }}</span>
        <span class="cat-pill-balance">{{ store.balances[cat.key] }} ₽</span>
      </button>
    </div>

    <div class="selected-summary">
      <div>
        <div class="summary-label">Сейчас в «{{ activeCategoryMeta.label }}»</div>
        <div class="summary-value">{{ currentBalance }} ₽</div>
      </div>
      <div class="summary-right">
        <div class="summary-label">Станет после внесения</div>
        <div class="summary-value positive">{{ afterBalance }} ₽</div>
      </div>
    </div>

    <v-text-field
      v-model="number"
      type="text"
      inputmode="decimal"
      variant="outlined"
      density="comfortable"
      clearable
      prepend-inner-icon="mdi-bank-plus"
      label="Сумма для внесения"
      @keyup.enter="handleDeposit"
    />

    <div class="quick-chips">
      <v-chip
        v-for="amt in quickAmounts"
        :key="amt"
        size="small"
        variant="tonal"
        @click="number = String(amt)"
      >
        +{{ amt.toLocaleString('ru-RU') }} ₽
      </v-chip>
    </div>

    <v-btn
      block
      size="large"
      color="success"
      class="deposit-btn"
      :disabled="parsedDeposit <= 0"
      @click="handleDeposit"
    >
      Внести {{ parsedDeposit > 0 ? `${parsedDeposit} ₽` : '' }} в категорию
    </v-btn>
  </div>
</template>

<style scoped lang="scss">
.mobile-card {
  width: 100%;
  max-width: 540px;
  margin: 0 auto;
  padding: 14px;
  border-radius: 18px;
  background: #17191f;
  color: #e6e8ef;
  box-sizing: border-box;
}

.card-title {
  font-size: 1.2rem;
  font-weight: 700;
  margin: 0 0 12px;
  text-align: center;
}

.category-selector {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
  margin-bottom: 14px;
}

.cat-pill {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  padding: 10px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: #20242d;
  color: #e6e8ef;
  cursor: pointer;
  text-align: left;
  transition: border-color 0.15s ease, background 0.15s ease;
}

.cat-pill.active {
  border-color: var(--accent);
  background: rgba(255, 255, 255, 0.08);
}

.cat-pill-title {
  font-size: 0.84rem;
  font-weight: 600;
}

.cat-pill-balance {
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--accent);
}

.selected-summary {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 12px;
  border-radius: 12px;
  background: #20242d;
  margin-bottom: 12px;
}

.summary-right {
  text-align: right;
}

.summary-label {
  font-size: 0.78rem;
  color: #9ea7b8;
}

.summary-value {
  font-size: 1.1rem;
  font-weight: 700;
}

.summary-value.positive {
  color: #4ade80;
}

.quick-chips {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin: 8px 0 12px;
}

.deposit-btn {
  border-radius: 12px;
  font-weight: 600;
  text-transform: none;
  letter-spacing: 0;
  min-height: 48px;
}

@media (max-width: 380px) {
  .mobile-card {
    padding: 10px;
    border-radius: 14px;
  }
  .category-selector {
    grid-template-columns: 1fr;
  }
}
</style>
