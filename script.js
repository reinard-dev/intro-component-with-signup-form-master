const btnEl = document.querySelector("button")
const inputForm = document.querySelectorAll(".input")
const alertContainerEl = document.querySelector("#success-message");
const errors = document.querySelectorAll(".error")
const formEl = document.querySelector("form")



btnEl.addEventListener("click", function(e){
    e.preventDefault();

     let inputValue = true;

    for(let i = 0; i < inputForm.length; i++){

        if(inputForm[i].value === ""){
           inputValue = false;
            errors[i].style.display = "block";
            inputForm[i].style.border = "2px solid red ";
            alertContainerEl.style.display = "none";
        } else {            
             inputValue = true;
            errors[i].style.display = "none";
        }
        if(inputValue){
            setInterval(() => {
                alertContainerEl.style.display = "block";
                formEl.style.display = "none";
                alertContainerEl.classList.add("active");
            }, 100);
            clearInterval();
        }
    }
});

