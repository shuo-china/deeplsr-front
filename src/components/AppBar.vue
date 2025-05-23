<template>
  <v-app-bar v-if="mobile" class="px-4" theme="dark" title="网址导航">
    <template #prepend>
      <v-icon icon="mdi-menu" @click.stop="() => toggleNavigationEnabled()" />
    </template>
  </v-app-bar>
</template>

<script lang="ts" setup>
  import { useAppStore } from '@/stores/app'
  import { useDisplay } from 'vuetify'

  const { toggleNavigationEnabled } = useAppStore()
  const { mobile } = useDisplay()
</script>
