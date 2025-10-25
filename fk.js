let scrollup =document.querySelector(".scrollups")


window.addEventListener("scroll",() =>{
    if( window.pageYOffset > 300){
        scrollup.style.display="block"; 
    }
    else{
    scrollup.style.display='none'; 
    }
});


let close= document.querySelector(".cross")

let menubar= document.querySelector(".menu-icon")

let menulist= document.querySelector(".menu-nav")


if(menubar){
    menubar.addEventListener("click" ,()=>{
        menulist.classList.add("show-manu")
    })
    

}
if (close) {
    close.addEventListener("click", () =>{
        menulist.classList.remove("show-manu")

    })
}



 let links= document.querySelectorAll(".links")
  console.log( links.length)
let link = ()=>{
  let menuna=  document.querySelector(".menu-nav")
menuna.classList.remove("show-manu")

}
links.forEach(e => e.addEventListener("click",link))








  var swiper = new Swiper(".mySwiper", {
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },  autoplay:{
        delay:2500,
      },
    grabCursor:true,
    loop: true,
  slidesPerView:"auto",
  centeredSlides:"auto",

  });




