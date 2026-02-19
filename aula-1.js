let y = 4; // operador de atribuicao (atrinui valor a algo, por exemplo, uma variavel)
y += 3; // atribuicao usando soma - havera soma ao valor da variavel ja existente
y -= 3; // atribuicao usando subtracao - havera subtracao ao valor ja existente
y *= 3; // atribuicao usando multiplicao - havera multiplicacao ao valor ja existente
y /= 3; // atribuicao usando divisao - havera divisao ao valor ja existente

console.log(y); 
console.log(y+=3);

function soma(){  //exemplo de função de soma
    let x = 3;
    let y = 3;
    total = x+y;
    console.log(total);
 }
soma()

function comparacao1(){  //exemplo de função de comparação simples
    let x = 2;
    let y = 2;
    let resultado = (x==y);
    console.log(resultado);
 }
comparacao1()

function comparacao2(){  //exemplo de função de comparação de valor e tipo
    let x = 2;
    let y = "2";
    let resultado = (x===y);
    console.log(resultado);
 }
comparacao2()

function comparacao3(){  //exemplo de função de comparação de negação
    let x = 2;
    let y = "2";
    let resultado = (x!=y);
    console.log(resultado);
 }
comparacao3()

function comparacao4(){  //exemplo de função de comparação de negação
    let x = 2;
    let y = "2";
    let z = 2;
    let resultado = (x==y) && (x==z);
    console.log(resultado);
 }
comparacao4()

console.log("\n\nExercícios\n")

/* 
-------> principais operadores de atribuicao:
 += (soma)
 -= (subtracao)
 *= (multiplicacao)
 /= (divisao)
 %= (mod - resto da divisao)

-------> principais operadores aritmeticos:
 + (soma)
 - (subtracao)
 * (multiplicacao)
 / (divisao)
 % (mod - resto da divisao)

-------> principais operadores de comparacao: (retornam valores booleanos)
 == (compara se um valor é igual ao outro)
 === (compara se é o mesmo valor e tipo)
 != (negação - se o resultado é diferente)
 !== (compara se é diferente em valor e tipo)
 > (compara se um valor é maior que o outro)
 < (compara se um valor é menor que o outro)
 >= (compara se é maior ou igual a outro)
 <= (compara se é menor ou igual a outro)

-------> principais operadores lógicos: (retornam valores booleanos)
 && (porta and - comparação de duas condições) 
 || (porta ou - comparação de duas condições)
 ! (porta not - comparação de duas condições)

*/

// ---------------- Exercícios ----------------

// 1 - Crie a tabuada de um número da sua escolha e exiba o resultado no console.

let f0 = 4*0
let f1 = 4*1
let f2 = 4*2
let f3 = 4*3
let f4 = 4*4
let f5 = 4*5
let f6 = 4*6
let f7 = 4*7
let f8 = 4*8
let f9 = 4*9
let f10 = 4*10

console.log("4 x 0 = "+ f0)
console.log("4 x 1 = "+ f1)
console.log("4 x 2 = "+ f2)
console.log("4 x 3 = "+ f3)
console.log("4 x 4 = "+ f4)
console.log("4 x 5 = "+ f5)
console.log("4 x 6 = "+ f6)
console.log("4 x 7 = "+ f7)
console.log("4 x 8 = "+ f8)
console.log("4 x 9 = "+ f9)
console.log("4 x 10 = "+ f10)

// tabuada automatizada

let mult = 4;

for(let x = 0; x<=10; x++){
    console.log(4*x)
}