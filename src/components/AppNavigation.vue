<template>
  <v-navigation-drawer v-model="navigationEnabled" width="220">
    <div class="h-16 flex items-center justify-center">
      <v-img class="h-10" src="/logo.png" />
    </div>
    <v-list :items="homeData" nav @click:select="handleSelect">
      <template #prepend="{item}">
        <div v-if="item.icon" class="flex items-center pr-2">
          <v-icon :icon="item.icon" size="small" />
        </div>
      </template>
      <template #title="{title}">
        <span class="text-[15px]">{{ title }}</span>
      </template>
    </v-list>
  </v-navigation-drawer>
</template>

<script lang="ts" setup>
  import { useAppStore } from '@/stores/app'
  import { useHomeStore } from '@/stores/home'

  const appStore = useAppStore()
  const homeStore = useHomeStore()
  const { navigationEnabled } = storeToRefs(appStore)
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
