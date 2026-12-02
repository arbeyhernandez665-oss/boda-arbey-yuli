// Crea el formulario "Registro de asesores" y la hoja donde llegan las respuestas.
// Uso: en script.google.com pegar todo este codigo, elegir "crearFormulario" y tocar Ejecutar.
function crearFormulario() {
  var form = FormApp.create('Registro de asesores');
  form.setDescription('Por favor completa tus datos. La información es confidencial.');
  form.setConfirmationMessage('¡Gracias! Tus datos quedaron registrados.');

  form.addTextItem().setTitle('Nombre completo').setRequired(true);
  form.addTextItem().setTitle('Código de asesor').setRequired(true);

  var cedula = form.addTextItem().setTitle('Cédula').setRequired(true);
  var telefono = form.addTextItem().setTitle('Teléfono celular').setRequired(true);
  var correo = form.addTextItem().setTitle('Correo electrónico').setRequired(true);

  // Validaciones: si alguna falla, el formulario igual queda creado.
  intentar(function () {
    cedula.setValidation(FormApp.createTextValidation()
      .setHelpText('Escribe solo números, sin puntos ni espacios.')
      .requireNumber().build());
  });
  intentar(function () {
    telefono.setValidation(FormApp.createTextValidation()
      .setHelpText('Celular de 10 dígitos, sin espacios. Ej: 3001234567')
      .requireTextMatchesPattern('3[0-9]{9}').build());
  });
  intentar(function () {
    correo.setValidation(FormApp.createTextValidation()
      .setHelpText('Escribe un correo válido.')
      .requireTextIsEmail().build());
  });

  // Privacidad: los asesores no ven las respuestas de los demas.
  intentar(function () { form.setPublishingSummary(false); });
  intentar(function () { form.setShowLinkToRespondAgain(false); });

  var hoja = SpreadsheetApp.create('Registro de asesores (respuestas)');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, hoja.getId());

  intentar(function () { form.setPublished(true); });

  var link = form.getPublishedUrl();
  intentar(function () { link = form.shortenFormUrl(link); });

  Logger.log('LINK PARA WHATSAPP: ' + link);
  Logger.log('HOJA DE RESPUESTAS: ' + hoja.getUrl());
  Logger.log('EDITAR FORMULARIO: ' + form.getEditUrl());
}

function intentar(paso) {
  try { paso(); } catch (e) { Logger.log('Aviso (no grave): ' + e.message); }
}
