# Amigo Secreto

Una aplicación web simple para organizar sorteos de amigo secreto. Permite agregar nombres de amigos y seleccionar uno al azar.

## Funcionalidades

- ✅ **Agregar amigos**: Ingresa nombres en un campo de texto
- ✅ **Validación**: Previene nombres vacíos o solo espacios  
- ✅ **Lista visual**: Muestra todos los amigos agregados
- ✅ **Sorteo aleatorio**: Selecciona un amigo secreto al azar
- ✅ **Interfaz limpia**: Diseño simple y fácil de usar

## Tecnologías

- **HTML5** - Estructura
- **CSS3** - Estilos
- **JavaScript** - Lógica de la aplicación

## Estructura del proyecto

```
amigo-secreto/
├── index.html      # Estructura principal
├── style.css       # Estilos de la aplicación
├── app.js          # Lógica JavaScript
└── assets/         # Imágenes y recursos
```

## Cómo usar

1. Escribe el nombre de un amigo en el campo de texto
2. Haz clic en **"Añadir"** para agregarlo a la lista
3. Repite el proceso para todos los participantes
4. Haz clic en **"Sortear amigo"** para seleccionar al amigo secreto

## Instalación

1. Clona o descarga este repositorio
2. Abre `index.html` en tu navegador
3. ¡Listo para usar!

## Características técnicas

- **Validación de entrada**: No permite nombres vacíos
- **Manipulación del DOM**: Creación dinámica de elementos
- **Generación aleatoria**: Usa `Math.random()` para el sorteo
- **Responsive**: Se adapta a diferentes tamaños de pantalla

## Ejemplo de uso

```
1. Agregar: "Juan", "María", "Carlos"
2. Sortear: Resultado → "María"
```

---

*Proyecto desarrollado como ejercicio de lógica de programación con JavaScript vanilla.*
