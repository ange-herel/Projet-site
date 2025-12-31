const body=document.body;
const openSidebar=document.querySelector("#openSidebar");
const closeSidebar= document.querySelector('#closeSidebar');
const toggletheme=document.querySelector(".toggle-theme");
const sidebar=document.querySelector(".main-sidebar");
const light=toggletheme.children[0];
const dark=toggletheme.children[1];
const percentage=document.querySelectorAll(".percentage p");
/*openSidebar.addEventListener('click',()=>{
    sidebar.style.left="0%";
});*/
closeSidebar.addEventListener('click',()=>{
    sidebar.style.left="-100%"
});
toggletheme.addEventListener('click',changeTheme)
function changeTheme(){
    if(body.classList.contains('dark-mode')){
           lightMode();
    }
    else if(!body.classList.contains('dark-node')) {
             darkmode();
    }
}
if(window.matchMedia('(prefers-color-schema;dark)').matches){
    darkmode();
}
function lightMode(){
      body.classList.remove('dark-mode');
      light.classList.add('active');
      dark.classList.remove('active');
}
function darkmode(){
       body.classList.add('dark-mode');
      light.classList.remove('active');
      dark.classList.add('active');
}
percentage.forEach((e,i) =>{
    let val=parseInt(e.textContent);
    console.log(val);
    let circle=document.getElementById(`circle${i+1}`);
    let r =circle.getAttribute('r');
    let circ=Math.PI *2 *r;
    let counter =0;
    let fillvalue=(circ*(100-val))/100;
    setInterval(()=>{
        if(counter==val){
            clearInterval();
        }
        else {
            counter+=1;
            e.innertext=counter+'%';
            circle.style.strokeDashoffset=fillvalue;
        }
    },1000/val);
});
