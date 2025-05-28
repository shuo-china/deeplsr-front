<template>
  <v-snackbar-queue v-model="queue" location="top" timeout="3000">
    <template #text="{item}">
      <div class="text-center">{{ item.text }}</div>
    </template>
  </v-snackbar-queue>
</template>

<script lang="ts" setup>
  import { useSnackbarStore } from '@/stores/snackbar';

  const snackbarStore = useSnackbarStore();
  const { queue } = storeToRefs(snackbarStore);
</script>
