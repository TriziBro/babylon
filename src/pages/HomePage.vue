<script setup>
import { ref } from 'vue'
import AddProcent from '@/components/AddProcent.vue'
import CategoryTopUp from '@/components/CategoryTopUp.vue'
import MinusProcent from '@/components/MinusProcent.vue'

// 'split' | 'deposit' | 'withdraw'
const activeTab = ref('split')
</script>

<template>
  <div class="wrap">
    <div class="content">
      <header class="menu" role="tablist">
        <button
          type="button"
          role="tab"
          :aria-selected="activeTab === 'split'"
          class="menu-btn button-to-split"
          :class="{ 'is-active': activeTab === 'split' }"
          @click="activeTab = 'split'"
        >
          <span class="menu-dot menu-dot--split"></span>
          <span>50/30/10/10</span>
        </button>

        <button
          type="button"
          role="tab"
          :aria-selected="activeTab === 'deposit'"
          class="menu-btn button-to-deposit"
          :class="{ 'is-active': activeTab === 'deposit' }"
          @click="activeTab = 'deposit'"
        >
          <span class="menu-dot menu-dot--deposit"></span>
          <span>В категорию</span>
        </button>

        <button
          type="button"
          role="tab"
          :aria-selected="activeTab === 'withdraw'"
          class="menu-btn button-to-withdraw"
          :class="{ 'is-active': activeTab === 'withdraw' }"
          @click="activeTab = 'withdraw'"
        >
          <span class="menu-dot menu-dot--withdraw"></span>
          <span>Убрать</span>
        </button>
      </header>

      <main class="components">
        <AddProcent v-if="activeTab === 'split'" />
        <CategoryTopUp v-else-if="activeTab === 'deposit'" />
        <MinusProcent v-else />
      </main>
    </div>
  </div>
</template>

<style scoped lang="scss">
.wrap {
  width: 100%;
  min-height: 100vh;
  background-color: #0f1116;
  color: #e6e8ef;
  box-sizing: border-box;
}

.content {
  width: 100%;
  max-width: 600px;
  min-height: 100vh;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
}

.menu {
  position: sticky;
  top: 0;
  z-index: 10;
  width: 100%;
  padding: 10px 12px;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 8px;
  background: rgba(20, 23, 30, 0.92);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  box-sizing: border-box;
}

.menu-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  min-height: 44px;
  padding: 8px 10px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: #1c202a;
  color: #9ea7b8;
  font-size: 0.88rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.18s ease;
  white-space: nowrap;
}

.menu-btn:active {
  transform: scale(0.98);
}

.menu-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  flex-shrink: 0;
  opacity: 0.5;
  transition: opacity 0.18s ease, transform 0.18s ease;
}

.menu-dot--split {
  background-color: #60a5fa;
}

.menu-dot--deposit {
  background-color: #4ade80;
}

.menu-dot--withdraw {
  background-color: #fbbf24;
}

.button-to-split.is-active {
  color: #ffffff;
  background: linear-gradient(135deg, rgba(96, 165, 250, 0.22), rgba(192, 132, 252, 0.14));
  border-color: rgba(96, 165, 250, 0.45);
}

.button-to-deposit.is-active {
  color: #ffffff;
  background: linear-gradient(135deg, rgba(74, 222, 128, 0.22), rgba(52, 211, 153, 0.14));
  border-color: rgba(74, 222, 128, 0.45);
}

.button-to-withdraw.is-active {
  color: #ffffff;
  background: linear-gradient(135deg, rgba(251, 191, 36, 0.22), rgba(248, 113, 113, 0.14));
  border-color: rgba(251, 191, 36, 0.45);
}

.menu-btn.is-active .menu-dot {
  opacity: 1;
  transform: scale(1.15);
}

.components {
  flex: 1;
  width: 100%;
  padding: 12px;
  background-color: #0f1116;
  box-sizing: border-box;
}

@media screen and (max-width: 376px) {
  .menu {
    padding: 8px;
    gap: 6px;
  }

  .menu-btn {
    min-height: 40px;
    padding: 6px 8px;
    font-size: 0.78rem;
  }

  .components {
    padding: 8px;
  }
}

@media screen and (min-width: 600px) {
  .content {
    padding-top: 8px;
  }

  .menu {
    border-radius: 16px;
    border: 1px solid rgba(255, 255, 255, 0.08);
  }
}
</style>
