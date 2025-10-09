'use client'

import React from 'react'
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Paper,
  Fade,
  Chip,
} from '@mui/material'
import Link from 'next/link'
import Image from 'next/image'

const categories = [
  {
    name: 'Sofas',
    image: '/images/SOFA/Beautiful, simply wooden couch.jpeg',
    description: 'Comfortable seating for your living room',
    href: '/categories/sofa',
    color: '#8B7355',
    icon: '🛋️',
    products: '22 products',
    features: ['Sectional', '3-Seater', 'Leather', 'Modern'],
    priceRange: '$299 - $1,299'
  },
  {
    name: 'Beds',
    image: '/images/BED/Modern Floating Bed with Warm Wood Accents.jpeg',
    description: 'Perfect sleep solutions for every bedroom',
    href: '/categories/beds',
    color: '#A98B69',
    icon: '🛏️',
    products: '18 products',
    features: ['Platform', 'Storage', 'Canopy', 'Upholstered'],
    priceRange: '$399 - $1,599'
  },
  {
    name: 'Chairs',
    image: '/images/Chair/Modern White Chair with Wooden Legs.jpeg',
    description: 'Stylish seating for every space',
    href: '/categories/chairs',
    color: '#7A9E9F',
    icon: '🪑',
    products: '15 products',
    features: ['Accent', 'Office', 'Dining', 'Lounge'],
    priceRange: '$99 - $899'
  },
  {
    name: 'Tables',
    image: '/images/TABLE/1_35m Round Dining Table - Natural Light.jpeg',
    description: 'Functional tables for dining and work',
    href: '/categories/tables',
    color: '#D4A76A',
    icon: '🪑',
    products: '12 products',
    features: ['Dining', 'Coffee', 'Office', 'Side'],
    priceRange: '$199 - $1,199'
  },
  {
    name: 'Wardrobes',
    image: '/images/WARDROBE/Luxury double-height wardrobe with smoked glass doors, under-shelf LED lighting, and refined details.jpeg',
    description: 'Organized storage for your clothes',
    href: '/categories/wardrobes',
    color: '#6B5A45',
    icon: '🚪',
    products: '8 products',
    features: ['3-Door', 'Sliding', 'Walk-in', 'Corner'],
    priceRange: '$599 - $2,499'
  },
]

