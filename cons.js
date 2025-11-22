if(window.location.pathname.includes("index.html")){
let myinput=document.querySelector("[type=email]");               
let passinput=document.querySelector("[type=password]");
let btn=document.querySelector("#Btn");
let Learn=document.querySelector(".LearN").style="display:none";


document.forms[0].onsubmit=function(e){
  let uservalid=false;
  let passvalid=false;


  if(myinput.value !== "" && passinput.value.length >= 10){
    uservalid=true;
  }
if(passinput.value !== ""){
  passvalid=true;
}
if(uservalid === false || passvalid === false){
  e.preventDefault();
}
};
}
