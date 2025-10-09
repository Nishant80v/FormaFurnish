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
      <Box sx={{ backgroundColor: '#FAF9F7', minHeight: '100vh' }}>
        <Container maxWidth="lg" sx={{ py: 8 }}>
          <Box sx={{ 
            textAlign: 'center',
            backgroundColor: '#FFFFFF',
            borderRadius: '16px',
            p: 8,
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
            border: '1px solid #E5E5E5'
          }}>
            <CartIcon sx={{ 
              fontSize: 120, 
              color: '#C49A6C', 
              mb: 4,
              opacity: 0.8
            }} />
            <Typography variant="h3" gutterBottom sx={{ 
              fontWeight: 700, 
              color: '#212121',
              mb: 3,
              fontSize: { xs: '2rem', md: '3rem' }
            }}>
              Your cart is empty
            </Typography>
            <Typography variant="h6" sx={{ 
              mb: 6,
              maxWidth: 600,
              mx: 'auto',
              lineHeight: 1.6,
              color: '#555555',
              fontSize: '1.1rem'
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
                py: 2.5,
                fontSize: '1.1rem',
                fontWeight: 600,
                borderRadius: '8px',
                backgroundColor: '#C49A6C',
                textTransform: 'none',
                '&:hover': {
                  backgroundColor: '#B08A5A',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 6px 20px rgba(196, 154, 108, 0.4)'
                },
                transition: 'all 0.3s ease'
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
    <Box sx={{ backgroundColor: '#FAF9F7', minHeight: '100vh' }}>
      <Container maxWidth="lg" sx={{ py: 6 }}>
        {/* Header */}
        <Box sx={{ 
          mb: 6,
          backgroundColor: '#FFFFFF',
          borderRadius: '16px',
          p: 4,
          boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
          border: '1px solid #E5E5E5',
          textAlign: 'center'
        }}>
          <Typography variant="h2" component="h1" gutterBottom sx={{ 
            fontWeight: 700, 
            color: '#212121',
            fontSize: { xs: '2rem', md: '2.5rem' },
            mb: 2
          }}>
            Shopping Cart
          </Typography>
          <Typography variant="h6" sx={{ 
            backgroundColor: '#C49A6C',
            color: '#FFFFFF',
            px: 3,
            py: 1.5,
            borderRadius: '8px',
            display: 'inline-block',
            fontWeight: 600,
            fontSize: '1rem'
          }}>
            {itemCount} {itemCount === 1 ? 'item' : 'items'} in your cart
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
            borderRadius: '16px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
            border: '1px solid #E5E5E5',
            overflow: 'hidden'
          }}>
            <CardContent sx={{ p: 0 }}>
              <TableContainer>
                <Table>
                  <TableHead sx={{ backgroundColor: '#FAF9F7' }}>
                    <TableRow>
                      <TableCell sx={{ fontWeight: 600, color: '#212121', fontSize: '1rem' }}>Product</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 600, color: '#212121', fontSize: '1rem' }}>Quantity</TableCell>
                      <TableCell align="right" sx={{ fontWeight: 600, color: '#212121', fontSize: '1rem' }}>Price</TableCell>
                      <TableCell align="right" sx={{ fontWeight: 600, color: '#212121', fontSize: '1rem' }}>Total</TableCell>
                      <TableCell align="center" sx={{ fontWeight: 600, color: '#212121', fontSize: '1rem' }}>Action</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {cartItems.map((item) => (
                      <TableRow key={item.product.id} sx={{ '&:hover': { backgroundColor: '#FAF9F7' } }}>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                            <Box sx={{ 
                              width: 120, 
                              height: 120, 
                              borderRadius: '12px',
                              overflow: 'hidden',
                              boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                              border: '1px solid #E5E5E5'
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
                                color: '#212121',
                                mb: 1,
                                fontSize: '1.1rem'
                              }}>
                                {item.product.name}
                              </Typography>
                              <Typography variant="body2" sx={{ 
                                color: '#555555',
                                mb: 0.5,
                                fontSize: '0.9rem'
                              }}>
                                {item.product.category} • {item.product.material}
                              </Typography>
                              <Typography variant="body2" sx={{ 
                                color: '#555555',
                                fontSize: '0.9rem'
                              }}>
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
                            backgroundColor: '#FAF9F7',
                            borderRadius: '8px',
                            p: 1.5,
                            width: 'fit-content',
                            mx: 'auto',
                            border: '1px solid #E5E5E5'
                          }}>
                            <IconButton
                              size="small"
                              onClick={() => handleUpdateQuantity(item.product.id, item.quantity - 1)}
                              sx={{
                                backgroundColor: '#FFFFFF',
                                color: '#C49A6C',
                                '&:hover': {
                                  backgroundColor: '#C49A6C',
                                  color: '#FFFFFF',
                                },
                                borderRadius: '6px'
                              }}
                            >
                              <RemoveIcon fontSize="small" />
                            </IconButton>
                            <Typography variant="body1" sx={{ 
                              minWidth: 40, 
                              textAlign: 'center',
                              fontWeight: 600,
                              color: '#212121',
                              fontSize: '1rem'
                            }}>
                              {item.quantity}
                            </Typography>
                            <IconButton
                              size="small"
                              onClick={() => handleUpdateQuantity(item.product.id, item.quantity + 1)}
                              sx={{
                                backgroundColor: '#FFFFFF',
                                color: '#C49A6C',
                                '&:hover': {
                                  backgroundColor: '#C49A6C',
                                  color: '#FFFFFF',
                                },
                                borderRadius: '6px'
                              }}
                            >
                              <AddIcon fontSize="small" />
                            </IconButton>
                          </Box>
                        </TableCell>
                        <TableCell align="right">
                          <Typography variant="h6" sx={{ 
                            fontWeight: 600,
                            color: '#212121',
                            fontSize: '1.1rem'
                          }}>
                            ${item.product.price.toFixed(2)}
                          </Typography>
                        </TableCell>
                        <TableCell align="right">
                          <Typography variant="h6" sx={{ 
                            fontWeight: 600,
                            color: '#C49A6C',
                            fontSize: '1.2rem'
                          }}>
                            ${(item.product.price * item.quantity).toFixed(2)}
                          </Typography>
                        </TableCell>
                        <TableCell align="center">
                          <IconButton
                            onClick={() => handleRemoveItem(item.product.id)}
                            sx={{
                              color: '#D32F2F',
                              backgroundColor: '#FFEBEE',
                              '&:hover': {
                                backgroundColor: '#D32F2F',
                                color: '#FFFFFF',
                              },
                              borderRadius: '8px',
                              p: 1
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
                borderRadius: '8px',
                borderColor: '#C49A6C',
                color: '#C49A6C',
                fontWeight: 600,
                '&:hover': {
                  borderColor: '#B08A5A',
                  backgroundColor: 'rgba(196, 154, 108, 0.04)',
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
                borderRadius: '8px',
                borderColor: '#D32F2F',
                color: '#D32F2F',
                fontWeight: 600,
                '&:hover': {
                  borderColor: '#C0392B',
                  backgroundColor: 'rgba(211, 47, 47, 0.04)',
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
              borderRadius: '16px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
              border: '1px solid #E5E5E5'
            }}>
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h5" gutterBottom sx={{ 
                fontWeight: 700,
                color: '#212121',
                mb: 4,
                fontSize: '1.5rem'
              }}>
                Order Summary
              </Typography>
              
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                mb: 2,
                p: 3,
                backgroundColor: '#FAF9F7',
                borderRadius: '8px',
                border: '1px solid #E5E5E5'
              }}>
                <Typography sx={{ fontWeight: 600, color: '#212121' }}>Subtotal ({itemCount} items)</Typography>
                <Typography sx={{ fontWeight: 600, color: '#212121' }}>${cartTotal.toFixed(2)}</Typography>
              </Box>
              
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                mb: 2,
                p: 3,
                backgroundColor: '#FAF9F7',
                borderRadius: '8px',
                border: '1px solid #E5E5E5'
              }}>
                <Typography sx={{ fontWeight: 600, color: '#212121' }}>Shipping</Typography>
                <Typography sx={{ fontWeight: 600, color: '#27AE60' }}>FREE</Typography>
              </Box>
              
              {/* Tax Breakdown */}
              <Box sx={{ 
                mb: 3,
                p: 3,
                backgroundColor: '#FAF9F7',
                borderRadius: '8px',
                border: '1px solid #E5E5E5'
              }}>
                <Typography sx={{ fontWeight: 600, mb: 2, color: '#212121' }}>Tax Breakdown</Typography>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2" sx={{ color: '#555555' }}>Sales Tax (8%)</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: '#212121' }}>${(cartTotal * 0.08).toFixed(2)}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2" sx={{ color: '#555555' }}>City Tax (1.5%)</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: '#212121' }}>${(cartTotal * 0.015).toFixed(2)}</Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="body2" sx={{ color: '#555555' }}>State Tax (2%)</Typography>
                  <Typography variant="body2" sx={{ fontWeight: 600, color: '#212121' }}>${(cartTotal * 0.02).toFixed(2)}</Typography>
                </Box>
                <Divider sx={{ my: 2 }} />
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography sx={{ fontWeight: 600, color: '#212121' }}>Total Tax</Typography>
                  <Typography sx={{ fontWeight: 600, color: '#D32F2F' }}>${(cartTotal * 0.115).toFixed(2)}</Typography>
                </Box>
              </Box>
              
              <Divider sx={{ my: 3 }} />
              
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                mb: 4,
                p: 4,
                backgroundColor: '#C49A6C',
                borderRadius: '12px',
                color: 'white'
              }}>
                <Typography variant="h6" sx={{ fontWeight: 700, color: 'white', fontSize: '1.2rem' }}>
                  Total
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 700, color: 'white', fontSize: '1.5rem' }}>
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
                  py: 2.5,
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  borderRadius: '8px',
                  backgroundColor: '#4E342E',
                  textTransform: 'none',
                  '&:hover': {
                    backgroundColor: '#3E2723',
                    transform: 'translateY(-2px)',
                    boxShadow: '0 6px 20px rgba(78, 52, 46, 0.4)'
                  },
                  transition: 'all 0.3s ease'
                }}
              >
                Proceed to Checkout
              </Button>

              <Typography variant="body2" textAlign="center" sx={{
                backgroundColor: '#E8F5E8',
                p: 3,
                borderRadius: '8px',
                color: '#27AE60',
                fontWeight: 600,
                mb: 2,
                border: '1px solid #C8E6C9'
              }}>
                🚚 Free shipping on orders over $500
              </Typography>

              {/* Tax Information */}
              <Box sx={{
                backgroundColor: '#FAF9F7',
                p: 3,
                borderRadius: '8px',
                border: '1px solid #E5E5E5'
              }}>
                <Typography variant="body2" sx={{ 
                  fontSize: '0.8rem',
                  lineHeight: 1.5,
                  textAlign: 'center',
                  color: '#555555'
                }}>
                  <strong style={{ color: '#212121' }}>Tax Information:</strong><br />
                  Sales tax calculated based on your location.<br />
                  Final tax amount may vary at checkout.
                </Typography>
              </Box>
            </CardContent>
          </Card>

          {/* Promo Code */}
          <Card sx={{ 
            mt: 3,
            borderRadius: '16px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
            border: '1px solid #E5E5E5'
          }}>
         
            </Card>
          </Box>
        </Box>
      </Box>
      
      </Container>
    </Box>
  )
}

