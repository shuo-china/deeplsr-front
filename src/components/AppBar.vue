<template>
  <v-app-bar absolute class="px-4 bg-transparent" flat>
    <template #prepend>
      <v-icon icon="mdi-menu" @click.stop="() => toggleNavigationEnabled()" />
    </template>
  </v-app-bar>
</template>

<script lang="ts" setup>
  import { useAppStore } from '@/stores/app'

  const { toggleNavigationEnabled } = useAppStore()
</script>
