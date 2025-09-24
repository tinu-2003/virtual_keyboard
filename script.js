function display (input){
    console.log(input);

    document.getElementById("output").value+=input
    
}

function remove(){
    document.getElementById("output").value=(document.getElementById("output").value).slice(0,-1)
}

function space(){
    document.getElementById("output").value+=" "
}

function tab(){
    document.getElementById("output").value+="   "

}

function dele(){
    document.getElementById("output").value=""

}

function enter(){
    document.getElementById("output").value+='\n'

}