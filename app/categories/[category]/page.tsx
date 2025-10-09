'use client'

import React, { useState, useEffect, useMemo } from 'react'
import Image from 'next/image'
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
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
  Paper,
  Stack,
  Fade,
  Slide,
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
    <Box sx={{ 
      backgroundImage: 'url("/images/SOFA/Beautiful, simply wooden couch.jpeg")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed',
      position: 'relative',
      minHeight: '100vh',
      '&::before': {
        content: '""',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'linear-gradient(135deg, rgba(250, 247, 242, 0.9), rgba(255, 255, 255, 0.95))',
        zIndex: 1
      }
    }}>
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
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(10px)',
          borderRight: '1px solid rgba(255, 255, 255, 0.2)',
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
          position: 'relative',
          zIndex: 2
        }}>
          <Container maxWidth="lg" sx={{ py: 4 }}>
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
            <Box sx={{ 
              mb: 3, 
              backgroundColor: '#ffffff',
              borderRadius: 2,
              p: 2,
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
            }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Typography variant="h4" component="h1" sx={{ 
                    fontWeight: 700, 
                    color: '#2c2c2c',
                    fontSize: { xs: '1.5rem', md: '2rem' }
                  }}>
                    {categoryName}
                  </Typography>
                  <Typography variant="body1" color="text.secondary" sx={{ 
                    fontSize: '0.9rem',
                    display: { xs: 'none', sm: 'block' }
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
                    placeholder={`Search ${categoryName.toLowerCase()}...`}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    size="small"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">
                          <SearchIcon sx={{ color: '#667eea', fontSize: '1.2rem' }} />
                        </InputAdornment>
                      ),
                    }}
                    sx={{
                      flex: 1,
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
                  <FormControl size="small" sx={{ minWidth: 120 }}>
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
                      borderRadius: 4,
                      overflow: 'hidden',
                      background: 'rgba(255, 255, 255, 0.95)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                      position: 'relative',
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        background: 'linear-gradient(135deg, rgba(139, 115, 85, 0.05), rgba(122, 158, 159, 0.05))',
                        opacity: 0,
                        transition: 'opacity 0.3s ease',
                        zIndex: 1
                      },
                      '&:hover': {
                        transform: 'translateY(-12px) scale(1.02)',
                        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
                        '&::before': {
                          opacity: 1
                        },
                        '& .product-image': {
                          transform: 'scale(1.08)'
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
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        quality={90}
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="product-image"
                        style={{ 
                          objectFit: 'cover',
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
                            fontWeight: 'bold',
                            color: '#8B7355',
                            fontSize: '1.1rem'
                          }}
                        >
                          ${product.price}
                        </Typography>
                      </Box>

                      {/* Product Details - Compact Layout */}
                      <Box sx={{ mb: 1 }}>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.3 }}>
                          {product.material && (
                            <Chip
                              label={product.material}
                              size="small"
                              sx={{
                                fontSize: '0.65rem',
                                height: 16,
                                backgroundColor: '#8B735515',
                                color: '#8B7355',
                                border: '1px solid #8B735530',
                                '& .MuiChip-label': { px: 0.6 }
                              }}
                            />
                          )}
                          {product.color && (
                            <Chip
                              label={product.color}
                              size="small"
                              sx={{
                                fontSize: '0.65rem',
                                height: 16,
                                backgroundColor: '#7A9E9F15',
                                color: '#7A9E9F',
                                border: '1px solid #7A9E9F30',
                                '& .MuiChip-label': { px: 0.6 }
                              }}
                            />
                          )}
                          {product.brand && (
                            <Chip
                              label={product.brand}
                              size="small"
                              sx={{
                                fontSize: '0.65rem',
                                height: 16,
                                backgroundColor: '#D4A76A15',
                                color: '#D4A76A',
                                border: '1px solid #D4A76A30',
                                '& .MuiChip-label': { px: 0.6 }
                              }}
                            />
                          )}
                        </Box>
                      </Box>

                      {/* Bottom Row - Dimensions and Stock */}
                      <Box sx={{ 
                        display: 'flex', 
                        justifyContent: 'space-between', 
                        alignItems: 'center',
                        mb: 1.5,
                        flexWrap: 'wrap',
                        gap: 0.5
                      }}>
                        {/* Dimensions */}
                        {product.dimensions && (
                          <Typography variant="body2" sx={{ 
                            fontSize: '0.7rem', 
                            color: '#999999',
                            fontWeight: 'bold'
                          }}>
                            {product.dimensions.length}×{product.dimensions.width}×{product.dimensions.height}cm
                          </Typography>
                        )}
                        
                        {/* Stock Status */}
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.3 }}>
                          <Box sx={{
                            width: 5,
                            height: 5,
                            borderRadius: '50%',
                            backgroundColor: product.inStock ? '#27AE60' : '#E74C3C'
                          }} />
                          <Typography variant="body2" sx={{ 
                            fontSize: '0.7rem',
                            color: product.inStock ? '#27AE60' : '#E74C3C',
                            fontWeight: 'bold'
                          }}>
                            {product.inStock ? 'In Stock' : 'Out of Stock'}
                          </Typography>
                        </Box>
                      </Box>

                      <Button
                        variant="contained"
                        fullWidth
                        startIcon={<CartIcon />}
                        onClick={() => handleAddToCart(product)}
                        sx={{ 
                          mt: 'auto', 
                          py: 1.5,
                          fontSize: '0.9rem',
                          fontWeight: 'bold',
                          borderRadius: 2,
                          background: 'linear-gradient(135deg, #8B7355, #A98B69)',
                          boxShadow: '0 4px 16px rgba(139, 115, 85, 0.3)',
                          textTransform: 'none',
                          '&:hover': {
                            background: 'linear-gradient(135deg, #6B5A45, #8B7355)',
                            boxShadow: '0 6px 20px rgba(139, 115, 85, 0.4)',
                            transform: 'translateY(-2px)'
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

            {/* Enhanced Pagination */}
            {totalPages > 1 && (
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center',
                mt: 6,
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(20px)',
                borderRadius: 4,
                p: 4,
                boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                position: 'relative',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: 'linear-gradient(135deg, rgba(139, 115, 85, 0.05), rgba(122, 158, 159, 0.05))',
                  borderRadius: 4,
                  zIndex: 1
                }
              }}>
                <Box sx={{ position: 'relative', zIndex: 2 }}>
                  <Pagination
                    count={totalPages}
                    page={currentPage}
                    onChange={(_, page) => setCurrentPage(page)}
                    color="primary"
                    size="large"
                    showFirstButton
                    showLastButton
                    sx={{
                      '& .MuiPaginationItem-root': {
                        borderRadius: 3,
                        fontSize: '1rem',
                        fontWeight: 'bold',
                        minWidth: 48,
                        height: 48,
                        margin: '0 4px',
                        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                        '&.Mui-selected': {
                          backgroundColor: '#8B7355',
                          color: '#ffffff',
                          boxShadow: '0 4px 16px rgba(139, 115, 85, 0.4)',
                          transform: 'scale(1.05)',
                          '&:hover': {
                            backgroundColor: '#6B5A45',
                            transform: 'scale(1.1)',
                            boxShadow: '0 6px 20px rgba(139, 115, 85, 0.5)',
                          }
                        },
                        '&:hover': {
                          backgroundColor: 'rgba(139, 115, 85, 0.1)',
                          transform: 'translateY(-2px)',
                          boxShadow: '0 4px 12px rgba(139, 115, 85, 0.2)',
                        },
                        '&.MuiPaginationItem-previousNext': {
                          backgroundColor: 'rgba(139, 115, 85, 0.1)',
                          border: '1px solid rgba(139, 115, 85, 0.2)',
                          '&:hover': {
                            backgroundColor: 'rgba(139, 115, 85, 0.2)',
                            transform: 'translateY(-2px)',
                          }
                        }
                      },
                      '& .MuiPaginationItem-ellipsis': {
                        color: '#8B7355',
                        fontWeight: 'bold',
                        fontSize: '1.2rem'
                      }
                    }}
                  />
                  
                  {/* Page Info */}
                  <Box sx={{ 
                    textAlign: 'center', 
                    mt: 2,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: 2
                  }}>
                    <Typography variant="body2" sx={{ 
                      color: '#8B7355',
                      fontWeight: 'bold',
                      fontSize: '0.9rem'
                    }}>
                      Page {currentPage} of {totalPages}
                    </Typography>
                    <Box sx={{ 
                      width: 4, 
                      height: 4, 
                      borderRadius: '50%', 
                      backgroundColor: '#8B7355' 
                    }} />
                    <Typography variant="body2" sx={{ 
                      color: '#666666',
                      fontSize: '0.9rem'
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
