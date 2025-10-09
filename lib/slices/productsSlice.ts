import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  image: string
  images: string[]
  category: string
  subcategory: string
  description: string
  rating: number
  reviewCount: number
  inStock: boolean
  tags: string[]
  material: string
  dimensions: {
    length: number
    width: number
    height: number
  }
  weight: number
  color: string
  brand: string
}

export interface ProductsState {
  products: Product[]
  categories: string[]
  subcategories: string[]
  loading: boolean
  error: string | null
}

const initialState: ProductsState = {
  products: [],
  categories: [],
  subcategories: [],
  loading: false,
  error: null,
}

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProducts: (state, action: PayloadAction<Product[]>) => {
      state.products = action.payload
      state.categories = [...new Set(action.payload.map(p => p.category))]
      state.subcategories = [...new Set(action.payload.map(p => p.subcategory))]
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
    },
  },
})

export const { setProducts, setLoading, setError } = productsSlice.actions
export default productsSlice.reducer









