// cypress/e2e/login.cy.js

describe('Pengujian E2E Login', () => {
  const baseUrl = 'https://front-end-acara-tan.vercel.app';

  it('Login Test', () => {
    // 1. Buka halaman login
    cy.visit(`${baseUrl}/auth/login`);
    cy.viewport(550, 692);

    // 2. Isi username
    cy.get('input[name="identifier"]')
      .should('be.visible')
      .clear()
      .type('Naafi');

    // 3. Isi password
    cy.get('input[name="password"]')
      .should('be.visible')
      .clear()
      .type('Handayani03');

    // 4. Klik tombol login
    cy.get('button[type="submit"]').click();

    // 5. Scroll ke atas (jika dibutuhkan)
    cy.window().then((win) => {
      win.scrollTo(0, 0);
    });

    // 6. Klik elemen utama setelah login (simulasi navigasi halaman)
    cy.get('main div.md\\:p-6 > div').click({ force: true });

    // 7. Klik bagian konten berita (seperti yang ada di test Selenium)
    cy.get('.mb-16:nth-child(2) > .mb-2').click({ force: true });

    // 8. Verifikasi teks “Berita Tech” muncul
    cy.get('.mb-16:nth-child(2) .flex:nth-child(3) .line-clamp-1')
      .should('contain.text', 'Berita Tech');
  });
});
