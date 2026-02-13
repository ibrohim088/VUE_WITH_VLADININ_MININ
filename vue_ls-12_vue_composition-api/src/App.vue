  <template>
    <div class="container">

      <div class="card my-4">
        <h3>Composition API</h3>
        <small>data, methods, computed, watch</small>

        <button class="btn btn-primary mt-3" @click="changeInfo">Изменить</button>
      </div>

      <!-- <input type="text" class="form-control" ref="textInput"> -->
      <input type="text" class="form-control" v-model="firstName">

      <FrameworkInfo :name="name" :version="version" class="mt-3" @change-version="changeVersion" />
    </div>
  </template>


<script>
import { ref, reactive, toRefs, isRef, isReactive, computed, watch } from 'vue'
import FrameworkInfo from './components/FrameworkInfo.vue';

/* 
  ref - это хук, который позволяет делать примитивов реактивным
  reactive — это хук, который позволяет делать объект реактивным
  Он принимает объект и возвращает Proxy,
  который Vue отслеживает для обновления DOM.
  Используется в основном для объектов и массивов.
  Для примитивов (number, string, boolean) используется ref.

  toRefs - он вернет нам object, 
  создаёт ref-ссылку на свойство reactive-объекта, сохраняя двустороннюю реактивность.

  isRef, isReactive - они оба возврашают boolean, работает для проверки
  делает проверку на реактивность
*/

// ======================================================================================
// computed - это отдельно изолировонноя function который принимает в себе другую function

export default {
  components: { FrameworkInfo },

  // в setup всегда возврашаем object
  setup() {
    const name = ref('Vue JS') // в нутерь ref - дойм значение
    const version = ref(3)
    const textInput = ref(null)
    const firstName = ref('')

    /* 
      RefImpl - экземпляр класса
      console.log(version); 
      console.log(typeof version); 
      console.log(typeof version.value);

      const framework = reactive({ name: 'Vue JS', version: 3 })

      console.log(isRef(name)) // true
      console.log(isRef(version.value)) // false

      console.log(isReactive(framework)) // true 
      console.log(isReactive(framework.name)) // false

      console.log(framework); // Proxy(Object) {name: 'Vue JS', version: 3}
    */

    // для того чтобы изменить либо получить значение в ref то нам нужна работать с ref().value 
    function changeInfo() {
      name.value = 'Vue JS!'
      version.value = 42

      /* 
        framework.name = 'Vue JS!'
        framework.version = 4

        textInput ====================================================
        console.log(textInput.value.value)
        textInput - RefImpt, 
        textInput.value - <input type="text" class="form-control">, 
        textInput.value.value - 'то что в нутри textInput.value.value' 
      */
    }

    /* 
      computed - свойсто нам возврашает новое значение (ref).
      мы должны вернуть кокоето новое значение
      version - унас являетса ref для того чтобы поменят значение надо обратитса в value
      const doubleVersion = computed(() => version.value * 2)
      console.log(isRef(doubleVersion)); // true
    
      watch - принимает в себе два параметра, 
      1) первые это то за чем нужно следить , 
      2) второе это function - сома function принимает в себе два параметра э то newValue and oldValue

      в watch можна следить за неськолькими вещами для этого надо прописать массив и в нутри надо довать параметры.
      но теперь в нутри callbeck function мы получаем массив.
      watch([doubleVersion, name, version], (newValues, oldValues) => {
        для того чтобы он сработал надо нажать на btn doubleVersion
        console.log('newValue: ', newValues); // new value - 84  | newValue:  (3) [84, 'Vue JS!', 42]
        console.log('oldValue: ', oldValues); // old value - 6   | oldValue:  (3) [6, 'Vue JS', 3]
      })
    */

    watch(firstName, (newValue, _) => {
      // с помашю watch - мы наблюдаем за firstName
      console.log('firstName: ', newValue);
    })

    function changeVersion(val) {
      version.value = val
    }

    // Vue сам далет auto-unwrapping тоист он сам все сделает. 
    // return { name: name.value, version: version.value }
    // return { name: framework.value.name, version: framework.value.version, changeInfo }
    return {
      name,
      version,
      // doubleVersion,

      // ...toRefs(framework), //- name , version
      // framework,
      changeInfo,
      textInput,
      firstName,
      changeVersion,
    }
  }

  /* 
    data() {
     return {
       name: 'Vue JS',
       version: 3,
     }
   },

   methods: {
     changeInfo() {
       this.name = 'Vue JS!'
       this.version = 4
     }
   }
  */
}

</script>