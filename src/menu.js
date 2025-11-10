const thisUser = JSON.parse(sessionStorage.getItem('thisUser') );
if (!thisUser) { 
    alert("Please log in first.");
    window.location.href = "../login.html"; 
}
const first = {"username":" ","score":0};
if(!localStorage.getItem('maxScore')){
    localStorage.setItem('maxScore',JSON.stringify(first));
}
const max = JSON.parse(localStorage.getItem('maxScore'));
document.querySelector('#highScoreUser').textContent = "Best User: "+max.username;
document.querySelector('#highScoreValue').textContent =  "Score: " + max.score;
