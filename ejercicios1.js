// const carrito = [];
// const producto1 ={ 
//     nombre: "camiseta",
//     precio: 2.50
// }
// carrito.push(producto1)
// console.log(carrito);

// const producto2 ={ 
//     nombre: "zapatos",
//     precio: 12.50
// }
// carrito.unshift(producto2);
// console.log(carrito);


// // 1. Solicitar tres nombres al usuario para ser guardados en un array y mostrar luego cada uno
import readline from 'readline'

const rl= readline.createInterface({
    input:process.stdin,
    output:process.stdout
});

// let nombres =[];
// rl.question("ingrese el primer nombre:",(nombre1)=>{
//     nombres.push(nombre1);

//     rl.question("ingrese un segundo nombre:",(nombre2)=> {
//     nombres.push(nombre2);
//     })

//     rl.question("ingrese un tercer nombre:",(nombre3)=>{
//     nombres.push(nombre3);

//     console.log("los nombres ingresados son:");
//     console.log("primer nombre:",nombres[0]);
//      console.log("segundo nombre:",nombres[1]);
//       console.log("tercer nombre:",nombres[2]);

//       rl.close();
//     })

// })

// 2. Solicitar al usuario tres números y calcula el promedio
// const numeros = [];
// rl.question("ingrese la primer nota:",(nota1)=> {
//     numeros[0]= parseInt(nota1);

//     rl.question("ingrese el segundo numero:",(nota2)=> {
//     numeros[1]= parseInt(nota2);

//     rl.question("ingrese la tercer nota:",(nota3)=> {
//     numeros[2]= parseInt(nota3);

//     let promedio= (numeros[0] + numeros[1] + numeros[2])/3;
//     console.log(`el promedio es : ${promedio}`);
//         rl.close();
//          })

//      })

// })

// 3. Solicita al usuario las temperaturas de tres días y muestra cuál fue la más alta

const temperaturas = [];

rl.question("Ingrese la temperatura del primer día: ", (t1) => {
  temperaturas[0] = parseFloat(t1);

  rl.question("Ingrese la temperatura del segundo día: ", (t2) => {
    temperaturas[1] = parseFloat(t2);

    rl.question("Ingrese la temperatura del tercer día: ", (t3) => {
      temperaturas[2] = parseFloat(t3);

      // Calcular la más alta
      const maxTemp = Math.max(temperaturas[0], temperaturas[1], temperaturas[2]);

      console.log(`\nLas temperaturas ingresadas fueron: ${temperaturas.join(", ")}`);
      console.log(`La temperatura más alta es: ${maxTemp}`);

      rl.close();
    });
  });
});