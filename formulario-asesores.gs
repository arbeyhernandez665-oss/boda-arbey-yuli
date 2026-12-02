function crearFormulario() {
  const form = FormApp.create('Registro de asesores');
  form.setDescription('Por favor completa tus datos. La información es confidencial.');
  form.setConfirmationMessage('¡Gracias! Tus datos quedaron registrados.');
  form.setPublishingSummary(false);
  form.setShowLinkToRespondAgain(false);

  form.addTextItem().setTitle('Nombre completo').setRequired(true);

  form.addTextItem().setTitle('Cédula').setRequired(true)
    .setValidation(FormApp.createTextValidation()
      .setHelpText('Escribe solo números, sin puntos ni espacios.')
      .requireTextMatchesPattern('^[0-9]{5,10}$').build());

  form.addTextItem().setTitle('Teléfono (celular)').setRequired(true)
    .setValidation(FormApp.createTextValidation()
      .setHelpText('Celular de 10 dígitos, sin espacios. Ej: 3001234567')
      .requireTextMatchesPattern('^3[0-9]{9}$').build());

  form.addTextItem().setTitle('Correo electrónico').setRequired(true)
    .setValidation(FormApp.createTextValidation()
      .setHelpText('Escribe un correo válido.')
      .requireTextIsEmail().build());

  const hoja = SpreadsheetApp.create('Registro de asesores (respuestas)');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, hoja.getId());

  try { form.setPublished(true); } catch (e) {}

  let link = form.getPublishedUrl();
  try { link = form.shortenFormUrl(link); } catch (e) {}

  Logger.log('LINK PARA WHATSAPP: ' + link);
  Logger.log('HOJA DE RESPUESTAS: ' + hoja.getUrl());
  Logger.log('EDITAR FORMULARIO: ' + form.getEditUrl());
}
