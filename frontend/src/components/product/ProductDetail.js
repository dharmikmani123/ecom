import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  Container, 
  Grid, 
  Typography, 
  Button, 
  Box, 
  Paper, 
  Divider,
  TextField,
  CircularProgress,
  Alert
} from '@mui/material';
import { getProductById } from '../../services/productService';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await getProductById(id);
        setProduct(data);
        setError(null);
      } catch (err) {
        setError('Failed to fetch product details. Please try again later.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value);
    if (value > 0 && value <= (product?.quantity || 1)) {
      setQuantity(value);
    }
  };

  const handleAddToCart = () => {
    // This would be implemented with Redux or Context API
    console.log(`Added ${quantity} of ${product.name} to cart`);
    // Add to cart logic here
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4, textAlign: 'center' }}>
        <CircularProgress />
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Alert severity="error">{error}</Alert>
        <Button variant="outlined" onClick={handleGoBack} sx={{ mt: 2 }}>
          Go Back
        </Button>
      </Container>
    );
  }

  if (!product) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Alert severity="warning">Product not found</Alert>
        <Button variant="outlined" onClick={handleGoBack} sx={{ mt: 2 }}>
          Go Back
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Button variant="outlined" onClick={handleGoBack} sx={{ mb: 3 }}>
        Back to Products
      </Button>
      
      <Paper elevation={2} sx={{ p: 3 }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <img 
              src={product.imageUrl || 'https://via.placeholder.com/500'} 
              alt={product.name}
              style={{ width: '100%', maxHeight: '500px', objectFit: 'contain' }}
            />
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Typography variant="h4" component="h1" gutterBottom>
              {product.name}
            </Typography>
            
            <Typography variant="h5" color="primary" gutterBottom>
              ${product.price?.toFixed(2)}
            </Typography>
            
            <Typography variant="body1" color={product.available ? 'success.main' : 'error.main'} gutterBottom>
              {product.available ? 'In Stock' : 'Out of Stock'}
            </Typography>
            
            <Divider sx={{ my: 2 }} />
            
            <Typography variant="body1" paragraph>
              <strong>Brand:</strong> {product.brand}
            </Typography>
            
            <Typography variant="body1" paragraph>
              <strong>Category:</strong> {product.category}
            </Typography>
            
            <Typography variant="body1" paragraph>
              <strong>Description:</strong> {product.description}
            </Typography>
            
            <Box sx={{ mt: 3, display: 'flex', alignItems: 'center' }}>
              <TextField
                label="Quantity"
                type="number"
                InputProps={{ inputProps: { min: 1, max: product.quantity } }}
                value={quantity}
                onChange={handleQuantityChange}
                sx={{ width: '100px', mr: 2 }}
                disabled={!product.available}
              />
              
              <Button 
                variant="contained" 
                color="primary"
                size="large"
                onClick={handleAddToCart}
                disabled={!product.available}
              >
                Add to Cart
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
};

export default ProductDetail;