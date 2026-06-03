function compararNumeros(){
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    let num3 = Number(document.getElementById("num3").value);

    let info= "";

    if(num1===num2 || num1===num3 || num2===num3){
        info= "Hay un numero repetido";
    }else{
        let numMayor;
        let numMedio;
        let numMenor;

        if(num1>=num2 && num1>=num3){
            numMayor= num1;
            if(num2>=num3){
                numMedio= num2;
                numMenor= num3;
            }else{
                numMedio= num3;
                numMenor= num2;
            }
        }else if(num2 >= num1 && num2 >= num3){
            numMayor = num2;
            if(num1 >= num3){
                numMedio = num1;
                numMenor = num3;
            }else{
                numMedio = num3;
                numMenor = num1;
            }
        }else{
            numMayor = num3;
            if(num1 >= num2){
                numMedio = num1;
                numMenor = num2;
            }else{
                numMedio = num2;
                numMenor = num1;
            }
        }

        info= `El numero mayor es: ${numMayor}.<br> El numero del centro es: ${numMedio}.<br> El numero menor es: ${numMenor}<br><br>
        De Mayor a menor: ${numMayor}, ${numMedio}, ${numMenor}.<br>
        De menor a mayor: ${numMenor}, ${numMedio}, ${numMayor}.
        `;
    }
    document.getElementById("informacion").innerHTML= info;

}















