<template>
  <!-- 搜索栏 -->
  <!-- 导航项 -->
  <div v-for="n in navs" :id="`cate-${n.id}`" :key="n.id" class="mb-12">
    <div class="mb-3 block items-center lg:flex">
      <div class="text-xl font-bold pr-4 py-1">{{ n.title }}</div>
      <v-slide-group v-if="n.children" v-model="n.currentChildrenIndex" center-active>
        <v-slide-group-item v-for="c in n.children" :key="c.id" v-slot="{ isSelected, toggle }">
          <v-btn
            :id="`cate-${c.id}`"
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
        v-for="(i, k) in (n.children?.length ? n.children[n.currentChildrenIndex!].sites : n.sites)"
        :key="k"
        cols="6"
        lg="2"
        md="3"
      >
        <v-card hover @click="handleClickSite(i)">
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
          <v-tooltip activator="parent" location="bottom" open-delay="500">{{
            i.desc
          }}</v-tooltip>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script lang="ts" setup>
  import router from '@/router'
  import sites from '@/api/site.json'
  import cates from '@/api/cate.json'

  interface NavItem {
    id: number
    title: string
    sites?: {
      id: number
      title: string
      desc: string
      img: string
    }[]
    children?: NavItem[]
    currentChildrenIndex?: number
  }

  const navs = ref<NavItem[]>([])

  const route = useRoute()

  const handleClickSite = site => {
    router.push(`/site?id=${site.id}`)
  }

  const handleCurrentChildrenIndex = (navs: NavItem[], cateId: number, parent: null | NavItem = null) => {
    for (const [i, n] of navs.entries()) {
      if (n.id === cateId) {
        if (parent !== null) {
          parent.currentChildrenIndex = i
        }
        return true
      }
      if (n.children?.length) {
        const r = handleCurrentChildrenIndex(n.children, cateId, n)
        if (r) {
          return
        }
      }
    }
  }

  const scrollToAnchor = (cateId: number) => {
    if (cateId) {
      handleCurrentChildrenIndex(navs.value, cateId)

      const element = document.getElementById('cate-' + cateId);
      if (element) {
        const elementRect = element.getBoundingClientRect();
        const offset = 40;
        const scrollPosition = window.scrollY + elementRect.top - offset;

        window.scrollTo({
          top: scrollPosition,
          behavior: 'smooth',
        })
      }
    }
  }

  const normalizeSitesData = (cates, sites) => {
    const result: NavItem[] = []
    cates.map(c => {
      const item: NavItem = {
        id: c.id,
        title: c.title,
      }
      if (Array.isArray(c.children) && c.children.length > 0) {
        item.children = normalizeSitesData(c.children, sites)
        item.currentChildrenIndex = 0
      } else {
        item.sites = sites.filter(s => s.cate_id === c.id).map(s => ({
          id: s.id,
          title: s.title,
          desc: s.desc,
          img: s.img,
        }))
      }
      result.push(item)
    })
    return result
  }

  watch(() => route.query.cate_id, v => {
    if (v !== null) {
      scrollToAnchor(+v)
    }
  })

  onMounted(() => {
    navs.value = normalizeSitesData(cates, sites)
    nextTick(() => {
      const urlParams = new URLSearchParams(window.location.search);
      const cateId = urlParams.get('cate_id');
      if (cateId) {
        scrollToAnchor(+cateId)
      }
    })

  })
</script>
