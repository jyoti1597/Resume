const showMenu = (toogleId, navId)=>{
    const toggle = document.getElementById(toogleId),
    nav = document.getElementById(navId)


    //Validate that variable exit
    if(toggle && nav){
        toggle.addEventListener('click', ()=>{
            // we add the show-menu class to the div  tag nav_menu class

            nav.classList.toggle('show-menu')
        });
    }
}

showMenu('nav-toggle', 'nav-menu')


/*====================Remove Menu Mobile================*/
const navLink = document.querySelectorAll('.nav_link')

function linkAction(){
    const navMenu = document.getElementById('nav-menu');
    //When we click on each nav_link, we remove the show-menu class
    navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))


/*====================show scroll top================*/
function scrollTop(){
    const scrollTop = document.getElementById('scroll-top');
    //When the scroll is higher than 560 viewPort height, add the scroll
    if(this.scrollY >= 200) scrollTop?.classList.add('show-scroll'); else scrollTop?.classList.remove('show-scroll')
}
window.addEventListener('scroll', scrollTop)

/*====================Dark light theme================*/


const themeButton = document.getElementById('theme-button')

themeButton.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme')
})

/*====================Reduce  the size and print on an a4 sheet================*/
function scaleCv(){
    document.body.classList.add('scale-cv');
}
/*====================Remove the size when the cv is downloaded================*/
function removeScale(){
    document.body.classList.remove('scale-cv')
}
/*====================Generate Pdf================*/
const areaCv = document.getElementById('area-cv');
const resumeButton = document.getElementById('resume-button');

if(resumeButton != ''){
    console.log("Button clicked");
}
else{
    console.log("not Button clicked");
}

const opt = {
    margin: 0,
    filename: 'myResume.pdf',
    image: { type: 'jpeg', quality: 0.98 },
    html2canvas: { scale: 4 },
    jsPDF: { format: 'a4', orientation: 'portrait' }
};

function scaleCv(){
    document.body.classList.add('scale-cv');
}

function removeScale(){
    document.body.classList.remove('scale-cv');
}

function generateResume(){
    html2pdf().set(opt).from(areaCv).save();
    console.log("pdf genrate");
}

resumeButton.addEventListener('click', () => {
    scaleCv();
    
    generateResume();
    setTimeout(removeScale, 5000);
});