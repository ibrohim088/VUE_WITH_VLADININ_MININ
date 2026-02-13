<template>
  <div class="container center my-3 d-flex flex-column gap-3">
    <div class="card p-2">
      <h2 class="mb-3">Динамический и асинхронные компоненты</h2>


      <div class="d-flex gap-3">
        <AppButton ref="myBtn" :color="oneColor" @action="active = 'one'">
          One
        </AppButton>

        <AppButton :color="twoColor" @action="active = 'two'">
          Two
        </AppButton>
      </div>
    </div>

    <!-- <AppTextOne v-if="active === 'one'"></AppTextOne> -->
    <!-- <AppTextTwo v-else-if="active === 'two'"></AppTextTwo> -->

    <!-- сохраняет состояние компонента в памяти, предотвращая его уничтожение и повторное создание -->
    <KeepAlive>
      <component :is="componentName"></component>
    </KeepAlive>
  </div>
</template>

<script>
import AppButton from './components/AppButton.vue';
import AppTextOne from './components/AppTextOne.vue';
import AppTextTwo from './components/AppTextTwo.vue';

export default {
  components: {
    AppButton,
    AppTextOne,
    AppTextTwo,
  },

  data() {
    return {
      active: 'one' // two
    }
  },

  mounted() {
    // setTimeout(() => this.componentName = 'new comp name', 2000)
    console.log(this.$refs.myBtn);
    
  },

  computed: {
    // componentName() {
    //   return this.active === 'one' ? 'AppTextOne' : 'AppTextTwo'
    // },

    componentName: {
      get() {
        return this.active === 'one' ? 'AppTextOne' : 'AppTextTwo'
      },

      set(value) {
        console.log('component name: ', value);
      }
    },

    oneColor() {
      return this.active === 'one' ? 'btn-success' : 'border'
    },
    twoColor() {
      return this.active === 'two' ? 'btn-success' : 'border'
    }
  }
}

</script>

<style></style>