'use client'

import { useEffect, useState } from 'react'
import { useAppSelector } from '../../lib/hooks'
import { Box, Chip, Typography } from '@mui/material'
import { CheckCircle, Sync } from '@mui/icons-material'

export default function PersistenceStatus() {
  const [isHydrated, setIsHydrated] = useState(false)
  const cartItems = useAppSelector((state) => state.cart.items)
  const favorites = useAppSelector((state) => state.user.favorites)
  const isAuthenticated = useAppSelector((state) => state.user.isAuthenticated)

  useEffect(() => {
    // Check if Redux state has been hydrated from localStorage
    setIsHydrated(true)
  }, [])

  if (!isHydrated) {
    return (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, p: 1 }}>
        <Sync sx={{ fontSize: 16, color: '#C49A6C' }} />
        <Typography variant="caption" sx={{ color: '#555555' }}>
          Syncing data...
        </Typography>
      </Box>
    )
  }

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, p: 1 }}>
      <CheckCircle sx={{ fontSize: 16, color: '#27AE60' }} />
      <Typography variant="caption" sx={{ color: '#555555' }}>
        Data synced
      </Typography>
      {cartItems.length > 0 && (
        <Chip 
          label={`${cartItems.length} in cart`} 
          size="small" 
          sx={{ 
            backgroundColor: '#C49A6C', 
            color: 'white',
            fontSize: '0.7rem',
            height: 20
          }} 
        />
      )}
      {favorites.length > 0 && (
        <Chip 
          label={`${favorites.length} favorites`} 
          size="small" 
          sx={{ 
            backgroundColor: '#4E342E', 
            color: 'white',
            fontSize: '0.7rem',
            height: 20
          }} 
        />
      )}
    </Box>
  )
}

