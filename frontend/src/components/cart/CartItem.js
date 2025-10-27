import React from 'react';
import { 
  Box, 
  Typography, 
  IconButton, 
  TextField,
  Grid,
  Divider
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value);
    if (value > 0 && value <= item.maxQuantity) {
      onUpdateQuantity(item.id, value);
    }
  };

  return (
    <Box sx={{ mb: 2 }}>
      <Grid container spacing={2} alignItems="center">
        <Grid item xs={3} sm={2}>
          <img 
            src={item.imageUrl || 'https://via.placeholder.com/100'} 
            alt={item.name}
            style={{ width: '100%', maxHeight: '80px', objectFit: 'contain' }}
          />
        </Grid>
        
        <Grid item xs={9} sm={4}>
          <Typography variant="subtitle1">
            {item.name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            ${item.price.toFixed(2)}
          </Typography>
        </Grid>
        
        <Grid item xs={6} sm={3}>
          <TextField
            label="Quantity"
            type="number"
            InputProps={{ inputProps: { min: 1, max: item.maxQuantity } }}
            value={item.quantity}
            onChange={handleQuantityChange}
            size="small"
            sx={{ width: '80px' }}
          />
        </Grid>
        
        <Grid item xs={4} sm={2}>
          <Typography variant="subtitle1" align="right">
            ${(item.price * item.quantity).toFixed(2)}
          </Typography>
        </Grid>
        
        <Grid item xs={2} sm={1}>
          <IconButton color="error" onClick={() => onRemove(item.id)}>
            <DeleteIcon />
          </IconButton>
        </Grid>
      </Grid>
      <Divider sx={{ mt: 2 }} />
    </Box>
  );
};

export default CartItem;