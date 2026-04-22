const ProductCard = ({ product }) => {
  return (
    <div className="card">
      
      {/* Image Section */}
      <div  className="image-container">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="product-image"
        />
      </div>
      
      {/* Details Section */}
      <div className="product-details">
        <h3>{product.title}</h3>
        <p>₹{product.price}</p>
      </div>

    </div>
  );
};

export default ProductCard;