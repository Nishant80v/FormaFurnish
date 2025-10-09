'use client'

import { usePathname } from 'next/navigation'
import { Box } from '@mui/material'
import { useEffect, useState } from 'react'
import Header from './Header'
import Footer from './Footer'
import DebugPersistence from './DebugPersistence'

interface ConditionalLayoutProps {
  children: React.ReactNode
}

export default function ConditionalLayout({ children }: ConditionalLayoutProps) {
  const pathname = usePathname()
  const [showFooter, setShowFooter] = useState(true)
  const [isClient, setIsClient] = useState(false)
  
  useEffect(() => {
    setIsClient(true)
    // Hide footer on category detail pages
    const isCategoryPage = pathname.startsWith('/categories/') && pathname !== '/categories'
    setShowFooter(!isCategoryPage)
  }, [pathname])
  
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#FAF9F7' }}>
      <Header />
      <Box component="main" sx={{ flexGrow: 1 }}>
        {children}
      </Box>
      {isClient && showFooter && <Footer />}
      <DebugPersistence />
    </Box>
  )
}
