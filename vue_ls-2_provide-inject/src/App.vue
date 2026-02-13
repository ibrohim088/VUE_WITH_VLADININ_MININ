<template>
  <div class="container my-3">
    <div class="card center p-3 mb-3">
      <h2>Актуалные новасти: {{ now }}</h2>
      <p>Открыто: <strong>{{ openRate }}</strong> | Прочитона: <strong>{{ readRate }}</strong></p>
    </div>

    <!-- :news="news" -->
    <AppNews v-for="item in news" :key="item.id" :title="item.title" :id="item.id" :isOpen="item.isOpen"
      :wasRead="item.wasRead" @open-news="openNews" @read-news="readNews" @unmark="unReadNews" />

  </div>
</template>

<script>
import AppNews from './components/AppNews.vue';

export default {
  components: {
    AppNews,
  },

  // provide: {
  //   title: 'provide title'
  // },

  provide() {
    return {
      title: 'Provide function title',
      news: this.news
    }
  },

  data() {
    return {
      openRate: 0,
      readRate: 0,
      now: new Date().toLocaleDateString(),
      news: [
        {
          id: 1,
          title: 'news - 1',
          isOpen: false,
          wasRead: false,
        },
        {
          id: 2,
          title: 'news - 2',
          isOpen: false,
          wasRead: false,
        },
        {
          id: 3,
          title: 'news - 3',
          isOpen: false,
          wasRead: false,
        },
      ],
    }
  },

  methods: {
    openNews() {
      this.openRate++
    },

    readNews(id) {
      console.log(id);

      // const idx = this.news.findIndex(news => news.id === id)
      // this.news[idx].wasRead = true
      const news = this.news.find(news => news.id === id)
      news.wasRead = true

      this.readRate++
    },

    unReadNews(id) {
      const news = this.news.find(news => news.id === id)
      news.wasRead = false

      this.readRate--
    }
  }
}
</script>
