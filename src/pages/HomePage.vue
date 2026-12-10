<script setup>
import { ref } from 'vue'
import AddProcent from '@/components/AddProcent.vue'
import MinusProcent from '@/components/MinusProcent.vue'

// true — вкладка «Добавить», false — вкладка «Убрать»
const visibleComponent = ref(true)

const switchTab = (isAddTab) => {
  visibleComponent.value = isAddTab
}
</script>

<template>
  <div class="wrap">
    <div class="content">
      <header class="menu" role="tablist">
        <button
          type="button"
          role="tab"
          :aria-selected="visibleComponent"
          class="menu-btn button-to-plus"
          :class="{ 'is-active': visibleComponent }"
          @click="switchTab(true)"
        >
          <span class="menu-dot menu-dot--plus"></span>
          <span>Добавить</span>
        </button>

        <button
          type="button"
          role="tab"
          :aria-selected="!visibleComponent"
          class="menu-btn button-to-minus"
          :class="{ 'is-active': !visibleComponent }"
          @click="switchTab(false)"
        >
          <span class="menu-dot menu-dot--minus"></span>
          <span>Убрать</span>
        </button>
      </header>

      <main class="components">
        <AddProcent v-if="visibleComponent" />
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
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  background: rgba(20, 23, 30, 0.92);
  backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  box-sizing: border-box;
}

.menu-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  padding: 10px 14px;
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: #1c202a;
  color: #9ea7b8;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.18s ease;
}

.menu-btn:active {
  transform: scale(0.98);
}

.menu-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  opacity: 0.5;
  transition: opacity 0.18s ease, transform 0.18s ease;
}

.menu-dot--plus {
  background-color: #4ade80;
}

.menu-dot--minus {
  background-color: #fbbf24;
}

.button-to-plus.is-active {
  color: #ffffff;
  background: linear-gradient(135deg, rgba(74, 222, 128, 0.2), rgba(96, 165, 250, 0.14));
  border-color: rgba(74, 222, 128, 0.45);
  box-shadow: 0 4px 14px rgba(74, 222, 128, 0.12);
}

.button-to-minus.is-active {
  color: #ffffff;
  background: linear-gradient(135deg, rgba(251, 191, 36, 0.2), rgba(248, 113, 113, 0.14));
  border-color: rgba(251, 191, 36, 0.45);
  box-shadow: 0 4px 14px rgba(251, 191, 36, 0.12);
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
    gap: 8px;
  }

  .menu-btn {
    min-height: 40px;
    padding: 8px 10px;
    font-size: 0.88rem;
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
