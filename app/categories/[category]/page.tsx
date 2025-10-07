'use client'

import React, { useState, useEffect, useMemo } from 'react'
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  Chip,
  Rating,
  IconButton,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Slider,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Checkbox,
  FormControlLabel,
  TextField,
  InputAdornment,
  Pagination,
  Breadcrumbs,
} from '@mui/material'
import {
  ShoppingCart as CartIcon,
  Favorite as WishlistIcon,
  Visibility as ViewIcon,
  ExpandMore as ExpandMoreIcon,
  Search as SearchIcon,
  FilterList as FilterIcon,
  Home as HomeIcon,
  NavigateNext as NavigateNextIcon,
} from '@mui/icons-material'
import { useAppDispatch, useAppSelector } from '../../../lib/hooks'
import { setProducts } from '../../../lib/slices/productsSlice'
import { products, subcategories } from '../../../lib/data/products'
import { addToCart } from '../../../lib/slices/cartSlice'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import CategorySidebar from '../../components/CategorySidebar'
import MobileSidebar from '../../components/MobileSidebar'

const categoryMap: { [key: string]: string } = {
  'sofa': 'Sofa',
  'beds': 'Beds',
  'chairs': 'Chairs',
  'tables': 'Tables',
  'wardrobes': 'Wardrobes',
  'office-furniture': 'Office Furniture',
  'outdoor': 'Outdoor',
  'kids': 'Kids',
  'accessories': 'Accessories',
}

