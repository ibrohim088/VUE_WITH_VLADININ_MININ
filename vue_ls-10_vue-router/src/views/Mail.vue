<template>
  <div class="card no-padding">
    <div class="card">
      <ul class="list d-flex flex-column gap-2">
        <li class="" v-for="email in emails" :key="email.id">
          <!-- <RouterLink :to="`/mail/${email.id}`"> -->
          <RouterLink :to="'/mail/' + email.id">
            {{ email.theme }}
          </RouterLink>
        </li>
      </ul>
    </div>

    <div class="card mt-3">
      <!-- ? ТАК КАК ТЕПЕР AppEmailBody СТАЛ CHILDREN COMPONENTOM ЭГО НЕ НУЖНА ВЫЗЫВАТЬ -->
      <!-- <AppEmailBody :id="$route.params.id" /> -->
      <!-- ! это говорит что суда будет поступать children component -->
      <RouterView></RouterView>
    </div>
  </div>
</template>


<script>
// import AppEmailBody from '../components/AppEmailBody.vue'

export default {
  inject: ['emails'],
  // components: { AppEmailBody }
}

</script>