import React from 'react';
import { AppBar, Toolbar, Typography, Button, IconButton, Badge, Box } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

const Header = () => {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography
          variant="h6"
          component={RouterLink}
          to="/"
          sx={{ 
            flexGrow: 1, 
            textDecoration: 'none', 
            color: 'inherit' 
          }}
        >
          E-Commerce Store
        </Typography>
        
        <Box sx={{ display: 'flex' }}>
          <Button color="inherit" component={RouterLink} to="/">
            Products
          </Button>
          
          <IconButton 
            color="inherit" 
            component={RouterLink} 
            to="/cart"
            sx={{ ml: 1 }}
          >
            <Badge badgeContent={0} color="secondary">
              <ShoppingCartIcon />
            </Badge>
          </IconButton>
          
          <Button color="inherit" component={RouterLink} to="/login" sx={{ ml: 1 }}>
            Login
          </Button>
          
          <Button color="inherit" component={RouterLink} to="/register" sx={{ ml: 1 }}>
            Register
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;