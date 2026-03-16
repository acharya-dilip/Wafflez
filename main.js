//Declarationsz

let meme = "src/pic4.jpg";
let styleStatus = "light";
let nvim_logo = "src/nvim1.png";



//Universal Functions
function changeStyle() {
    if(styleStatus === "light"){
        document.documentElement.style.setProperty('--primary_color', 'white');
        document.documentElement.style.setProperty('--secondary_color', '#00FF60FF');
        document.documentElement.style.setProperty('--tertiary_color', 'green');
    }else if(styleStatus === "dark"){
        document.documentElement.style.setProperty('--primary_color', 'black');
        document.documentElement.style.setProperty('--secondary_color', '#00fd47');
        document.documentElement.style.setProperty('--tertiary_color', '#1a4a01');
    }

}


//Event Listeners
let keebInput='';
document.addEventListener('keydown', (e) => {
    keebInput += e.key.toLowerCase();

    if (keebInput === "hh") {

        window.location.href = "Home.html";
        playSound();
    }
    if (keebInput === "aa") {
        window.location.href = "Why_Neovim.html";
        playSound();
    }
});

//Code for Home Page



function changeButtonPressed() {



    changeImageHome();
    changeStyle();

}


function changeImageHome() {
    document.getElementById("nvim_logo").src = nvim_logo;
    if (styleStatus === "light") {
        nvim_logo = "src/nvim2.png";
        document.getElementById("nvim_logo").src = nvim_logo;
        styleStatus = "dark";
        playSound();
    }else{
        nvim_logo = "src/nvim1.png";
        document.getElementById("nvim_logo").src = nvim_logo;
        styleStatus = "light";
        playSound();
    }
    changeStyle();
}



//Code for About Page




function changeMeme() {
    document.getElementById("meme").src = meme;
    if (styleStatus === "light") {
        changeStyle();
        meme = "src/pic6.webp";
        document.getElementById("meme").src = meme;
        playSadSound();
    }
    setTimeout(function(){
        meme = "src/pic4.jpg";
        document.getElementById("meme").src = meme;
        styleStatus = "dark";
        changeStyle();
    },5000);
}
function playSadSound() {
    const sadSound = new Audio("src/sad.mp3");
    sadSound.play();
    setTimeout(function(){
        sadSound.pause();
    },5000);
}
function playSound() {
    const sound = new Audio("src/uwu.mp3");
    sound.play();
}