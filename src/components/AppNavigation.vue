<template>
  <v-navigation-drawer v-model="navigationEnabled" width="240">
    <div class="flex flex-col w-full h-full">
      <div class="h-16 p-3 flex items-center justify-center">
        <v-img src="/logo.png" />
      </div>
      <v-divider />
      <v-list class="p-3 flex-1" :items="homeData" nav @click:select="handleSelect">
        <template #prepend="{item}">
          <div v-if="item.icon" class="flex items-center pr-2">
            <v-icon :icon="item.icon" size="small" />
          </div>
        </template>
        <template #title="{title}">
          <span class="text-sm">{{ title }}</span>
        </template>
      </v-list>
      <div class="p-3">
        <div class="bg-black/5 p-3 flex rounded">
          <v-btn class="flex-1 mr-3" color="primary" variant="flat" @click="loginDialogContext?.open()">登录</v-btn>
          <v-btn class="flex-1 border" variant="text" @click="loginDialogContext?.open()">注册</v-btn>
        </div>
      </div>
    </div>
    <div v-if="!mobile" class="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2" @click="() => toggleNavigationEnabled()">
      <v-btn v-if="navigationEnabled" class="text-black/50 w-6 h-6" density="compact" icon="mdi-chevron-left" />
      <v-btn v-else class="text-black/50 w-6 h-6" density="compact" icon="mdi-chevron-right" />
    </div>
  </v-navigation-drawer>
</template>

<script lang="ts" setup>
  import { loginDialogContextKey } from '@/contexts/loginDialogContext'
  import { useAppStore } from '@/stores/app'
  import { useHomeStore } from '@/stores/home'
  import { useDisplay } from 'vuetify'

  const loginDialogContext = inject(loginDialogContextKey)

  const { mobile } = useDisplay()
  const appStore = useAppStore()
  const homeStore = useHomeStore()
  const { navigationEnabled } = storeToRefs(appStore)
  const { toggleNavigationEnabled } = appStore
  const { homeData } = storeToRefs(homeStore)

  const handleSelect = e => {
    if (e.path.length > 1) {
      const parent = homeData.value.find(h => h.value === e.path[0])
      if (parent && parent.children?.length) {
        parent.currentChildrenIndex = parent.children.findIndex(p => p.value === e.path[1])
      }

    }

    const element = document.getElementById(e.id);
    if (element) {
      const elementRect = element.getBoundingClientRect();
      const offset = 34;
      const scrollPosition = window.scrollY + elementRect.top - offset;

      window.scrollTo({
        top: scrollPosition,
        behavior: 'smooth',
      })
    }

  }
</script>

<style scoped lang="scss">
:deep(.v-list-group) {
  --prepend-width: 10px;
}
</style>
