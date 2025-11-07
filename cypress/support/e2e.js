// ***********************************************************
// File ini dijalankan secara otomatis sebelum setiap test E2E.
// Kamu bisa gunakan file ini untuk:
// - Mengimpor custom commands
// - Menambahkan konfigurasi global Cypress
// ***********************************************************

// Import plugin agar bisa pakai cy.xpath()
import 'cypress-xpath';

// Import custom commands (kalau belum ada, buat file kosong di cypress/support/commands.js)
import "./commands";

// Contoh konfigurasi global opsional:
before(() => {
  cy.log("🚀 Memulai pengujian E2E...");
});

after(() => {
  cy.log("✅ Semua pengujian selesai.");
});
