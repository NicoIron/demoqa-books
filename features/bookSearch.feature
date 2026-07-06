@bookSearch
Feature: Búsqueda de libros en demoqa.com/books
  Como usuario de la Book Store
  Quiero buscar libros por palabra clave
  Para encontrar rápidamente el libro que necesito

  Background:
    Given que el usuario navega a la página de libros

  @resultado-encontrado
  Scenario: Búsqueda de libro con palabra clave existente
    When el usuario busca el libro con la palabra clave "Git Pocket Guide"
    Then debe mostrarse al menos un resultado en la tabla de libros
    And el resultado mostrado debe contener la palabra clave buscada

  @resultado-vacio
  Scenario: Búsqueda de libro con palabra clave inexistente
    When el usuario busca el libro con una palabra clave inexistente
    Then la tabla de libros debe mostrar un estado vacío
    And no deben listarse resultados de libros
