let arr=[
    {
        name: "Riya",
        age:24,

    },
    {
        name:"Suyash",
        age:24,
    },
    {
        name:"Ravi",
        age:24,
    },
    {
        name:"Vedant",
        age:24,
    },
];

let main=document.querySelector("main");

arr.forEach((val)=>{
    main.innerHTML+=`<div class="user-card">
        <div class="text">
            <h1>${val.name}</h1>
        </div>

        <div class="btns">
            <button id="edit">Edit</button>
            <button>Del</button>
        </div>
    </div>`;
            
        });
