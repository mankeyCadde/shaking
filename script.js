function OnInputSubmit(){
    let inputField = document.getElementById("inputField");
    let inputValue = inputField.value.trim();

    const ErrorMessage = document.getElementById("messageError");


    if(inputValue === ""){
        inputField.classList.add("shake");
        ErrorMessage.style.visibility = "visible";



        setTimeout(function(){
            inputField.classList.remove("shake");
            ErrorMessage.style.visibility = "hidden";
        },600);

    }else{
        alert("the input is valid");
    }
}