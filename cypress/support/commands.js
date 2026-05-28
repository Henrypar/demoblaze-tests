// cypress/support/commands.js
// Comandos personalizados para demoblaze.com

/**
 * Comando: agregarProductoAlCarrito
 * Navega a un producto por nombre y lo agrega al carrito
 */
Cypress.Commands.add('agregarProductoAlCarrito', (nombreProducto) => {
  cy.log(`🛒 Agregando al carrito: ${nombreProducto}`)
  cy.contains('.card-title a', nombreProducto).click()
  cy.get('.name', { timeout: 10000 }).should('contain', nombreProducto)
  cy.contains('a', 'Add to cart').click()
  cy.on('window:alert', (text) => {
    expect(text).to.equal('Product added.')
  })
  cy.wait(1500)
})

/**
 * Comando: irAlCarrito
 * Navega a la página del carrito
 */
Cypress.Commands.add('irAlCarrito', () => {
  cy.get('#cartur').click()
  cy.get('#tbodyid', { timeout: 10000 }).should('be.visible')
})

/**
 * Comando: completarFormularioCompra
 * Llena el modal de compra con los datos del objeto pasado
 */
Cypress.Commands.add('completarFormularioCompra', (datos) => {
  cy.contains('button', 'Place Order').click()
  cy.get('#orderModal', { timeout: 10000 }).should('be.visible')
  cy.get('#name').type(datos.nombre)
  cy.get('#country').type(datos.pais)
  cy.get('#city').type(datos.ciudad)
  cy.get('#card').type(datos.tarjeta)
  cy.get('#month').type(datos.mes)
  cy.get('#year').type(datos.anio)
  cy.contains('button', 'Purchase').click()
})
