function velocidadeMédia() {
    var v1 = document.getElementById("vm vei");
    var v2 = document.getElementById("vm vef");
    var v3 = document.getElementById("vm vt");

    var u1 = document.getElementById("vm uei");
    var u2 = document.getElementById("vm uef");
    var u3 = document.getElementById("vm ut")

    var vei = Number(v1.value);
    var vef = Number(v2.value);
    var vt = Number(v3.value);

    var uei = u1.value
    var uef = u2.value
    var ut = u3.value

    var mensagem = ""
    var parágrafo = document.getElementById("f1 r");

    var deltaS = vef - vei
    var deltaT = vt

    if ((ut == "s") && (uei == "m" && uef == "m")) {
        mensagem = `${deltaS / deltaT} m/s`
    }
    parágrafo.innerText = mensagem
}