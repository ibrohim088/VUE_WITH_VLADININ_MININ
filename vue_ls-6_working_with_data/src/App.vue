<template>
  <div class="container my-3 d-flex flex-column gap-3" style="width: 700px;">
    <AppAlert :alert="alert" @close="alert = null" />

    <form @submit.prevent="createPerson" class="card p-4 shadow-sm d-flex flex-column gap-3">
      <h3>Работа с базой данных</h3>
      <hr class="my-2">

      <div>
        <label class="form-label" for="personName">Введите имя</label>

        <input id="personName" v-model.trim="name" type="text" class="form-control" placeholder="Введите имя">
      </div>

      <button class="btn btn-success" type="submit" :disabled="name.length === 0">
        Создать человека
      </button>
    </form>

    <div v-if="loading" class="d-flex justify-content-center">
      <AppLoader />
    </div>

    <AppPeopleList v-else :people="people" @load="loadPeople" @remove="removePeople" />
  </div>
</template>


<script>
import axios from 'axios';
import AppPeopleList from './components/AppPeopleList.vue';
import AppAlert from './components/AppAlert.vue';
import AppLoader from './components/AppLoader.vue';

export default {
  components: {
    AppPeopleList,
    AppAlert,
    AppLoader,
  },


  data() {
    return {
      name: '',
      urlFirebase: 'https://vue-with-vladininminin-default-rtdb.firebaseio.com/people.json',
      people: [],
      alert: null,
      loading: false,
    }
  },

  mounted() {
    this.loadPeople()
  },

  methods: {
    async createPerson() {
      // https://vue-with-vladininminin-default-rtdb.firebaseio.com/people.json
      // this.name
      
      const response = await fetch(this.urlFirebase, {
        method: 'POST',
        headers: {
          'Content-Type': 'aplication/json'
        },
        body: JSON.stringify({
          firstName: this.name
        })
      })

      const fireBaseData = await response.json()
      console.log(fireBaseData);

      this.people.push({
        firstName: this.name,
        id: fireBaseData.name,
      })
      this.name = ''
    },

    async loadPeople() {
      try {
        this.loading = true

        const { data } = await axios.get(this.urlFirebase)
        if (!data) {
          throw new Error('Список людей пуст')
        }

        this.people = Object.keys(data).map(key => {
          return {
            id: key,
            // firstName: data[key].firstName
            ...data[key]
          }
        })

        this.loading = false
      } catch (e) {
        this.alert = {
          type: 'danger',
          title: 'Ошибка',
          text: e.message
        }

        this.loading = false
      }
    },

    async removePeople(id) {
      try {
        this.loading = true

        const findPerson = this.people.find(p => p.id === id).firstName
        const del = await axios.delete(`https://vue-with-vladininminin-default-rtdb.firebaseio.com/people/${id}.json`)
        this.people = this.people.filter(p => p.id !== id)

        if (!del) {
          throw new Error('При удаление произошло ошибка')
        }

        this.alert = {
          type: 'success',
          title: 'Успешно',
          text: `Удаление произошло успешно, Пользователь '${findPerson}' удалень!!`
        }

        this.loading = false
      } catch (e) {

        this.alert = {
          type: 'danger',
          title: 'Не удалось удалить',
          text: e.message
        }
        this.loading = false
      }
    }
  },
}
</script>

<style></style>