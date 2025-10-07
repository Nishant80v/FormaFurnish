'use client'

import React from 'react'
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  Divider,
} from '@mui/material'
import {
  Close as CloseIcon,
} from '@mui/icons-material'
import CategorySidebar from './CategorySidebar'

interface MobileSidebarProps {
  open: boolean
  onClose: () => void
  onPriceChange: (range: number[]) => void
  onMaterialChange: (materials: string[]) => void
  onSubcategoryChange: (subcategories: string[]) => void
  onClearFilters: () => void
  priceRange: number[]
  selectedMaterials: string[]
  selectedSubcategories: string[]
  availableMaterials: string[]
  availableSubcategories: string[]
  categoryName: string
}

export default function MobileSidebar({
  open,
  onClose,
  onPriceChange,
  onMaterialChange,
  onSubcategoryChange,
  onClearFilters,
  priceRange,
  selectedMaterials,
  selectedSubcategories,
  availableMaterials,
  availableSubcategories,
  categoryName,
}: MobileSidebarProps) {
  return (
    <Drawer
      anchor="left"
      open={open}
      onClose={onClose}
      sx={{
        '& .MuiDrawer-paper': {
          width: 320,
          backgroundColor: '#f8f8f8',
          zIndex: 1300,
        },
      }}
    >
      <Box sx={{ p: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
            Filters
          </Typography>
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>
        <Divider sx={{ mb: 2 }} />
        
        <CategorySidebar
          onPriceChange={onPriceChange}
          onMaterialChange={onMaterialChange}
          onSubcategoryChange={onSubcategoryChange}
          onClearFilters={onClearFilters}
          priceRange={priceRange}
          selectedMaterials={selectedMaterials}
          selectedSubcategories={selectedSubcategories}
          availableMaterials={availableMaterials}
          availableSubcategories={availableSubcategories}
          categoryName={categoryName}
        />
      </Box>
    </Drawer>
  )
}

