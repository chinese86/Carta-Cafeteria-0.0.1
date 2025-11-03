import { useState } from "react";
import './EntradaProducto.css';

export default function EntradaProducto({ categoriaId, categorias, setCategorias }) {
    const [nombreProducto, setNombreProducto] = useState("");
    const [precioProducto, setPrecioProducto] = useState("");
    const [cargando, setCargando] = useState(false);

    async function agregarProducto() {
        
        if (!nombreProducto.trim()) {
            alert("⚠️ Por favor, escribe un nombre para el producto");
            return;
        }

        const precio = parseFloat(precioProducto);
        if (isNaN(precio) || precio < 0) {
            alert("⚠️ Por favor, introduce un precio válido");
            return;
        }

        setCargando(true);

        try {
            const API_URL = "https://jlorenzo.ddns.net/carta_restaurante/productos/";
            const res = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    "usuario_id": "5396",
                    "nombre": nombreProducto,
                    "precio": precio,
                    "categoria_id": categoriaId
                })
            });

            if (!res.ok) {
                throw new Error("Error al añadir el producto");
            }

            const productoCreado = await res.json();

            
            const nuevasCategorias = categorias.menu.map(cat => {
                if (cat.id === categoriaId) {
                    const nuevoProducto = {
                        id: productoCreado.producto_id,
                        name: nombreProducto,
                        price: precio
                    };
                    return {
                        ...cat,
                        products: [...(cat.products || []), nuevoProducto]
                    };
                }
                return cat;
            });

            setCategorias({ menu: nuevasCategorias });

            
            setNombreProducto("");
            setPrecioProducto("");
            
            alert("✅ Producto añadido correctamente");

        } catch (error) {
            console.error("Error al añadir producto:", error);
            alert("❌ No se pudo añadir el producto. Verifica tu conexión.");
        } finally {
            setCargando(false);
        }
    }

    return (
        <div className="entrada-producto">
            <input 
                type="text" 
                placeholder="Nombre del producto..."
                value={nombreProducto}
                onChange={(e) => setNombreProducto(e.target.value)}
                disabled={cargando}
                className="input-producto-nombre"
            />
            <input 
                type="number" 
                placeholder="Precio..."
                value={precioProducto}
                onChange={(e) => setPrecioProducto(e.target.value)}
                step="0.01"
                min="0"
                disabled={cargando}
                className="input-producto-precio"
            />
            <button 
                onClick={agregarProducto} 
                disabled={cargando}
                className="btn-agregar-producto"
            >
                {cargando ? "Añadiendo..." : "➕ Añadir producto"}
            </button>
        </div>
    );
}