export default function CategoryPage() {
  const params = useParams()
  const dispatch = useAppDispatch()
  const allProducts = useAppSelector((state) => state.products.products)
  
  const [filteredProducts, setFilteredProducts] = useState(allProducts)
  const [searchQuery, setSearchQuery] = useState('')
  const [priceRange, setPriceRange] = useState([0, 2000])
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([])
  const [selectedSubcategories, setSelectedSubcategories] = useState<string[]>([])
  const [sortBy, setSortBy] = useState('name')
  const [currentPage, setCurrentPage] = useState(1)
  const [showFilters, setShowFilters] = useState(false)
  
  const productsPerPage = 6
  const categoryName = categoryMap[params.category as string] || 'Furniture'
  const availableSubcategories = subcategories[categoryName] || []

  useEffect(() => {
    dispatch(setProducts(products))
  }, [dispatch])

  useEffect(() => {
    let filtered = allProducts.filter(p => p.category === categoryName)

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Price filter
    filtered = filtered.filter(product => 
      product.price >= priceRange[0] && product.price <= priceRange[1]
    )

    // Material filter
    if (selectedMaterials.length > 0) {
      filtered = filtered.filter(product => 
        selectedMaterials.includes(product.material)
      )
    }

    // Subcategory filter
    if (selectedSubcategories.length > 0) {
      filtered = filtered.filter(product => 
        selectedSubcategories.includes(product.subcategory)
      )
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price
        case 'price-high':
          return b.price - a.price
        case 'rating':
          return b.rating - a.rating
        case 'name':
        default:
          return a.name.localeCompare(b.name)
      }
    })

    setFilteredProducts(filtered)
    setCurrentPage(1)
  }, [allProducts, categoryName, searchQuery, priceRange, selectedMaterials, selectedSubcategories, sortBy])

  const handleAddToCart = (product: any) => {
    dispatch(addToCart({ product, quantity: 1 }))
  }

  const handleMaterialChange = (material: string) => {
    setSelectedMaterials(prev =>
      prev.includes(material)
        ? prev.filter(m => m !== material)
        : [...prev, material]
    )
  }

  const handleSubcategoryChange = (subcategory: string) => {
    setSelectedSubcategories(prev =>
      prev.includes(subcategory)
        ? prev.filter(s => s !== subcategory)
        : [...prev, subcategory]
    )
  }

  const materials = useMemo(() => 
    [...new Set(allProducts.filter(p => p.category === categoryName).map(p => p.material))],
    [allProducts, categoryName]
  )

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage)
  const startIndex = (currentPage - 1) * productsPerPage
  const endIndex = startIndex + productsPerPage
  const currentProducts = filteredProducts.slice(startIndex, endIndex)

  return (
    <Box sx={{ backgroundColor: '#FAF7F2', minHeight: '100vh' }}>
      {/* Mobile Sidebar */}
      <MobileSidebar
        open={showFilters}
        onClose={() => setShowFilters(false)}
        onPriceChange={setPriceRange}
        onMaterialChange={setSelectedMaterials}
        onSubcategoryChange={setSelectedSubcategories}
        onClearFilters={() => {
          setSearchQuery('')
          setPriceRange([0, 2000])
          setSelectedMaterials([])
          setSelectedSubcategories([])
          setSortBy('name')
        }}
        priceRange={priceRange}
        selectedMaterials={selectedMaterials}
        selectedSubcategories={selectedSubcategories}
        availableMaterials={materials}
        availableSubcategories={availableSubcategories}
        categoryName={categoryName}
      />

      {/* Fixed Sidebar Layout */}
      <Box sx={{ display: 'flex', minHeight: 'calc(100vh - 64px)' }}>
        {/* Fixed Sidebar */}
        <Box sx={{ 
          width: { xs: 0, md: 280 },
          flexShrink: 0,
          backgroundColor: '#ffffff',
          borderRight: '1px solid #e8e8e8',
          position: 'fixed',
          top: 64,
          left: 0,
          height: 'calc(100vh - 64px)',
          zIndex: 1000,
          overflowY: 'auto',
          display: { xs: showFilters ? 'block' : 'none', md: 'block' },
          boxShadow: '2px 0 8px rgba(0,0,0,0.1)'
        }}>
          <Box sx={{ p: 3 }}>
            <CategorySidebar
              onPriceChange={setPriceRange}
              onMaterialChange={setSelectedMaterials}
              onSubcategoryChange={setSelectedSubcategories}
              onClearFilters={() => {
                setSearchQuery('')
                setPriceRange([0, 2000])
                setSelectedMaterials([])
                setSelectedSubcategories([])
                setSortBy('name')
              }}
              priceRange={priceRange}
              selectedMaterials={selectedMaterials}
              selectedSubcategories={selectedSubcategories}
              availableMaterials={materials}
              availableSubcategories={availableSubcategories}
              categoryName={categoryName}
            />
          </Box>
        </Box>

        {/* Main Content */}
        <Box sx={{ 
          flexGrow: 1, 
          ml: { xs: 0, md: '280px' },
          width: { xs: '100%', md: 'calc(100% - 280px)' },
          backgroundColor: '#faf9f7'
        }}>
          <Container maxWidth="lg" sx={{ py: 6 }}>
            {/* Breadcrumbs */}
            <Breadcrumbs sx={{ mb: 3 }} separator={<NavigateNextIcon fontSize="small" />}>
              <Link href="/" sx={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: 'inherit' }}>
                <HomeIcon sx={{ mr: 0.5 }} fontSize="inherit" />
                Home
              </Link>
              <Link href="/shop" sx={{ textDecoration: 'none', color: 'inherit' }}>
                Shop
              </Link>
              <Typography color="text.primary" sx={{ fontWeight: 500 }}>
                {categoryName}
              </Typography>
            </Breadcrumbs>

            {/* Category Header */}
            <Box sx={{ mb: 6, textAlign: 'center' }}>
              <Typography variant="h2" component="h1" gutterBottom sx={{ 
                fontWeight: 700, 
                color: '#2c2c2c',
                fontSize: { xs: '2rem', md: '2.5rem' },
                mb: 2
              }}>
                {categoryName}
              </Typography>
              <Typography variant="h6" color="text.secondary" sx={{ 
                maxWidth: 600, 
                mx: 'auto', 
                mb: 3,
                fontSize: '1.1rem',
                lineHeight: 1.6
              }}>
                {categoryName === 'Sofa' && 'Comfortable seating for your living room'}
                {categoryName === 'Beds' && 'Perfect sleep solutions for every bedroom'}
                {categoryName === 'Chairs' && 'Stylish seating for every space'}
                {categoryName === 'Tables' && 'Functional tables for dining and work'}
                {categoryName === 'Wardrobes' && 'Organized storage for your clothes'}
                {categoryName === 'Office Furniture' && 'Productive workspace furniture'}
                {categoryName === 'Outdoor' && 'Weather-resistant outdoor furniture'}
                {categoryName === 'Kids' && 'Safe and fun furniture for children'}
                {categoryName === 'Accessories' && 'Decorative accessories for your home'}
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ 
                fontWeight: 500,
                backgroundColor: '#ffffff',
                px: 2,
                py: 1,
                borderRadius: 2,
                display: 'inline-block',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
              }}>
                {filteredProducts.length} products found
              </Typography>
            </Box>

            {/* Search and Sort Bar */}
            <Box sx={{ 
              mb: 4, 
              backgroundColor: '#ffffff',
              borderRadius: 3,
              p: 3,
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }}>
              <Grid container spacing={3} alignItems="center">
                <Grid item xs={12} md={8}>
                  <TextField
                    fullWidth
                    placeholder={`Search ${categoryName.toLowerCase()}...`}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <SearchIcon sx={{ color: '#667eea' }} />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                        '&:hover .MuiOutlinedInput-notchedOutline': {
                          borderColor: '#667eea',
                        },
                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                          borderColor: '#667eea',
                        },
                      },
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                    <FormControl fullWidth>
                      <InputLabel>Sort By</InputLabel>
                      <Select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        label="Sort By"
                        sx={{
                          borderRadius: 2,
                          '& .MuiOutlinedInput-notchedOutline': {
                            borderColor: '#e0e0e0',
                          },
                          '&:hover .MuiOutlinedInput-notchedOutline': {
                            borderColor: '#667eea',
                          },
                          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                            borderColor: '#667eea',
                          },
                        }}
                      >
                        <MenuItem value="name">Name</MenuItem>
                        <MenuItem value="price-low">Price: Low to High</MenuItem>
                        <MenuItem value="price-high">Price: High to Low</MenuItem>
                        <MenuItem value="rating">Rating</MenuItem>
                      </Select>
                    </FormControl>
                    <Button
                      variant="outlined"
                      startIcon={<FilterIcon />}
                      onClick={() => setShowFilters(!showFilters)}
                      sx={{ 
                        display: { xs: 'flex', md: 'none' }, 
                        minWidth: 'auto',
                        borderRadius: 2,
                        borderColor: '#667eea',
                        color: '#667eea',
                        '&:hover': {
                          borderColor: '#5a6fd8',
                          backgroundColor: 'rgba(102, 126, 234, 0.04)',
                        }
                      }}
                    >
                      Filters
                    </Button>
                  </Box>
                </Grid>
              </Grid>
            </Box>

            {/* Products Grid */}
            <Box sx={{ 
              display: 'grid', 
              gridTemplateColumns: { 
                xs: '1fr', 
                sm: 'repeat(2, 1fr)', 
                md: 'repeat(3, 1fr)' 
              }, 
              gap: 3,
              maxWidth: '1200px',
              mx: 'auto',
              '& > *': {
                minWidth: 0, // Prevents grid items from overflowing
              }
            }}>
              {currentProducts.map((product) => (
                <Box key={product.id} sx={{ display: 'flex' }}>
                  <Card
                    sx={{
                      height: '100%',
                      width: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      borderRadius: 3,
                      overflow: 'hidden',
                      backgroundColor: '#ffffff',
                      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-8px)',
                        boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
                      },
                    }}
                  >
                    <Box sx={{ position: 'relative', height: 250, overflow: 'hidden' }}>
                      <CardMedia
                        component="img"
                        height="250"
                        image={product.image}
                        alt={product.name}
                        sx={{ 
                          objectFit: 'cover',
                          width: '100%',
                          height: '100%',
                          transition: 'transform 0.3s ease',
                          '&:hover': {
                            transform: 'scale(1.05)'
                          }
                        }}
                      />
                      {product.tags.includes('SALE') && (
                        <Chip
                          label="SALE"
                          color="error"
                          size="small"
                          sx={{
                            position: 'absolute',
                            top: 8,
                            left: 8,
                          }}
                        />
                      )}
                      {product.tags.includes('NEW') && (
                        <Chip
                          label="NEW"
                          color="success"
                          size="small"
                          sx={{
                            position: 'absolute',
                            top: 8,
                            left: 8,
                          }}
                        />
                      )}
                      <Box
                        sx={{
                          position: 'absolute',
                          top: 8,
                          right: 8,
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 1,
                        }}
                      >
                        <IconButton
                          size="small"
                          sx={{
                            backgroundColor: 'rgba(255,255,255,0.9)',
                            '&:hover': { backgroundColor: 'white' },
                          }}
                        >
                          <WishlistIcon fontSize="small" />
                        </IconButton>
                        <IconButton
                          size="small"
                          component={Link}
                          href={`/products/${product.id}`}
                          sx={{
                            backgroundColor: 'rgba(255,255,255,0.9)',
                            '&:hover': { backgroundColor: 'white' },
                          }}
                        >
                          <ViewIcon fontSize="small" />
                        </IconButton>
                      </Box>
                    </Box>

                    <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                      <Typography
                        variant="h6"
                        component="h3"
                        gutterBottom
                        sx={{
                          fontWeight: 'bold',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                        }}
                      >
                        {product.name}
                      </Typography>

                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <Rating value={product.rating} precision={0.1} size="small" readOnly />
                        <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                          ({product.reviewCount})
                        </Typography>
                      </Box>

                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                        <Typography
                          variant="h6"
                          color="primary"
                          sx={{ fontWeight: 'bold' }}
                        >
                          ${product.price}
                        </Typography>
                        {product.originalPrice && (
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ textDecoration: 'line-through' }}
                          >
                            ${product.originalPrice}
                          </Typography>
                        )}
                      </Box>

                      <Button
                        variant="contained"
                        fullWidth
                        startIcon={<CartIcon />}
                        onClick={() => handleAddToCart(product)}
                        sx={{ mt: 'auto' }}
                      >
                        Add to Cart
                      </Button>
                    </CardContent>
                  </Card>
                </Box>
              ))}
            </Box>

            {/* Pagination */}
            {totalPages > 1 && (
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'center', 
                mt: 6,
                backgroundColor: '#ffffff',
                borderRadius: 3,
                p: 3,
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
              }}>
                <Pagination
                  count={totalPages}
                  page={currentPage}
                  onChange={(_, page) => setCurrentPage(page)}
                  color="primary"
                  size="large"
                  sx={{
                    '& .MuiPaginationItem-root': {
                      borderRadius: 2,
                      '&.Mui-selected': {
                        backgroundColor: '#667eea',
                        color: '#ffffff',
                        '&:hover': {
                          backgroundColor: '#5a6fd8',
                        }
                      },
                      '&:hover': {
                        backgroundColor: 'rgba(102, 126, 234, 0.1)',
                      }
                    }
                  }}
                />
              </Box>
            )}
          </Container>
        </Box>
      </Box>
    </Box>
  )
}
