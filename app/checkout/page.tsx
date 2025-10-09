'use client'

import React, { useState } from 'react'
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormLabel,
  Divider,
  Stepper,
  Step,
  StepLabel,
  Alert,
} from '@mui/material'
import {
  CreditCard as CreditCardIcon,
  LocalShipping as ShippingIcon,
  Payment as PaymentIcon,
} from '@mui/icons-material'
import { useAppSelector, useAppDispatch } from '../../lib/hooks'
import { clearCart } from '../../lib/slices/cartSlice'
import Link from 'next/link'

const steps = ['Shipping', 'Payment', 'Review']

export default function CheckoutPage() {
  const dispatch = useAppDispatch()
  const cartItems = useAppSelector((state) => state.cart.items)
  const cartTotal = useAppSelector((state) => state.cart.total)
  const itemCount = useAppSelector((state) => state.cart.itemCount)

  const [activeStep, setActiveStep] = useState(0)
  const [shippingInfo, setShippingInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'US',
  })
  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    nameOnCard: '',
  })
  const [paymentMethod, setPaymentMethod] = useState('credit')
  const [orderComplete, setOrderComplete] = useState(false)

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1)
  }

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1)
  }

  const handleComplete = () => {
    // Simulate order processing
    dispatch(clearCart())
    setOrderComplete(true)
  }

  const handleShippingChange = (field: string, value: string) => {
    setShippingInfo(prev => ({ ...prev, [field]: value }))
  }

  const handlePaymentChange = (field: string, value: string) => {
    setPaymentInfo(prev => ({ ...prev, [field]: value }))
  }

  if (cartItems.length === 0 && !orderComplete) {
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
            <Typography variant="h4" gutterBottom sx={{ 
              fontWeight: 700, 
              color: '#212121',
              mb: 3,
              fontSize: { xs: '2rem', md: '2.5rem' }
            }}>
              Your cart is empty
            </Typography>
            <Typography variant="body1" sx={{ 
              color: '#555555',
              mb: 6,
              fontSize: '1.1rem',
              maxWidth: 500,
              mx: 'auto'
            }}>
              Please add some items to your cart before proceeding to checkout.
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
              Continue Shopping
            </Button>
          </Box>
        </Container>
      </Box>
    )
  }

  if (orderComplete) {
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
            <Typography variant="h3" gutterBottom sx={{ 
              color: '#27AE60',
              fontWeight: 700,
              mb: 4,
              fontSize: { xs: '2rem', md: '3rem' }
            }}>
              Order Placed Successfully! 🎉
            </Typography>
            <Typography variant="h6" sx={{ 
              mb: 6,
              color: '#555555',
              fontSize: '1.2rem',
              maxWidth: 600,
              mx: 'auto'
            }}>
              Thank you for your purchase. You will receive a confirmation email shortly.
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
              Continue Shopping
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
          <Typography variant="h3" component="h1" gutterBottom sx={{ 
            fontWeight: 700, 
            color: '#212121',
            mb: 2,
            fontSize: { xs: '2rem', md: '2.5rem' }
          }}>
            Checkout
          </Typography>
          <Typography variant="h6" sx={{ 
            color: '#555555',
            fontSize: '1.1rem'
          }}>
            Complete your order in a few simple steps
          </Typography>
        </Box>

      <Grid container spacing={4}>
        {/* Checkout Steps */}
        <Grid item xs={12}>
          <Box sx={{ 
            backgroundColor: '#FFFFFF',
            borderRadius: '16px',
            p: 4,
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
            border: '1px solid #E5E5E5',
            mb: 4
          }}>
            <Stepper activeStep={activeStep} sx={{ 
              '& .MuiStepLabel-root': {
                '& .MuiStepLabel-label': {
                  color: '#555555',
                  fontWeight: 600,
                  fontSize: '1rem'
                },
                '& .MuiStepLabel-label.Mui-active': {
                  color: '#C49A6C',
                  fontWeight: 700
                },
                '& .MuiStepLabel-label.Mui-completed': {
                  color: '#27AE60',
                  fontWeight: 600
                }
              },
              '& .MuiStepIcon-root': {
                color: '#E5E5E5',
                '&.Mui-active': {
                  color: '#C49A6C'
                },
                '&.Mui-completed': {
                  color: '#27AE60'
                }
              }
            }}>
              {steps.map((label) => (
                <Step key={label}>
                  <StepLabel>{label}</StepLabel>
                </Step>
              ))}
            </Stepper>
          </Box>
        </Grid>

        {/* Main Content */}
        <Grid item xs={12} md={8}>
          {activeStep === 0 && (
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
                  Shipping Information
                </Typography>
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="First Name"
                      value={shippingInfo.firstName}
                      onChange={(e) => handleShippingChange('firstName', e.target.value)}
                      required
                      sx={{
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
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Last Name"
                      value={shippingInfo.lastName}
                      onChange={(e) => handleShippingChange('lastName', e.target.value)}
                      required
                      sx={{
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
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Email"
                      type="email"
                      value={shippingInfo.email}
                      onChange={(e) => handleShippingChange('email', e.target.value)}
                      required
                      sx={{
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
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Phone"
                      value={shippingInfo.phone}
                      onChange={(e) => handleShippingChange('phone', e.target.value)}
                      required
                      sx={{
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
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Address"
                      value={shippingInfo.address}
                      onChange={(e) => handleShippingChange('address', e.target.value)}
                      required
                      sx={{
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
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <TextField
                      fullWidth
                      label="City"
                      value={shippingInfo.city}
                      onChange={(e) => handleShippingChange('city', e.target.value)}
                      required
                      sx={{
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
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <FormControl fullWidth>
                      <InputLabel>State</InputLabel>
                      <Select
                        value={shippingInfo.state}
                        onChange={(e) => handleShippingChange('state', e.target.value)}
                        label="State"
                        sx={{
                          borderRadius: '8px',
                          '&:hover .MuiOutlinedInput-notchedOutline': {
                            borderColor: '#C49A6C',
                          },
                          '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                            borderColor: '#C49A6C',
                          },
                        }}
                      >
                        <MenuItem value="CA">California</MenuItem>
                        <MenuItem value="NY">New York</MenuItem>
                        <MenuItem value="TX">Texas</MenuItem>
                        <MenuItem value="FL">Florida</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <TextField
                      fullWidth
                      label="ZIP Code"
                      value={shippingInfo.zipCode}
                      onChange={(e) => handleShippingChange('zipCode', e.target.value)}
                      required
                      sx={{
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
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          )}

          {activeStep === 1 && (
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
                  Payment Information
                </Typography>
                
                <FormControl component="fieldset" sx={{ mb: 4 }}>
                  <FormLabel component="legend" sx={{ 
                    color: '#212121',
                    fontWeight: 600,
                    fontSize: '1.1rem',
                    mb: 2
                  }}>
                    Payment Method
                  </FormLabel>
                  <RadioGroup
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    sx={{ gap: 1 }}
                  >
                    <FormControlLabel 
                      value="credit" 
                      control={<Radio sx={{ color: '#C49A6C', '&.Mui-checked': { color: '#C49A6C' } }} />} 
                      label="Credit Card" 
                      sx={{ 
                        '& .MuiFormControlLabel-label': { 
                          color: '#212121',
                          fontWeight: 500
                        }
                      }}
                    />
                    <FormControlLabel 
                      value="paypal" 
                      control={<Radio sx={{ color: '#C49A6C', '&.Mui-checked': { color: '#C49A6C' } }} />} 
                      label="PayPal" 
                      sx={{ 
                        '& .MuiFormControlLabel-label': { 
                          color: '#212121',
                          fontWeight: 500
                        }
                      }}
                    />
                    <FormControlLabel 
                      value="apple" 
                      control={<Radio sx={{ color: '#C49A6C', '&.Mui-checked': { color: '#C49A6C' } }} />} 
                      label="Apple Pay" 
                      sx={{ 
                        '& .MuiFormControlLabel-label': { 
                          color: '#212121',
                          fontWeight: 500
                        }
                      }}
                    />
                  </RadioGroup>
                </FormControl>

                {paymentMethod === 'credit' && (
                  <Grid container spacing={3}>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Card Number"
                        value={paymentInfo.cardNumber}
                        onChange={(e) => handlePaymentChange('cardNumber', e.target.value)}
                        placeholder="1234 5678 9012 3456"
                        required
                        sx={{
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
                    </Grid>
                    <Grid item xs={6}>
                      <TextField
                        fullWidth
                        label="Expiry Date"
                        value={paymentInfo.expiryDate}
                        onChange={(e) => handlePaymentChange('expiryDate', e.target.value)}
                        placeholder="MM/YY"
                        required
                        sx={{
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
                    </Grid>
                    <Grid item xs={6}>
                      <TextField
                        fullWidth
                        label="CVV"
                        value={paymentInfo.cvv}
                        onChange={(e) => handlePaymentChange('cvv', e.target.value)}
                        placeholder="123"
                        required
                        sx={{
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
                    </Grid>
                    <Grid item xs={12}>
                      <TextField
                        fullWidth
                        label="Name on Card"
                        value={paymentInfo.nameOnCard}
                        onChange={(e) => handlePaymentChange('nameOnCard', e.target.value)}
                        required
                        sx={{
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
                    </Grid>
                  </Grid>
                )}
              </CardContent>
            </Card>
          )}

          {activeStep === 2 && (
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
                  Review Your Order
                </Typography>
                
                <Box sx={{ 
                  mb: 4,
                  p: 3,
                  backgroundColor: '#FAF9F7',
                  borderRadius: '8px',
                  border: '1px solid #E5E5E5'
                }}>
                  <Typography variant="h6" gutterBottom sx={{ 
                    color: '#212121',
                    fontWeight: 600,
                    mb: 2
                  }}>
                    Shipping Address
                  </Typography>
                  <Typography variant="body1" sx={{ color: '#555555', mb: 1 }}>
                    {shippingInfo.firstName} {shippingInfo.lastName}
                  </Typography>
                  <Typography variant="body1" sx={{ color: '#555555', mb: 1 }}>
                    {shippingInfo.address}
                  </Typography>
                  <Typography variant="body1" sx={{ color: '#555555' }}>
                    {shippingInfo.city}, {shippingInfo.state} {shippingInfo.zipCode}
                  </Typography>
                </Box>

                <Divider sx={{ my: 3 }} />

                <Box sx={{ 
                  mb: 4,
                  p: 3,
                  backgroundColor: '#FAF9F7',
                  borderRadius: '8px',
                  border: '1px solid #E5E5E5'
                }}>
                  <Typography variant="h6" gutterBottom sx={{ 
                    color: '#212121',
                    fontWeight: 600,
                    mb: 2
                  }}>
                    Payment Method
                  </Typography>
                  <Typography variant="body1" sx={{ color: '#555555' }}>
                    {paymentMethod === 'credit' ? 'Credit Card ending in ****' : paymentMethod.toUpperCase()}
                  </Typography>
                </Box>

                <Alert severity="info" sx={{ 
                  mb: 3,
                  borderRadius: '8px',
                  backgroundColor: '#E3F2FD',
                  color: '#1976D2',
                  '& .MuiAlert-icon': {
                    color: '#1976D2'
                  }
                }}>
                  Your payment information is secure and encrypted.
                </Alert>
              </CardContent>
            </Card>
          )}

          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            mt: 4,
            backgroundColor: '#FFFFFF',
            borderRadius: '16px',
            p: 3,
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
            border: '1px solid #E5E5E5'
          }}>
            <Button
              disabled={activeStep === 0}
              onClick={handleBack}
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
                },
                '&:disabled': {
                  color: '#999999',
                  borderColor: '#E5E5E5'
                }
              }}
              variant="outlined"
            >
              Back
            </Button>
            <Button
              variant="contained"
              onClick={activeStep === steps.length - 1 ? handleComplete : handleNext}
              sx={{
                px: 6,
                py: 1.5,
                borderRadius: '8px',
                backgroundColor: activeStep === steps.length - 1 ? '#4E342E' : '#C49A6C',
                fontWeight: 600,
                textTransform: 'none',
                '&:hover': {
                  backgroundColor: activeStep === steps.length - 1 ? '#3E2723' : '#B08A5A',
                  transform: 'translateY(-2px)',
                  boxShadow: activeStep === steps.length - 1 
                    ? '0 6px 20px rgba(78, 52, 46, 0.4)' 
                    : '0 6px 20px rgba(196, 154, 108, 0.4)'
                },
                transition: 'all 0.3s ease'
              }}
            >
              {activeStep === steps.length - 1 ? 'Place Order' : 'Next'}
            </Button>
          </Box>
        </Grid>

        {/* Order Summary */}
        <Grid item xs={12} md={4}>
          <Card sx={{ 
            borderRadius: '16px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
            border: '1px solid #E5E5E5',
            position: 'sticky',
            top: 20
          }}>
            <CardContent sx={{ p: 4 }}>
              <Typography variant="h6" gutterBottom sx={{ 
                fontWeight: 700,
                color: '#212121',
                mb: 4,
                fontSize: '1.3rem'
              }}>
                Order Summary
              </Typography>
              
              {cartItems.map((item) => (
                <Box key={item.product.id} sx={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  mb: 2,
                  p: 2,
                  backgroundColor: '#FAF9F7',
                  borderRadius: '8px',
                  border: '1px solid #E5E5E5'
                }}>
                  <Typography variant="body2" sx={{ 
                    color: '#555555',
                    fontWeight: 500,
                    flex: 1
                  }}>
                    {item.product.name} x {item.quantity}
                  </Typography>
                  <Typography variant="body2" sx={{ 
                    color: '#212121',
                    fontWeight: 600
                  }}>
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </Typography>
                </Box>
              ))}
              
              <Divider sx={{ my: 3 }} />
              
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                mb: 2,
                p: 2,
                backgroundColor: '#FAF9F7',
                borderRadius: '8px'
              }}>
                <Typography sx={{ color: '#555555', fontWeight: 500 }}>Subtotal</Typography>
                <Typography sx={{ color: '#212121', fontWeight: 600 }}>${cartTotal.toFixed(2)}</Typography>
              </Box>
              
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                mb: 2,
                p: 2,
                backgroundColor: '#FAF9F7',
                borderRadius: '8px'
              }}>
                <Typography sx={{ color: '#555555', fontWeight: 500 }}>Shipping</Typography>
                <Typography sx={{ color: '#27AE60', fontWeight: 600 }}>FREE</Typography>
              </Box>
              
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                mb: 2,
                p: 2,
                backgroundColor: '#FAF9F7',
                borderRadius: '8px'
              }}>
                <Typography sx={{ color: '#555555', fontWeight: 500 }}>Tax</Typography>
                <Typography sx={{ color: '#212121', fontWeight: 600 }}>${(cartTotal * 0.08).toFixed(2)}</Typography>
              </Box>
              
              <Divider sx={{ my: 3 }} />
              
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'space-between',
                p: 3,
                backgroundColor: '#C49A6C',
                borderRadius: '12px',
                color: 'white'
              }}>
                <Typography variant="h6" sx={{ 
                  fontWeight: 700,
                  color: 'white',
                  fontSize: '1.2rem'
                }}>
                  Total
                </Typography>
                <Typography variant="h6" sx={{ 
                  fontWeight: 700,
                  color: 'white',
                  fontSize: '1.3rem'
                }}>
                  ${(cartTotal * 1.08).toFixed(2)}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      </Container>
    </Box>
  )
}

