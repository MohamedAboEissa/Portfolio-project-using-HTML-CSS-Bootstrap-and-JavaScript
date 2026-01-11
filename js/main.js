
// ================== Skills =====================
let skillsContent = document.querySelector(".Skills .skills-top")
let skillsSpan = document.querySelectorAll(".Skills .skills-content span")

window.onscroll = function (){
    if(window.scrollY >= skillsContent.offsetTop - 200){
        skillsSpan.forEach(function (span) {
            span.style.width = span.dataset.width;
        });
    }
}

