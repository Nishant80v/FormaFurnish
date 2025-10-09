'use client'

import React, { useState } from 'react'
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Badge,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Menu,
  MenuItem,
  InputBase,
  alpha,
  styled,
  useTheme,
  useMediaQuery,
} from '@mui/material'
import {
  Search as SearchIcon,
  ShoppingCart as CartIcon,
  Favorite as WishlistIcon,
  Person as PersonIcon,
  Menu as MenuIcon,
  Close as CloseIcon,
} from '@mui/icons-material'
import { useAppSelector } from '../../lib/hooks'
import Link from 'next/link'

const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  '&:hover': {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginLeft: 0,
  width: '100%',
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(1),
    width: 'auto',
  },
}))

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}))

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    width: '100%',
    [theme.breakpoints.up('sm')]: {
      width: '20ch',
      '&:focus': {
        width: '30ch',
      },
    },
  },
}))

const categories = [
  'Sofa',
  'Beds',
  'Chairs',
  'Tables',
  'Wardrobes'
]

export default function Header() {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const [mobileOpen, setMobileOpen] = useState(false)
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)
  const [searchQuery, setSearchQuery] = useState('')
  
  const cartItems = useAppSelector((state) => state.cart.items)
  const cartItemCount = useAppSelector((state) => state.cart.itemCount)

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen)
  }

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
  }

  const drawer = (
    <Box sx={{ width: 250 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2 }}>
        <Typography variant="h6">FormaFurnish</Typography>
        <IconButton onClick={handleDrawerToggle}>
          <CloseIcon />
        </IconButton>
      </Box>
      <List>
        <ListItem component={Link} href="/" sx={{ cursor: 'pointer' }}>
          <ListItemText primary="Home" />
        </ListItem>
        <ListItem component={Link} href="/shop" sx={{ cursor: 'pointer' }}>
          <ListItemText primary="Shop" />
        </ListItem>
        <ListItem component={Link} href="/blog" sx={{ cursor: 'pointer' }}>
          <ListItemText primary="Blog" />
        </ListItem>
      </List>
    </Box>
  )

  return (
    <>
        <AppBar position="sticky" sx={{ 
          backgroundColor: '#FFFFFF', 
          color: '#212121', 
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
          backdropFilter: 'blur(10px)'
        }}>
        <Toolbar>
          {isMobile && (
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
          )}
          
          <Typography
            variant="h6"
            component={Link}
            href="/"
            sx={{
              flexGrow: isMobile ? 0 : 1,
              fontWeight: 'bold',
              textDecoration: 'none',
              color: 'inherit',
              mr: 4,
            }}
          >
            FormaFurnish
          </Typography>

          {!isMobile && (
            <>
              <Search sx={{ flexGrow: 1, maxWidth: 400, mx: 2 }}>
                <SearchIconWrapper>
                  <SearchIcon />
                </SearchIconWrapper>
                <StyledInputBase
                  placeholder="Search furniture..."
                  inputProps={{ 'aria-label': 'search' }}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </Search>

              <Box sx={{ display: 'flex', gap: 1 }}>
                {categories.slice(0, 4).map((category) => (
                  <Button
                    key={category}
                    component={Link}
                    href={`/categories/${category.toLowerCase().replace(' ', '-')}`}
                    sx={{ color: 'inherit', textTransform: 'none' }}
                  >
                    {category}
                  </Button>
                ))}
                <Button
                  component={Link}
                  href="/shop"
                  sx={{ color: 'inherit', textTransform: 'none' }}
                >
                  All Products
                </Button>
              </Box>
            </>
          )}

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, ml: 'auto' }}>
            <IconButton color="inherit">
              <WishlistIcon />
            </IconButton>
            
            <IconButton color="inherit" component={Link} href="/cart">
              <Badge badgeContent={cartItemCount} color="error">
                <CartIcon />
              </Badge>
            </IconButton>
            
            <IconButton color="inherit" onClick={handleMenuOpen}>
              <PersonIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer
        variant="temporary"
        anchor="left"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true,
        }}
      >
        {drawer}
      </Drawer>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleMenuClose}>Profile</MenuItem>
        <MenuItem onClick={handleMenuClose}>Orders</MenuItem>
        <MenuItem onClick={handleMenuClose}>Logout</MenuItem>
      </Menu>
    </>
  )
}

