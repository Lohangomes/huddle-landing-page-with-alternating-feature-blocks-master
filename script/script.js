const header = document.getElementById("cabecalho")


function ativarCabecalho(event){

  const scrollY = window.pageYOffset
  if(scrollY > 20){
    header.classList.add("ativo")
  } else {
    header.classList.remove("ativo")
  }

}

document.addEventListener("scroll" , ativarCabecalho)