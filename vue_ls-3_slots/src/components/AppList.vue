<template>
  <div class="card p-2">
    <ul>
      <li v-for="(item, i) in 5">
        <slot :item="item" :idx="i"></slot>
      </li>
    </ul>
  </div>
</template>