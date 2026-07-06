@login
Feature: Inicio de sesión en demoqa.com/books
  Como usuario registrado de la Book Store
  Quiero iniciar sesión con mis credenciales
  Para poder acceder a mi cuenta y gestionar mis libros

  Background:
    Given que el usuario navega a la página de login

  @smoke @acceso-concedido
  Scenario: Login exitoso con usuario válido previamente creado
    When el usuario ingresa un nombre de usuario y contraseña válidos
    And hace clic en el botón de iniciar sesión
    Then el usuario debe ser redirigido a su página de perfil
    And el nombre de usuario mostrado debe coincidir con el ingresado

  @acceso-denegado
  Scenario: Login fallido con credenciales inválidas
    When el usuario ingresa credenciales inválidas
    And hace clic en el botón de iniciar sesión
    Then el sistema debe mostrar un mensaje de error de credenciales inválidas
    And el usuario debe permanecer en la página de login
