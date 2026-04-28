"use strict";
//variables para el cambio de form
const btnSignIn = document.getElementById('sign-in');
const btnSignUp = document.getElementById('sign-up');
const containerFormRegister = document.querySelector('.register');
const containerFormLogin = document.querySelector('.login');
//variables para la validacion del llenado del form
const formLogin = document.getElementById('login-f');
const inputs = formLogin.querySelectorAll('input');
const bttonSend = document.getElementById('btnEnviarL');
//variables para el muestreo de contraseña
const pass = document.getElementById('log-pass');
const iconView = document.querySelector('.bx-show-alt');
//cambiar las vistas de los forms
btnSignIn?.addEventListener('click', () => {
    containerFormRegister.classList.add('hide');
    containerFormLogin.classList.remove('hide');
});
btnSignUp?.addEventListener('click', () => {
    containerFormLogin.classList.add('hide');
    containerFormRegister.classList.remove('hide');
});
//validar que el formario se encuentre lleno
function validForm() {
    const allFull = Array.from(inputs).every((input) => input.value.trim() !== '');
    if (bttonSend) {
        bttonSend.disabled = !allFull;
    }
}
inputs.forEach((input) => {
    input.addEventListener('input', validForm);
});
inputs.forEach((input) => {
    input.addEventListener('blur', function () {
        input.classList.add('validado');
    });
});
//muestreo de la contraseña
iconView?.addEventListener('click', () => {
    if (pass?.type === 'password') {
        pass.type = 'text';
        iconView.classList.remove('bx-show-alt');
        iconView.classList.add('bx-hide');
    }
    else {
        pass.type = 'password';
        iconView.classList.add('bx-show-alt');
        iconView.classList.remove('bx-hide');
    }
});
