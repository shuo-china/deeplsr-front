<template>
  <v-navigation-drawer v-model="navigationEnabled" width="240">
    <div class="flex flex-col w-full h-full">
      <div class="h-16 p-3 flex items-center justify-center">
        <v-img src="/logo.png" />
      </div>
      <v-divider />
      <v-list class="p-3 flex-1" :items="menus" nav @click:select="handleSelect">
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
  import router from '@/router'
  import { useAppStore } from '@/stores/app'
  import { useDisplay } from 'vuetify'
  import { getCateTreeApi } from '@/api/cate'

  interface MenuItem {
    value: number
    title: string
    icon?: string
    children?: MenuItem[]
  }

  const loginDialogContext = inject(loginDialogContextKey)

  const { mobile } = useDisplay()
  const appStore = useAppStore()

  const { navigationEnabled } = storeToRefs(appStore)
  const { toggleNavigationEnabled } = appStore

  const menus = ref<MenuItem[]>([])

  const normalizeMenusData = data => {
    const result: MenuItem[] = []
    data.map(d => {
      const item: MenuItem = {
        value: d.id,
        title: d.title,
      }
      if (d.icon) {
        item.icon = d.icon
      }
      if (Array.isArray(d.children) && d.children.length > 0) {
        item.children = normalizeMenusData(d.children)
      }
      result.push(item)
    })
    return result
  }

  const handleSelect = e => {
    router.push(`/?cate_id=${e.id}`)
  }

  onMounted(() => {
    getCateTreeApi().then(res =>{
      menus.value = normalizeMenusData(res)
    })

  })
</script>

<style scoped lang="scss">
:deep(.v-list-group) {
  --prepend-width: 10px;
}
</style>
