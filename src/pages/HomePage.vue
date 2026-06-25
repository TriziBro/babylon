<script setup="">
import {ref} from 'vue'
import AddProcent from "@/components/AddProcent.vue";
import MinusProcent from "@/components/MinusProcent.vue";

const visibleComponent = ref(true)
const componentPlus = (component) => {
  visibleComponent.value = component
}
</script>

<template>
  <div class="wrap">
      <div class="content">
        <div class="menu">
          <v-btn class="button-to-plus" @click="componentPlus(true)">Добавить</v-btn>
          <v-btn class="button-to-minus" @click="componentPlus(false)">Убрать</v-btn>
        </div>
        <div class="components">
          <AddProcent v-if="visibleComponent"></AddProcent>
          <MinusProcent v-else></MinusProcent>
        </div>
      </div>
  </div>
</template>

<style scoped lang="scss">
.wrap {
  width: 100%;
  min-height: 100vh;
  background-color: rgb(255, 255, 255);
}
.content {
  width: 100%;
  min-height: 100vh;
  margin: 0 auto;
}
.menu {}
.button-to-plus {}
.button-to-minus {}
.components {}

@media screen and (max-width: 376px) {}

@media screen and (min-width: 376px) and (max-width: 600px) {
  .wrap {
    width: 100%;
    min-height: 100vh;
    background-color: rgb(255, 255, 255);
  }
  .content {
    width: 100%;
    min-height: 100vh;
    //background-color: red;
  }
  .menu {
    width: 100%;
    height: 7vh;
    display: flex;
    align-items: center;
    justify-content: space-around;
    //background-color: blue;
    background-color: #3b3b3b;
  }
  .button-to-plus {}
  .button-to-minus {}
  .components {
    width: 100%;
    min-height: 94vh;
    background-color: grey;
  }
}

@media screen and (min-width: 600px) and (max-width: 960px) {}
</style>