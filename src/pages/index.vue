<template>
  <!-- 搜索栏 -->

  <!-- 导航项 -->
  <div v-for="d in homeData" :id="d.value" :key="d.value" class="mb-12">
    <div class="mb-3 block items-center lg:flex">
      <div class="text-xl font-bold pr-4 py-1">{{ d.title }}</div>
      <v-slide-group v-if="d.children" v-model="d.currentChildrenIndex" center-active>
        <v-slide-group-item
          v-for="c in d.children"
          :key="c.value"
          v-slot="{ isSelected, toggle }"
        >
          <v-btn
            :id="c.value"
            class="m-1 leading-none"
            :color="isSelected ? 'primary' : undefined"
            flat
            rounded
            size="small"
            @click="toggle"
          >
            {{ c.title }}
          </v-btn>
        </v-slide-group-item></v-slide-group>
    </div>
    <v-row>
      <v-col
        v-for="(i, k) in (d.children ? d.children[d.currentChildrenIndex].navItems : d.navItems)"
        :key="k"
        cols="6"
        lg="2"
        md="3"
      >
        <v-card hover :href="i.href">
          <template #prepend>
            <v-avatar>
              <v-img cover :src="i.img" />
            </v-avatar>
          </template>
          <template #title>
            <span class="text-sm">{{ i.title }}</span>
          </template>
          <template #subtitle>
            <span class="text-xs">{{ i.desc }}</span>
          </template>
          <v-tooltip
            activator="parent"
            location="bottom"
            open-delay="500"
          >{{ i.desc }}</v-tooltip>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script lang="ts" setup>
  import { useHomeStore } from '@/stores/home'

  const homeStore = useHomeStore()
  const { homeData } = storeToRefs(homeStore)
</script>
