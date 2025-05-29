import request from '@/utils/request'
import type { AxiosRequestConfig } from 'axios'

export interface SiteListItem {
  id: number
  cate_id: number
  title: string
  desc: string
  img_str: string
}

export function getSiteListApi (params?: Record<string, any>, options?: AxiosRequestConfig) {
  return request<SiteListItem[]>({
    url: '/customer/nav_site',
    method: 'get',
    params,
    ...options,
  })
}

export interface SiteInfo {
  id: number
  title: string
  desc: string
  content: string
  img_str: string
  cate: {
    title: string
  }
}

export function getSiteDetailApi (id: number, options?: AxiosRequestConfig) {
  return request<SiteInfo>({
    url: `/customer/nav_site/detail/${id}`,
    method: 'get',
    ...options,
  })
}
