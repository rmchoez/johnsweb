/*Script para placeholder formulario de checkout*/
$(document).ready(function(){
    if($('input[name="firstname"]').length > 0){
        // Establecer el placeholder
        $('input[name="firstname"]').attr('placeholder','Ej: Jose Alberto');
        // Aplicar opacidad al texto del placeholder
        $('input[name="firstname"]').css('opacity', '0.7');
    }    
 
    if($('input[name="company"]').length > 0){
        // Establecer el placeholder
        $('input[name="company"]').attr('placeholder','Ej: Narviz');
        // Aplicar opacidad al texto del placeholder
        $('input[name="company"]').css('opacity', '0.7');
    }

    if($('input[name="city"]').length > 0){
        // Establecer el placeholder
        $('input[name="city"]').attr('placeholder','Ej: Guayaquil');
        // Aplicar opacidad al texto del placeholder
        $('input[name="city"]').css('opacity', '0.7');
    }

    if($('input[name="lastname"]').length > 0){
        // Establecer el placeholder
        $('input[name="lastname"]').attr('placeholder','Ej: Munizaga Estrada');
        // Aplicar opacidad al texto del placeholder
        $('input[name="lastname"]').css('opacity', '0.7');
    }  

    if($('input[name="phone"]').length > 0){
        // Establecer el placeholder
        $('input[name="phone"]').attr('placeholder','Ej: 0986538461');
        // Aplicar opacidad al texto del placeholder
        $('input[name="phone"]').css('opacity', '0.7');
    }    
     
    if($('input[name="address1"]').length > 0){
        // Establecer el placeholder
        $('input[name="address1"]').attr('placeholder','Ej: Av. Primera 506 Entre Calle Segunda y Calle Tercera');
        // Aplicar opacidad al texto del placeholder
        $('input[name="address1"]').css('opacity', '0.7');
        // Agregar texto adicional
        $('div input[name="address1"]').after('Si no ingresa su dirección completa puede atrasar la entrega');
    }
    
    if($('input[name="address2"]').length > 0){
        // Establecer el placeholder
        $('input[name="address2"]').attr('placeholder','Mz y Villa | Bloque o Piso | Referencia de Entrega');
        // Aplicar opacidad al texto del placeholder
        $('input[name="address2"]').css('opacity', '0.7');
    }

    if($('input[name="alias"]').length > 0){
        // Ocultar el campo "Alias"
        $('input[name="alias"]').closest('.form-group').hide();
    }
});
/*Fin script para placeholder formulario de checkout*/

/*Validacion del modulo de transferencia*/
$(document).ready(function () {

    // Validación al hacer clic en el checkbox de términos y condiciones
    $('input[name="conditions_to_approve[terms-and-conditions]"]').click(function () {
        var payment = $('input[name="payment-option"]:checked').data('module-name');
        var valida_payment = $('input[name="validado_comp"]').val();

        console.log('seleccionado ' + payment + ' ' + valida_payment);

        if (payment === 'ps_wirepayment' && valida_payment === '0') {
            alert('Tiene que subir primero el comprobante de transferencia de pago para continuar, en "Adjuntar Comprobante".');
            $("#payment-confirmation > div.ps-shown-by-js > button").attr('disabled', 'disabled');
            return false;
        }

        // Habilitar el botón si es ps_wirepayment y validado o cualquier otro método
        $("#payment-confirmation > div.ps-shown-by-js > button").removeAttr('disabled');
        return true;
    });

});
/*Validacion del modulo de transferencia*/