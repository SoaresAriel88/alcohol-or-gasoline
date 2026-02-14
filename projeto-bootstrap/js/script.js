function calcularAlcoolGasolina(){
    let precoAlcool = document.getElementById('alcool').value
    let precoGasolina = document.getElementById('gasolina').value

    if(precoAlcool != ""){
        if(precoGasolina != ""){
            const resultado = precoAlcool / precoGasolina;
            if(resultado >= 0.7){
                document.getElementById("resultado").innerHTML = `É melhor usar gasolina`
            } else{
                document.getElementById("resultado").innerHTML = `É melhor usar alcool`

            }
        } else{
            alert("Adicione o preço da gasolina")
        }
    } else{
        alert("Adicione o preço do alcool")
    }


}