# 🍰 Camper Café - Sistema de Gestión de Menú

Aplicación web para la gestión completa del menú de una cafetería, permitiendo administrar categorías y productos de forma intuitiva y eficiente.


## 📋 Descripción

Camper Café es una aplicación web desarrollada con React que permite gestionar el menú de una cafetería mediante operaciones CRUD (Crear, Leer, Actualizar, Eliminar) sobre categorías y productos. Los datos se almacenan de forma persistente en un servidor remoto mediante una API REST.

### Características principales

✅ **Gestión completa de categorías del menú**
- Crear nuevas categorías
- Editar nombres de categorías existentes
- Eliminar categorías (con validación de productos asociados)

✅ **Gestión completa de productos**
- Añadir productos con nombre y precio a cada categoría
- Editar información de productos existentes
- Eliminar productos individuales

✅ **Interfaz intuitiva**
- Botones de acción con iconos claros (✏️ editar, 🗑️ borrar)
- Validación de datos en tiempo real
- Mensajes informativos de éxito y error

✅ **Persistencia de datos**
- Conexión con API REST
- Todos los cambios se guardan en el servidor
- Manejo robusto de errores de conexión

```

## 🎯 Uso de la aplicación

### Gestión de Categorías

#### Crear una categoría
1. Escribe el nombre de la categoría en el campo de texto superior
2. Haz clic en "Añadir categoría"
3. La nueva categoría aparecerá en la lista

#### Editar una categoría
1. Haz clic en el icono del lápiz (✏️) junto al nombre de la categoría
2. Modifica el nombre en el campo de texto
3. Haz clic en "💾 Guardar" para confirmar o "❌ Cancelar" para descartar cambios

#### Eliminar una categoría
1. Haz clic en el icono de la papelera (🗑️)
2. Si la categoría tiene productos, aparecerá un mensaje de advertencia
3. Si está vacía, confirma la eliminación en el diálogo

### Gestión de Productos

#### Añadir un producto
1. Dentro de cada categoría, localiza el formulario de añadir productos
2. Completa el nombre del producto
3. Introduce el precio (número decimal)
4. Haz clic en "➕ Añadir producto"

#### Editar un producto
1. Haz clic en el icono del lápiz (✏️) junto al producto
2. Modifica el nombre y/o precio
3. Haz clic en "💾" para guardar o "❌" para cancelar

#### Eliminar un producto
1. Haz clic en el icono de la papelera (🗑️) junto al producto
2. Confirma la eliminación en el diálogo

## 📁 Estructura del proyecto

```
carta-cafeteria/
├── packages/
│   ├── public/
│   ├── src/
│   │   ├── App/
│   │   │   ├── App.jsx              
│   │   │   ├── App.css
│   │   │   ├── CountText.jsx
│   │   │   └── MyButton.jsx
│   │   ├── Contenedor/
│   │   │   ├── Contenedor.jsx       
│   │   │   ├── Contenedor.css
│   │   │   ├── EntradaCategoria/
│   │   │   │   ├── EntradaCategoria.jsx  
│   │   │   │   └── EntradaCategoria.css
│   │   │   ├── Footer/
│   │   │   │   ├── Footer.jsx
│   │   │   │   └── Footer.css
│   │   │   ├── Header/
│   │   │   │   ├── Header.jsx
│   │   │   │   └── Header.css
│   │   │   ├── Products/
│   │   │   │   ├── ProductsCategory.jsx     
│   │   │   │   ├── ProductsCategory.css
│   │   │   │   └── Category/
│   │   │   │       ├── Category.jsx         
│   │   │   │       ├── Category.css
│   │   │   │       ├── EntradaProducto.jsx  
│   │   │   │       ├── EntradaProducto.css
│   │   │   │       └── Product/
│   │   │   │           ├── Product.jsx      
│   │   │   │           └── Product.css
│   │   │   └── Spacer/
│   │   │       └── Spacer.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── README.md
└── .gitignore
```

## 🔌 API Endpoints

La aplicación se conecta a los siguientes endpoints:

**Base URL:** `https://jlorenzo.ddns.net/carta_restaurante`

### Categorías

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/categorias/?usuario_id={id}` | Obtiene todas las categorías del usuario (Con los últimos 4 digitos del DNI) |
| POST | `/categorias/` | Crea una nueva categoría |
| PUT | `/categorias/{id}` | Actualiza una categoría existente |
| DELETE | `/categorias/{id}?usuario_id={id}` | Elimina una categoría |

### Productos

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/productos/` | Crea un nuevo producto |
| PUT | `/productos/{id}` | Actualiza un producto existente |
| DELETE | `/productos/{id}?usuario_id={id}` | Elimina un producto |


## 📚 Tecnologías y conceptos utilizados

- **React Hooks**: useState, useEffect
- **Programación asíncrona**: async/await, Promises
- **API REST**: GET, POST, PUT, DELETE
- **Gestión de estado**: Props drilling, estado centralizado
- **Componentización**: Separación de responsabilidades
- **CSS Modular**: Estilos por componente
- **Validación de formularios**
- **Manejo de errores**: try-catch, mensajes de usuario


PGL - Jerry Wong Cal




