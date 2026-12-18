let bulb=document.querySelector("bulb");
let btn=document.querySelector("button");

let toggle=false;

btn.addEventListener("click",()=>{
    if(toggle){
        bulb.style.backgroundColor="yellow";
        toggle=false;
    }else{
        bulb.style.backgroundColor="transparent";
        toggle=true;
    }
});
btn.addEventListener("click",()=>{
    bulb.classList.toggle("on");
});