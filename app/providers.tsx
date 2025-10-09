'use client'

import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'
import { store, persistor } from '../lib/store'
import { Box, CircularProgress, Typography } from '@mui/material'

// Loading component for PersistGate
const LoadingComponent = () => (
  <Box
    sx={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      backgroundColor: '#FAF9F7',
    }}
  >
    <CircularProgress sx={{ color: '#C49A6C', mb: 2 }} />
    <Typography variant="body1" sx={{ color: '#212121' }}>
      Loading your data...
    </Typography>
  </Box>
)

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <PersistGate loading={<LoadingComponent />} persistor={persistor}>
        {children}
      </PersistGate>
    </Provider>
  )
}








