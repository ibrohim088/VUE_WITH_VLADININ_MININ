<template>
  <div class="card center mt-3 p-3">
    <h3>
      {{ title }}
    </h3>

    <div class="d-flex gap-2 mt-2">
      <AppButton @action="open" color="border">
        {{ isNewOpen ? 'Закрыть' : 'Открыть' }}
      </AppButton>

      <AppButton v-if="wasRead" @action="$emit('unmark', id)" color="border-danger text-danger">
        Непрочитона
      </AppButton>
    </div>

    <div class="mt-4" v-if="isNewOpen">
      <p>
        Lorem, ipsum dolor sit amet consectetur adipisicing elit. Deserunt perferendis sequi ullam voluptatum
        accusantium enim inventore optio neque ex saepe, ut at eaque voluptas, ratione sit ea magnam quod corrupti
        aspernatur. Corporis rerum cum error ab repellat eum earum. Tempora nulla esse pariatur aliquam blanditiis
        cumque vel reprehenderit ad ab!
      </p>

      <AppButton v-if="!wasRead" color="btn-success" @action="mark">
        Прочесть Новость
      </AppButton>

      <AppNewsList />
    </div>
  </div>
</template>

<script>
import AppButton from './AppButton.vue';
import AppNewsList from './AppNewsList.vue';

export default {
  components: {
    AppButton,
    AppNewsList
  },

  data() {
    return {
      isNewOpen: this.isOpen,
    }
  },

  // emits отдает наверх в родитель, указываем название emits елемента
  // emits: ['open-news'],

  // emits можна валидировать
  emits: {
    // если мы не хочем добавлять какой либо валидатсыю то мы пишем null
    // 'open-news': null 

    // если мы хочем добавить валидатсыю
    // 'open-news'(num) {
    //   if (num) return true
    //   console.warn('No data in open-news emit')
    //   return false
    // }


    'open-news': null,
    'read-news'(id) {
      if (id) return true
      console.warn('read-news id not founded!!')
      return false
    },

    unmark(id) {
      if (id) return true
      console.warn('unmark id not founded!!')
      return false
    }
  },

  props: {
    title: {
      type: String,
      required: true
    },
    id: {
      type: Number,
      required: true
    },
    isOpen: {
      type: Boolean,
      required: true,
    },
    wasRead: {
      type: Boolean,
      required: true,
    },

  },


  methods: {
    open() {
      this.isNewOpen = !this.isNewOpen
      if (this.isNewOpen) this.$emit('open-news', 42)
    },

    mark() {
      this.isNewOpen = false
      this.$emit('read-news', this.id)
    },

    // unmark() {
    //   this.$emit('unmark', this.id)
    // }
  }
}

</script>