export default function CategorySection() {
  return (
    <Box sx={{
      backgroundImage: 'url("/images/SOFA/Beautiful, simply wooden couch.jpeg")',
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
        background: 'linear-gradient(135deg, rgba(139, 115, 85, 0.7), rgba(122, 158, 159, 0.7))',
        zIndex: 1
      }
    }}>
      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 2 }}>
      <Fade in timeout={800}>
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography
            variant="h3"
            component="h2"
            gutterBottom
            sx={{ 
              fontWeight: 'bold', 
              color: 'white',
              fontSize: { xs: '2.5rem', md: '3rem' },
              mb: 2,
              textShadow: '0 2px 4px rgba(0,0,0,0.3)'
            }}
          >
            Shop by Category
          </Typography>
          <Typography
            variant="body1"
            sx={{ 
              mb: 4, 
              maxWidth: 600, 
              mx: 'auto', 
              fontSize: '1.2rem',
              lineHeight: 1.6,
              color: 'rgba(255, 255, 255, 0.9)',
              textShadow: '0 1px 2px rgba(0,0,0,0.3)'
            }}
          >
            Find the perfect furniture for every room in your home
          </Typography>
        </Box>
      </Fade>

      <Box sx={{ 
        display: 'grid', 
        gridTemplateColumns: { 
          xs: '1fr', 
          sm: 'repeat(2, 1fr)',
          md: 'repeat(3, 1fr)',
          lg: 'repeat(3, 1fr)'
        },
        gap: 4,
        maxWidth: '1400px',
        mx: 'auto'
      }}>
        {categories.map((category, index) => (
          <Fade in timeout={1000 + (index * 200)} key={category.name}>
            <Paper
              component={Link}
              href={category.href}
              elevation={0}
                        sx={{
                          height: '100%',
                          width: '100%',
                          display: 'flex',
                          flexDirection: 'column',
                          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                          textDecoration: 'none',
                          color: 'inherit',
                          borderRadius: 4,
                          overflow: 'hidden',
                          background: `linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.85))`,
                          backdropFilter: 'blur(25px)',
                          border: `1px solid ${category.color}30`,
                          boxShadow: `0 16px 48px ${category.color}20`,
                          position: 'relative',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: `linear-gradient(135deg, ${category.color}15, ${category.color}05)`,
                  opacity: 0,
                  transition: 'opacity 0.3s ease',
                  zIndex: 1
                },
                          '&:hover': {
                            transform: 'translateY(-16px) scale(1.03)',
                            boxShadow: '0 24px 48px rgba(0, 0, 0, 0.2)',
                            '&::before': {
                              opacity: 1
                            },
                            '& .category-image': {
                              transform: 'scale(1.1)'
                            },
                            '& .category-icon': {
                              transform: 'scale(1.3) rotate(8deg)'
                            }
                          }
              }}
            >
              <Box sx={{ position: 'relative', height: 280, overflow: 'hidden', zIndex: 2 }}>
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  quality={90}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
                  className="category-image"
                  style={{ 
                    objectFit: 'cover',
                    transition: 'transform 0.4s ease'
                  }}
                />
                
                {/* Overlay with category icon */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: 16,
                    right: 16,
                    zIndex: 3
                  }}
                >
                  <Box
                    className="category-icon"
                    sx={{
                      width: 48,
                      height: 48,
                      borderRadius: '50%',
                      background: `linear-gradient(135deg, ${category.color}, ${category.color}CC)`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.5rem',
                      boxShadow: '0 4px 16px rgba(0, 0, 0, 0.2)',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    {category.icon}
                  </Box>
                </Box>

                {/* Product count chip */}
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: 16,
                    left: 16,
                    zIndex: 3
                  }}
                >
                  <Chip
                    label={category.products}
                    size="small"
                    sx={{
                      backgroundColor: 'rgba(255, 255, 255, 0.9)',
                      backdropFilter: 'blur(10px)',
                      color: category.color,
                      fontWeight: 'bold',
                      fontSize: '0.8rem',
                      border: `1px solid ${category.color}30`
                    }}
                  />
                </Box>
              </Box>

              <Box sx={{ 
                flexGrow: 1, 
                display: 'flex', 
                flexDirection: 'column', 
                p: 3,
                zIndex: 2,
                position: 'relative'
              }}>
                <Typography
                  variant="h5"
                  component="h3"
                  gutterBottom
                  sx={{
                    fontWeight: 'bold',
                    color: '#2D2D2D',
                    mb: 1,
                    fontSize: '1.3rem'
                  }}
                >
                  {category.name}
                </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ 
                      mb: 2,
                      lineHeight: 1.6,
                      fontSize: '0.95rem'
                    }}
                  >
                    {category.description}
                  </Typography>

                  {/* Features */}
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" sx={{ 
                      fontSize: '0.8rem', 
                      color: category.color, 
                      fontWeight: 'bold',
                      mb: 1 
                    }}>
                      Popular Types:
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                      {category.features.map((feature, index) => (
                        <Chip
                          key={index}
                          label={feature}
                          size="small"
                          sx={{
                            fontSize: '0.7rem',
                            height: 20,
                            backgroundColor: `${category.color}15`,
                            color: category.color,
                            border: `1px solid ${category.color}30`,
                            '& .MuiChip-label': {
                              px: 1
                            }
                          }}
                        />
                      ))}
                    </Box>
                  </Box>

                  {/* Price Range */}
                  <Box sx={{ mb: 3 }}>
                    <Typography variant="body2" sx={{ 
                      fontSize: '0.9rem', 
                      color: category.color, 
                      fontWeight: 'bold'
                    }}>
                      {category.priceRange}
                    </Typography>
                  </Box>

                <Button
                  variant="contained"
                  fullWidth
                  sx={{ 
                    mt: 'auto', 
                    py: 1.5,
                    textTransform: 'none',
                    fontWeight: 'bold',
                    fontSize: '1rem',
                    borderRadius: 2,
                    background: `linear-gradient(135deg, ${category.color}, ${category.color}CC)`,
                    boxShadow: `0 4px 16px ${category.color}40`,
                    '&:hover': {
                      background: `linear-gradient(135deg, ${category.color}DD, ${category.color}EE)`,
                      boxShadow: `0 6px 20px ${category.color}60`,
                      transform: 'translateY(-2px)'
                    }
                  }}
                >
                  Shop Now
                </Button>
              </Box>
            </Paper>
          </Fade>
        ))}
      </Box>

      <Fade in timeout={1200}>
        <Box sx={{ textAlign: 'center', mt: 8 }}>
          <Button
            variant="outlined"
            size="large"
            component={Link}
            href="/shop"
            sx={{ 
              px: 6, 
              py: 2.5, 
              fontSize: '1.1rem',
              borderRadius: 3,
              borderColor: 'white',
              color: 'white',
              fontWeight: 'bold',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              backdropFilter: 'blur(10px)',
              textShadow: '0 1px 2px rgba(0,0,0,0.3)',
              '&:hover': {
                borderColor: 'white',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                transform: 'translateY(-3px)',
                boxShadow: '0 12px 32px rgba(0, 0, 0, 0.3)'
              }
            }}
          >
            View All Categories
          </Button>
        </Box>
      </Fade>
      </Container>
    </Box>
  )
}


