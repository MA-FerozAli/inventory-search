const CATEGORY_COLORS={
    'electronics':'#4a90e2',
    'furniture':'#7ed321',
    'clothing':'#fa5623',
};

function ProductCard({ product }){
    return(
        <div style={{
            background:'white', border:'1px solid #eee'
            , borderRadius:'8px',padding:'1rem',borderTop:`4px solid  ${CATEGORY_COLORS[product.category]}`
        }}>
         <h3 style={{ margin :'0 0 0.5rem'}}>{product.name}</h3>
         <p style={{ color: '#888',fontSize:'0.85rem'}}>{product.category_label}</p>
         <p style={{ fontSize: '1.2rem',fontWeight:'bold', color:'#333' }}>${product.price}</p>
         <p style={{ fontSize:'0.85rem' ,color:product.stock<11 ?'red':'green' }}> {product.stock <10 ? `LowStock:${product.stock}`:`In Stock :${product.stock}` } </p>
        </div>
    );
}
export default ProductCard;