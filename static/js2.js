
let btn1 = document.querySelector("#btn1");
let box2 = document.querySelector("#box2");
let html1 = document.querySelector("#html1");
let css1 = document.querySelector("#css1");
let js1 = document.querySelector("#js1");
let git1 = document.querySelector("#git1");
let sql1 = document.querySelector("#sql1");
let cmd1 = document.querySelector("#cmd1");
let nt1 = document.querySelector("#nt1")
let main1 = document.querySelector("#main1");


btn1.addEventListener("click", () =>{
    box2.classList.toggle("show1");
    html1.classList.toggle("dis1");
    css1.classList.toggle("dis1");
    js1.classList.toggle("dis1");
    git1.classList.toggle("dis1");
    sql1.classList.toggle("dis1");
    cmd1.classList.toggle("dis1");
    nt1.classList.toggle("dis1");
    main1.classList.toggle("dis1");
});
