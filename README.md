# Fitness Tracker

## Evaluación Sumativa - Semana 8

**Asignatura:** Desarrollo Frontend II (PFY2202)  
**Estudiante:** Felipe Hidalgo  
**Modalidad:** Forma B

## Descripción

Fitness Tracker es una aplicación web desarrollada con React
que permite explorar entrenamientos, consultar sus ejercicios
y registrar el seguimiento de las rutinas personales.

## Funcionalidades

- Listado de entrenamientos mediante REST.
- Consulta de ejercicios y calorías mediante GraphQL.
- Visualización de duración, categoría y nivel.
- Registro de entrenamientos en un plan personal.
- Cambio de estado entre pendiente y completado.
- Eliminación de rutinas registradas.
- Persistencia mediante localStorage.
- Manejo de estados de carga, errores y datos vacíos.
- Interfaz adaptable a dispositivos móviles.

## Tecnologías

- React y Vite
- JavaScript y JSX
- Tailwind CSS
- React Router
- Apollo Client y GraphQL
- Mock Service Worker (MSW)
- Jest
- React Testing Library
- Cypress
- ESLint

## Instalación

Clonar el repositorio e instalar dependencias:

```bash
npm install
npm run dev
```

Abrir http://localhost:5173/

## Pruebas automatizadas

Para ejecutar Jest y React Testing Library:

```bash
npx jest --runInBand
```

Para generar el informe de cobertura:

```bash
npx jest --coverage --runInBand
```

### Resultados obtenidos

- Suites de Jest aprobadas: 7/7.
- Pruebas Jest y React Testing Library: 43/43.
- Cobertura de sentencias: 95,19 %.
- Cobertura de ramas: 92 %.
- Cobertura de funciones: 96,87 %.
- Cobertura de líneas: 95 %.

## Pruebas E2E con Cypress

Se implementaron cuatro pruebas:

1. Navegación desde el inicio al catálogo.
2. Consulta del detalle de un entrenamiento.
3. Registro de una rutina y persistencia del progreso.
4. Cambio de estado y eliminación de una rutina.

**Resultado: 4/4 pruebas aprobadas.**

Con el servidor de desarrollo ejecutándose:

```bash
npx cypress run
```

## Calidad del código

Comprobar ESLint:

```bash
npm run lint
```

Generar la versión de producción:

```bash
npm run build
```

Ambos comandos finalizaron correctamente.

## Integraciones

REST y GraphQL utilizan respuestas simuladas mediante MSW.
No se requiere un servidor backend externo.

El seguimiento de entrenamientos se almacena en localStorage.

## Autor

Felipe Hidalgo  
Desarrollo Frontend II - PFY2202
