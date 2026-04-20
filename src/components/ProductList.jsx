import ProductCard from "./ProductCard";
function ProductList({ products ,loading }){
    if (loading) return <p> Loading...</p>;
    if (products.length === 0)return(
        <p style={{ color:'#888'}}>No Products found.</p>
    );
    return(
        <div style={{
            display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))',
            gap:'1rem'

        }}>{products.map(product => (
            <ProductCard key={product.id} product={product} />
        ))}

        </div>
    );
}
export default ProductList;