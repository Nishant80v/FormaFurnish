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
import { useAppDispatch, useAppSelector } from '../../lib/hooks'
import { setProducts } from '../../lib/slices/productsSlice'
import { products, categories } from '../../lib/data/products'
import { addToCart } from '../../lib/slices/cartSlice'
import CategorySidebar from '../components/CategorySidebar'
import MobileSidebar from '../components/MobileSidebar'
import Link from 'next/link'

export default function ShopPage() {
  const dispatch = useAppDispatch()
  const allProducts = useAppSelector((state) => state.products.products)
  
  const [filteredProducts, setFilteredProducts] = useState(allProducts)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [priceRange, setPriceRange] = useState([0, 2000])
  const [selectedMaterials, setSelectedMaterials] = useState<string[]>([])
  const [sortBy, setSortBy] = useState('name')
  const [currentPage, setCurrentPage] = useState(1)
  const [showFilters, setShowFilters] = useState(false)
  
  const productsPerPage = 6

  useEffect(() => {
    dispatch(setProducts(products))
  }, [dispatch])

  useEffect(() => {
    let filtered = [...allProducts]

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Category filter
    if (selectedCategory) {
      filtered = filtered.filter(product => product.category === selectedCategory)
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
  }, [allProducts, searchQuery, selectedCategory, priceRange, selectedMaterials, sortBy])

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

  const materials = useMemo(() => 
    [...new Set(allProducts.map(p => p.material))],
    [allProducts]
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
        onSubcategoryChange={() => {}}
        onClearFilters={() => {
          setSearchQuery('')
          setSelectedCategory('')
          setPriceRange([0, 2000])
          setSelectedMaterials([])
          setSortBy('name')
        }}
        priceRange={priceRange}
        selectedMaterials={selectedMaterials}
        selectedSubcategories={[]}
        availableMaterials={materials}
        availableSubcategories={[]}
        categoryName="All Products"
      />

      {/* Fixed Sidebar Layout */}
      <Box sx={{ display: 'flex', minHeight: 'calc(100vh - 64px)' }}>
        {/* Fixed Sidebar */}
        <Box sx={{ 
          width: { xs: 0, md: 280 },
          flexShrink: 0,
          backgroundColor: '#ffffff',
          borderRight: '1px solid #E5E5E5',
          position: 'fixed',
          top: 64,
          left: 0,
          height: 'calc(100vh - 64px)',
          zIndex: 1000,
          overflowY: 'auto',
          display: { xs: showFilters ? 'block' : 'none', md: 'block' }
        }}>
          <Box sx={{ p: 2 }}>
            <CategorySidebar
              onPriceChange={setPriceRange}
              onMaterialChange={setSelectedMaterials}
              onSubcategoryChange={() => {}}
              onClearFilters={() => {
                setSearchQuery('')
                setSelectedCategory('')
                setPriceRange([0, 2000])
                setSelectedMaterials([])
                setSortBy('name')
              }}
              priceRange={priceRange}
              selectedMaterials={selectedMaterials}
              selectedSubcategories={[]}
              availableMaterials={materials}
              availableSubcategories={[]}
              categoryName="All Products"
            />
          </Box>
        </Box>

        {/* Main Content */}
        <Box sx={{ 
          flexGrow: 1, 
          ml: { xs: 0, md: '280px' },
          width: { xs: '100%', md: 'calc(100% - 280px)' }
        }}>
          <Container maxWidth="lg" sx={{ py: 4 }}>
            {/* Breadcrumbs */}
            <Breadcrumbs sx={{ mb: 3 }} separator={<NavigateNextIcon fontSize="small" />}>
              <Link href="/" sx={{ display: 'flex', alignItems: 'center', textDecoration: 'none', color: 'inherit' }}>
                <HomeIcon sx={{ mr: 0.5 }} fontSize="inherit" />
                Home
              </Link>
              <Typography color="text.primary" sx={{ fontWeight: 500 }}>
                Shop
              </Typography>
            </Breadcrumbs>

            <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold', mb: 4 }}>
              Shop All Products
            </Typography>

            {/* Search and Filter Bar */}
            <Box sx={{ mb: 4 }}>
              <Grid container spacing={2} alignItems="center">
                <Grid item xs={12} md={6}>
                  <TextField
                    fullWidth
                    placeholder="Search all products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <SearchIcon />
                        </InputAdornment>
                      ),
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={3}>
                  <FormControl fullWidth>
                    <InputLabel>Category</InputLabel>
                    <Select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      label="Category"
                    >
                      <MenuItem value="">All Categories</MenuItem>
                      {categories.map((category) => (
                        <MenuItem key={category} value={category}>
                          {category}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={3}>
                  <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                    <FormControl fullWidth>
                      <InputLabel>Sort By</InputLabel>
                      <Select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        label="Sort By"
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
                      sx={{ display: { xs: 'flex', md: 'none' }, minWidth: 'auto' }}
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
                      transition: 'transform 0.2s',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: 4,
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
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                <Pagination
                  count={totalPages}
                  page={currentPage}
                  onChange={(_, page) => setCurrentPage(page)}
                  color="primary"
                  size="large"
                />
              </Box>
            )}
          </Container>
        </Box>
      </Box>
    </Box>
  )
}