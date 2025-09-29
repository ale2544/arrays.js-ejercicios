const numero =[10,20,30,40,50];

const meses= new Array('enero','febrero','marzo');

const deTodo=['hola',10,null,true,{nombre:'juan',trabajo:'programador'},[1,2,3]];

// console.log(deTodo[5][1]);
// modificamos los valores de un arreglo
// numeros[1]=80;
// console.log(numeros);

meses.push('abril');
console.log(meses);

meses.pop();
console.log(meses);

meses.shift();
console.log(meses);

meses.unshift('enero');
console.log(meses);

for(i=0;i<meses.length;i++){
    console.log(meses[i]);
}

numero.splice(2,0,100);
console.log(numero);

// Imprimir el primer y el ultimo día de la semana
const dias =["lunes","martes","miercoles","jueves","viernes","sabado","domingo"];
let primer = dias[0];
let ultimo = dias[6];
console.log(ultimo);