import request from '@/utils/request'
import type { AxiosRequestConfig } from 'axios'

export interface CateTreeItem {
  id: number
  title: string
  icon: string
  children?: CateTreeItem[]
}

export function getCateTreeApi (params?: Record<string, any>, options?: AxiosRequestConfig) {
  return request<CateTreeItem[]>({
    url: '/customer/nav_cate',
    method: 'get',
    params,
    ...options,
  })
}
