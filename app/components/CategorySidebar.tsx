'use client'

import React, { useState } from 'react'
import {
  Box,
  Card,
  CardContent,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Slider,
  FormControlLabel,
  Checkbox,
  Button,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Collapse,
} from '@mui/material'
import {
  ExpandMore as ExpandMoreIcon,
  FilterList as FilterIcon,
  Clear as ClearIcon,
  TrendingUp as TrendingUpIcon,
  Star as StarIcon,
  LocalShipping as ShippingIcon,
  Security as SecurityIcon,
} from '@mui/icons-material'

interface CategorySidebarProps {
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

export default function CategorySidebar({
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
}: CategorySidebarProps) {
  const [expandedSections, setExpandedSections] = useState({
    price: true,
    type: true,
    material: false,
    features: false,
  })

  const handleSectionToggle = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }))
  }

  const handleMaterialToggle = (material: string) => {
    const newMaterials = selectedMaterials.includes(material)
      ? selectedMaterials.filter(m => m !== material)
      : [...selectedMaterials, material]
    onMaterialChange(newMaterials)
  }

  const handleSubcategoryToggle = (subcategory: string) => {
    const newSubcategories = selectedSubcategories.includes(subcategory)
      ? selectedSubcategories.filter(s => s !== subcategory)
      : [...selectedSubcategories, subcategory]
    onSubcategoryChange(newSubcategories)
  }

  const quickFilters = [
    { label: 'On Sale', value: 'sale', icon: '🏷️' },
    { label: 'New Arrivals', value: 'new', icon: '✨' },
    { label: 'Top Rated', value: 'rated', icon: '⭐' },
    { label: 'Free Shipping', value: 'shipping', icon: '🚚' },
  ]

  return (
    <Box sx={{ width: '100%' }}>
      {/* Simple Filter Header */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h6" sx={{ fontWeight: 600, color: '#2c2c2c', mb: 1 }}>
          Filters
        </Typography>
        <Button
          size="small"
          onClick={onClearFilters}
          sx={{ 
            textTransform: 'none', 
            color: '#666',
            fontSize: '0.875rem',
            '&:hover': { backgroundColor: 'transparent', color: '#2c2c2c' }
          }}
        >
          Clear all
        </Button>
      </Box>

      {/* Price Range */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 500, color: '#2c2c2c', mb: 2 }}>
          Price Range
        </Typography>
        <Box sx={{ px: 1 }}>
          <Slider
            value={priceRange}
            onChange={(_, newValue) => onPriceChange(newValue as number[])}
            valueLabelDisplay="auto"
            min={0}
            max={2000}
            step={50}
            sx={{ 
              mb: 2,
              '& .MuiSlider-thumb': {
                backgroundColor: '#667eea',
                '&:hover': { backgroundColor: '#5a6fd8' }
              },
              '& .MuiSlider-track': {
                backgroundColor: '#667eea'
              },
              '& .MuiSlider-rail': {
                backgroundColor: '#e0e0e0'
              }
            }}
          />
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="body2" color="text.secondary">
              ${priceRange[0]} - ${priceRange[1]}
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Type/Subcategory Filter */}
      {availableSubcategories.length > 0 && (
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 500, color: '#2c2c2c', mb: 2 }}>
            {categoryName} Types
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            {availableSubcategories.map((subcategory) => (
              <FormControlLabel
                key={subcategory}
                control={
                  <Checkbox
                    checked={selectedSubcategories.includes(subcategory)}
                    onChange={() => handleSubcategoryToggle(subcategory)}
                    size="small"
                    sx={{
                      color: '#667eea',
                      '&.Mui-checked': {
                        color: '#667eea',
                      },
                    }}
                  />
                }
                label={
                  <Typography variant="body2" sx={{ color: '#2c2c2c' }}>
                    {subcategory}
                  </Typography>
                }
                sx={{ m: 0 }}
              />
            ))}
          </Box>
        </Box>
      )}

      {/* Material Filter */}
      {availableMaterials.length > 0 && (
        <Box sx={{ mb: 3 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 500, color: '#2c2c2c', mb: 2 }}>
            Material
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            {availableMaterials.map((material) => (
              <FormControlLabel
                key={material}
                control={
                  <Checkbox
                    checked={selectedMaterials.includes(material)}
                    onChange={() => handleMaterialToggle(material)}
                    size="small"
                    sx={{
                      color: '#667eea',
                      '&.Mui-checked': {
                        color: '#667eea',
                      },
                    }}
                  />
                }
                label={
                  <Typography variant="body2" sx={{ color: '#2c2c2c' }}>
                    {material}
                  </Typography>
                }
                sx={{ m: 0 }}
              />
            ))}
          </Box>
        </Box>
      )}

    </Box>
  )
}

