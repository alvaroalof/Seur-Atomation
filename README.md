# SEUR Automation Blueprint - Make.com Prototyper 🚀

Este repositorio contiene un prototipo interactivo para la lógica de automatización de incidencias de SEUR utilizando **Make.com**. El objetivo es proporcionar una guía técnica visual y funcional para los desarrolladores de backend y expertos en automatización.

## 📋 Descripción

El proyecto es una herramienta de soporte al desarrollo que visualiza y documenta la lógica necesaria para procesar incidencias entrantes a través de Webhooks. Permite validar la generación de IDs únicos, configurar filtros de enrutamiento y probar diferentes cargas de datos JSON.

## ✨ Características Principales

- **Generador de Trace ID**: Lógica integrada para crear identificadores únicos con el formato `INC-YYYYMMDD-Random4Digitos`.
- **Configuración de Filtros**: Guía detallada de enrutamiento (AND/OR) para bifurcar flujos entre registros exitosos y manejo de errores.
- **Casos de Test JSON**: Selección de payloads de prueba para validar escenarios de éxito (OK), datos faltantes y casos ambiguos (strings vacíos).
- **Interfaz Profesional**: Diseñada siguiendo la identidad visual de SEUR ("Professional Polish").

## 🛠️ Tecnologías Utilizadas

- **React 19** & **Vite**: Para la interfaz ágil y moderna.
- **Tailwind CSS**: Estilizado corporativo personalizado.
- **Lucide React**: Iconografía técnica clara.
- **Framer Motion (motion/react)**: Animaciones suaves para transiciones de lógica.
- **TypeScript**: Para un desarrollo robusto y tipado.

## 🚀 Instalación y Uso

### Prerrequisitos
- Node.js (v18 o superior)
- npm o yarn

### Pasos
1. Clona el repositorio:
   ```bash
   git clone https://github.com/tu-usuario/seur-automation-prototyper.git
   ```
2. Instala las dependencias:
   ```bash
   npm install
   ```
3. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```
4. Abre `http://localhost:3000` en tu navegador.

## 🧠 Lógica de Automatización (Make.com)

### Generación de Trace ID
Usa el siguiente fragmento en un módulo **Tools: Set Variable**:
```handlebars
INC-{{formatDate(now; "YYYYMMDD")}}-{{substring(toString(random * 10000); 0; 4)}}
```

### Reglas de Enrutamiento
- **Ruta OK**: `numero_pedido` (Exists) && `tipo_incidencia` (Exists) && `email_contacto` (Is Valid Email).
- **Ruta Faltan Datos**: Cualquier campo obligatorio ausente o formato de email inválido (Lógica OR).

---

**Nota:** Este proyecto es un prototipo técnico para uso interno y demostración de lógica de negocio. Propiedad de SEUR Logística.
