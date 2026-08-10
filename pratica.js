//o innerhtml icorpora html dentro do javascript
document.getElementById("texto").innerHTML="Vamospracima";
// as funcoes servem para difinir funcoes
 function Minhafuncao(){
    document.write("4+5");
 }

 console.log('5+5');
var d = 1;
var f = 3;
console.log('d+f');
//variaveis 
// primeiro que se chama var
var pote="doces";
alert (pote);
var g,r,v;
var g=2;
var r=4;
 v= g+r;
alert(v);
//atribuicao de valores 
var nome, sobrenome, nomeCompleto;

nome= "Anibal";
sobrenome="mutevui";
nomeCompleto=nome+""+sobrenome;

document.getElementById("text").innerHTML="nomeCompleto";
//let 
let pessoa="Nielson";
//o let usamos para nao termos a repeticao de variaveis 
let b=29;
{
    let b=29;
}
document.getElementById("text").innerHTML="b";
//cont
// o const e uma coisa que nao muda e uma constante
// o const serve para uma unica coisa nao muda se for numero sera numero se texto sera texto nao obedece mudancas

 //operadores
 //1 operadores matematicos 
 var valor1, valor2, total;
 valor1=5;
 valor2=4;

 total=valor1+valor2;
 alert(total);
 //incremeto 
 total=++valor1;
 alert('o valor1 ficou:'+valor1);
 //decremeto
 total=--valor1;
 alert(total);
//2 operadores de atribuicao 
// atribuicao e o igual quando quers que atribuir um resultado a variavael
//para fazer uma comparacao juntamos dois iguais 
total=(valor1==valor2);
//para verificar se os valores sao da mesma especies valores e valores nao valor e texto colocamos tres iguais
total=(valor1===valor2);
//nao igual ou diferente
total=(valor1!=valor2);
//menor e maior ,maior ou igual e menor ou igual
total(valor1<valor2);
total(valor1>valor2);
total(valor1<=valor2);
total(valor1>=valor2); 
//operador ternario
var idade, eleitor;
idade=18;
eleitor=(idade<18) ? "Nao, eleitor":"sim, eleitor";
alert('a resposta e:'+eleitor);
//3 operadores logicos
resultados=(idade>60 && idade < 70);
alert(resultados);
resultados=!(idade ===65 || idade ===72);
alert(resultados); 
// && significa e || significa ou e ! e negacao 

//funcoes
function soma(valor3,valor4){
    return valor3+ valor4;
}
document.getElementById("texto").innerHTML=soma(19,25);
//tambem e possivel colocar em var
var total=soma(24,55);

function realParaDolar(real, cotacaoDolar){
  return real*cotacaoDolar;
}
document.getElementById("text").innerHTML=realParaDolar(10, 5.08)
var total=realParaDolar(19*12)

function alertHello(){
    alert("Ola pessoal");
}

function paraCelsius(valorFahrenheit){
return(5/9) * (valorFahrenheit-32);
}
var x=paraCelsius(77)
alert("A temperatura e de "+x+"grau celcios");

// objetos 
const carro={
    marca:"Ford",
    ano:"2014",
    busina:function(){aler(biii)
    }
   
    
}

//eventos
function eventoClick(){
    document.body.style.backgroundColor="azure";
}
 function eventoDBlclick(){
    alert('evento de clik duplo')
 }

 function viraVermelho(){
    let div = document.getElementById("teste");
    div.style.backgroundColor="red";
 }
 function viraPreto(){
    let div = document.getElementById("teste");
    div.style.backgroundColor="black";
 }
  function limpaTexto(){
    document.getElementById("campoTexto").value = "";
  }
  function mudou(){
    console.log('mudou');
  }
  function eventoCor(){
    document.body.style.backgroundColor="green";
    
  }
  function teclaPressionada(){
     let input = document.getElementById("campoTexto").value;
    console.log(input);
 }
  //array
  const lista=[];
  lista[0]="arroz";
  lista[1]="feijao";
  lista[2]="macarao";
  lista[3]="leite";
  let x=lista[3];
  alert(x);

  const individuo= ["vasco", "massingue", 20];//arrray
  const Individuo={nome:"vasco", sobrenome:"massingue", idade:20}// objetp
  Individuo.nome;//objeto
  individuo[0]//array

 alert (individuo.length);
 //para adicionar mas um intem no final usamos os puch e a outra forma e
 pessoa[pessoa.length]="casado";
individuo.pop();
 documente.getElementById("texto").innerHTML=individuo.join(" * ");
 //o pop remove e o puch adiciona e o schift ele remove o primeiro intem da matrix
 //fuzao de matrizes 
  const jogadores=[
    "riabamar",
    "neymar",
  ]
  const craques = jogadores.slice(1);
  const jogOrdem= jogadores.sort();
  const numeros = [30, 44, 52, 100, 10,  1];
  numeros.sort(function(a,b){return a-b});
//para captar o maior valor da matriz
  function MaiorNumero(array){
    return Math.max.apply(null, array);
  }
   // para filtrar detro de matrizes 
   const maior20=numeros.filter(filtragem);
//colocar data e ano com variaveis 
   let data = new Date();
    let dataMc =dataLocalString ('pt-BR',{datastyle:'short'});
    console.log(dataMc);
   