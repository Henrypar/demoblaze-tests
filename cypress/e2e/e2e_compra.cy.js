/// <reference types="cypress" />

/**
 * PRUEBA E2E - Flujo de Compra en demoblaze.com
 * Opción 1 - Automatización E2E
 *
 * Flujo:
 * 1. Agregar dos productos al carrito
 * 2. Visualizar el carrito
 * 3. Completar el formulario de compra
 * 4. Finalizar la compra
 */

describe('Flujo de Compra E2E - demoblaze.com', () => {

  const PRODUCTOS = {
    primero: 'Samsung galaxy s6',
    segundo: 'Nokia lumia 1520'
  }

  const DATOS_COMPRA = {
    nombre: 'Juan Pérez',
    pais: 'Ecuador',
    ciudad: 'Cuenca',
    tarjeta: '4111111111111111',
    mes: '12',
    anio: '2025'
  }

  beforeEach(() => {
    cy.visit('/')
    // Esperar a que la página cargue los productos
    cy.get('.card-title', { timeout: 15000 }).should('be.visible')
  })

  it('TC01 - Agregar dos productos al carrito y completar compra', () => {

    // ─────────────────────────────────────────
    // PASO 1: Agregar primer producto al carrito
    // ─────────────────────────────────────────
    cy.log('📦 PASO 1: Agregar primer producto - ' + PRODUCTOS.primero)

    cy.contains('.card-title a', PRODUCTOS.primero).click()
    cy.get('.name', { timeout: 10000 }).should('contain', PRODUCTOS.primero)
    cy.contains('a', 'Add to cart').click()

    // Aceptar el alert de confirmación
    cy.on('window:alert', (alertText) => {
      expect(alertText).to.equal('Product added.')
    })
    cy.wait(1500)

    // Volver al inicio para agregar el segundo producto
    cy.get('#navbarExample').contains('Home').click()
    cy.get('.card-title', { timeout: 15000 }).should('be.visible')

    // ─────────────────────────────────────────
    // PASO 2: Agregar segundo producto al carrito
    // ─────────────────────────────────────────
    cy.log('📦 PASO 2: Agregar segundo producto - ' + PRODUCTOS.segundo)

    cy.contains('.card-title a', PRODUCTOS.segundo).click()
    cy.get('.name', { timeout: 10000 }).should('contain', PRODUCTOS.segundo)
    cy.contains('a', 'Add to cart').click()

    cy.on('window:alert', (alertText) => {
      expect(alertText).to.equal('Product added.')
    })
    cy.wait(1500)

    // ─────────────────────────────────────────
    // PASO 3: Visualizar el carrito
    // ─────────────────────────────────────────
    cy.log('🛒 PASO 3: Visualizar el carrito')

    cy.get('#cartur').click()
    cy.url().should('include', 'cart')
    cy.get('#tbodyid', { timeout: 10000 }).should('be.visible')

    // Verificar que los dos productos están en el carrito
    cy.get('#tbodyid tr').should('have.length.at.least', 2)
    cy.get('#tbodyid').should('contain', PRODUCTOS.primero)
    cy.get('#tbodyid').should('contain', PRODUCTOS.segundo)

    // Verificar que el total es mayor a 0
    cy.get('#totalp').invoke('text').then((total) => {
      cy.log('Total del carrito: $' + total)
      expect(parseInt(total)).to.be.greaterThan(0)
    })

    // ─────────────────────────────────────────
    // PASO 4: Completar formulario de compra
    // ─────────────────────────────────────────
    cy.log('📝 PASO 4: Completar formulario de compra')

    cy.contains('button', 'Place Order').click()
    cy.get('#orderModal', { timeout: 10000 }).should('be.visible')

    cy.get('#name').type(DATOS_COMPRA.nombre)
    cy.get('#country').type(DATOS_COMPRA.pais)
    cy.get('#city').type(DATOS_COMPRA.ciudad)
    cy.get('#card').type(DATOS_COMPRA.tarjeta)
    cy.get('#month').type(DATOS_COMPRA.mes)
    cy.get('#year').type(DATOS_COMPRA.anio)

    // ─────────────────────────────────────────
    // PASO 5: Finalizar la compra
    // ─────────────────────────────────────────
    cy.log('✅ PASO 5: Finalizar la compra')

    cy.contains('button', 'Purchase').click()

    // Verificar confirmación de compra
    cy.get('.sweet-alert', { timeout: 15000 }).should('be.visible')
    cy.get('.sweet-alert h2').should('contain', 'Thank you for your purchase!')

    // Capturar y loguear el número de pedido
    cy.get('.sweet-alert p.lead').invoke('text').then((confirmacion) => {
      cy.log('✅ Confirmación de compra: ' + confirmacion)
      expect(confirmacion).to.include('Id:')
      expect(confirmacion).to.include('Amount:')
    })

    // Cerrar la confirmación
    cy.get('.sweet-alert .confirm').click()
    cy.log('🎉 Compra finalizada exitosamente')
  })


  it('TC02 - Verificar que el carrito persiste los productos agregados', () => {
    cy.log('🔍 TC02: Verificar persistencia del carrito')

    // Agregar un producto
    cy.contains('.card-title a', PRODUCTOS.primero).click()
    cy.get('.name', { timeout: 10000 }).should('be.visible')
    cy.contains('a', 'Add to cart').click()
    cy.wait(1500)

    // Ir al carrito y verificar
    cy.get('#cartur').click()
    cy.get('#tbodyid', { timeout: 10000 }).should('be.visible')
    cy.get('#tbodyid tr').should('have.length.at.least', 1)
    cy.get('#tbodyid').should('contain', PRODUCTOS.primero)
  })

})
