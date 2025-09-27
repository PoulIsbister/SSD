'use strict';

const logoutWindow = document.getElementById('btn-log-out');
const loginWindow = document.getElementById('btn-log-in');
const containWindow = document.getElementById('output-container');

const outputWindow = document.getElementById('output');
let userName;
let confirmLogout;

loginWindow.addEventListener('click', function(){
    userName = prompt('Enter your name', 'Name...')
    console.log(userName);
    
    outputWindow.innerHTML = `Hello ${userName}. Click the button below to log out.`;

    loginWindow.style.display='none';//hide
    loginWindow.setAttribute('disabled', 'disabled');
    logoutWindow.removeAttribute('disabled');// enabled
    logoutWindow.style.display = 'block'

});

logoutWindow.addEventListener('click', function(){
    confirmLogout = confirm('Are you sure you want to log out?');
    if (confirmLogout){
        outputWindow.innerHTML = `You are logged out. Click the log in button to log in again.`
        
    }
    else{
        outputWindow.innerHTML = ` You cancelled the log out. You are still logged in.`
    }

})