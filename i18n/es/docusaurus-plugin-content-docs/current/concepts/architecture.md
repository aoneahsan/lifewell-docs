---
title: "Arquitectura: qué se ejecuta dónde en LifeWell"
description: "Una aplicación estática sobre Postgres, con edge functions solo donde el navegador no debe guardar algo: qué se ejecuta dónde y por qué no hay servidor."
keywords: [arquitectura de lifewell, supabase, react, vite, capacitor, edge functions, spa]
topics: [concepts, architecture]
sidebar_position: 1
sidebar_label: "Arquitectura"
---

# Arquitectura \{#architecture}

Es una **aplicación estática de página única**. La compilación produce una carpeta de archivos; esa carpeta es todo lo que se publica. No hay ningún servidor Node en ninguna parte.

## Estructura \{#the-shape}

```text
Navegador / WebView de Android
        │
        ├──────────────► Postgres, a través de PostgREST  (todas las lecturas y escrituras habituales)
        │                 · seguridad por filas
        │                 · permisos por columna
        │                 · un límite estricto de 50 filas por lista
        │
        └──────────────► Edge functions, en Deno          (solo lo que un navegador no debe guardar)
                          · los dos formularios públicos, tras una comprobación contra bots
                          · abrir un enlace compartido
                          · el intercambio del token de Google Drive
                          · las funciones de IA, y tu propia clave de IA
                          · las exportaciones programadas
                          · los pagos, con tarjeta y a través de Google Play
                          · la API, el servidor MCP y los webhooks
                          · los códigos de recuperación de la verificación en dos pasos
                          · eliminar una cuenta
                          · las acciones administrativas sobre usuarios
```

## La regla que decide dónde se ejecuta algo \{#the-one-rule-that-decides-which}

> Para los datos habituales, el navegador habla directamente con la base de datos. Una edge function se usa **solo** cuando la
> operación necesita algo que el navegador nunca debe guardar: un secreto, privilegios elevados o confianza en algo que escribió el
> usuario.

Las demás consultas se ejecutan con tu identidad y con las reglas descritas en [Privacidad y seguridad](./privacy-and-security.md).

## Por qué la protección está en la base de datos \{#why-the-boundary-sits-in-the-database}

Si la autorización vive en el código de la aplicación, cada llamada debe acordarse de aplicarla. Con seguridad por filas, la *base de datos* aplica el límite: una consulta incorrecta no devuelve las filas de otra persona.

Por eso la aplicación en ejecución tampoco usa un ORM. El esquema se define en TypeScript y se convierte en migraciones fuera de línea. La aplicación consulta mediante la biblioteca cliente como la persona que inició sesión, y se aplican las reglas de la base.

## Componentes técnicos \{#what-it-is-built-from}

| Capa | Elección |
|---|---|
| Interfaz | React 19 |
| Compilación | Vite 8, sin mapas de código fuente en producción |
| Rutas | Rutas basadas en archivos con parámetros de búsqueda tipados |
| Estado del servidor | TanStack Query |
| Estado del cliente | Zustand; nunca React context para el estado de la aplicación |
| Formularios | React Hook Form y Zod, y las edge functions también comprueban con Zod lo que reciben |
| Accesibilidad | React Aria Components gestiona el DOM, ARIA y el teclado de cada control |
| Estilos | Tailwind v4, configurado en CSS |
| Gráficas | D3 |
| Texto enriquecido | Tiptap |
| Almacenamiento local | Una sola biblioteca puede acceder al almacenamiento del navegador |
| Android | Capacitor 9 |

## Por qué se dejó Firebase \{#not-firebase}

La aplicación 2.x usaba Firebase. Uno de los problemas que motivó la reconstrucción fue que agotó la cuota gratuita de lecturas y dejó de funcionar durante un día.

Compartir partes de un registro con una persona concreta es otro motivo. Postgres resuelve ese acceso por filas dentro de la base de datos. En el almacén de documentos anterior, las reglas debían mantenerse coordinadas con cada consulta.

## Estado en la URL \{#url-state}

Los cuadros, pestañas, filtros, orden, páginas y términos de búsqueda se guardan en la dirección web, no solo en el estado de un componente. Al actualizar la página conservas tu lugar. Un enlace lleva a la misma vista que estabas viendo.
