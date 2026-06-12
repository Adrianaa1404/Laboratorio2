function calcular() {
    // Declarar variables
    let precio = parseFloat(document.getElementById("producto").value);
    let cantidad = parseInt(document.getElementById("cantidad").value);

    // Funciones de cálculo
    let subtotal = precio * cantidad;
    let iva = subtotal * 0.12;
    let total = subtotal + iva;

    // Mostrar resultado
    document.getElementById("resultado").innerHTML =
        "Subtotal: Q" + subtotal.toFixed(2) + "<br>" +
        "IVA (12%): Q" + iva.toFixed(2) + "<br>" +
        "Total: Q" + total.toFixed(2);
}
