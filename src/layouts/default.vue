<template>
  <v-navigation-drawer>
    <v-list>
      <v-list-item title="Navigation drawer" />
    </v-list>
  </v-navigation-drawer>

  <v-app-bar title="Application bar">
    <template #prepend>
      <v-app-bar-nav-icon />
    </template>
  </v-app-bar>

  <v-main>
    <router-view />
  </v-main>
  <AppFooter />
</template>

<script lang="ts" setup>
  //
</script>
