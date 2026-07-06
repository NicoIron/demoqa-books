# Estudio de factibilidad de automatización: funcionalidad "New User"

## Objetivo
Analizar si me conviene automatizar el registro de nuevo usuario (`https://demoqa.com/register`)
dentro de mi suite de automatización actual.

## Conclusión
**Decidí no automatizar "New User" en esta fase.** Prefiero dejarla como prueba manual
o como smoke test por ahora, y evaluarla de nuevo más adelante cuando resuelva los
riesgos que explico abajo.

## Justificación

### 1. Riesgos que identifiqué
- **Necesito datos únicos en cada corrida**: el formulario de registro pide `First Name`,
  `Last Name`, `User Name` y `Password`, y falla si el `User Name` ya existe. Esto me
  obligaría a generar datos distintos cada vez que corro la prueba, lo cual complica el
  proyecto y hace más difícil repetir los mismos resultados si no lo manejo bien.
- **Si uso datos aleatorios, pierdo el rastro de qué usuario se creó**: existen
  librerías (como Faker) que generan nombres, usuarios y contraseñas al azar para
  evitar que choquen con usuarios ya existentes. El problema es que si no guardo en
  algún lado (un log o el reporte) qué datos se generaron en cada corrida, **después
  no tengo forma de saber qué usuario quedó creado en el sistema**. Eso me complica
  mucho investigar un fallo, y me impide revisar o borrar manualmente esos usuarios
  más adelante.
- **Se me puede mezclar con la prueba de Login**: mis casos de "Login exitoso" ya
  dependen de un usuario que creé antes a mano. Si automatizo "New User" sin cuidar
  bien los datos, corro el riesgo de que una prueba cree usuarios que interfieran con
  los que usa la prueba de login, y que una dependa de la otra sin que yo lo quiera.
- **No hay forma de borrar lo que se crea**: demoqa no tiene una opción para eliminar
  usuarios de prueba desde fuera de la página. Cada vez que corra esta prueba, quedaría
  un usuario nuevo guardado en el sistema para siempre. Si además no sé qué usuario fue
  (por el punto anterior), esos datos se van acumulando sin que yo pueda hacer nada al respecto.
- **El formulario tiene validaciones que no cubrí**: por ejemplo, exige que la
  contraseña tenga cierta complejidad, y no sé exactamente cómo se comporta con datos
  inválidos. Cubrir eso bien me tomaría casos adicionales que no estaban pedidos en
  esta primera entrega.

### 2. Qué se necesitaría para poder automatizarla
- Generar datos que no solo sean únicos, sino que yo pueda identificar después. Por
  ejemplo, usar un nombre con fecha y hora (`qa_20260706153000`) en vez de algo
  totalmente aleatorio, o si uso una librería de datos aleatorios, guardar siempre
  esos datos en el reporte de la prueba para poder consultarlos luego.
- Contar con un ambiente de pruebas propio, en vez de usar el sitio demo público que
  usan otras personas al mismo tiempo.
- Tener alguna forma de limpiar los usuarios que se van creando (una API, acceso a
  base de datos, o que alguien resetee el ambiente cada cierto tiempo).

### 3. Cuándo sí la automatizaría
Automatizaría "New User" cuando:
1. Pueda generar datos únicos que además pueda identificar después de la ejecución en DB o atraves de una API con verbo GET.
2. Tenga un ambiente de pruebas separado, no el sitio público.
3. Exista alguna forma de borrar los datos que se van creando.

## Qué decidí priorizar por ahora
Enfocar la suite en los casos que se solicitaron : login (correcto e incorrecto) y búsqueda
de libros (con y sin resultados). Estos no crean datos permanentes ni dependen de que
otras pruebas se ejecuten antes, así que son más seguros de automatizar en este momento.