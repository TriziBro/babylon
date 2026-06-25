<script setup="">
import {onMounted, ref} from 'vue'

const number = ref()
const numbers = ref([])
const numbersSum = ref(0)
const temporarilyNumber = ref(0)
const changeProcent = () => {
  temporarilyNumber.value = number.value * 0.10
}
const filterInput = (event) => {
  const allowedKeys = ['Backspace', 'Tab', 'Enter', 'Delete', 'ArrowLeft', 'ArrowRight']
  if (
      !/\d/.test(event.key) &&
      !allowedKeys.includes(event.key)
  ) {
    event.preventDefault()
  }
}
const addNumberToArray = () => {
  if (!(temporarilyNumber.value === 0 || temporarilyNumber.value < 0)) {
    numbers.value.push(temporarilyNumber.value)
    localStorage.setItem("numbers", JSON.stringify(numbers.value))
    console.log(numbers.value)
    for (let i = 0; i < numbers.value.length; i++) {
      numbersSum.value += numbers.value[i]
    }
  }
}
// localStorage.setItem("numbers", JSON.stringify([123,123,123,123]))
const numbersVisible = () => {
  return numbers.value.length !== 0;
}
const clearNumber = () => {
  localStorage.removeItem("numbers")
  setTimeout(() => {
    window.location.reload()
  }, 500)
}

onMounted(() => {
  const numbersOnMounted = JSON.parse(localStorage.getItem("numbers"))
  if (!(numbersOnMounted === null)) {
    numbers.value = numbersOnMounted
    for (let i = 0; i < numbers.value.length; i++) {
      numbersSum.value += numbers.value[i]
    }
    console.log(numbers.value)
    console.log(numbersSum.value)
  }
})
</script>

<template>
  <div class="form">
    <div class="form-top">
      <h1 class="form-top-title">Посчитать 10% и добавить</h1>
      <div class="form-top-action">
        <v-text-field v-model="number"
                      clearable
                      @keydown="filterInput"
                      @update:model-value="changeProcent()"
                      label="Введите полную сумму"></v-text-field>
        <p class="form-top-action-label">{{ temporarilyNumber }} рублей</p>
        <v-btn @click="addNumberToArray">Добавить 10% от суммы</v-btn>
      </div>
    </div>
    <div class="form-bottom">
      <p class="form-bottom-sum">{{ numbersSum }}</p>
      <ul v-if="numbersVisible()">
        <li v-for="i in numbers">{{ i }}</li>
      </ul>
      <v-btn @click="clearNumber">Очистить список</v-btn>
    </div>
  </div>
</template>

<style scoped lang="scss">

@media screen and (max-width: 376px) {}

@media screen and (min-width: 376px) and (max-width: 600px) {
  .form {
    width: 100%;
    min-height: 50vh;
  }
  .form-top {

  }
  .form-top-title {

  }
  .form-top-action {

  }
  .form-top-action-label {

  }
  .form-bottom {

  }
  .form-bottom-sum {

  }
}

@media screen and (min-width: 600px) and (max-width: 960px) {}

</style>