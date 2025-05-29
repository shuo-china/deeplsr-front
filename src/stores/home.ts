import { type CateTreeItem, getCateTreeApi } from '@/api/cate'
import { getSiteListApi, type SiteListItem } from '@/api/site'

export interface NavItem {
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

const normalizeSitesData = (cates: CateTreeItem[], sites: SiteListItem[]) => {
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
        img: s.img_str,
      }))
    }
    result.push(item)
  })
  return result
}

export const useHomeStore = defineStore('home', () => {
  const navs = ref<NavItem[]>([])

  Promise.all([getCateTreeApi(), getSiteListApi()]).then(([cates, sites]) => {
    navs.value = normalizeSitesData(cates, sites)
  })

  return {
    navs,
  }
})
