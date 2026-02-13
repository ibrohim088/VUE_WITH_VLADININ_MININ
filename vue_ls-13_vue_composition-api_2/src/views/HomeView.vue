  <template>
    <AppAlert v-if="alert" @closeAlert="closeAlert" :title="'Работаем с Composition API'" type="danger" />

    <div class="card my-4 with-nav">
      <h3>Composition API</h3>
      <small>data, methods, computed, watch</small>


      <div class="d-flex gap-1">
        <button class="btn btn-primary mt-3" @click="changeInfo">Изменить</button>
        <button @click="toggleAlert" class="mt-3 btn border-primary">{{ alert ? 'Закрыть' : 'Показать' }}
          сообшение</button>
      </div>
    </div>

    <input type="text" class="form-control" v-model="firstName">

    <FrameworkInfo class="mt-3" @change-version="changeVersion" />

  </template>


<script>
import { ref, watch, provide, onBeforeMount, onMounted, onBeforeUpdate, onUpdated, onBeforeUnmount, onUnmounted } from 'vue'
import FrameworkInfo from '../components/FrameworkInfo.vue'
import AppAlert from '../components/AppAlert.vue'
import { useAlert } from '../use/alert';

export default {
  components: { FrameworkInfo, AppAlert },

  setup() {
    // eslint - 6 : sintaksis
    const { alert, toggleAlert, closeAlert } = useAlert()
    // можна сделать итератсию 
    // const useAlertArray = useAlert() 
    // const [alert, toggleAlert, closeAlert] = useAlert()

    const name = ref('Vue JS')
    const version = ref(3)
    const textInput = ref(null)
    const firstName = ref('')

    function changeInfo() {
      name.value = 'Vue JS!'
      version.value = 42
    }

    watch(firstName, (newValue, _) => {
      // с помашю watch - мы наблюдаем за firstName
      console.log('firstName: ', newValue);
    })

    console.log('created'); // 0
    onBeforeMount(() => console.log('onBeforeMount: ------'))      // 1
    onMounted(() => console.log('onMounted: ------'))              // 2
    onBeforeUpdate(() => console.log('onBeforeUpdate: ------'))    // 3 - после кaкого то изменение.
    onUpdated(() => console.log('onUpdated: ------'))              // 4 - после кaкого то изменение.
    onBeforeUnmount(() => console.log('onBeforeUnmount: ------'))
    onUnmounted(() => console.log('onUnmounted: ------'))

    function changeVersion(val) {
      version.value = val
    }

    // provide - получает в себе параметра.
    // 1) - первые это название ключа (key) в каком поле мы хотим это провяйдить
    // для того чтобы получить доступ надо обратитса тому компоненту котором хотим получить 
    provide('name', name)
    provide('version', version)

    return {
      changeInfo,
      textInput,
      firstName,
      changeVersion,
      
      alert,
      toggleAlert,
      closeAlert,
    }
  }
}

</script>