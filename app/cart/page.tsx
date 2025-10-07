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
  IconButton,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
} from '@mui/material'
import {
  Delete as DeleteIcon,
  Add as AddIcon,
  Remove as RemoveIcon,
  ShoppingCart as CartIcon,
} from '@mui/icons-material'
import { useAppSelector, useAppDispatch } from '../../lib/hooks'
import { removeFromCart, updateQuantity, clearCart } from '../../lib/slices/cartSlice'
import Link from 'next/link'

export default function CartPage() {
  const dispatch = useAppDispatch()
  const cartItems = useAppSelector((state) => state.cart.items)
  const cartTotal = useAppSelector((state) => state.cart.total)
  const itemCount = useAppSelector((state) => state.cart.itemCount)

  const handleRemoveItem = (productId: string) => {
    dispatch(removeFromCart(productId))
  }

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      dispatch(removeFromCart(productId))
    } else {
      dispatch(updateQuantity({ productId, quantity }))
    }
  }

  const handleClearCart = () => {
    dispatch(clearCart())
  }

  if (cartItems.length === 0) {
    return (
      <Box sx={{ backgroundColor: '#FAF7F2', minHeight: '100vh' }}>
        <Container maxWidth="lg" sx={{ py: 8 }}>
          <Box sx={{ 
            textAlign: 'center',
            backgroundColor: '#ffffff',
            borderRadius: 3,
            p: 6,
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}>
            <CartIcon sx={{ 
              fontSize: 100, 
              color: '#8B7355', 
              mb: 3,
              opacity: 0.8
            }} />
            <Typography variant="h3" gutterBottom sx={{ 
              fontWeight: 700, 
              color: '#2D2D2D',
              mb: 2
            }}>
              Your cart is empty
            </Typography>
            <Typography variant="h6" color="text.secondary" sx={{ 
              mb: 4,
              maxWidth: 500,
              mx: 'auto',
              lineHeight: 1.6
            }}>
              Looks like you haven't added any items to your cart yet. Start exploring our amazing furniture collection!
            </Typography>
            <Button
              variant="contained"
              size="large"
              component={Link}
              href="/shop"
              sx={{ 
                px: 6,
                py: 2,
                fontSize: '1.1rem',
                borderRadius: 2,
                backgroundColor: '#8B7355',
                '&:hover': {
                  backgroundColor: '#6B5A45',
                }
              }}
            >
              Start Shopping
            </Button>
          </Box>
        </Container>
      </Box>
    )
  }

  return (
    <Box sx={{ backgroundColor: '#FAF7F2', minHeight: '100vh' }}>
      <Container maxWidth="lg" sx={{ py: 6 }}>
        {/* Header */}
        <Box sx={{ mb: 6, textAlign: 'center' }}>
          <Typography variant="h2" component="h1" gutterBottom sx={{ 
            fontWeight: 700, 
            color: '#2c2c2c',
            fontSize: { xs: '2rem', md: '2.5rem' },
            mb: 2
          }}>
            Shopping Cart
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ 
            backgroundColor: '#ffffff',
            px: 3,
            py: 1,
            borderRadius: 2,
            display: 'inline-block',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            {itemCount} {itemCount === 1 ? 'item' : 'items'}
          </Typography>
        </Box>

      <Box sx={{ 
        display: 'flex', 
        flexDirection: { xs: 'column', md: 'row' }, 
        gap: 4,
        alignItems: 'flex-start'
      }}>
        {/* Cart Items */}
        <Box sx={{ flex: { xs: '1', md: '2' }, width: '100%' }}>
          <Card sx={{ 
            borderRadius: 3,
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            overflow: 'hidden'
          }}>
            <CardContent sx={{ p: 0 }}>
              <TableContainer>
                <Table>
                  <TableHead sx={{ backgroundColor: '#f8f9fa' }}>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 600, color: '#2c2c2c' }}>Product</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 600, color: '#2c2c2c' }}>Quantity</TableCell>
                      <TableCell align="right" sx={{ fontWeight: 600, color: '#2c2c2c' }}>Price</TableCell>
                      <TableCell align="right" sx={{ fontWeight: 600, color: '#2c2c2c' }}>Total</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 600, color: '#2c2c2c' }}>Action</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {cartItems.map((item) => (
                      <TableRow key={item.product.id}>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                            <Box sx={{ 
                              width: 100, 
                              height: 100, 
                              borderRadius: 2,
                              overflow: 'hidden',
                              boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                            }}>
                              <CardMedia
                                component="img"
                                sx={{ 
                                  width: '100%', 
                                  height: '100%', 
                                  objectFit: 'cover',
                                  transition: 'transform 0.3s ease',
                                  '&:hover': {
                                    transform: 'scale(1.05)'
                                  }
                                }}
                                image={item.product.image}
                                alt={item.product.name}
                              />
                            </Box>
                            <Box>
                              <Typography variant="h6" sx={{ 
                                fontWeight: 600,
                                color: '#2D2D2D',
                                mb: 1
                              }}>
                                {item.product.name}
                              </Typography>
                              <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                                {item.product.category} • {item.product.material}
                              </Typography>
                              <Typography variant="body2" color="text.secondary">
                                Color: {item.product.color}
                              </Typography>
                            </Box>
                          </Box>
                        </TableCell>
                        <TableCell align="center">
                          <Box sx={{ 
                            display: 'flex', 
                            alignItems: 'center', 
                            gap: 1,
                            backgroundColor: '#f8f9fa',
                            borderRadius: 2,
                            p: 1,
                            width: 'fit-content',
                            mx: 'auto'
                          }}>
                            <IconButton
                              size="small"
                              onClick={() => handleUpdateQuantity(item.product.id, item.quantity - 1)}
                              sx={{
                                backgroundColor: '#ffffff',
                                '&:hover': {
                                  backgroundColor: '#e9ecef',
                                }
                              }}
                            >
                              <RemoveIcon fontSize="small" />
                            </IconButton>
                            <Typography variant="body1" sx={{ 
                              minWidth: 40, 
                              textAlign: 'center',
                              fontWeight: 600,
                              color: '#2c2c2c'
                            }}>
                              {item.quantity}
                            </Typography>
                            <IconButton
                              size="small"
                              onClick={() => handleUpdateQuantity(item.product.id, item.quantity + 1)}
                              sx={{
                                backgroundColor: '#ffffff',
                                '&:hover': {
                                  backgroundColor: '#e9ecef',
                                }
                              }}
                            >
                              <AddIcon fontSize="small" />
                            </IconButton>
                          </Box>
                        </TableCell>
                        <TableCell align="right">
                          <Typography variant="h6" sx={{ 
                            fontWeight: 600,
                            color: '#2c2c2c'
                          }}>
                            ${item.product.price}
                          </Typography>
                        </TableCell>
                        <TableCell align="right">
                          <Typography variant="h6" sx={{ 
                            fontWeight: 700,
                            color: '#667eea'
                          }}>
                            ${(item.product.price * item.quantity).toFixed(2)}
                          </Typography>
                        </TableCell>
                        <TableCell align="center">
                          <IconButton
                            onClick={() => handleRemoveItem(item.product.id)}
                            sx={{
                              color: '#dc3545',
                              backgroundColor: '#fff5f5',
                              '&:hover': {
                                backgroundColor: '#fed7d7',
                                color: '#c53030'
                              }
                            }}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>

          <Box sx={{ 
            mt: 3, 
            display: 'flex', 
            gap: 2,
            flexWrap: 'wrap',
            justifyContent: { xs: 'center', md: 'flex-start' }
          }}>
            <Button
              variant="outlined"
              component={Link}
              href="/shop"
              sx={{
                px: 4,
                py: 1.5,
                borderRadius: 2,
                borderColor: '#667eea',
                color: '#8B7355',
                '&:hover': {
                  borderColor: '#5a6fd8',
                  backgroundColor: 'rgba(102, 126, 234, 0.04)',
                }
              }}
            >
              Continue Shopping
            </Button>
            <Button
              variant="outlined"
              onClick={handleClearCart}
              sx={{
                px: 4,
                py: 1.5,
                borderRadius: 2,
                borderColor: '#dc3545',
                color: '#dc3545',
                '&:hover': {
                  borderColor: '#c53030',
                  backgroundColor: 'rgba(220, 53, 69, 0.04)',
                }
              }}
            >
              Clear Cart
            </Button>
          </Box>
        </Box>

        {/* Order Summary */}
        <Box sx={{ 
          flex: { xs: '1', md: '1' }, 
          width: { xs: '100%', md: '400px' },
          minWidth: { md: '350px' }
        }}>
          <Box sx={{ 
            position: 'sticky',
            top: 20,
            height: 'fit-content'
          }}>
            <Card sx={{ 
              borderRadius: 3,
              boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
              border: '1px solid #e0e0e0'
            }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h5" gutterBottom sx={{ 
                fontWeight: 700,
                color: '#2D2D2D',
                mb: 3
              }}>
                Order Summary
              </Typography>
              
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                mb: 2,
                p: 2,
                backgroundColor: '#f8f9fa',
                borderRadius: 2
              }}>
                <Typography sx={{ fontWeight: 500 }}>Subtotal ({itemCount} items)</Typography>
                <Typography sx={{ fontWeight: 600 }}>${cartTotal.toFixed(2)}</Typography>
              </Box>
              
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                mb: 2,
                p: 2,
                backgroundColor: '#f8f9fa',
                borderRadius: 2
              }}>
                <Typography sx={{ fontWeight: 500 }}>Shipping</Typography>
                <Typography sx={{ fontWeight: 600, color: '#28a745' }}>FREE</Typography>
              </Box>
              
              {/* Tax Breakdown */}
              <Box sx={{ 
                mb: 2,
                p: 2,
                backgroundColor: '#f8f9fa',
                borderRadius: 2
              }}>
                <Typography sx={{ fontWeight: 500, mb: 1 }}>Tax Breakdown</Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                  <Typography variant="body2" color="text.secondary">Sales Tax (8%)</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>${(cartTotal * 0.08).toFixed(2)}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                  <Typography variant="body2" color="text.secondary">City Tax (1.5%)</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>${(cartTotal * 0.015).toFixed(2)}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                  <Typography variant="body2" color="text.secondary">State Tax (2%)</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 500 }}>${(cartTotal * 0.02).toFixed(2)}</Typography>
                </Box>
                <Divider sx={{ my: 1 }} />
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography sx={{ fontWeight: 600 }}>Total Tax</Typography>
                  <Typography sx={{ fontWeight: 600, color: '#dc3545' }}>${(cartTotal * 0.115).toFixed(2)}</Typography>
                </Box>
              </Box>
              
              <Divider sx={{ my: 3 }} />
              
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                mb: 4,
                p: 3,
                backgroundColor: '#8B7355',
                borderRadius: 2,
                color: 'white'
              }}>
                <Typography variant="h6" sx={{ fontWeight: 700, color: 'white' }}>
                  Total
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 700, color: 'white' }}>
                  ${(cartTotal * 1.115).toFixed(2)}
                </Typography>
              </Box>

              <Button
                variant="contained"
                size="large"
                fullWidth
                component={Link}
                href="/checkout"
                sx={{ 
                  mb: 3,
                  py: 2,
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  borderRadius: 2,
                  backgroundColor: '#8B7355',
                  '&:hover': {
                    backgroundColor: '#6B5A45',
                  }
                }}
              >
                Proceed to Checkout
              </Button>

              <Typography variant="body2" color="text.secondary" textAlign="center" sx={{
                backgroundColor: '#e8f5e8',
                p: 2,
                borderRadius: 2,
                color: '#28a745',
                fontWeight: 500,
                mb: 2
              }}>
                🚚 Free shipping on orders over $500
              </Typography>

              {/* Tax Information */}
              <Box sx={{
                backgroundColor: '#f8f9fa',
                p: 2,
                borderRadius: 2,
                border: '1px solid #e9ecef'
              }}>
                <Typography variant="body2" color="text.secondary" sx={{ 
                  fontSize: '0.75rem',
                  lineHeight: 1.4,
                  textAlign: 'center'
                }}>
                  <strong>Tax Information:</strong><br />
                  Sales tax calculated based on your location.<br />
                  Final tax amount may vary at checkout.
                </Typography>
              </Box>
            </CardContent>
          </Card>

          {/* Promo Code */}
          <Card sx={{ 
            mt: 3,
            borderRadius: 3,
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}>
            <CardContent sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ 
                fontWeight: 600,
                color: '#2D2D2D',
                mb: 2
              }}>
                Promo Code
              </Typography>
              <TextField
                fullWidth
                placeholder="Enter promo code"
                size="small"
                sx={{ 
                  mb: 2,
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
              <Button 
                variant="outlined" 
                fullWidth
                sx={{
                  py: 1.5,
                  borderRadius: 2,
                  borderColor: '#667eea',
                  color: '#8B7355',
                  '&:hover': {
                    borderColor: '#5a6fd8',
                    backgroundColor: 'rgba(102, 126, 234, 0.04)',
                  }
                }}
              >
                Apply Code
              </Button>
            </CardContent>
            </Card>
          </Box>
        </Box>
      </Box>
      </Container>
    </Box>
  )
}

