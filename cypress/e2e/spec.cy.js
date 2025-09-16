
describe('Google Title Test',()=>{
    it('should have title Google',()=>{
        cy.visit("https://www.google.com");
        cy.title().should('eq',"Google");
    })
})