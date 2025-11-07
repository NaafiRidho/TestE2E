describe("Filter Event Test", () => {
  it("Should filter event list and open Info tab", () => {
    // 1️⃣ Buka halaman admin event
    cy.visit(
      "https://front-end-acara-tan.vercel.app/admin/event?limit=8&page=1&search="
    );

    // 2️⃣ Set ukuran jendela
    cy.viewport(550, 696);

    // 3️⃣ Isi username
    cy.get('input[name="identifier"]')
      .should("be.visible")
      .clear()
      .type("Naafi");

    // 4️⃣ Isi password
    cy.get('input[name="password"]')
      .should("be.visible")
      .clear()
      .type("Handayani03");

    // 5️⃣ Klik tombol login
    cy.get('button[type="submit"]').click();

    // 6️⃣ Tunggu halaman event muncul
    cy.url().should("include", "/admin/event");
    cy.wait(3000); // beri waktu render penuh

    // 7️⃣ Fokuskan ke input pencarian
    cy.xpath("(//input[@type='text'])[1]").should("be.visible").as("searchBox");

    // 8️⃣ Ketik kata kunci pencarian
    cy.get("@searchBox").click().clear();
    cy.wait(500);
    cy.get("@searchBox").type("Bermain", { delay: 100 });

    // 9️⃣ Tunggu hasil pencarian muncul
    cy.xpath(
      "//span[normalize-space()='Bermain Game Hingga Menjadi Developer']",
      { timeout: 15000 }
    )
      .should("be.visible")
      .click({ force: true }); // klik judul event agar modal/tab Info muncul
  });
});
