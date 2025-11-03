import { useState, useEffect } from 'react';
import './App.css';
import Contenedor from './Contenedor/Contenedor';

function App() {
  const [menu, setMenu] = useState({ menu: [] });
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    async function cargarCategorias() {
      try {
        const res = await fetch('https://jlorenzo.ddns.net/carta_restaurante/categorias/?usuario_id=5396');
        
        if (!res.ok) {
          throw new Error("Error al cargar las categorías");
        }

        const data = await res.json();
        
       
        const categoriasFormateadas = data.data.map(cat => ({
          id: cat.categoria_id,
          name: cat.nombre,
          products: []
        }));

        setMenu({ menu: categoriasFormateadas });
        
      } catch (error) {
        console.error("Error al cargar categorías:", error);
        alert("No se pudieron cargar las categorías. Usando datos de ejemplo.");
        
        
        const categoriasEjemplo = {
          "menu": [
            { 
              id: 1,
              "name": "coffee",
              "products": [
                { id: 1, "name": "French Vanilla", "price": 3.00 },
                { id: 2, "name": "Caramel Macchiato", "price": 3.75 }
              ]
            }
          ]
        };
        setMenu(categoriasEjemplo);
      } finally {
        setCargando(false);
      }
    }

    cargarCategorias();
  }, []);

  if (cargando) {
    return (
      <div className="contenedor">
        <p>Cargando categorías...</p>
      </div>
    );
  }

  return (
    <div className="contenedor">
      <Contenedor categorias={menu} setCategorias={setMenu} />
    </div>
  );
}

export default App;
