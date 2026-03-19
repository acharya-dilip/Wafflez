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
    }else if(styleStatus === "rark"){
        document.documentElement.style.setProperty('--primary_color', 'black');
        document.documentElement.style.setProperty('--secondary_color', 'red');
        document.documentElement.style.setProperty('--tertiary_color', 'maroon');
    }

}


//Event Listeners
let keebInput='';
document.addEventListener('keydown', (e) => {
    keebInput += e.key.toLowerCase();

    if (keebInput === "hh") {
        window.location.href = "index.html";
        playSound();
        keebInput='';
    }else if (keebInput === "aa") {
        window.location.href = "Why_Neovim.html";
        playSound();
        keebInput='';
    }else if (keebInput === "ll") {
        styleStatus = "light";
        changeStyle();
        keebInput='';
    }else if (keebInput === "dd") {
        styleStatus = "dark";
        changeStyle();
        keebInput='';
    }else if (keebInput === "rd") {
        styleStatus="rark";
        changeStyle();
        keebInput='';
    }

});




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
        meme = "src/pic6.webp";
        document.getElementById("meme").src = meme;
        styleStatus = "light";
        changeStyle();
        playSadSound();
    setTimeout(function(){
        meme = "src/pic4.jpg";
        document.getElementById("meme").src = meme;
        styleStatus = "dark";
        changeStyle();
    },8000);
}


function playSadSound() {
    const sadSound = new Audio("src/sad.mp3");
    sadSound.play();
    setTimeout(function(){
        sadSound.pause();
    },8000);
}
function playSound() {
    const sound = new Audio("src/uwu.mp3");
    sound.play();
}


function changeThemeToRarkOrDark() {
    if(styleStatus === "dark" || styleStatus === "light"){
        styleStatus = "rark";
    }else if(styleStatus === "rark"){
        styleStatus = "dark";
    }
    changeStyle();
}