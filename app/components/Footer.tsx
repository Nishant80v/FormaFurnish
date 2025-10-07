'use client'

import React from 'react'
import {
  Box,
  Container,
  Grid,
  Typography,
  Link,
  IconButton,
  Divider,
  Stack,
} from '@mui/material'
import {
  Facebook,
  Twitter,
  Instagram,
  LinkedIn,
  Email,
  Phone,
} from '@mui/icons-material'

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: '#FAF7F2',
        py: 3,
        mt: 'auto',
        borderTop: '1px solid #E5E5E5',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={3}>
          {/* Brand Section */}
          <Grid item xs={12} md={4}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', color: '#2D2D2D' }}>
              FormaFurnish
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.6 }}>
              Premium furniture for modern living. Style, comfort, and quality in every piece.
            </Typography>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <IconButton size="small" sx={{ color: '#8B7355' }}>
                <Facebook fontSize="small" />
              </IconButton>
              <IconButton size="small" sx={{ color: '#8B7355' }}>
                <Twitter fontSize="small" />
              </IconButton>
              <IconButton size="small" sx={{ color: '#8B7355' }}>
                <Instagram fontSize="small" />
              </IconButton>
              <IconButton size="small" sx={{ color: '#8B7355' }}>
                <LinkedIn fontSize="small" />
              </IconButton>
            </Box>
          </Grid>

          {/* Quick Links */}
          <Grid item xs={12} sm={6} md={2}>
            <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 'bold', color: '#2c2c2c' }}>
              Quick Links
            </Typography>
            <Stack spacing={0.5}>
              <Link href="/" color="text.secondary" underline="hover" sx={{ fontSize: '0.875rem' }}>
                Home
              </Link>
              <Link href="/shop" color="text.secondary" underline="hover" sx={{ fontSize: '0.875rem' }}>
                Shop
              </Link>
              <Link href="/about" color="text.secondary" underline="hover" sx={{ fontSize: '0.875rem' }}>
                About
              </Link>
              <Link href="/contact" color="text.secondary" underline="hover" sx={{ fontSize: '0.875rem' }}>
                Contact
              </Link>
            </Stack>
          </Grid>

          {/* Categories */}
          <Grid item xs={12} sm={6} md={3}>
            <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 'bold', color: '#2c2c2c' }}>
              Categories
            </Typography>
            <Stack spacing={0.5}>
              <Link href="/categories/sofa" color="text.secondary" underline="hover" sx={{ fontSize: '0.875rem' }}>
                Sofas
              </Link>
              <Link href="/categories/beds" color="text.secondary" underline="hover" sx={{ fontSize: '0.875rem' }}>
                Beds
              </Link>
              <Link href="/categories/chairs" color="text.secondary" underline="hover" sx={{ fontSize: '0.875rem' }}>
                Chairs
              </Link>
              <Link href="/categories/tables" color="text.secondary" underline="hover" sx={{ fontSize: '0.875rem' }}>
                Tables
              </Link>
            </Stack>
          </Grid>

          {/* Contact Info */}
          <Grid item xs={12} md={3}>
            <Typography variant="subtitle2" gutterBottom sx={{ fontWeight: 'bold', color: '#2c2c2c' }}>
              Contact
            </Typography>
            <Stack spacing={1}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Phone fontSize="small" sx={{ color: '#667eea' }} />
                <Typography variant="body2" color="text.secondary">
                  +1 (555) 123-4567
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Email fontSize="small" sx={{ color: '#667eea' }} />
                <Typography variant="body2" color="text.secondary">
                  info@formafurnish.com
                </Typography>
              </Box>
            </Stack>
          </Grid>
        </Grid>

        <Divider sx={{ my: 2 }} />

        {/* Bottom Section */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 2,
          }}
        >
          <Typography variant="body2" color="text.secondary">
            © 2024 FormaFurnish. All rights reserved.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <Link href="/privacy" color="text.secondary" underline="hover" sx={{ fontSize: '0.75rem' }}>
              Privacy
            </Link>
            <Link href="/terms" color="text.secondary" underline="hover" sx={{ fontSize: '0.75rem' }}>
              Terms
            </Link>
            <Link href="/shipping" color="text.secondary" underline="hover" sx={{ fontSize: '0.75rem' }}>
              Shipping
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>
  )
}

