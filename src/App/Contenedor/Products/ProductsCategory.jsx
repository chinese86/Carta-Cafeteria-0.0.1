import Category from './Category/Category';
import './ProductsCategory.css';

function ProductsCategory({categorias, setCategorias}) {
    const listItems = categorias.menu.map(category =>
        <Category 
            name={category.name} 
            products={category.products || []} 
            id={category.id}
            categorias={categorias}
            setCategorias={setCategorias}
            key={category.id} 
        />
    );
    
    return (
        <ul className="categorias-list">
            {listItems}
        </ul>
    );
}

export default ProductsCategory;