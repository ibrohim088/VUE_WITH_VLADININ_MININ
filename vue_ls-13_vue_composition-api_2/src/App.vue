<template>
  <nav class="navbar mb-4 px-4">
    <strong class="navbar-brand fw-bold">
      Vue Composition API
    </strong>

    <ul class="nav">
      <li class="nav-item">
        <RouterLink to="/" class="nav-link text-dark" active-class="active">
          Главная
        </RouterLink>
      </li>

      <li class="nav-item">
        <RouterLink to="/reusable" class="nav-link text-dark" active-class="active">
          Переиспользование
        </RouterLink>
      </li>
      
      <li class="nav-item">
        <RouterLink to="/vuex" class="nav-link text-dark" active-class="active">
          Vuex
        </RouterLink>
      </li>
    </ul>
  </nav>

  <div class="container">
    <RouterView />
  </div>
</template>
