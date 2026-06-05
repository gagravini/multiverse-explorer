```markdown
# Bitácora de Desarrollo (Development Log)

## 1. Decisiones de Diseño e Implementación
- **Arquitectura de Workspace:** Se optó por utilizar un Angular Workspace estructurado con una aplicación (`demo-app`) y una librería (`ui-lib`). Esto permite separar claramente la lógica de negocio de los componentes visuales, promoviendo la escalabilidad.
- **Estilos:** Se integró TailwindCSS a nivel global para agilizar la creación de la interfaz y mantener un diseño consistente, configurando los `paths` correctamente para que afecten tanto a la app como a la librería.

## 2. Uso de herramientas de IA

Durante el desarrollo, utilicé IA como asistente para agilizar la resolución de bloqueos técnicos y entender configuraciones específicas del entorno.

**Caso 1: Creación de componentes dentro del Workspace**
- **Prompt utilizado:** *"Por qué me sale este error en la terminal cuando quiero crear el button: This command is not available when running the Angular CLI outside a workspace"*
- **Qué se aceptó y por qué:** La sugerencia de navegar específicamente al directorio `my-workspace` antes de ejecutar comandos del CLI. Fue correcto porque la terminal estaba en la carpeta padre y Angular CLI requiere contexto del archivo `angular.json`.
- **Qué se rechazó o modificó:** Se modificó la escritura de la ruta en la configuración de Tailwind que la IA sugirió revisar, adaptando los nombres de carpetas (`projects` vs `proyects`) a la estructura final de mi proyecto.

**Caso 2: Resolución de rutas y exportaciones en la librería**
- **Prompt utilizado:** *"Por qué tiene una linea roja el codigo en public-api.ts, esta mal?"*
- **Qué se aceptó y por qué:** La explicación sobre cómo Angular busca los módulos a exportar. Acepté la recomendación de renombrar mi archivo a `button.component.ts` en lugar de dejarlo solo como `button.ts`. Esto asegura el cumplimiento de las buenas prácticas y estándares de nomenclatura de Angular.

## 3. Retos y Soluciones

- **Reto:** Error de importación cruzada donde `demo-app` no reconocía el `ButtonComponent` exportado por `ui-lib`.
  **Solución:** Se corrigió el archivo `public-api.ts` de la librería para asegurar que la ruta de exportación del componente fuera exacta. Además, se revisaron los `paths` en el `tsconfig.json` principal para asegurar que la aplicación supiera dónde encontrar el módulo compilado.

- **Reto:** Advertencias (Warnings) de sintaxis en `styles.scss` por el uso de directivas de Tailwind (`@tailwind utilities`).
  **Solución:** Se identificó que no era un error de compilación de Angular, sino del validador de CSS nativo del editor. Se resolvió instalando la extensión "Tailwind CSS IntelliSense" y configurando el editor para reconocer las reglas At-Rules desconocidas.
