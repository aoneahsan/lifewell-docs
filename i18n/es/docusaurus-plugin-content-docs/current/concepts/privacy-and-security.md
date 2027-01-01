---
title: Privacidad y seguridad
description: "Qué sale de tu dispositivo y qué no: acceso con Google sin contraseña, reglas por fila en la base de datos, analítica filtrada y lo que LifeWell no afirma."
keywords: [privacidad de lifewell, privacidad de datos de salud, seguridad por filas, protección de datos de análisis, seguridad de datos, permiso de contactos, plazas familiares]
topics: [concepts, privacy]
sidebar_position: 3
---

# Privacidad y seguridad \{#privacy-and-security}

La versión honesta, también en las partes que quedan peor que en una página de marketing.

## Inicio de sesión \{#sign-in}

Solo con Google. No hay campo de contraseña, así que **nunca vemos ni guardamos una contraseña**: no hay ninguna que guardar.

La sesión se guarda en el almacenamiento del navegador en la web y en el almacén de claves del sistema en Android. Cerrar sesión no
cambia nada salvo en ese dispositivo. **Ajustes → Seguridad** tiene **Cerrar sesión en los demás dispositivos**. Un dispositivo al que
le cierras la sesión desde allí pierde el acceso en el plazo de una hora, en cuanto caduca su sesión actual.

Hay otras dos cosas que están desactivadas hasta que las actives en **Ajustes → Seguridad**:

- **[La verificación en dos pasos](../developers/two-step-sign-in.md)** pide, después de Google, un código de seis dígitos de una
  aplicación de tu teléfono, así que quien entre en tu cuenta de Google sigue sin poder abrir tu registro.
- **El bloqueo de la aplicación** pide un código de cuatro a seis números cada vez que LifeWell se abre en ese dispositivo. El código se
  guarda en ese dispositivo y nunca se nos envía. No detiene a quien también pueda iniciar sesión en tu cuenta de Google allí.

## Qué impide que otra cuenta lea tu registro \{#what-stops-another-account-reading-your-record}

Todas las tablas tienen activada la seguridad por filas, y cada lectura que hace la aplicación se ejecuta **con tu identidad**. En el
navegador no hay ninguna clave administrativa.

Debajo hay tres cosas que vale la pena decir, porque es en cada una de ellas donde esto suele fallar:

- **Una lista se filtra, no se rechaza por completo.** La seguridad por filas de Postgres devuelve menos filas en vez de un error. Si falta el filtro de propietario, la consulta puede parecer correcta. Por eso, cada lista filtra por la columna que utiliza la regla.
- **Las reglas se prueban con filas reales.** Una consulta que no devuelve ninguna fila cumple cualquier regla sin demostrar nada, así
  que se prueban con filas que existen y desde una cuenta que no es de administrador.
- **Todas las listas tienen un límite.** Leer una lista devuelve veinte filas de forma predeterminada y cincuenta como máximo, y eso lo
  impone la base de datos.

## Qué recogemos sobre cómo usas LifeWell \{#what-we-collect-about-how-you-use-it}

Cuatro servicios, y cada uno está desactivado si falta su clave:

| Servicio | Finalidad |
|---|---|
| Google Analytics 4 | Saber qué páginas se utilizan |
| Amplitude | Saber qué acciones se realizan |
| Microsoft Clarity | Reproducir sesiones de algunas páginas públicas mientras no has iniciado sesión, para ver dónde falla una pantalla |
| Sentry | Registrar errores |

**Ninguno lleva el contenido de tu registro.** Una lista de propiedades permitidas protege cada evento: una propiedad solo pasa si el catálogo la declara para ese evento *y* su valor cumple el tipo esperado. Una cadena debe ser una etiqueta corta, por lo que no pasa una frase, dirección de correo o nota. Una cifra debe ser un entero pequeño y no negativo; una medición no puede pasar por un conteo.

Los filtros se comprueban enviándoles identificadores reales y verificando que no sobrevive ninguno. Leer solamente el código de un filtro no detectaría una regresión.

Microsoft Clarity no se carga en tu registro con la sesión iniciada y no recibe ningún identificador de cuenta de LifeWell. Los otros
tres llevan un identificador aleatorio del dispositivo y, cuando inicias sesión, el identificador de tu cuenta, así que no son anónimos y
esta página no dirá que lo son.

