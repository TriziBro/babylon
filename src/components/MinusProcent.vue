<script setup="">
import {onMounted, ref} from 'vue'
import _ from 'lodash'

const number = ref()
const numbers = ref([])
const numbersSum = ref(0)
const temporarilyNumber = ref(0)
const changeProcent = () => {
  temporarilyNumber.value = numbersSum.value - number.value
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
const deleteNumberToArray = () => {
  if (!(temporarilyNumber.value === 0 || temporarilyNumber.value < 0)) {
    numbersSum.value = temporarilyNumber.value
    console.log(numbersSum.value);
    localStorage.setItem("numbers-sum", JSON.stringify(numbersSum.value))
  }
}

onMounted(() => {
  const numbersOnMounted = JSON.parse(localStorage.getItem("numbers"))
  const numbersSumOnMounted = JSON.parse(localStorage.getItem("numbers-sum"))
  if (!(numbersOnMounted === null)) {
    numbers.value = numbersOnMounted
  }
  if (!(numbersSumOnMounted === null)) {
    numbersSum.value = JSON.parse(localStorage.getItem(("numbers-sum")))
  }
})
</script>

<template>
  <div class="form">
    <div class="form-top">
      <h1 class="form-top-title">Посчитать 10% и добавить</h1>
      <div class="form-top-action">
        <v-text-field class="form-top-action-text-field"
                      v-model="number"
                      clearable
                      @keydown="filterInput"
                      @update:model-value="changeProcent()"
                      label="Введите полную сумму"></v-text-field>
        <p class="form-top-action-label">Итого = {{ temporarilyNumber }} рублей</p>
        <div class="form-top-action-btn">
          <v-btn class="form-top-action-btn" @click="deleteNumberToArray">Добавить 10% от суммы</v-btn>
        </div>
      </div>
    </div>
    <div class="form-bottom">
      <p class="form-bottom-sum">Всего: {{ numbersSum }} рублей</p>
    </div>
  </div>
</template>

<style scoped lang="scss">

@media screen and (max-width: 376px) {
}

@media screen and (min-width: 376px) and (max-width: 600px) {
  .form {
    width: 100%;
    min-height: 50vh;
  }
  .form-top {

  }
  .form-top-title {
    text-align: center;
    font-size: 1.5rem;
    margin: 0;
    padding: 10px 0 10px 0;
    color: #d8d7d7;
  }
  .form-top-action {
    width: 100%;
  }
  .form-top-action-label, .form-bottom-sum, .form-bottom-number-li {
    padding: 3px;
    font-weight: 600;
    font-size: 1.1rem;
    color: #d8d7d7;
  }

  .form-top-action-btn, .form-top-bottom-btn {
    display: flex;
    justify-content: center;
  }

  .form-top-action-btn, .form-bottom-action-btn {
  }

  .form-top-action-text-field {
    width: 100%;
  }

  .form-bottom {

  }
  .form-bottom-sum {

  }
}

@media screen and (min-width: 600px) and (max-width: 960px) {
}

</style>