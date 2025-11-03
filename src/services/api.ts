import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export interface PayloadResponse<T> {
  docs: T[]
  totalDocs: number
  limit: number
  totalPages: number
  page: number
  pagingCounter: number
  hasPrevPage: boolean
  hasNextPage: boolean
  prevPage: number | null
  nextPage: number | null
}

export interface Article {
  id: string
  title: string
  slug: string
  excerpt?: string
  content: any
  category?: string
  price?: number
  featuredImage?: {
    id?: string
    url: string
    alt?: string
    filename?: string
    mimeType?: string
    filesize?: number
    width?: number
    height?: number
  }
  status: string
  publishedDate?: string
  createdAt: string
  updatedAt: string
}

export interface Page {
  id: string
  title: string
  slug: string
  layout?: Array<{
    blockType: string
    [key: string]: any
  }>
  meta?: {
    title?: string
    description?: string
    image?: {
      url: string
    }
  }
  createdAt: string
  updatedAt: string
}

export const articleService = {
  async getAll(): Promise<PayloadResponse<Article>> {
    try {
      // Pour voir tous les articles (y compris drafts) : '/articles?sort=-createdAt'
      // Pour voir seulement les publiés : '/articles?where[status][equals]=published&sort=-publishedDate'
      const response = await api.get<PayloadResponse<Article>>('/articles?where[status][equals]=published&sort=-publishedDate')
      return response.data
    } catch (error: any) {
      console.error('Error fetching articles:', error)
      // Si l'API retourne une erreur, on retourne un objet vide
      if (error.response) {
        console.error('API Error:', error.response.status, error.response.data)
      }
      throw error
    }
  },

  async getBySlug(slug: string): Promise<Article | null> {
    const response = await api.get<PayloadResponse<Article>>(`/articles?where[slug][equals]=${slug}`)
    return response.data.docs[0] || null
  },

  async getByCategory(category: string): Promise<PayloadResponse<Article>> {
    const response = await api.get<PayloadResponse<Article>>(`/articles?where[category][equals]=${category}&where[status][equals]=published`)
    return response.data
  },
}

export const pageService = {
  async getAll(): Promise<PayloadResponse<Page>> {
    const response = await api.get<PayloadResponse<Page>>('/pages')
    return response.data
  },

  async getBySlug(slug: string): Promise<Page | null> {
    const response = await api.get<PayloadResponse<Page>>(`/pages?where[slug][equals]=${slug}`)
    return response.data.docs[0] || null
  },
}

export default api

