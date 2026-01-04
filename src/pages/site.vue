<template>
  <div class="flex justify-center">
    <v-skeleton-loader v-if="loading" class="w-[800px]" type="card" />
    <v-card v-else width="800">
      <template #title>

        <div class="mt-4 mb-1 text-2xl whitespace-normal break-words">{{ info?.title }} - {{ info?.desc }}</div>
      </template>
      <template #subtitle>
        <div class="mt-3 flex items-center">
          <v-icon icon="mdi-menu" />
          <span class="pl-1">{{ info?.cate.title }}</span>
        </div>
      </template>
      <v-divider class="my-2" />
      <v-card-text class="text-base">
        <MdPreview :model-value="info?.content || ''" />
      </v-card-text>
    </v-card>
  </div>

</template>

<script lang="ts" setup>
  import { getSiteDetailApi, type SiteInfo } from '@/api/site';
  import { MdPreview } from 'md-editor-v3'

  const route = useRoute()
  const info = ref<SiteInfo | null>(null)
  const loading = computed(() => info.value === null)


  onMounted(() => {
    const id = route.query.id;
    if (id) {
      getSiteDetailApi(+id).then(res => {
        info.value = res;
      });
    }
  });
</script>
