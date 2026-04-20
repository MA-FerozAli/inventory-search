function SearchBar({ searchTerm, category , onSearchChange ,onCategoryChange }){
    return(
        <div style={{ display:'flex' ,gap:'1rem' }}>
            < input
            type="text"
            value={searchTerm}
            onChange={(e)=> onSearchChange(e.target.value)}
            placeholder="Search products..."
            style={{
                padding:'10px',width:'300px',
                fontSize :'1rem',border:'1px solid #ccc',
                borderRadius:'6px'
            }}/>
            <select
            value={category}
            onChange={(e)=>onCategoryChange(e.target.value)}
            style={{
                padding:'10px',fontSize:'1rem',border:'1px solid #ccc',
                borderRadius:'6px'
            }}
            >
            <option value="">All Categories</option>
            <option value="electronics">Electronics</option>
            <option value="furniture">Furniture</option>
            <option value="clothing">Clothing</option>
           </select>
        </div>
    );
}
export default SearchBar;