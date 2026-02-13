<template>
  <div class="container my-2">
    <form @submit.prevent class="card shadow-sm p-4 mx-auto d-flex flex-column gap-3" style="max-width: 600px;">
      <h1 class="mb-4 text-center">Анкета на Vue разработчика</h1>

      <!-- <div>
        <label for="name" class="form-label">Как тебя зовут </label>
        <input :class="error.name ? 'border-danger text-danger shadow-xl' : ''" v-model.trim="name" type="text"
          id="name" class="form-control" placeholder="Введите имя">
        <small class="text-danger" v-if="error.name">{{ error.name }}</small>
      </div> -->

      <AppInput :label="'Как тебя зовут ?'" :error="error.name" :placeholder="'Введите имя'" v-model="name"/>

      <div>
        <label for="age" class="form-label">Выберите возраст</label>
        <input type="number" v-model.number="age" class="form-control">
      </div>

      <div>
        <label for="city" class="form-label">Твой город</label>
        <select id="city" class="form-select" v-model.trim="city">
          <option value="default">Выберите город</option>
          <option value="tkt">Ташкент</option>
          <option value="srd">Самарканд</option>
          <option value="bxr">Бухара</option>
        </select>
      </div>

      <div>
        <label class="form-label mb-2">Готов к переезду в Токио?</label>

        <div class="form-check">
          <input v-model.trim="relocate" value="yes" class="form-check-input" type="radio" name="relocation"
            id="relocationYes">
          <label class="form-check-label" for="relocationYes">
            Да
          </label>
        </div>

        <div class="form-check">
          <input v-model.trim="relocate" value="no't" class="form-check-input" type="radio" name="relocation"
            id="relocationNo">
          <label class="form-check-label" for="relocationNo">
            Нет
          </label>
        </div>
      </div>

      <div>
        <label class="form-label mb-2">Что знаешь во Vue?</label>

        <div class="form-check">
          <input v-model="skills" value="vuex" class="form-check-input" type="checkbox" name="skills" id="skillVuex">
          <label class="form-check-label" for="skillVuex">
            Vuex
          </label>
        </div>

        <div class="form-check">
          <input v-model="skills" value="vueCLI" class="form-check-input" type="checkbox" name="skills" id="skillCli">
          <label class="form-check-label" for="skillCli">
            Vue CLI
          </label>
        </div>

        <div class="form-check">
          <input v-model="skills" value="vueRouter" class="form-check-input" type="checkbox" name="skills"
            id="skillRouter">
          <label class="form-check-label" for="skillRouter">
            Vue Router
          </label>
        </div>
      </div>

      <div class="form-check">
        <label class="form-label mb-2">Правила нашей компании</label>

        <input v-model="agree" value="vueRouter" class="form-check-input" type="checkbox" id="skillRouter">
        <label class="form-check-label" for="skillRouter">
          С правилами согласны
        </label>
      </div>

      <button class="btn btn-success w-100 mt-3" @click="submitHandler">
        Отправить
      </button>

    </form>
  </div>
</template>


<script>
import AppInput from './components/AppInput.vue';


export default {
  components: {
    AppInput
  },

  data() {
    return {
      error: {
        name: '',
      },
      name: '',
      age: 23,
      city: 'default',
      relocate: 'yes',
      skills: [],
      agree: false
    }
  },

  methods: {
    formIsValid() {
      let isValid = true
      if (this.name.length === 0) {
        isValid = false
        this.error.name = 'Введите ваше имя'
      } else {
        this.error.name = ''
      }

      return isValid
    },

    submitHandler() {
      if (this.formIsValid()) {
        console.group('Form data')
        console.log('Name: ', this.name)
        console.log('Age: ', this.age)
        console.log('City: ', this.city)
        console.log('To Tokyo: ', this.relocate)
        console.log('Skills: ', this.skills)
        console.log('Agree: ', this.agree)
        console.groupEnd()
      }
    }
  }
}
</script>


<style></style>