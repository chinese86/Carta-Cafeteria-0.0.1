import { useState } from 'react';
import './Product.css';

function Product({name, price, id, categoriaID, categorias, setCategorias}) {
    const [modoEdicion, setModoEdicion] = useState(false);
    const [nuevoNombre, setNuevoNombre] = useState(name);
    const [nuevoPrecio, setNuevoPrecio] = useState(price);

    async function borrarProducto() {
        if (!confirm(`¿Estás seguro de que quieres eliminar "${name}"?`)) {
            return;
        }

        try {
            const API_URL = "https://jlorenzo.ddns.net/carta_restaurante/productos";
            const res = await fetch(`${API_URL}/${id}?usuario_id=5396`, {
                method: "DELETE"
            });

            if (!res.ok) {
                throw new Error("Error al eliminar el producto");
            }

            
            const nuevasCategorias = categorias.menu.map(cat => {
                if (cat.id === categoriaID) {
                    return {
                        ...cat,
                        products: cat.products.filter(prod => prod.id !== id)
                    };
                }
                return cat;
            });

            setCategorias({ menu: nuevasCategorias });
            alert("Producto eliminado correctamente");
            
        } catch (error) {
            console.error("Error al borrar producto:", error);
            alert("No se pudo eliminar el producto. Verifica tu conexión.");
        }
    }

    async function guardarEdicion() {
        if (!nuevoNombre.trim()) {
            alert("El nombre del producto no puede estar vacío");
            return;
        }

        const precioNumero = parseFloat(nuevoPrecio);
        if (isNaN(precioNumero) || precioNumero < 0) {
            alert("El precio debe ser un número válido y positivo");
            return;
        }

        try {
            const API_URL = "https://jlorenzo.ddns.net/carta_restaurante/productos";
            const res = await fetch(`${API_URL}/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    "usuario_id": "5396",
                    "nombre": nuevoNombre,
                    "precio": precioNumero,
                    "categoria_id": categoriaID
                })
            });

            if (!res.ok) {
                throw new Error("Error al modificar el producto");
            }

            
            const nuevasCategorias = categorias.menu.map(cat => {
                if (cat.id === categoriaID) {
                    return {
                        ...cat,
                        products: cat.products.map(prod => 
                            prod.id === id 
                                ? { ...prod, name: nuevoNombre, price: precioNumero }
                                : prod
                        )
                    };
                }
                return cat;
            });

            setCategorias({ menu: nuevasCategorias });
            setModoEdicion(false);
            alert("Producto actualizado correctamente");
            
        } catch (error) {
            console.error("Error al modificar producto:", error);
            alert("No se pudo modificar el producto. Verifica tu conexión.");
        }
    }

    function cancelarEdicion() {
        setNuevoNombre(name);
        setNuevoPrecio(price);
        setModoEdicion(false);
    }

    if (modoEdicion) {
        return (
            <li className="product product-edicion">
                <input 
                    type="text" 
                    value={nuevoNombre}
                    onChange={(e) => setNuevoNombre(e.target.value)}
                    className="input-nombre"
                    placeholder="Nombre del producto"
                />
                <input 
                    type="number" 
                    value={nuevoPrecio}
                    onChange={(e) => setNuevoPrecio(e.target.value)}
                    className="input-precio"
                    step="0.01"
                    min="0"
                    placeholder="Precio"
                />
                <button onClick={guardarEdicion} className="btn-guardar-producto">💾</button>
                <button onClick={cancelarEdicion} className="btn-cancelar-producto">❌</button>
            </li>
        );
    }

    return (
        <li className="product">
            <p className='name'>{name}</p>
            <p className='price'>{price.toFixed(2)}€</p>
            <button onClick={() => setModoEdicion(true)} className="btn-editar-producto" title="Editar producto">
                
            </button>
            <button onClick={borrarProducto} className="btn-borrar-producto" title="Borrar producto">
                
            </button>
        </li>
    );
}

export default Product;