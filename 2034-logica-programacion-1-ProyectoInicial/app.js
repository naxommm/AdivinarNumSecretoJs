// Proyecto Inicial - Adivina el número secreto

    let numeroMaxPosible = 100;
    let numUsuario = 0;
    let numSecreto = Math.floor(Math.random()*numeroMaxPosible)+1;
    let intentos = 1;
    /* let Vecesintentos = 'vez'; */
    let intentosMaximos = 3;
//Se repite indefinidamente hasta que el usuario adivine el número secreto

console.log(`Número secreto: ${numSecreto}`);

while (numUsuario != numSecreto) {
  numUsuario = parseInt(prompt(`Ingresa un numero entre 1-${numeroMaxPosible}: `));

  console.log(numUsuario);

  //Condicional que verifica el num ingresado
  if (numUsuario == numSecreto) {
    alert(`Adivinaste el numero secreto "${numSecreto}", Lo lograste en ${intentos} ${intentos == 1 ? 'vez' : 'veces'}`);
  } else {
    if (numUsuario < numSecreto) {
      alert("El número secreto es mayor, intenta de nuevo");
    } else {
      alert("El numero es menor, intenta de nuevo");
    }

    //se aumenta el contador de intentos y si es + de 1 intento se cambia a plural
    intentos++;
    
    if (intentos > intentosMaximos) {
      alert(`Has superado el número máximo de intentos ${intentosMaximos}`);
      break;
    }
  }

}