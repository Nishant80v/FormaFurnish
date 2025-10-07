'use client'

import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import { useAppDispatch, useAppSelector } from '../lib/hooks'
import { setProducts } from '../lib/slices/productsSlice'
import { products } from '../lib/data/products'
import HeroBanner from './components/HeroBanner'
import CategorySection from './components/CategorySection'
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
  Paper,
  Stack,
  Avatar,
  Divider
} from '@mui/material'
import { 
  ShoppingCart as CartIcon, 
  Favorite as WishlistIcon, 
  Visibility as ViewIcon,
  Star as StarIcon,
  LocalShipping as ShippingIcon,
  Security as SecurityIcon,
  Support as SupportIcon,
  TrendingUp as TrendingUpIcon,
  CheckCircle as CheckIcon
} from '@mui/icons-material'
import { addToCart } from '../lib/slices/cartSlice'
import Link from 'next/link'

export default function Home() {
  const dispatch = useAppDispatch()
  const allProducts = useAppSelector((state) => state.products.products)
  const cartItems = useAppSelector((state) => state.cart.items)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  // Carousel images for the New Collection 2024 section
  const carouselImages = [
    '/images/SOFA/Bain _ Jamie Stern Design.jpeg',
    '/images/SOFA/Beautiful, simply wooden couch.jpeg',
    '/images/SOFA/Brutalist Solid Oak Sofa, 1960s _ #270707.jpeg',
    '/images/SOFA/Burrard 83_5_ Sofa - Forest Green.jpeg',
    '/images/SOFA/Modern green couch with wood frame AI.jpeg',
    '/images/BED/AllModern Beau Solid Wood Standard Bed _ AllModern.jpeg',
    '/images/BED/Modern Floating Bed with Warm Wood Accents.jpeg',
    '/images/BED/Natural Finish Timber Cabinet Bed_Panel Bed with Panel Headboard Bed.jpeg',
    '/images/BED/Roscoe Dark Oak Wood Queen Bed _ CB2.jpeg',
    '/images/BED/Westwing bedframe.jpeg'
  ]

  useEffect(() => {
    // Initialize products in Redux store
    dispatch(setProducts(products))
  }, [dispatch])

  // Auto-rotate carousel images
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => 
        (prevIndex + 1) % carouselImages.length
      )
    }, 2000) // Change image every 2 seconds

    return () => clearInterval(interval)
  }, [carouselImages.length])

  // Get featured products (first 8 products)
  const featuredProducts = allProducts.slice(0, 8)
  
  // Get trending products with variety from all categories - more products for carousel
  const trendingProducts = [
    ...allProducts.filter(product => product.category === 'Sofa' && product.rating >= 4.5).slice(0, 4),
    ...allProducts.filter(product => product.category === 'Beds' && product.rating >= 4.5).slice(0, 3),
    ...allProducts.filter(product => product.category === 'Chairs' && product.rating >= 4.5).slice(0, 3),
    ...allProducts.filter(product => product.category === 'Tables' && product.rating >= 4.5).slice(0, 3),
    ...allProducts.filter(product => product.category === 'Wardrobes' && product.rating >= 4.5).slice(0, 3)
  ].slice(0, 16) // More products for the carousel
  
  const newProducts = allProducts.filter(product => product.tags.includes('NEW')).slice(0, 4)
  const saleProducts = allProducts.filter(product => product.tags.includes('SALE')).slice(0, 4)

  const handleAddToCart = (product: any) => {
    dispatch(addToCart({ product, quantity: 1 }))
  }

  const features = [
    {
      icon: <ShippingIcon />,
      title: 'Free Shipping',
      description: 'On orders over $500'
    },
    {
      icon: <SecurityIcon />,
      title: 'Secure Payment',
      description: '100% secure checkout'
    },
    {
      icon: <SupportIcon />,
      title: '24/7 Support',
      description: 'Dedicated customer service'
    },
    {
      icon: <CheckIcon />,
      title: 'Quality Guarantee',
      description: 'Premium materials only'
    },
  ]

  const testimonials = [
    {
      name: 'Sarah Johnson',
      rating: 5,
      comment: 'Amazing quality and fast delivery! My new sofa looks perfect in my living room.',
      avatar: 'SJ'
    },
    {
      name: 'Mike Chen',
      rating: 5,
      comment: 'Excellent customer service and beautiful furniture. Highly recommended!',
      avatar: 'MC'
    },
   
  ]

  return (
    <Box>
      {/* Hero Banner */}
      {/* <Box sx={{ backgroundColor: '#f8f8f8' }}>
        <HeroBanner featuredProducts={featuredProducts} />
      </Box> */}

      {/* New Collection 2024 Section */}
      <Box sx={{ 
        background: 'linear-gradient(135deg, #8B7355 0%, #7A9E9F 50%, #D4A76A 100%)',
        position: 'relative',
        overflow: 'hidden',
        py: 8,
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.1"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          animation: 'float 20s ease-in-out infinite',
          '@keyframes float': {
            '0%, 100%': { transform: 'translateY(0px)' },
            '50%': { transform: 'translateY(-10px)' }
          }
        }
      }}>
        {/* Background Pattern */}
        <Box sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%23ffffff" fill-opacity="0.05"%3E%3Ccircle cx="30" cy="30" r="2"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
          opacity: 0.3
        }} />
        
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <Box sx={{ color: 'white' }}>
                <Typography
                  variant="h2"
                  component="h1"
                  gutterBottom
                  sx={{ 
                    fontWeight: 'bold',
                    fontSize: { xs: '2.5rem', md: '3.5rem' },
                    lineHeight: 1.2,
                    mb: 2
                  }}
                >
                  New Collection 2024
                </Typography>
                <Typography
                  variant="h4"
                  gutterBottom
                  sx={{ 
                    fontWeight: 300,
                    fontSize: { xs: '1.5rem', md: '2rem' },
                    opacity: 0.9,
                    mb: 3
                  }}
                >
                  Transform Your Space
                </Typography>
                <Typography
                  variant="body1"
                  sx={{ 
                    fontSize: '1.2rem',
                    opacity: 0.8,
                    mb: 4,
                    lineHeight: 1.6,
                    maxWidth: '500px'
                  }}
                >
                  Discover our latest furniture collection featuring cutting-edge designs, 
                  premium materials, and innovative solutions for modern living.
                </Typography>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3}>
                  <Button
                    variant="contained"
                    size="large"
                    component={Link}
                    href="/shop"
                    sx={{
                      backgroundColor: 'white',
                      color: '#8B7355',
                      px: 4,
                      py: 2,
                      fontSize: '1.1rem',
                      fontWeight: 'bold',
                      borderRadius: 3,
                      textTransform: 'none',
                      '&:hover': {
                        backgroundColor: '#f5f5f5',
                        transform: 'translateY(-2px)',
                        boxShadow: 4,
                      },
                      transition: 'all 0.3s ease'
                    }}
                  >
                    Explore Collection
                  </Button>
                  <Button
                    variant="outlined"
                    size="large"
                    onClick={() => {
                      document.getElementById('categories')?.scrollIntoView({ 
                        behavior: 'smooth',
                        block: 'start'
                      })
                    }}
                    sx={{
                      borderColor: 'white',
                      color: 'white',
                      px: 4,
                      py: 2,
                      fontSize: '1.1rem',
                      fontWeight: 'bold',
                      borderRadius: 3,
                      textTransform: 'none',
                      '&:hover': {
                        backgroundColor: 'rgba(255,255,255,0.1)',
                        borderColor: 'white',
                        transform: 'translateY(-2px)',
                      },
                      transition: 'all 0.3s ease'
                    }}
                  >
                    View Categories
                  </Button>
                </Stack>
              </Box>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'center',
                alignItems: 'center',
                position: 'relative'
              }}>
                {/* Main Collection Image */}
                <Box sx={{
                  width: { xs: '100%', md: '400px' },
                  height: { xs: '300px', md: '500px' },
                  borderRadius: 4,
                  overflow: 'hidden',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
                  position: 'relative',
                  animation: 'pulse 2s ease-in-out infinite',
                  '@keyframes pulse': {
                    '0%': { transform: 'scale(1)' },
                    '50%': { transform: 'scale(1.02)' },
                    '100%': { transform: 'scale(1)' }
                  },
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'linear-gradient(45deg, rgba(139,115,85,0.1), rgba(122,158,159,0.1))',
                    zIndex: 1
                  }
                }}>
                  <Box sx={{ position: 'relative', width: '100%', height: '100%' }}>
        <Image
                      src={carouselImages[currentImageIndex]}
                      alt="New Collection 2024"
                      fill
          priority
                      quality={90}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      style={{
                        objectFit: 'cover',
                        zIndex: 0,
                        transition: 'opacity 0.5s ease-in-out'
                      }}
                    />
                  </Box>
                  
                  {/* Floating Elements */}
                  <Box sx={{
                    position: 'absolute',
                    top: 20,
                    right: 20,
                    zIndex: 2,
                    background: 'rgba(255,255,255,0.95)',
                    borderRadius: 3,
                    p: 2.5,
                    backdropFilter: 'blur(15px)',
                    boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                    border: '1px solid rgba(255,255,255,0.2)'
                  }}>
                    <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#8B7355', mb: 0.5 }}>
                      NEW 2024
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                      Latest Designs
                    </Typography>
                    {/* Progress Indicator */}
                    <Box sx={{
                      width: '100%',
                      height: 3,
                      backgroundColor: 'rgba(139, 115, 85, 0.2)',
                      borderRadius: 2,
                      overflow: 'hidden'
                    }}>
                      <Box sx={{
                        width: `${((currentImageIndex + 1) / carouselImages.length) * 100}%`,
                        height: '100%',
                        backgroundColor: '#8B7355',
                        borderRadius: 2,
                        transition: 'width 0.3s ease'
                      }} />
                    </Box>
                  </Box>
                </Box>
                
                {/* Decorative Elements */}
                <Box sx={{
                  position: 'absolute',
                  top: -20,
                  left: -20,
                  width: 100,
                  height: 100,
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.1)',
                  zIndex: 0
                }} />
                <Box sx={{
                  position: 'absolute',
                  bottom: -30,
                  right: -30,
                  width: 150,
                  height: 150,
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.05)',
                  zIndex: 0
                }} />
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Features Section */}
      <Box sx={{ 
        backgroundImage: 'url("/images/Chair/Modern White Chair with Wooden Legs.jpeg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        position: 'relative',
        py: 6,
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(250, 249, 247, 0.85)',
          zIndex: 1
        }
      }}>
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
          <Grid container spacing={3} justifyContent="center">
            {features.map((feature, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Paper
                  component={feature.isLink ? Link : 'div'}
                  href={feature.isLink ? feature.link : undefined}
                  elevation={0}
                  sx={{
                    p: 4,
                    textAlign: 'center',
                    border: '1px solid #E5E5E5',
                    borderRadius: 3,
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    cursor: feature.isLink ? 'pointer' : 'default',
                    textDecoration: 'none',
                    color: 'inherit',
                    background: 'rgba(255, 255, 255, 0.9)',
                    backdropFilter: 'blur(10px)',
                    animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
                    '@keyframes fadeInUp': {
                      '0%': {
                        opacity: 0,
                        transform: 'translateY(30px)'
                      },
                      '100%': {
                        opacity: 1,
                        transform: 'translateY(0)'
                      }
                    },
                    '&:hover': {
                      boxShadow: '0 20px 40px rgba(139, 115, 85, 0.15)',
                      transform: 'translateY(-8px) scale(1.02)',
                      borderColor: '#8B7355',
                    },
                  }}
                >
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'center',
                      mb: 3,
                    }}
                  >
                    <Box
                      sx={{
                        p: 3,
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, #8B7355, #A98B69)',
                        color: 'white',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: '0 8px 32px rgba(139, 115, 85, 0.3)',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          transform: 'scale(1.1) rotate(5deg)',
                          boxShadow: '0 12px 40px rgba(139, 115, 85, 0.4)',
                        }
                      }}
                    >
                      {feature.icon}
                    </Box>
                  </Box>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold' }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {feature.description}
                  </Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Trending Products Section */}
      <Box sx={{ 
        backgroundImage: 'url("/images/BED/AllModern Beau Solid Wood Standard Bed _ AllModern.jpeg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        position: 'relative',
        py: 8,
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(245, 243, 240, 0.9)',
          zIndex: 1
        }
      }}>
        <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 2 }}>
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Typography
            variant="h3"
            component="h2"
            gutterBottom
            sx={{ fontWeight: 'bold', color: '#2D2D2D' }}
          >
            Trending Products
          </Typography>
          <Typography
            variant="body1"
            color="text.secondary"
            sx={{ mb: 4, maxWidth: 600, mx: 'auto', fontSize: '1.1rem' }}
          >
            Discover our most popular furniture pieces loved by customers worldwide
          </Typography>
        </Box>

        {/* Horizontal Auto-Scrolling Carousel */}
        <Box sx={{ 
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            width: '60px',
            height: '100%',
            background: 'linear-gradient(to right, rgba(245, 243, 240, 1), rgba(245, 243, 240, 0))',
            zIndex: 2,
            pointerEvents: 'none'
          },
          '&::after': {
            content: '""',
            position: 'absolute',
            top: 0,
            right: 0,
            width: '60px',
            height: '100%',
            background: 'linear-gradient(to left, rgba(245, 243, 240, 1), rgba(245, 243, 240, 0))',
            zIndex: 2,
            pointerEvents: 'none'
          }
        }}>
          <Box
            sx={{
              display: 'flex',
              gap: 3,
              animation: 'scroll 60s linear infinite',
              width: 'max-content',
              '@keyframes scroll': {
                '0%': {
                  transform: 'translateX(0)',
                },
                '100%': {
                  transform: 'translateX(-50%)',
                },
              },
              '&:hover': {
                animationPlayState: 'paused',
              },
            }}
          >
            {/* Duplicate products for seamless loop */}
            {[...trendingProducts, ...trendingProducts].map((product, index) => (
              <Box
                key={`${product.id}-${index}`}
                sx={{
                  flex: '0 0 320px',
                  display: 'flex',
                }}
              >
                <Card
                  sx={{
                    height: '100%',
                    width: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: 6,
                    },
                  }}
                >
                  <Box sx={{ position: 'relative', height: 250, overflow: 'hidden' }}>
            <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      quality={85}
                      sizes="320px"
                      style={{ 
                        objectFit: 'cover',
                        transition: 'transform 0.3s ease',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'scale(1.05)'
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'scale(1)'
                      }}
                    />
                    {product.tags.includes('SALE') && (
                      <Chip
                        label="SALE"
                        color="error"
                        size="small"
                        sx={{
                          position: 'absolute',
                          top: 12,
                          left: 12,
                          fontWeight: 'bold',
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
                          top: 12,
                          left: 12,
                          fontWeight: 'bold',
                        }}
                      />
                    )}
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 12,
                        right: 12,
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

                  <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 3 }}>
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

                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                      <Rating value={product.rating} precision={0.1} size="small" readOnly />
                      <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                        ({product.reviewCount})
                      </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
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
                      sx={{ mt: 'auto', py: 1.5 }}
                    >
                      Add to Cart
                    </Button>
                  </CardContent>
                </Card>
              </Box>
            ))}
          </Box>
        </Box>

        <Box sx={{ textAlign: 'center', mt: 6 }}>
          <Button
            variant="outlined"
            size="large"
            component={Link}
            href="/shop"
            sx={{ px: 6, py: 2, fontSize: '1.1rem' }}
          >
            View All Products
          </Button>
        </Box>
        </Container>
      </Box>

      {/* Category Section */}
      <Box id="categories" sx={{ 
        backgroundImage: 'url("/images/SOFA/Brutalist Solid Oak Sofa, 1960s _ #270707.jpeg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        position: 'relative',
        py: 8,
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(247, 245, 242, 0.85)',
          zIndex: 1
        }
      }}>
        <Box sx={{ position: 'relative', zIndex: 2 }}>
          <CategorySection />
        </Box>
      </Box>


      {/* Testimonials Section */}
      <Box sx={{ 
        backgroundImage: 'url("/images/SOFA/Minimalist Sofa with Rattan Armchair and Tropical Leaves.jpeg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        position: 'relative',
        py: 8,
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(245, 243, 240, 0.9)',
          zIndex: 1
        }
      }}>
        <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 2 }}>
          <Box sx={{ textAlign: 'center', mb: 6 }}>
            <Typography
              variant="h3"
              component="h2"
              gutterBottom
              sx={{ fontWeight: 'bold', color: '#2D2D2D' }}
            >
              What Our Customers Say
            </Typography>
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{ mb: 4, maxWidth: 600, mx: 'auto', fontSize: '1.1rem' }}
            >
              Real feedback from satisfied customers
            </Typography>
          </Box>

          <Grid container spacing={3} justifyContent="center">
            {testimonials.map((testimonial, index) => (
              <Grid item xs={12} sm={6} md={4} key={index} sx={{ display: 'flex' }}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 4,
                    textAlign: 'center',
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: 4,
                    height: '100%',
                    minHeight: '320px',
                    display: 'flex',
                    flexDirection: 'column',
                    width: '100%',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                    transition: 'all 0.3s ease',
                    animation: `fadeInUp 0.6s ease-out ${index * 0.2}s both`,
                    '@keyframes fadeInUp': {
                      '0%': {
                        opacity: 0,
                        transform: 'translateY(30px)'
                      },
                      '100%': {
                        opacity: 1,
                        transform: 'translateY(0)'
                      }
                    },
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
                    }
                  }}
                >
                  <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <StarIcon 
                        key={i} 
                        sx={{ 
                          color: '#ffc107', 
                          fontSize: '1.4rem',
                          filter: 'drop-shadow(0 2px 4px rgba(255, 193, 7, 0.3))',
                          animation: `starGlow 2s ease-in-out ${i * 0.1}s infinite alternate`,
                          '@keyframes starGlow': {
                            '0%': { filter: 'drop-shadow(0 2px 4px rgba(255, 193, 7, 0.3))' },
                            '100%': { filter: 'drop-shadow(0 4px 8px rgba(255, 193, 7, 0.6))' }
                          }
                        }} 
                      />
                    ))}
                  </Box>
                  <Typography
                    variant="body1"
                    sx={{ 
                      mb: 3, 
                      fontStyle: 'italic', 
                      flexGrow: 1,
                      minHeight: '80px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    "{testimonial.comment}"
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Avatar 
                      sx={{ 
                        mr: 2, 
                        bgcolor: 'primary.main',
                        width: 48,
                        height: 48,
                        boxShadow: '0 4px 12px rgba(139, 115, 85, 0.3)',
                        border: '2px solid rgba(255, 255, 255, 0.2)',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          transform: 'scale(1.1)',
                          boxShadow: '0 6px 20px rgba(139, 115, 85, 0.4)',
                        }
                      }}
                    >
                      {testimonial.avatar}
                    </Avatar>
                    <Typography 
                      variant="h6" 
                      sx={{ 
                        fontWeight: 'bold',
                        background: 'linear-gradient(135deg, #8B7355, #A98B69)',
                        backgroundClip: 'text',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                      }}
                    >
                      {testimonial.name}
                    </Typography>
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Special Offers Section */}
      <Box
        sx={{
          backgroundImage: 'url("/images/SOFA/Elegant Cream-Colored Metal Sofa.jpeg")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          position: 'relative',
          color: 'white',
          py: 6,
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.8) 0%, rgba(118, 75, 162, 0.8) 100%)',
            zIndex: 1
          }
        }}
      >
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 2 }}>
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={8}>
              <Typography
                variant="h4"
                component="h2"
                gutterBottom
                sx={{ fontWeight: 'bold', mb: 1 }}
              >
                Special Offer
              </Typography>
              <Typography
                variant="h5"
                gutterBottom
                sx={{ mb: 2, opacity: 0.9 }}
              >
                Get 20% Off Your First Order
              </Typography>
              <Typography
                variant="body1"
                sx={{ mb: 3, fontSize: '1rem', opacity: 0.8 }}
              >
                Sign up for our newsletter and get exclusive discounts on premium furniture.
              </Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <Button
                  variant="contained"
                  size="medium"
                  sx={{
                    backgroundColor: 'white',
                    color: '#667eea',
                    px: 3,
                    py: 1.5,
                    '&:hover': {
                      backgroundColor: '#f5f5f5',
                    },
                  }}
                >
                  Subscribe Now
                </Button>
                <Button
                  variant="outlined"
                  size="medium"
                  sx={{
                    borderColor: 'white',
                    color: 'white',
                    px: 3,
                    py: 1.5,
                    '&:hover': {
                      backgroundColor: 'rgba(255,255,255,0.1)',
                    },
                  }}
                >
                  Learn More
                </Button>
              </Stack>
            </Grid>
            <Grid item xs={12} md={4}>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  height: 120,
                  background: 'rgba(255,255,255,0.1)',
                  borderRadius: 3,
                  backdropFilter: 'blur(10px)',
                }}
              >
                <Typography variant="h3" sx={{ opacity: 0.8 }}>
                  🎉 20% OFF
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  )
}