const register = document.querySelector('#registerForm');
if (!localStorage.getItem('users')) {
    localStorage.setItem('users', JSON.stringify([]));  
}
register.addEventListener('submit', (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem('users'));
    const username = document.querySelector('#username').value;
    const password = document.querySelector('#password').value;
    if (!users.some(user => user.username === username)) {
        alert('Username not exists. Please register.');
        return;
    }
    const thisUser = users.find(user => user.username === username);
    if (thisUser.password !== password) {
        alert('Incorrect password. Please try again.');
        return;
    }
    sessionStorage.setItem('thisUser', JSON.stringify(thisUser));
    window.location.href = 'src/menu.html';

});

