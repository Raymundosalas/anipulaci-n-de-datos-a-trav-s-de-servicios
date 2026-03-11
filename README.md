# CRUD de Películas con Node.js

## Descripción del proyecto

Este proyecto consiste en el desarrollo de una API REST utilizando **Node.js** y el framework **Express**, que permite realizar operaciones CRUD (Create, Read, Update y Delete) sobre un conjunto de datos de películas.

La aplicación funciona como un servidor que recibe solicitudes HTTP y responde con información en formato JSON. Para permitir la comunicación con aplicaciones externas se utiliza también el middleware **Cors**.

El objetivo del proyecto es comprender el funcionamiento de los métodos del protocolo HTTP y su relación con las operaciones CRUD utilizadas en el desarrollo de servicios web.

---

## Tecnologías utilizadas

* Node.js
* Express.js
* Cors
* JavaScript
* API REST

---

## Instalación del proyecto

1. Descargar o clonar el repositorio del proyecto.

2. Abrir una terminal dentro de la carpeta del proyecto.

3. Instalar las dependencias necesarias con el siguiente comando:

```
npm install
```

Esto instalará las librerías necesarias definidas en el archivo `package.json`.

---

## Ejecutar el servidor

Para iniciar el servidor se debe ejecutar el siguiente comando:

```
node server.js
```

Después de ejecutarlo aparecerá el siguiente mensaje en la consola:

```
Servidor ejecutandose en http://localhost:3000
```

Esto indica que la API ya está funcionando correctamente.

---

## Estructura del proyecto

```
crud-peliculas-node
│
├── package.json
├── server.js
├── peliculas.js
└── README.md
```

Descripción de archivos:

* **package.json**
  Contiene la configuración del proyecto y las dependencias necesarias.

* **server.js**
  Archivo principal donde se configura el servidor Express y se definen las rutas del CRUD.

* **peliculas.js**
  Archivo que contiene la estructura de datos utilizada en el proyecto.

---

## Endpoints de la API

### Obtener todas las películas

```
GET /peliculas
```

Devuelve la lista completa de películas registradas.

---

### Obtener una película por ID

```
GET /peliculas/:id
```

Devuelve la información de una película específica.

---

### Crear una nueva película

```
POST /peliculas
```

Ejemplo de cuerpo de la solicitud:

```
{
 "titulo": "Interstellar",
 "director": "Christopher Nolan",
 "anio": 2014,
 "genero": "Ciencia Ficcion"
}
```

---

### Actualizar una película

```
PUT /peliculas/:id
```

Permite modificar la información de una película existente.

---

### Eliminar una película

```
DELETE /peliculas/:id
```

Elimina una película de la lista.

---

## Funcionamiento del CRUD

Las operaciones CRUD se relacionan con los métodos HTTP de la siguiente manera:

| Operación | Método HTTP | Descripción             |
| --------- | ----------- | ----------------------- |
| Create    | POST        | Crear un nuevo registro |
| Read      | GET         | Obtener información     |
| Update    | PUT         | Modificar datos         |
| Delete    | DELETE      | Eliminar registros      |

---

## Conclusión

El desarrollo de este proyecto permitió comprender cómo crear servicios web utilizando Node.js y Express. Además, se implementó una API REST capaz de manejar solicitudes HTTP para realizar operaciones CRUD sobre un conjunto de datos.

Este tipo de servicios son ampliamente utilizados en aplicaciones web modernas para permitir la comunicación entre el backend y el frontend de manera eficiente.

---
Referencias

Node.js Foundation. (2024). Node.js documentation. https://nodejs.org/en/docs

Node.js. (2024). Node.js documentation. https://nodejs.org/en/docs

Express.js. (2024). Express web framework documentation. https://expressjs.com

CORS. (2024). CORS middleware documentation. https://www.npmjs.com/package/cors

REST. (2000). Architectural styles and the design of network-based software architectures. University of California, Irvine.

Richardson, L., & Ruby, S. (2007). RESTful web services. O’Reilly Media.
