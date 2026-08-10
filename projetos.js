let contador = 0;
let input=document.getElementById('inputTarefa');
let btnAdd=document.getElementById('btn-add');
let main = document.getElementById('areaLista');

function addTarefa(){
    let valorInput = input.value;

    if((valorInput !=="")&& (valorInput !==null) && (valorInput !== undefined)){
     ++contador;
      let novoIntem=`<div id="${contador}" class="intem">
     
        <div onclick="marcarTarefa(${contador})" class="intem-icone">
        <i id="icone_${contador}" class="mdi mdi-circle-outline"></i>
        </div>
        <div onclick="marcarTarefa(${contador})"  class="intem-nome">
           ${
            valorInput
           }
        </div>
        <div class="intem-botao">
          <button onclick="deletar(${contador})" class="delete"><i class="mdi mdi-delete"></i></button>
        </div>
       </div>`;
       main.innerHTML+=novoIntem;
       input.value="";
       input.focus();
    }
}

function deletar(id){
   var tarefa = document.getElementById(id);
   tarefa.remove();
}

input.addEventListener("keyup", function(evento){
      if(event.keCode ===13){
         event.preventDefault();
       btnAdd.click();
    };
}
)
 function marcarTarefa(id){
   var intem = document.getElementById(id);
   var classe= intem.getAttribute('class');
   console.log(classe);

if(classe=="intem"){
   intem.classList.add('clicado');
   var icone= document.getElementById('icone_'+id);
   icone.classList.remove('mdi-circle-outline');
   icone.classList.add('mdi-check-circle');

    intem.parentNode.appendChild(intem);

}else{
   intem.classList.remove('clicado');
    var icone= document.getElementById('icone_'+id);
   icone.classList.remove('mdi-check-circle');
   icone.classList.add('mdi-circle-outline');
}

 }
