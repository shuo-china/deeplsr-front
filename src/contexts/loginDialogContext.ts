import type { InjectionKey } from 'vue'

export type LoginDialogContext = {
  open: () => void
  close: () => void
}

export const loginDialogContextKey: InjectionKey<LoginDialogContext> = Symbol('loginDialogContextKey')
