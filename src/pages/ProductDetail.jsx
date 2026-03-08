import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { ProductGallery } from '../components/product/ProductGallery';
import { ProductInfo } from '../components/product/ProductInfo';
import { ProductTabs } from '../components/product/ProductTabs';
import { ProductReviews } from '../components/product/ProductReviews';
import { ProductGrid } from '../components/product/ProductGrid';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';
import { Button } from '../components/ui/Button';
import { useContext } from 'react';
import { UIContext } from '../context/UIContext';

export const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const { showToast } = useContext(UIContext);
  const [quantity, setQuantity] = React.useState(1);

  if (!product) {
    return (
      <div className='min-h-screen flex items-center justify-center'>
        <div className='text-center'>
          <h1 className='text-3xl font-bold mb-4'>Product Not Found</h1>
          <Link to='/shop'>
            <Button variant='primary'>Back to Shop</Button>
          </Link>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    showToast('Added to cart!');
  };

  const handleWishlist = () => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
      showToast('Removed from wishlist');
    } else {
      addToWishlist(product);
      showToast('Added to wishlist!');
    }
  };

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <main className='min-h-screen py-8'>
      <div className='max-w-7xl mx-auto px-4'>
        <div className='grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12'>
          {/* Gallery */}
          <div>
            <ProductGallery images={product.images} />
          </div>

          {/* Info */}
          <div>
            <ProductInfo product={product} />

            {/* Action Buttons */}
            <div className='flex gap-4 mt-8'>
              <Button
                variant='primary'
                size='lg'
                onClick={handleAddToCart}
                className='flex-1'
              >
                Add to Cart
              </Button>
              <Button
                variant={isInWishlist(product.id) ? 'danger' : 'outline'}
                size='lg'
                onClick={handleWishlist}
              >
                ♥ Wishlist
              </Button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className='mb-12'>
          <ProductTabs product={product} />
        </div>

        {/* Reviews */}
        <div className='mb-12'>
          <ProductReviews productId={product.id} />
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className='text-3xl font-bold mb-8'>Related Products</h2>
            <ProductGrid products={relatedProducts} />
          </div>
        )}
      </div>
    </main>
  );
};
