import { useState ,useEffect } from "react";    
import { getProducts } from "./api/products";   
import SearchBar from "./components/SearchBar";
import ProductList from "./components/ProductList";

function App(){
    const [searchTerm,setSearchTerm]=useState('');
    const [category,setCategory]=useState('');
    const [products,setProducts]=useState([]);
    const [loading,setLoading]=useState(false);
    const [count,setCount]=useState(0);

    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                const res = await getProducts(searchTerm, category);
                setProducts(res.data.results);
                setCount(res.data.count);
            } catch (err) {
                console.error('Fetch error :', err);
            } finally {
                setLoading(false);
            }
        };

        const timer = setTimeout(() => {
            fetchProducts();
        }, 500);
        return () => clearTimeout(timer);
    }, [searchTerm, category]);

    return(
        <div style={{ padding :'2rem',fontFamily:'sans-serif',maxWidth:'900px',margin:'0 auto'}}>
            <h1>Inventory Search</h1>
            <SearchBar searchTerm={searchTerm}
            category={category} onSearchChange={setSearchTerm}
            onCategoryChange={setCategory} />
            <p style={{ color:'#888' ,margin :'1rem 0'}}>
                {loading? 'Searching...':`${count} products found`}
            </p>
            <ProductList products={products} loading={loading} />
        </div>
    );
}
export default App;