---
title: "El panel de administración: roles, límites y auditoría"
description: Once pantallas, tres roles, un registro de auditoría en el que nadie escribe directamente y límites e invitaciones que cambian sin publicar una versión.
keywords: [administración de lifewell, panel de administración, administración de la plataforma, registro de auditoría, moderación, gestión de usuarios]
topics: [admin]
sidebar_position: 9
sidebar_label: "El panel de administración"
---

# El panel de administración \{#the-admin-panel}

`/admin` no forma parte del producto que usa un miembro. Está documentado aquí porque decide cosas que un miembro nota: los límites de los planes, el resultado de la
moderación y lo que un administrador puede ver, y lo que no, de una cuenta.

## Los tres roles \{#the-three-roles}

| Rol | Acceso |
|---|---|
| **Moderador** | La cola de moderación, para leerla. Ninguna otra pantalla del panel |
| **Administrador** | Todo lo descrito a continuación |
| **Superadministrador** | Lo mismo, y además dar a alguien el rol de administrador o quitárselo |

Leer la cola de moderación y responderla son **dos permisos distintos, a propósito**. Un moderador puede leer la cola y no decidir sobre ella. Añadir un rol y darle
en el mismo cambio el poder de ocultar publicaciones es la manera en que un rol que nadie revisó termina decidiendo qué pueden decir otras personas.

## Las once pantallas \{#the-ten-screens}

| Pantalla | Función |
|---|---|
| `/admin` | Resumen |
| `/admin/users` | Listar cuentas, conceder o revocar un rol, cambiar un plan, suspender, restablecer, eliminar y cambiar los límites de una sola cuenta |
| `/admin/plans` | Crear, editar o retirar un plan; resolver una solicitud de plan; conceder un plan con fecha de fin, o mediante un enlace; plazas de Family; métodos de pago; lo que se compró con tarjeta y desde un dispositivo |
| `/admin/moderation` | La cola de reportes y la decisión sobre cada uno; las invitaciones que enviaron los miembros; finalizar un enlace compartido |
| `/admin/verifications` | Comprobaciones del registro profesional, los documentos de identidad de los propios miembros y los que alguien añadió de otra persona |
| `/admin/inbox` | Mensajes de personas interesadas en participar |
| `/admin/announcements` | Redactar, publicar y finalizar anuncios, incluidas promociones de otros productos |
| `/admin/content` | Catálogo de bienestar y tipos de seguimiento del sistema |
| `/admin/settings` | Ajustes de la plataforma, modo de mantenimiento, indicadores de funciones, los dos interruptores de pago, las cifras del programa de invitaciones, cuánto espera una solicitud de consulta y la dirección de contacto |
| `/admin/releases` | La versión que todos deben tener, y el motivo |
| `/admin/audit` | Registro de auditoría |

Todas las operaciones administrativas que hay detrás de esas pantallas rechazan a un usuario corriente, y quien las rechaza es el servidor, no la pantalla.

## Lo que no puede ver un administrador \{#what-an-administrator-cannot-see}

**Tu registro.** La lista de cuentas y el detalle de una cuenta devuelven solo unas columnas permitidas, y entre ellas no hay ninguna de salud. Administrar una cuenta
nunca significa leer un diario.

Lo que un administrador sí ve es lo que se entregó para que alguien lo mirara: una publicación que alguien reportó, el comprobante de un pago, las fotos de un documento
de identidad. Cada vez que se abre un documento o un comprobante queda escrito en el registro de auditoría. De un enlace compartido solo se conocen ahí los primeros ocho
caracteres de su dirección, así que nadie puede abrirlo desde el panel.

Hay otros dos puntos ciegos, y son a propósito:

- **El token de compra de Play y el recibo completo** no están entre las columnas que puede leer el panel. El primero es una credencial frente a Google y el segundo es el recibo entero, y ninguno de los dos responde a *cuándo caduca esto*.
- **Las altas del programa de invitaciones no se pueden listar.** La única política de lectura se limita a las filas de cada persona, así que un administrador no puede
  recorrerlas.

## El registro de auditoría \{#the-audit-log}

`/admin/audit`. Las filas llegan **solo** desde las funciones del servidor que realizan una acción. Nadie tiene permiso para insertarlas, cambiarlas ni eliminarlas: un
registro en el que puede escribir quien actúa es un registro que esa persona puede falsificar, y uno que puede eliminar no es un registro.

Esto tiene dos consecuencias:

- Al eliminar una cuenta, se escribe **primero** la fila de auditoría. Si falla esa escritura, no se elimina la cuenta.
- Las filas de auditoría permanecen después de eliminar la cuenta a la que se refieren. Nombran una acción, no el registro sobre el que se hizo.

## Cosas que hace el panel y que un miembro nota \{#things-the-panel-does-that-a-member-feels}

- **Los límites de los planes son filas, no código.** Un límite puede cambiar sin publicar una versión, y un plan nuevo también puede llegar así. El panel se niega a
  guardar un plan de pago peor que Free, y esa comprobación se hace en la base de datos, en la misma transacción.
- **La concesión de un plan lleva una fecha de fin y un motivo**, y se rechaza una que ya terminó, porque no se vería en ninguna pantalla y no daría ningún error.
- **Una decisión de moderación siempre lleva un motivo escrito.** Se guarda con el reporte y en el registro de auditoría.
- **Una verificación nombra el registro profesional con el que se comparó**, y una solicitud que no nombra ninguno solo puede rechazarse.
- **Un límite propio de una cuenta lleva una nota**, porque un límite que nadie puede explicar es uno que nadie se atreve a quitar.

## Dos controles que hacen menos de lo que parece \{#two-controls-that-do-less-than-they-look-like}

Se dice aquí, a la vista, porque es fácil esperar demasiado de los dos:

- **Un indicador de función desactivado no bloquea ninguna escritura.** Quita la entrada del menú y la pantalla. Es presentación, nunca protección.
- **El modo de mantenimiento es una cortesía, no una barrera.** Cambia lo que muestra el producto; no cierra la base de datos.

## Lo único que no tiene pantalla \{#the-one-thing-with-no-screen}

Anular un alta del programa de invitaciones es una función del servidor sin interfaz, así que se hace directamente contra la base de datos. Se niega si no lleva un
motivo: una anulación que nadie puede explicar es una que nadie se atreve a deshacer.
