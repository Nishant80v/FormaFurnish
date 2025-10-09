'use client'

import { useEffect, useState } from 'react'
import { useAppSelector } from '../../lib/hooks'
import { Box, Typography, Button, Chip } from '@mui/material'
import { useAppDispatch } from '../../lib/hooks'
import { addToCart, clearCart } from '../../lib/slices/cartSlice'
import { toggleFavorite } from '../../lib/slices/userSlice'

export default function DebugPersistence() {
  const dispatch = useAppDispatch()
  const [isClient, setIsClient] = useState(false)
  
  const cartItems = useAppSelector((state) => state.cart.items)
  const cartTotal = useAppSelector((state) => state.cart.total)
  const itemCount = useAppSelector((state) => state.cart.itemCount)
  const favorites = useAppSelector((state) => state.user.favorites)
  const isAuthenticated = useAppSelector((state) => state.user.isAuthenticated)

  useEffect(() => {
    setIsClient(true)
  }, [])

  if (!isClient) {
    return null
  }

  const handleAddTestItem = () => {
    // Add a test product to cart
    dispatch(addToCart({
      product: {
        id: 'test-1',
        name: 'Test Product',
        price: 99.99,
        image: '/images/SOFA/Beautiful, simply wooden couch.jpeg',
        images: ['/images/SOFA/Beautiful, simply wooden couch.jpeg'],
        category: 'Sofa',
        subcategory: 'Modern',
        description: 'Test product for persistence',
        rating: 4.5,
        reviewCount: 10,
        inStock: true,
        tags: ['TEST'],
        material: 'Wood',
        dimensions: { length: 100, width: 50, height: 30 },
        weight: 25,
        color: 'Brown',
        brand: 'TestBrand'
      },
      quantity: 1
    }))
  }

  const handleToggleFavorite = () => {
    dispatch(toggleFavorite('test-1'))
  }

  const handleClearCart = () => {
    dispatch(clearCart())
  }

  return (
    <Box sx={{ 
      position: 'fixed', 
      bottom: 20, 
      right: 20, 
      backgroundColor: '#FFFFFF',
      borderRadius: '8px',
      p: 2,
      boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
      border: '1px solid #E5E5E5',
      zIndex: 1000,
      maxWidth: 300
    }}>
      <Typography variant="h6" sx={{ mb: 2, color: '#212121' }}>
        Persistence Debug
      </Typography>
      
      <Box sx={{ mb: 2 }}>
        <Typography variant="body2" sx={{ color: '#555555', mb: 1 }}>
          Cart: {itemCount} items (${cartTotal.toFixed(2)})
        </Typography>
        <Typography variant="body2" sx={{ color: '#555555', mb: 1 }}>
          Favorites: {favorites.length} items
        </Typography>
        <Typography variant="body2" sx={{ color: '#555555', mb: 2 }}>
          Auth: {isAuthenticated ? 'Yes' : 'No'}
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
        <Button 
          variant="outlined" 
          size="small" 
          onClick={handleAddTestItem}
          sx={{ fontSize: '0.75rem' }}
        >
          Add Test Item
        </Button>
        <Button 
          variant="outlined" 
          size="small" 
          onClick={handleToggleFavorite}
          sx={{ fontSize: '0.75rem' }}
        >
          Toggle Favorite
        </Button>
        <Button 
          variant="outlined" 
          size="small" 
          onClick={handleClearCart}
          sx={{ fontSize: '0.75rem' }}
        >
          Clear Cart
        </Button>
      </Box>

      <Typography variant="caption" sx={{ color: '#999999', mt: 1, display: 'block' }}>
        Refresh page to test persistence
      </Typography>
    </Box>
  )
}

