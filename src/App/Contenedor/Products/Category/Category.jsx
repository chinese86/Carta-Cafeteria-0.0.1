import Product from './Product/Product';
import './Category.css';
import { useState } from 'react';
import EntradaProducto from './EntradaProducto';

function Category({name, products, id, categorias, setCategorias}) {
    const [modoEdicion, setModoEdicion] = useState(false);
    const [nuevoNombre, setNuevoNombre] = useState(name);

    async function borrarCategoria() {
     
        if (products && products.length > 0) {
            alert("Esta categoría tiene productos. Debes eliminar primero todos los productos antes de borrar la categoría.");
            return;
        }

        
        if (!confirm(`¿Estás seguro de que quieres eliminar la categoría "${name}"?`)) {
            return;
        }

        try {
            const API_URL = "https://jlorenzo.ddns.net/carta_restaurante/categorias";
            const res = await fetch(`${API_URL}/${id}?usuario_id=5396`, {
                method: "DELETE"
            });

            if (!res.ok) {
                throw new Error("Error al eliminar la categoría en el servidor");
            }

            
            const nuevasCategorias = categorias.menu.filter(cat => cat.id !== id);
            setCategorias({ menu: nuevasCategorias });

            alert("Categoría eliminada correctamente");
            
        } catch (error) {
            console.error("Error al borrar categoría:", error);
            alert("No se pudo eliminar la categoría. Verifica tu conexión.");
        }
    }

    async function guardarEdicion() {
        if (!nuevoNombre.trim()) {
            alert("El nombre de la categoría no puede estar vacío");
            return;
        }

        try {
            const API_URL = "https://jlorenzo.ddns.net/carta_restaurante/categorias";
            const res = await fetch(`${API_URL}/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    "usuario_id": "5396",
                    "nombre": nuevoNombre
                })
            });

            if (!res.ok) {
                throw new Error("Error al modificar la categoría");
            }

            // Actualizar el estado local
            const nuevasCategorias = categorias.menu.map(cat => 
                cat.id === id ? { ...cat, name: nuevoNombre } : cat
            );
            setCategorias({ menu: nuevasCategorias });

            setModoEdicion(false);
            alert("Categoría actualizada correctamente");
            
        } catch (error) {
            console.error("Error al modificar categoría:", error);
            alert("No se pudo modificar la categoría. Verifica tu conexión.");
        }
    }

    function cancelarEdicion() {
        setNuevoNombre(name);
        setModoEdicion(false);
    }

    const productList = products.map(product =>
        <Product 
            name={product.name} 
            price={product.price} 
            id={product.id} 
            categoriaID={id}
            categorias={categorias}
            setCategorias={setCategorias}
            key={product.id} 
        />
    );

    return (
        <li className="categoria-item">
            <div className="categoria-header">
                {modoEdicion ? (
                    <>
                        <input 
                            type="text" 
                            value={nuevoNombre}
                            onChange={(e) => setNuevoNombre(e.target.value)}
                            className="input-edicion"
                        />
                        <button onClick={guardarEdicion} className="btn-guardar"> Guardar</button>
                        <button onClick={cancelarEdicion} className="btn-cancelar"> Cancelar</button>
                    </>
                ) : (
                    <>
                        <h3 className="categoria-nombre">{name}</h3>
                        <button onClick={() => setModoEdicion(true)} className="btn-editar" title="Editar categoría">
                            ✏️
                        </button>
                        <button onClick={borrarCategoria} className="btn-borrar" title="Borrar categoría">
                            🗑️
                        </button>
                    </>
                )}
            </div>
            
            <ul className="productos-list">
                {productList}
            </ul>

            {/* Formulario para añadir productos */}
            <EntradaProducto 
                categoriaId={id} 
                categorias={categorias}
                setCategorias={setCategorias}
            />
        </li>
    );
}

export default Category;