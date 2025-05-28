import { defineStore } from 'pinia'

enum Colors {
  success = 'success',
  error = 'error',
  info = 'info',
  warning = 'warning',
  default = 'grey-darken-1'
}

export const useSnackbarStore = defineStore('snackbar', () => {
  const queue = ref<{
    text: string,
    color: Colors
  }[]>([])

  // 显示消息
  const showMessage = (message: string, type: keyof typeof Colors = 'default') => {
    queue.value.push({
      text: message,
      color: Colors[type],
    })
  }

  return {
    queue,
    showMessage,
  }
})
