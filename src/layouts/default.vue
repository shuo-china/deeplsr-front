<template>
  <AppNavigation />
  <AppBar />
  <AppMain />
  <AppFooter />
  <LoginDialog ref="loginDialogRef" />
</template>

<script lang="ts" setup>
  import { loginDialogContextKey } from '@/contexts/loginDialogContext';

  const loginDialogRef = ref();

  provide(loginDialogContextKey, {
    open: () => loginDialogRef.value?.open(),
    close: () => loginDialogRef.value?.close(),
  })
</script>
