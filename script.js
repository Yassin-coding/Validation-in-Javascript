function checkform(){
    var name=document.getElementById("name").value;
    if (name=="" ) {
        document.getElementById("msg1").innerHTML="please enter your name";

    }
    if (name.length<2){
        document.getElementById("msg2").innerHTML="Name is too short";
    }
}