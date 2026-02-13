<template>
  <div class="container pt-5">
    <div class="card">
      <!-- 
        <h1>Счетчик: {{ counter }}</h1>
        <div class="btnList">
          <button class="btn primary" @click="counter++">Добавить</button>
          <button class="btn dangery" @click="counter--">Вычесть</button>
        </div> 
      -->
      <!-- ЕСЛИ ДЛИНА ЗАНАЧЕНИЕ В INPUT МЕНЬШЕ 5 ТО darkred а иначе darkblue -->
      <h1 :style="{ color: inputValue.length < 5 ? 'black' : 'green' }">{{ title }}</h1>
      <form @submit.prevent>
        <p style="margin-bottom: 10px; color: red;">{{ errer }}</p>
        <input type="text" :placeholder="placeholderStr" v-model="inputValue" @keypress.enter="addNewNotes">
        <button @click="addNewNotes">Добавить</button>
        <hr>

        <ul class="intro_list">
          <li class="intro_list_item">
            Обшое количество заметок: {{ this.notes.length }} | Удвоенное: {{ dobelCount }}
          </li>
          <li class="intro_list_item">
            <p>Удалить все заметки</p>
            <button class="del_btn" @click="this.notes.splice(i, this.notes.length)">Удалить</button>
          </li>
        </ul>

        <ul class="notes_list" v-for="(note, i) in notes" v-if="this.notes.length > 0">
          <li class="notes_list_item">
            <!--! ВАРИАНТ 1  -->
            <!--? <p :class="note.length >= 3 ? 'primary' : 'bold'">{{ note }}</p> -->

            <!--! ВАРИАНТ 2  -->
            <!-- <p :class="{ 'primary': note.length < 4, 'bold': note.length > 5 }">
              {{ note }}
            </p> -->

            <!--! ВАРИАНТ 3  -->
            <p :class="['bold', {'primary': note.length > 5}]">
              {{ note }}
            </p>
            <button class="del_btn" @click="removeNote">Удалить</button>
          </li>
        </ul>
        <p v-else style="color: red; border-top: 1px solid gray; padding-top: 5px; margin-top: 2px;">
          Список заметок пуст!
        </p>
      </form>
    </div>

  </div>
</template>


<script>

export default {
  data() {
    return {
      title: 'Список заметок',
      placeholderStr: 'Ввыдите название заметки...',
      inputValue: '',
      notes: [],

      errer: '',
    }
  },

  methods: {

    addNewNotes() {
      if (this.inputValue === '') {
        this.errer = 'заполните...'
      } else {

        this.notes.push(this.inputValue)
      }
      this.inputValue = ''
      this.errer = ''
    },

    /*
      ДЛЯ ТОГО ЧТОБЫ СДЕЛАТЬ ЭТО В VUE ЕСТЬ СПЕТСИАЛНЫЕ МЕТОД
      ПОСЛЕ ТОГО КАК МЫ ВЫЗВАЛИ keypress НАДО ПРОСТА ВЫБРАТЬ ТУ КНОПКУ КАТОРОЕ НАМ НУЖНА
      keypress
      inputKeyPress(e) {
        // e.keyCode показывает ASCII table number
        // e.key показывает ту буквы которое было нажата в клавише
        // console.log(e.key);

        if(e.key === 'Enter') {
          this.addNewNotes()
        }
      }
    */

    removeNote(i) {
      this.notes.splice(i, 1)
    }
  },

  // 
  computed: {
    dobelCount() {
      return this.notes.length * 2
    }
  },

  // как только длина value то есть значение которое 
  // в нутри input будет больше чем 10 то она обнулитса
  watch: {
    inputValue(value) {
      if (value.length > 10) {
        this.inputValue = ''
        console.log('input value more then: ', value.length);
      }
    }
  }
}
</script>

<style>
.container {
  margin: 5em auto;
  max-width: 500px;
  width: 100%;
  border-radius: 10px;
  padding: 10px;
  background-color: #fff;
}

.bold {
  font-weight: 800;
}

.primary {
  font-weight: 400;
}


.card {
  display: flex;
  flex-direction: column;
  gap: 1em;
}


/* .btnList {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}


.btn {
  border-radius: 50px;
  border: none;
  outline: none;
  width: 130px;
  padding: 6px 10px;
  font-size: 16px;
  color: #fff;
}

.primary {
  background: green;
}

.dangery {
  background: red;
} */

form {
  display: flex;
  flex-direction: column;

  input,
  button {
    padding: 10px;
    font-size: 16px;
    margin-bottom: 15px;
  }

  hr {
    margin-bottom: 10px;
  }

  .intro_list {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-bottom: 10px;
  }

  .intro_list_item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 16px;
  }

  .notes_list {
    margin: 5px;

    .notes_list_item {
      background: #a6d3d3;
      padding: 10px;
      border-radius: 10px;

      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 20px;



    }
  }

  .del_btn {
    background-color: red;
    color: #fff;
    margin: 0;
    padding: 10px 15px;
    border-radius: 15px;
    border: none;
    outline: none;
  }
}
</style>