/// <reference types="cypress" />

/**
 * PRUEBAS DE API - demoblaze.com
 * Opción 1 - Pruebas de Servicios REST
 *
 * Endpoints:
 * - POST https://api.demoblaze.com/signup  → Registro de usuario
 * - POST https://api.demoblaze.com/login   → Inicio de sesión
 *
 * Casos de prueba:
 * 1. Crear un nuevo usuario al registrarse
 * 2. Intentar crear un usuario ya existente
 * 3. Usuario y contraseña correcta al iniciar sesión
 * 4. Usuario y contraseña incorrecta al iniciar sesión
 */

// Generamos un usuario único para evitar colisiones entre ejecuciones
const TIMESTAMP = Date.now()
const USUARIO_NUEVO = `testuser_${TIMESTAMP}`
const USUARIO_EXISTENTE = 'admin'       // usuario conocido que ya existe
const PASSWORD_VALIDA = 'Test1234!'
// demoblaze guarda la contraseña tal como la recibe en /signup.
// El endpoint /login espera la contraseña en base64, por eso
// registramos el usuario con la contraseña ya en base64 para que coincidan.
const PASSWORD_BASE64 = btoa(PASSWORD_VALIDA)
const BASE_URL_API = 'https://api.demoblaze.com'

describe('Pruebas de API - demoblaze.com', () => {

  // ═══════════════════════════════════════════
  // ENDPOINT: /signup  — Registro de usuarios
  // ═══════════════════════════════════════════
  describe('POST /signup — Registro de Usuario', () => {

    it('TC01 - Registro exitoso de un nuevo usuario', () => {
      cy.log(`📋 Registrando nuevo usuario: ${USUARIO_NUEVO}`)

      cy.request({
        method: 'POST',
        url: `${BASE_URL_API}/signup`,
        headers: { 'Content-Type': 'application/json' },
        body: {
          username: USUARIO_NUEVO,
          password: PASSWORD_BASE64   // guardamos en base64 para que login coincida
        },
        failOnStatusCode: false
      }).then((response) => {
        cy.log('📤 Request Body:', JSON.stringify({ username: USUARIO_NUEVO, password: PASSWORD_BASE64 }))
        cy.log('📥 Status Code:', response.status)
        cy.log('📥 Response Body:', JSON.stringify(response.body))

        // Validaciones
        expect(response.status).to.eq(200)

        // La API retorna null en el body cuando el registro es exitoso
        // o un objeto vacío / sin "errorMessage"
        if (response.body !== null && typeof response.body === 'object') {
          expect(response.body).to.not.have.property('errorMessage')
        }

        cy.log('✅ TC01 PASSED - Nuevo usuario registrado correctamente')
      })
    })


    it('TC02 - Registro fallido con usuario ya existente', () => {
      cy.log(`📋 Intentando registrar usuario existente: ${USUARIO_EXISTENTE}`)

      cy.request({
        method: 'POST',
        url: `${BASE_URL_API}/signup`,
        headers: { 'Content-Type': 'application/json' },
        body: {
          username: USUARIO_EXISTENTE,
          password: PASSWORD_VALIDA
        },
        failOnStatusCode: false
      }).then((response) => {
        cy.log('📤 Request Body:', JSON.stringify({ username: USUARIO_EXISTENTE, password: PASSWORD_VALIDA }))
        cy.log('📥 Status Code:', response.status)
        cy.log('📥 Response Body:', JSON.stringify(response.body))

        // La API retorna 200 con un mensaje de error en el body
        expect(response.status).to.eq(200)
        expect(response.body).to.have.property('errorMessage')
        expect(response.body.errorMessage).to.equal('This user already exist.')

        cy.log('✅ TC02 PASSED - API respondió correctamente al usuario duplicado')
        cy.log(`   → errorMessage: "${response.body.errorMessage}"`)
      })
    })

  })


  // ═══════════════════════════════════════════
  // ENDPOINT: /login  — Inicio de sesión
  // ═══════════════════════════════════════════
  describe('POST /login — Inicio de Sesión', () => {

    before(() => {
      // Registrar el usuario con contraseña en base64 (mismo formato que usa /login)
      cy.log(`🔧 Pre-condición: Registrando usuario para pruebas de login: ${USUARIO_NUEVO}`)
      cy.request({
        method: 'POST',
        url: `${BASE_URL_API}/signup`,
        headers: { 'Content-Type': 'application/json' },
        body: { username: USUARIO_NUEVO, password: PASSWORD_BASE64 },
        failOnStatusCode: false
      })
    })


    it('TC03 - Login exitoso con credenciales correctas', () => {
      cy.log(`📋 Login con usuario: ${USUARIO_NUEVO}`)

      cy.request({
        method: 'POST',
        url: `${BASE_URL_API}/login`,
        headers: { 'Content-Type': 'application/json' },
        body: {
          username: USUARIO_NUEVO,
          password: PASSWORD_BASE64
        },
        failOnStatusCode: false
      }).then((response) => {
        cy.log('📤 Request Body:', JSON.stringify({ username: USUARIO_NUEVO, password: PASSWORD_BASE64 }))
        cy.log('📥 Status Code:', response.status)
        cy.log('📥 Response Body:', JSON.stringify(response.body))

        expect(response.status).to.eq(200)

        // Login exitoso retorna un token (string que contiene "Auth_token:")
        expect(response.body).to.be.a('string')
        expect(response.body).to.include('Auth_token:')

        cy.log('✅ TC03 PASSED - Login exitoso, token recibido')
        cy.log(`   → Token: ${response.body}`)
      })
    })


    it('TC04 - Login fallido con contraseña incorrecta', () => {
      const passwordIncorrectaBase64 = btoa('contraseña_incorrecta_xyz')

      cy.log(`📋 Login con contraseña incorrecta para usuario: ${USUARIO_NUEVO}`)

      cy.request({
        method: 'POST',
        url: `${BASE_URL_API}/login`,
        headers: { 'Content-Type': 'application/json' },
        body: {
          username: USUARIO_NUEVO,
          password: passwordIncorrectaBase64
        },
        failOnStatusCode: false
      }).then((response) => {
        cy.log('📤 Request Body:', JSON.stringify({ username: USUARIO_NUEVO, password: passwordIncorrectaBase64 }))
        cy.log('📥 Status Code:', response.status)
        cy.log('📥 Response Body:', JSON.stringify(response.body))

        expect(response.status).to.eq(200)

        // Login fallido: la API retorna null o un errorMessage
        if (response.body !== null && typeof response.body === 'object') {
          expect(response.body).to.have.property('errorMessage')
        } else {
          // Si retorna null, también es válido indicar fallo de autenticación
          expect(response.body).to.be.null
        }

        cy.log('✅ TC04 PASSED - Login fallido correctamente con credenciales incorrectas')
      })
    })


    it('TC05 - Login fallido con usuario inexistente', () => {
      const usuarioInexistente = `noexiste_${Date.now()}`
      const passwordBase64 = btoa('cualquier_pass')

      cy.log(`📋 Login con usuario inexistente: ${usuarioInexistente}`)

      cy.request({
        method: 'POST',
        url: `${BASE_URL_API}/login`,
        headers: { 'Content-Type': 'application/json' },
        body: {
          username: usuarioInexistente,
          password: passwordBase64
        },
        failOnStatusCode: false
      }).then((response) => {
        cy.log('📤 Request Body:', JSON.stringify({ username: usuarioInexistente, password: passwordBase64 }))
        cy.log('📥 Status Code:', response.status)
        cy.log('📥 Response Body:', JSON.stringify(response.body))

        expect(response.status).to.eq(200)

        // Verificamos que NO retorna un token válido
        const bodyText = JSON.stringify(response.body)
        expect(bodyText).to.not.include('Auth_token:')

        cy.log('✅ TC05 PASSED - Acceso denegado para usuario inexistente')
      })
    })

  })

})
