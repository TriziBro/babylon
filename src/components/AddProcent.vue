<script setup>
import { ref, computed } from 'vue'
import { useBudgetStore } from '@/stores/counter'

const store = useBudgetStore()
const number = ref('')
const quickAmounts = [1000, 5000, 10000]

const parsedAmount = computed(() => {
  const val = Number(String(number.value || '').replace(',', '.'))
  return Number.isFinite(val) && val > 0 ? val : 0
})

const round = (num) => Math.round(num * 100) / 100

const previewParts = computed(() => {
  const val = parsedAmount.value
  return {
    expenses: round(val * 0.50),
    entertainment: round(val * 0.30),
    debt: round(val * 0.10),
    savings: round(val * 0.10)
  }
})

const handleAddIncome = () => {
  if (parsedAmount.value > 0) {
    store.addIncome(parsedAmount.value)
    number.value = ''
  }
}

const setQuickAmount = (val) => {
  number.value = String(val)
}
</script>

<template>
  <div class="mobile-card">
    <div class="hero-balance">
      <span class="hero-label">Всего в бюджете</span>
      <strong class="hero-value">{{ store.totalSum }} ₽</strong>
    </div>

    <h1 class="card-title">Пополнить и распределить</h1>

    <v-text-field
      v-model="number"
      type="text"
      inputmode="decimal"
      variant="outlined"
      density="comfortable"
      clearable
      prepend-inner-icon="mdi-cash-plus"
      label="Введите полную сумму"
      class="amount-input"
      @keyup.enter="handleAddIncome"
    />

    <!-- Быстрые суммы для телефона -->
    <div class="quick-chips">
      <v-chip
        v-for="amt in quickAmounts"
        :key="amt"
        size="small"
        variant="tonal"
        @click="setQuickAmount(amt)"
      >
        +{{ amt.toLocaleString('ru-RU') }} ₽
      </v-chip>
    </div>

    <!-- Предпросмотр 4 ячеек -->
    <div class="split-grid">
      <div
        v-for="cat in store.categoriesConfig"
        :key="cat.key"
        class="split-tile"
        :style="{ '--accent': cat.color }"
      >
        <div class="split-tile-top">
          <span class="split-percent">{{ Math.round(cat.percent * 100) }}%</span>
          <span class="split-name">{{ cat.label }}</span>
        </div>
        <div class="split-preview">+{{ previewParts[cat.key] }} ₽</div>
        <div class="split-current">Баланс: {{ store.balances[cat.key] }} ₽</div>
      </div>
    </div>

    <v-btn
      block
      size="large"
      color="primary"
      class="primary-action-btn"
      :disabled="parsedAmount <= 0"
      @click="handleAddIncome"
    >
      Добавить {{ parsedAmount > 0 ? `${parsedAmount} ₽` : '' }} по долям
    </v-btn>

    <!-- Шкала долей по текущему балансу -->
    <div class="category-bars">
      <div v-for="cat in store.categoriesConfig" :key="cat.key" class="bar-row">
        <div class="bar-header">
          <span>{{ cat.label }}</span>
          <strong>{{ store.balances[cat.key] }} ₽</strong>
        </div>
        <v-progress-linear
          :model-value="store.totalSum > 0 ? Math.max(0, (store.balances[cat.key] / store.totalSum) * 100) : 0"
          :color="cat.color"
          height="7"
          rounded
        />
      </div>
    </div>

    <!-- История операций -->
    <div v-if="store.history.length > 0" class="history-section">
      <div class="history-header">
        <span>Последние операции</span>
        <button type="button" class="link-btn" @click="store.clearHistory">Очистить журнал</button>
      </div>

      <div v-for="item in store.history" :key="item.id" class="history-item">
        <div class="history-main">
          <span v-if="item.type === 'income'" class="badge-in">+{{ item.total }} ₽</span>
          <span v-else class="badge-out">-{{ item.amount }} ₽ · {{ item.categoryLabel }}</span>
          <small class="history-time">{{ item.date }}</small>
        </div>
        <v-btn
          icon="mdi-delete-outline"
          size="x-small"
          variant="text"
          @click="store.deleteIncomeItem(item.id)"
        />
      </div>
    </div>

    <div class="footer-actions">
      <v-btn
        variant="outlined"
        color="error"
        size="small"
        block
        @click="store.clearAll"
      >
        Сбросить весь бюджет и историю
      </v-btn>
    </div>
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

.hero-balance {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 14px;
  border-radius: 14px;
  background: linear-gradient(135deg, rgba(96, 165, 250, 0.16), rgba(192, 132, 252, 0.14));
  margin-bottom: 14px;
}

.hero-label {
  font-size: 0.9rem;
  color: #b6bccb;
}

.hero-value {
  font-size: 1.35rem;
  font-weight: 700;
  color: #ffffff;
}

.card-title {
  font-size: 1.2rem;
  font-weight: 700;
  margin: 0 0 12px;
  text-align: center;
}

.quick-chips {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 12px;
}

.split-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
  margin-bottom: 14px;
}

.split-tile {
  padding: 10px;
  border-radius: 12px;
  background: #20242d;
  border-left: 4px solid var(--accent);
}

.split-tile-top {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 4px;
}

.split-percent {
  font-size: 0.78rem;
  font-weight: 700;
  padding: 2px 6px;
  border-radius: 6px;
  background: rgba(255, 255, 255, 0.08);
  color: var(--accent);
}

.split-name {
  font-size: 0.85rem;
  font-weight: 600;
  line-height: 1.2;
}

.split-preview {
  font-size: 1.05rem;
  font-weight: 700;
  color: #ffffff;
}

.split-current {
  font-size: 0.78rem;
  color: #9aa2b4;
  margin-top: 2px;
}

.primary-action-btn {
  border-radius: 12px;
  font-weight: 600;
  text-transform: none;
  letter-spacing: 0;
  min-height: 48px;
}

.category-bars {
  margin-top: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.bar-header {
  display: flex;
  justify-content: space-between;
  font-size: 0.88rem;
  margin-bottom: 4px;
}

.history-section {
  margin-top: 18px;
  padding-top: 12px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
}

.history-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.88rem;
  color: #a7b0c2;
  margin-bottom: 8px;
}

.link-btn {
  background: none;
  border: none;
  color: #60a5fa;
  font-size: 0.82rem;
  cursor: pointer;
  padding: 4px;
}

.history-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 10px;
  border-radius: 10px;
  background: #20242d;
  margin-bottom: 6px;
  gap: 8px;
}

.history-main {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.badge-in {
  color: #4ade80;
  font-weight: 600;
  font-size: 0.92rem;
}

.badge-out {
  color: #f87171;
  font-weight: 600;
  font-size: 0.92rem;
}

.history-time {
  color: #8790a3;
  font-size: 0.75rem;
}

.footer-actions {
  margin-top: 14px;
}

@media (max-width: 380px) {
  .mobile-card {
    padding: 10px;
    border-radius: 14px;
  }
  .split-grid {
    grid-template-columns: 1fr;
  }
  .hero-value {
    font-size: 1.15rem;
  }
}
</style>
