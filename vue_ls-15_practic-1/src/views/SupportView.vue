<template>
  <AppPag title="Это странитса помащи">
    <QuestionsItem v-for="question in questions" :question="question" :key="question.id"/>
  </AppPag>
</template>

<script>
import AppPag from '../components/ui/AppPag.vue';
import QuestionsItem from '../components/questions/QuestionsItem.vue';

export default {
  components: { AppPag, QuestionsItem },

  setup() {
    const questions = [
      { id: 1, title: 'Что есть в данной системе?', text: "Тут есть все, для того, чтобы смотреть, какие заявки человек добавил" },
      { id: 2, title: 'Как тут работает авторизация?', text: "Все реализовано через Firebase" }
    ]

    return {
      questions
    }
  }
}

</script>