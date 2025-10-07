'use client'

import React from 'react'
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
} from '@mui/material'
import Link from 'next/link'

const categories = [
  {
    name: 'Sofas',
    image: '/images/SOFA/Beautiful, simply wooden couch.jpeg',
    description: 'Comfortable seating for your living room',
    href: '/categories/sofa',
  },
  {
    name: 'Beds',
    image: '/images/BED/Modern Floating Bed with Warm Wood Accents.jpeg',
    description: 'Perfect sleep solutions for every bedroom',
    href: '/categories/beds',
  },
  {
    name: 'Chairs',
    image: '/images/Chair/Modern White Chair with Wooden Legs.jpeg',
    description: 'Stylish seating for every space',
    href: '/categories/chairs',
  },
  {
    name: 'Tables',
    image: '/images/TABLE/1_35m Round Dining Table - Natural Light.jpeg',
    description: 'Functional tables for dining and work',
    href: '/categories/tables',
  },
  {
    name: 'Wardrobes',
    image: '/images/WARDROBE/Luxury double-height wardrobe with smoked glass doors, under-shelf LED lighting, and refined details.jpeg',
    description: 'Organized storage for your clothes',
    href: '/categories/wardrobes',
  },
]

export default function CategorySection() {
  return (
    <Container maxWidth="xl" sx={{ py: 8 }}>
      <Box sx={{ textAlign: 'center', mb: 6 }}>
        <Typography
          variant="h3"
          component="h2"
          gutterBottom
          sx={{ fontWeight: 'bold', color: '#2D2D2D' }}
        >
          Shop by Category
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ mb: 4, maxWidth: 600, mx: 'auto', fontSize: '1.1rem' }}
        >
          Find the perfect furniture for every room in your home
        </Typography>
      </Box>

      <Grid container spacing={2} justifyContent="center">
        {categories.map((category) => (
          <Grid item xs={12} sm={6} md={4} lg={4} key={category.name} sx={{ display: 'flex' }}>
            <Card
              component={Link}
              href={category.href}
              sx={{
                height: '100%',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                transition: 'all 0.3s ease',
                textDecoration: 'none',
                color: 'inherit',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: 6,
                },
              }}
            >
              <Box sx={{ position: 'relative', height: 250, overflow: 'hidden' }}>
                <CardMedia
                  component="img"
                  height="250"
                  image={category.image}
                  alt={category.name}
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
                    color: '#2D2D2D'
                  }}
                >
                  {category.name}
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ 
                    mb: 3,
                    lineHeight: 1.6,
                    flexGrow: 1
                  }}
                >
                  {category.description}
                </Typography>

                <Button
                  variant="contained"
                  fullWidth
                  sx={{ 
                    mt: 'auto', 
                    py: 1.5,
                    textTransform: 'none',
                    fontWeight: 'bold'
                  }}
                >
                  Shop Now
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ textAlign: 'center', mt: 6 }}>
        <Button
          variant="outlined"
          size="large"
          component={Link}
          href="/shop"
          sx={{ px: 6, py: 2, fontSize: '1.1rem' }}
        >
          View All Categories
        </Button>
      </Box>
    </Container>
  )
}


