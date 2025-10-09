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
    <Box sx={{ 
      backgroundColor: '#FAF9F7',
      minHeight: '100vh'
    }}>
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
          backgroundColor: '#FFFFFF',
          borderRight: '1px solid #E5E5E5',
          position: 'fixed',
          top: 64,
          left: 0,
          height: 'calc(100vh - 64px)',
          zIndex: 1000,
          overflowY: 'auto',
          display: { xs: showFilters ? 'block' : 'none', md: 'block' },
          boxShadow: '2px 0 8px rgba(0,0,0,0.1)'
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

            {/* Shop Header */}
            <Box sx={{ 
              mb: 3, 
              backgroundColor: '#FFFFFF',
              borderRadius: '8px',
              p: 3,
              boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
            }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Typography variant="h4"  sx={{ 
                    fontWeight: 700, 
                    color: '#212121',
                    fontSize: { xs: '1.5rem', md: '2rem' }
                  }}>
                    Shop All Products
                  </Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ 
                    fontSize: '0.9rem',
                    display: { xs: 'none', sm: 'block' }
                  }}>
                    Discover our complete collection of premium furniture
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ 
                    fontWeight: 500,
                    backgroundColor: '#f5f5f5',
                    px: 1.5,
                    py: 0.5,
                    borderRadius: 1,
                    fontSize: '0.8rem'
                  }}>
                    {filteredProducts.length} products
                  </Typography>
                </Box>
                
                {/* Search and Sort */}
                <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', minWidth: { xs: '300px', md: '400px' } }}>
                  <TextField
                    placeholder="Search all products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    size="small"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <SearchIcon sx={{ color: '#C49A6C', fontSize: '1.2rem' }} />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      flex: 1,
                      '& .MuiOutlinedInput-root': {
                        borderRadius: '8px',
                        '&:hover .MuiOutlinedInput-notchedOutline': {
                          borderColor: '#C49A6C',
                        },
                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                          borderColor: '#C49A6C',
                        },
                      },
                    }}
                  />
                  <FormControl size="small" sx={{ minWidth: 120 }}>
                    <InputLabel>Sort By</InputLabel>
                    <Select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      label="Sort By"
                      sx={{
                        borderRadius: '8px',
                        '& .MuiOutlinedInput-notchedOutline': {
                          borderColor: '#E5E5E5',
                        },
                        '&:hover .MuiOutlinedInput-notchedOutline': {
                          borderColor: '#C49A6C',
                        },
                        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                          borderColor: '#C49A6C',
                        },
                      }}
                    >
                      <MenuItem value="name">Name</MenuItem>
                      <MenuItem value="price-low">Price: Low to High</MenuItem>
                      <MenuItem value="price-high">Price: High to Low</MenuItem>
                      <MenuItem value="rating">Rating</MenuItem>
                    </Select>
                  </FormControl>
                </Box>
              </Box>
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
                      borderRadius: '16px',
                      overflow: 'hidden',
                      background: '#FFFFFF',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'scale(1.02)',
                        boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
                        '& .product-image': {
                          transform: 'scale(1.05)'
                        },
                        '& .product-actions': {
                          opacity: 1,
                          transform: 'translateY(0)'
                        }
                      },
                    }}
                  >
                    <Box sx={{ 
                      position: 'relative', 
                      height: 280, 
                      overflow: 'hidden',
                      borderRadius: '16px 16px 0 0',
                      zIndex: 2
                    }}>
                      <CardMedia
                        component="img"
                        height="280"
                        image={product.image}
                        alt={product.name}
                        className="product-image"
                        sx={{ 
                          objectFit: 'cover',
                          width: '100%',
                          height: '100%',
                          transition: 'transform 0.4s ease',
                          zIndex: 0
                        }}
                      />
                      
                      {/* Gradient Overlay */}
                      <Box sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'linear-gradient(135deg, rgba(0,0,0,0.1), rgba(0,0,0,0.05))',
                        zIndex: 1,
                        opacity: 0,
                        transition: 'opacity 0.3s ease'
                      }} />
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
                        className="product-actions"
                        sx={{
                          position: 'absolute',
                          top: 16,
                          right: 16,
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 1.5,
                          opacity: 0,
                          transform: 'translateY(-10px)',
                          transition: 'all 0.3s ease',
                          zIndex: 3
                        }}
                      >
                        <IconButton
                          size="small"
                          sx={{
                            backgroundColor: 'rgba(255,255,255,0.95)',
                            backdropFilter: 'blur(10px)',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                            border: '1px solid rgba(255,255,255,0.2)',
                            '&:hover': { 
                              backgroundColor: '#8B7355',
                              color: 'white',
                              transform: 'scale(1.1)'
                            },
                            transition: 'all 0.3s ease'
                          }}
                        >
                          <WishlistIcon fontSize="small" />
                        </IconButton>
                        <IconButton
                          size="small"
                          component={Link}
                          href={`/products/${product.id}`}
                          sx={{
                            backgroundColor: 'rgba(255,255,255,0.95)',
                            backdropFilter: 'blur(10px)',
                            boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
                            border: '1px solid rgba(255,255,255,0.2)',
                            '&:hover': { 
                              backgroundColor: '#8B7355',
                              color: 'white',
                              transform: 'scale(1.1)'
                            },
                            transition: 'all 0.3s ease'
                          }}
                        >
                          <ViewIcon fontSize="small" />
                        </IconButton>
                      </Box>
                    </Box>

                    <CardContent sx={{ 
                      flexGrow: 1, 
                      display: 'flex', 
                      flexDirection: 'column', 
                      p: 2,
                      zIndex: 2,
                      position: 'relative'
                    }}>
                      <Typography
                        variant="h6"
                        component="h3"
                        gutterBottom
                        sx={{
                          fontWeight: 'bold',
                          color: '#2D2D2D',
                          fontSize: '1rem',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          display: '-webkit-box',
                          WebkitLineClamp: 1,
                          WebkitBoxOrient: 'vertical',
                          lineHeight: 1.3,
                          mb: 0.5
                        }}
                      >
                        {product.name}
                      </Typography>

                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Rating 
                            value={product.rating} 
                            precision={0.1} 
                            size="small" 
                            readOnly 
                            sx={{
                              '& .MuiRating-iconFilled': {
                                color: '#FFD700'
                              }
                            }}
                          />
                          <Typography variant="body2" color="text.secondary" sx={{ ml: 0.5, fontSize: '0.75rem' }}>
                            ({product.reviewCount})
                          </Typography>
                        </Box>
                        <Typography
                          variant="h6"
                          sx={{ 
                            fontWeight: 600,
                            color: '#C49A6C',
                            fontSize: '18px'
                          }}
                        >
                          ${product.price}
                        </Typography>
                      </Box>

                      <Button
                        variant="contained"
                        fullWidth
                        startIcon={<CartIcon />}
                        onClick={() => handleAddToCart(product)}
                        sx={{ 
                          mt: 'auto', 
                          py: 1.5,
                          fontSize: '14px',
                          fontWeight: 600,
                          borderRadius: '8px',
                          backgroundColor: '#C49A6C',
                          textTransform: 'none',
                          '&:hover': {
                            backgroundColor: '#B08A5A',
                            transform: 'translateY(-2px)',
                            boxShadow: '0 4px 12px rgba(196, 154, 108, 0.3)'
                          },
                          transition: 'all 0.3s ease'
                        }}
                      >
                        Add to Cart
                      </Button>
                    </CardContent>
                  </Card>
                </Box>
              ))}
            </Box>

            {/* Beautiful Pagination */}
            {totalPages > 1 && (
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'center', 
                mt: 6,
                position: 'relative'
              }}>
                <Box sx={{
                  backgroundColor: '#FFFFFF',
                  borderRadius: '16px',
                  p: 4,
                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                  border: '1px solid #E5E5E5'
                }}>
                  <Pagination
                    count={totalPages}
                    page={currentPage}
                    onChange={(_, page) => setCurrentPage(page)}
                    showFirstButton
                    showLastButton
                    size="large"
                    sx={{
                      '& .MuiPaginationItem-root': {
                        minWidth: 48,
                        height: 48,
                        borderRadius: '8px',
                        fontWeight: 600,
                        fontSize: '14px',
                        color: '#212121',
                        border: '1px solid #E5E5E5',
                        backgroundColor: '#FFFFFF',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          backgroundColor: '#C49A6C',
                          color: 'white',
                          borderColor: '#C49A6C',
                          transform: 'translateY(-2px)',
                          boxShadow: '0 4px 12px rgba(196, 154, 108, 0.3)'
                        },
                        '&.Mui-selected': {
                          backgroundColor: '#C49A6C',
                          color: 'white',
                          borderColor: '#C49A6C',
                          boxShadow: '0 4px 16px rgba(196, 154, 108, 0.4)',
                          '&:hover': {
                            backgroundColor: '#B08A5A',
                            transform: 'translateY(-2px)',
                            boxShadow: '0 6px 20px rgba(196, 154, 108, 0.5)'
                          }
                        }
                      }
                    }}
                  />
                  
                  {/* Page Info */}
                  <Box sx={{ 
                    display: 'flex', 
                    justifyContent: 'center', 
                    alignItems: 'center', 
                    mt: 2,
                    gap: 2,
                    position: 'relative',
                    zIndex: 1
                  }}>
                    <Typography variant="body2" sx={{ 
                      color: '#C49A6C', 
                      fontWeight: 600,
                      fontSize: '14px'
                    }}>
                      Page {currentPage} of {totalPages}
                    </Typography>
                    <Box sx={{ 
                      width: 4, 
                      height: 4, 
                      borderRadius: '50%', 
                      backgroundColor: '#C49A6C',
                      opacity: 0.6
                    }} />
                    <Typography variant="body2" sx={{ 
                      color: '#C49A6C', 
                      fontWeight: 600,
                      fontSize: '14px'
                    }}>
                      {filteredProducts.length} products total
                    </Typography>
                  </Box>
                </Box>
              </Box>
            )}
          </Container>
        </Box>
      </Box>
    </Box>
  )
}