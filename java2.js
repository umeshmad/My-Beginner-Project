let inpit=document.querySelector(".display input");
let buttons=document.querySelector(".buttons");
let string="";

buttons.forEach(buttons=>{
    buttons.addEventListener("click",(e)=>{
        let value = e.target.innerHTML;
        if(value == "="){
            string=eval(string);
            input.value= string;
        }
        else
            string += value;
            input.value=string;
    })
})