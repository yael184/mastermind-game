const register = document.querySelector('#registerForm');
if (!localStorage.getItem('users')) {
    localStorage.setItem('users', JSON.stringify([]));  
}
register.addEventListener('submit', (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem('users'));
    const username = document.querySelector('#username').value;
    const password = document.querySelector('#password').value;
    if (users.some(user => user.username === username)) {
        alert('Username already exists. Please login.');
        return;
    }
    users.push({ "username": username , "password":password ,"score" : 0 });
    localStorage.setItem('users', JSON.stringify(users));
    
   window.location.href = '../login.html';
   

});
