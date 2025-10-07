'use client'

import React, { useState, useEffect } from 'react'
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
  Divider,
  Tabs,
  Tab,
  TextField,
  Alert,
} from '@mui/material'
import {
  ShoppingCart as CartIcon,
  Favorite as WishlistIcon,
  Share as ShareIcon,
  ArrowBack as BackIcon,
} from '@mui/icons-material'
import { useAppDispatch, useAppSelector } from '../../../lib/hooks'
import { setProducts } from '../../../lib/slices/productsSlice'
import { products } from '../../../lib/data/products'
import { addToCart } from '../../../lib/slices/cartSlice'
import { Product } from '../../../lib/slices/productsSlice'
import Link from 'next/link'
import { useParams } from 'next/navigation'

interface TabPanelProps {
  children?: React.ReactNode
  index: number
  value: number
}

function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`product-tabpanel-${index}`}
      aria-labelledby={`product-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  )
}

export default function ProductDetailsPage() {
  const params = useParams()
  const dispatch = useAppDispatch()
  const allProducts = useAppSelector((state) => state.products.products)
  
  const [product, setProduct] = useState<Product | null>(null)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [tabValue, setTabValue] = useState(0)
  const [showAlert, setShowAlert] = useState(false)

  useEffect(() => {
    dispatch(setProducts(products))
  }, [dispatch])

  useEffect(() => {
    const foundProduct = allProducts.find(p => p.id === params.id)
    setProduct(foundProduct || null)
  }, [allProducts, params.id])

  const handleAddToCart = () => {
    if (product) {
      dispatch(addToCart({ product, quantity }))
      setShowAlert(true)
      setTimeout(() => setShowAlert(false), 3000)
    }
  }

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue)
  }

  if (!product) {
    return (
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Box sx={{ textAlign: 'center' }}>
          <Typography variant="h4" gutterBottom>
            Product not found
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            The product you're looking for doesn't exist.
          </Typography>
          <Button
            variant="contained"
            size="large"
            component={Link}
            href="/shop"
            sx={{ px: 4 }}
          >
            Continue Shopping
          </Button>
        </Box>
      </Container>
    )
  }

  return (
    <Box sx={{ backgroundColor: '#f8f8f8', minHeight: '100vh' }}>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        {/* Back Button */}
        <Button
          startIcon={<BackIcon />}
          component={Link}
          href="/shop"
          sx={{ mb: 3, color: '#2c2c2c' }}
        >
          Back to Shop
        </Button>

      {showAlert && (
        <Alert severity="success" sx={{ mb: 3 }}>
          Product added to cart successfully!
        </Alert>
      )}

        <Grid container spacing={6}>
          {/* Product Images */}
          <Grid item xs={12} md={6}>
            <Card sx={{ borderRadius: 3, overflow: 'hidden', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)' }}>
              <CardMedia
                component="img"
                height="500"
                image={product.images[selectedImage]}
                alt={product.name}
                sx={{ objectFit: 'cover' }}
              />
              <CardContent sx={{ p: 2 }}>
                <Grid container spacing={1}>
                  {product.images.map((image, index) => (
                    <Grid item xs={3} key={index}>
                      <CardMedia
                        component="img"
                        height="80"
                        image={image}
                        alt={`${product.name} view ${index + 1}`}
                        sx={{
                          objectFit: 'cover',
                          cursor: 'pointer',
                          borderRadius: 2,
                          border: selectedImage === index ? 3 : 1,
                          borderColor: selectedImage === index ? 'primary.main' : 'divider',
                          transition: 'all 0.2s ease',
                          '&:hover': {
                            borderColor: 'primary.main',
                            transform: 'scale(1.02)',
                          },
                        }}
                        onClick={() => setSelectedImage(index)}
                      />
                    </Grid>
                  ))}
                </Grid>
              </CardContent>
            </Card>
          </Grid>

        {/* Product Info */}
        <Grid item xs={12} md={6}>
          <Box sx={{ mb: 3 }}>
            {product.tags.map((tag) => (
              <Chip
                key={tag}
                label={tag}
                color={tag === 'SALE' ? 'error' : tag === 'NEW' ? 'success' : 'default'}
                size="small"
                sx={{ 
                  mr: 1, 
                  mb: 1,
                  fontWeight: 600,
                  borderRadius: 2,
                }}
              />
            ))}
          </Box>

          <Typography variant="h3" component="h1" gutterBottom sx={{ fontWeight: 'bold', color: '#2c2c2c', mb: 2 }}>
            {product.name}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <Rating value={product.rating} precision={0.1} readOnly size="large" />
            <Typography variant="body1" color="text.secondary" sx={{ ml: 2, fontSize: '1rem' }}>
              ({product.reviewCount} reviews)
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 4 }}>
            <Typography variant="h3" color="primary" sx={{ fontWeight: 'bold' }}>
              ${product.price}
            </Typography>
            {product.originalPrice && (
              <Typography
                variant="h5"
                color="text.secondary"
                sx={{ textDecoration: 'line-through' }}
              >
                ${product.originalPrice}
              </Typography>
            )}
          </Box>

          <Typography variant="body1" sx={{ mb: 4, fontSize: '1.1rem', lineHeight: 1.7, color: '#666666' }}>
            {product.description}
          </Typography>

          <Card sx={{ mb: 4, borderRadius: 3, backgroundColor: '#ffffff', boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', mb: 3, color: '#2c2c2c' }}>
                Product Specifications
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    Material
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 'bold', color: '#2c2c2c' }}>
                    {product.material}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    Color
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 'bold', color: '#2c2c2c' }}>
                    {product.color}
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    Dimensions
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 'bold', color: '#2c2c2c' }}>
                    {product.dimensions.length}" × {product.dimensions.width}" × {product.dimensions.height}"
                  </Typography>
                </Grid>
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    Weight
                  </Typography>
                  <Typography variant="body1" sx={{ fontWeight: 'bold', color: '#2c2c2c' }}>
                    {product.weight} lbs
                  </Typography>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

          <Card sx={{ mb: 4, borderRadius: 3, backgroundColor: '#ffffff', boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)' }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ fontWeight: 'bold', mb: 3, color: '#2c2c2c' }}>
                Add to Cart
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, mb: 3 }}>
                <TextField
                  type="number"
                  label="Quantity"
                  value={quantity}
                  onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                  inputProps={{ min: 1, max: 10 }}
                  sx={{ width: 120 }}
                  size="small"
                />
                <Button
                  variant="contained"
                  size="large"
                  startIcon={<CartIcon />}
                  onClick={handleAddToCart}
                  sx={{ 
                    flexGrow: 1,
                    py: 1.5,
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    borderRadius: 2,
                    textTransform: 'none',
                  }}
                >
                  Add to Cart
                </Button>
              </Box>

              <Box sx={{ display: 'flex', gap: 2 }}>
                <Button
                  variant="outlined"
                  startIcon={<WishlistIcon />}
                  sx={{ 
                    borderRadius: 2,
                    textTransform: 'none',
                    fontWeight: 500,
                  }}
                >
                  Add to Wishlist
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<ShareIcon />}
                  sx={{ 
                    borderRadius: 2,
                    textTransform: 'none',
                    fontWeight: 500,
                  }}
                >
                  Share
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Product Details Tabs */}
      <Box sx={{ mt: 6 }}>
        <Card sx={{ borderRadius: 3, backgroundColor: '#ffffff', boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)' }}>
          <Tabs 
            value={tabValue} 
            onChange={handleTabChange}
            sx={{
              borderBottom: 1,
              borderColor: 'divider',
              '& .MuiTab-root': {
                textTransform: 'none',
                fontWeight: 600,
                fontSize: '1rem',
              },
            }}
          >
            <Tab label="Description" />
            <Tab label="Specifications" />
            <Tab label="Reviews" />
            <Tab label="Shipping" />
          </Tabs>

        <TabPanel value={tabValue} index={0}>
          <Typography variant="body1" paragraph>
            {product.description}
          </Typography>
          <Typography variant="body1">
            This premium furniture piece combines style and functionality to enhance your living space. 
            Crafted with attention to detail and using high-quality materials, it's designed to last for years to come.
          </Typography>
        </TabPanel>

        <TabPanel value={tabValue} index={1}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <Typography variant="body2" color="text.secondary">Material</Typography>
              <Typography variant="body1" sx={{ fontWeight: 'bold', mb: 2 }}>{product.material}</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="body2" color="text.secondary">Color</Typography>
              <Typography variant="body1" sx={{ fontWeight: 'bold', mb: 2 }}>{product.color}</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="body2" color="text.secondary">Dimensions</Typography>
              <Typography variant="body1" sx={{ fontWeight: 'bold', mb: 2 }}>
                {product.dimensions.length}" × {product.dimensions.width}" × {product.dimensions.height}"
              </Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="body2" color="text.secondary">Weight</Typography>
              <Typography variant="body1" sx={{ fontWeight: 'bold', mb: 2 }}>{product.weight} lbs</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="body2" color="text.secondary">Brand</Typography>
              <Typography variant="body1" sx={{ fontWeight: 'bold', mb: 2 }}>{product.brand}</Typography>
            </Grid>
            <Grid item xs={12} sm={6}>
              <Typography variant="body2" color="text.secondary">In Stock</Typography>
              <Typography variant="body1" sx={{ fontWeight: 'bold', mb: 2 }}>
                {product.inStock ? 'Yes' : 'No'}
              </Typography>
            </Grid>
          </Grid>
        </TabPanel>

        <TabPanel value={tabValue} index={2}>
          <Typography variant="h6" gutterBottom>
            Customer Reviews
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <Rating value={product.rating} precision={0.1} readOnly />
            <Typography variant="body1" sx={{ ml: 1 }}>
              {product.rating} out of 5 ({product.reviewCount} reviews)
            </Typography>
          </Box>
          <Typography variant="body2" color="text.secondary">
            No reviews yet. Be the first to review this product!
          </Typography>
        </TabPanel>

        <TabPanel value={tabValue} index={3}>
          <Typography variant="h6" gutterBottom>
            Shipping Information
          </Typography>
          <Typography variant="body1" paragraph>
            • Free shipping on orders over $500
          </Typography>
          <Typography variant="body1" paragraph>
            • Standard delivery: 5-7 business days
          </Typography>
          <Typography variant="body1" paragraph>
            • Express delivery: 2-3 business days (additional charges apply)
          </Typography>
          <Typography variant="body1" paragraph>
            • White glove delivery available for large items
          </Typography>
        </TabPanel>
        </Card>
      </Box>
      </Container>
    </Box>
  )
}