La [política de privacidad](https://lifewellapp.com/privacy) nombra todos los servicios que pueden tratar algo tuyo, con lo que puede ver
cada uno.

## Qué va a una IA \{#what-goes-to-an-ai}

LifeWell usa IA en tres lugares y en ninguno más:

- **Alimentación.** Cuando ninguna de las dos tablas de alimentos encuentra lo que escribiste, se envían las palabras que anotaste para ese
  alimento, y nada más. **Ajustes → IA** tiene un interruptor para esto.
- **Una nota sobre tus mediciones de presión arterial o peso.** Nunca se genera sola. Cuando pulsas su botón, se envían las mediciones de
  esa página de los últimos 30 días, cada una con cuántos días hace que se tomó y su valor, sin fecha ni hora.
- **Cuéntalo.** Después de que pulsas Enviar, un servidor transcribe la grabación, y las transcripciones van al proveedor de IA con los
  nombres de tus medicamentos actuales, tus afecciones y tus bebés, para que pueda saber a cuál te refieres. Propone los registros, y lees
  cada uno antes de que se guarde nada. Mientras hablas, el servicio de voz de tu propio navegador puede procesar tu voz en los servidores
  de su proveedor.

Lo que escribes en tu diario y sobre tus síntomas nunca va a la IA; solo va lo que eliges decir en Cuéntalo.

LifeWell se reserva el derecho de usar contenido de cuentas Free para mejorar y entrenar las funciones que crea. El contenido de un plan
de pago no se usa así sin tu consentimiento explícito. Es un derecho reservado, no algo que ocurra hoy, y se te avisará antes de que
empiece. Las [condiciones](https://lifewellapp.com/terms) dicen lo mismo.

## Permisos \{#permissions}

[`/permissions`](https://lifewellapp.com/permissions) enumera los permisos declarados por la aplicación y explica su función. La lista se comprueba contra el manifiesto combinado de Android, no solo contra lo que planeamos solicitar: los complementos pueden añadir permisos sin que resulte evidente.

Nada pide acceso a los SMS ni al registro de llamadas, y una foto que ya existe llega a través del selector de fotos de Android, así que no
se pide acceso a tu biblioteca de fotos. La tabla completa está en [Android](../platforms/android.md#permissions).

### Contactos \{#contacts}

Solo se pide cuando pulsas **Contactos** junto a un número de teléfono. Android pide leer y cambiar los contactos en un mismo permiso,
así que se declaran los dos; LifeWell solo lee el contacto que eliges, su nombre y sus números, y conserva únicamente el número que elijas.
Nunca añade, cambia ni elimina un contacto, y tu agenda nunca se sube, nunca se recorre y nunca se guarda. Si dices que no, escribes el
número.

### Ubicación \{#location}

Se pide en dos lugares, y siempre es aproximada. En la página de profesionales, tu posición se lee cuando pulsas *Usar mi ubicación*, para
ordenar por distancia, y nunca se guarda. El registro de ubicación en la aplicación para Android es aparte y está desactivado hasta que lo
actives: Android pide primero la ubicación aproximada y después permiso para seguir registrando mientras LifeWell está cerrado. Consulta
[Mapas y lugares](../features/maps.md#location-history).

## Tu propio documento de identidad \{#your-own-identity-card}

Añadirlo es decisión tuya, y nada en LifeWell lo necesita. Sus dos fotos las guarda LifeWell y no están en tu Google Drive, porque el
administrador que las revisa tiene que poder abrirlas, y cada apertura queda registrada. Después de que una persona lo revisa, las dos fotos se eliminan: de inmediato si se verifica, y 30 días después si no se acepta, para que tengas tiempo de enviar otras. Una copia de seguridad
manual cifrada, hecha antes, puede conservar una copia hasta su rotación. El número se queda hasta que quites el documento en
**Ajustes → Cuenta** o elimines tu cuenta.

## Una foto del documento de identidad de otra persona \{#a-picture-of-somebody-elses-identity-card}

La foto del frente y del reverso que añades a una persona de tu propio registro se guarda en LifeWell, cifrada, y no en tu Google Drive,
por la misma razón. Solo los administradores de LifeWell pueden abrirla, y cada apertura queda registrada. Tú ves que está guardada, su
tamaño y su fecha, pero no la foto; la persona a la que pertenece, tus conexiones y cualquier enlace compartido nunca la ven. Quitarla,
eliminar a esa persona o eliminar tu cuenta la retira del almacenamiento activo; las copias de seguridad manuales cifradas conservan su
copia anterior hasta su rotación. Más detalles en [Personas](../domains/people.md#identity-card-pictures) y en
[Eliminar tu registro](../your-data/delete.md).

## Las plazas Family no comparten nada \{#family-seats-share-nothing}

Una plaza de un plan Family cambia el plan que utilizas y nada más. Quien paga no puede ver tu registro, ni tus entradas, ni tus personas, ni tus archivos, y tú no puedes ver los suyos; solo ve que ocupas
una plaza y la fecha en que la tomaste. Consulta [Plazas Family](../plans.md#family-seats).

## Lo que LifeWell no afirma \{#what-lifewell-does-not-claim}

- **No tiene cifrado de extremo a extremo.** El proveedor de la base de datos cifra tu registro en tránsito y en reposo, y esa base de datos
  puede leerlo. Afirmar lo contrario sería falso.
- **No es un dispositivo médico**, y nada de lo que contiene es un diagnóstico.
- **No tiene ninguna red publicitaria.** Nada sobre ti se vende, y en el producto no hay código publicitario de terceros.
- **No tiene recuperación a un momento concreto.** Las copias de seguridad se hacen a mano y se comprueban restaurándolas. Tu propia copia es
  la [exportación](../your-data/export.md), y por eso exportar está en todos los planes.

## Llevarte tus datos, o eliminarlos \{#getting-it-out-or-getting-rid-of-it}

[Exportar una copia](../your-data/export.md) · [Eliminar tu registro](../your-data/delete.md) ·
[Dónde vive tu registro](../your-data/where-it-lives.md).

Las páginas legales son [`/privacy`](https://lifewellapp.com/privacy) y [`/terms`](https://lifewellapp.com/terms). Están escritas para leerse, no para sobrevivir a ellas.
