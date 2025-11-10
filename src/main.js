const res = []
const colors =["rgb(255, 82, 82)", "rgb(255, 235, 59)" , 'rgb(76, 175, 80)', 'rgb(33, 150, 243)', 'rgb(156, 39, 176)', 'rgb(255, 152, 0)']
// הגרלת התשובה
for (let k = 0; k < 4; k++) {
    x = Math.floor(Math.random() * colors.length);
        if (!res.includes(x)) {
            res.push(x);
        }
        else {
            k--;
        }
}
// סלקטורים
const color1 = document.querySelector('.cc1')
const color2 = document.querySelector('.cc2')
const color3 = document.querySelector('.cc3')
const color4 = document.querySelector('.cc4')
const color5 = document.querySelector('.cc5')
const color6 = document.querySelector('.cc6')

const guess = document.querySelectorAll('.try')
const guessColor = [];
for (let i = 0; i < guess.length; i++) {
    guessColor.push(guess[i].querySelectorAll(".color"));
}

const results = [];
for (let i = 0; i < guess.length; i++) {
    results.push(guess[i].querySelectorAll(".aa"));
}

//אירועי לחיצה

color1.addEventListener("click", clickColor); 
color2.addEventListener("click", clickColor); 
color3.addEventListener("click",clickColor); 
color4.addEventListener("click", clickColor); 
color5.addEventListener("click", clickColor); 
color6.addEventListener("click", clickColor); 

// משתנים גלובליים
let bool = [false, false, false, false, false, false];
let trys = [];
let i = 0;
let j = 0;
const thisUser = JSON.parse(sessionStorage.getItem('thisUser'));
if (!thisUser) { 
    alert("Please log in first.");
    window.location.href = "../login.html"; 
}
document.querySelector('#userName').textContent = "Name: "+thisUser.username;
document.querySelector('#userScore').textContent =  "Score: " + thisUser.score;
const max = JSON.parse(localStorage.getItem('maxScore'));

// פונקציות
function clickColor(e) {
    const color = e.currentTarget;
    if(bool[colors.indexOf(getComputedStyle(color).backgroundColor)]) {
        return;
    }
    bool[colors.indexOf(getComputedStyle(color).backgroundColor)] = true;
    guessColor[i][j].style.background = getComputedStyle(color).backgroundColor;
    trys.push(getComputedStyle(color).backgroundColor);
    j++;
    if (j === 4) {
        const z = check()
        i++;
        j = 0;
        bool = [false, false, false, false, false, false];
        if (i ===7 && z === 0) {
            setTimeout(() => {alert("You lose :(");}, 500);
            color1.removeEventListener("click", clickColor); 
            color2.removeEventListener("click", clickColor); 
            color3.removeEventListener("click", clickColor);
            color4.removeEventListener("click", clickColor); 
            color5.removeEventListener("click", clickColor);
            color6.removeEventListener("click", clickColor);
        }
    }
}

function check() {
    let m1 = 0;
    let m2 = 0;
    for (let k = 0; k < 4; k++) {
        if (trys[k] === colors[res[k]]) {
            m1++;
        } else if (res.includes(colors.indexOf(trys[k]))) {
            m2++;
        }
    }
    let m = 0;
    for (let k = 0; k < m1; k++) {
        results[i][m++].style.backgroundColor = "black";
    }
    for (let k = 0; k < m2; k++) {
        results[i][m++].style.backgroundColor = "red";
    }
    if(m1 == 4){

        setTimeout(() => {alert("You win!");}, 500);
        color1.removeEventListener("click", clickColor); 
        color2.removeEventListener("click", clickColor); 
        color3.removeEventListener("click", clickColor);
        color4.removeEventListener("click", clickColor); 
        color5.removeEventListener("click", clickColor);
        color6.removeEventListener("click", clickColor);
        thisUser.score += 10; 
        sessionStorage.setItem('thisUser', JSON.stringify(thisUser));
        const users = JSON.parse(localStorage.getItem("users"));
        const index = users.findIndex(u => u.username = thisUser.username);
        users[index].score = thisUser.score;
        setTimeout(()=>document.querySelector('#userScore').textContent =  "Score: " + thisUser.score,1000);
        localStorage.setItem('users',JSON.stringify(users));
        if(thisUser.score>max.score){
            max.username = thisUser.username;
            max.score = thisUser.score;
            localStorage.setItem("maxScore",JSON.stringify(max));
        }
        return 1;
    }
        
    trys = []
    return 0;
}

