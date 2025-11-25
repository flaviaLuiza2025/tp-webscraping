function raspar(doc){
    let cursos = doc.querySelectorAll(".alert alert-info")
    let div = document.createElement("div")
    cursos.forEach(element => {
        let div = document.createElement
        div.innerHTML = element.innerHTML
    });
    document.body.appendChild(ul)
}

function curso() {
    const url = "https://vestibular.fatec.sp.gov.br/unidades-cursos/escola.asp?c=237";
    const proxy = "https://cors-anywhere.herokuapp.com/";

    fetch(proxy + url)
        .then(r => r.text())
        .then(texto => {
            let parser = new DOMParser();
            let doc = parser.parseFromString(texto, "text/html");
            raspar(doc);
        })
        .catch(err => console.log(err));

}
 

function popularEvento(){
    document.querySelector("#bnt").addEventListener("click", evt =>{
        curso()
    })
}
window.onload = popularEvento