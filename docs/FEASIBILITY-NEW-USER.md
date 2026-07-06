# Estudio de factibilidad de automatización: funcionalidad "New User"

## Objetivo
Determinar si la funcionalidad de registro de nuevo usuario (`https://demoqa.com/register`)
es candidata viable para incorporarse a la suite de automatización actual.

## Conclusión
**No se recomienda automatizar "New User" en esta fase**, sino incluirla en un backlog
de siguiente iteración una vez mitigados los riesgos descritos abajo. Se recomienda
mantenerla como prueba manual exploratoria por ahora.

## Justificación

### 1. Riesgos identificados
- **Dependencia de datos únicos**: el formulario de registro exige `First Name`,
  `Last Name`, `User Name` y `Password`, y falla si el `User Name` ya existe. Esto obliga
  a generar datos únicos en cada ejecución (timestamps, UUID), lo cual añade complejidad
  y reduce la reproducibilidad de los resultados si no se gestiona correctamente.
- **Estado compartido con el escenario de Login**: los casos de "Login exitoso" de esta
  misma suite dependen de un usuario válido *previamente creado*. Si "New User" se
  automatiza sin aislamiento de datos, podría generar acoplamiento entre suites
  (una prueba crea el usuario que otra prueba de login espera encontrar), rompiendo
  el principio de independencia entre pruebas.
- **Falta de mecanismo de limpieza (teardown)**: demoqa no expone una API pública para
  eliminar usuarios de prueba. Cada ejecución dejaría datos residuales en el sistema,
  lo cual no es sostenible en ejecuciones frecuentes (CI/CD) contra un ambiente compartido.
- **Validaciones adicionales no cubiertas por el alcance actual**: el formulario incluye
  validación de fortaleza de contraseña y captura de errores no estandarizados, lo que
  requeriría casos adicionales (fuera del alcance de las 4 asignaciones definidas).

### 2. Dependencias
- Requiere una estrategia de generación de datos únicos (por ejemplo,
  `new_user_${Date.now()}`).
- Requiere definir una política de aislamiento de ambiente (idealmente un ambiente
  de pruebas dedicado y no un sitio demo público compartido con otros equipos/usuarios).
- Requiere acordar con el equipo si se acepta la acumulación de usuarios de prueba en
  el sistema o si se prioriza construir/solicitar un mecanismo de limpieza.

### 3. Cuándo sí aplicaría
La automatización de "New User" sí sería recomendable una vez que:
1. Exista una forma de generar datos verdaderamente únicos por ejecución.
2. Se cuente con un ambiente de pruebas aislado (no el sitio demo público).
3. Se defina una estrategia de limpieza de datos (API, base de datos de prueba, o reseteo periódico).

## Alcance actual recomendado
Mantener el foco de la suite automatizada en los escenarios de bajo riesgo y alto valor
ya cubiertos: login (positivo/negativo) y búsqueda de libros (con/sin resultados), que
no generan datos persistentes ni dependen de aislamiento entre ejecuciones.
