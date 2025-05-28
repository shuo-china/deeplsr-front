<template>
  <div>
    website
    {{ queue }}
    <button @click="handleClick">嗲帮我</button>
  </div>
</template>

<script lang="ts" setup>
  import { useSnackbarStore } from '@/stores/snackbar';

  const snackbarStore = useSnackbarStore();
  const { queue } = storeToRefs(snackbarStore);

  const handleClick = () => {
    snackbarStore.showMessage('hello', 'success');
  };
</script>
