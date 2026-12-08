// Lista de invitados - Boda Arbey & Yuli
// Pega este código en Google Sheets: Extensiones → Apps Script.
// Luego: Implementar → Nueva implementación → Aplicación web
//   Ejecutar como: Yo   ·   Quién tiene acceso: Cualquier persona
// Copia la URL que termina en /exec y envíasela a Claude (o pégala en index.html, const SHEET_URL).

const HOJA = 'Confirmaciones';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sh = ss.getSheetByName(HOJA);
    if (!sh) {
      sh = ss.insertSheet(HOJA);
      sh.appendRow(['Fecha y hora', 'Nombre completo', 'Celular', '¿Asiste?', 'N.º personas', 'Mensaje para los novios']);
    }
    const p = e.parameter;
    const limpiar = v => String(v || '').replace(/^[=+\-@]/, "'$&").slice(0, 500);
    sh.appendRow([new Date(), limpiar(p.nombre), limpiar(p.celular), limpiar(p.asiste), Number(p.personas) || 0, limpiar(p.mensaje)]);
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput('La lista de invitados está activa ✅');
}
