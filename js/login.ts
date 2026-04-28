import { IUser } from './user/IUser';
import { users } from './user/user-static';

function showAlert(mensaje: string, tipo: string) {
  const logMessage = document.getElementById('message-log') as HTMLElement;

  logMessage.textContent = mensaje;
  logMessage.className = `alerta-material ${tipo} mostrar`;

  setTimeout(() => {
    logMessage.classList.remove('mostrar');
  }, 3000);
}

document.getElementById('login-f')?.addEventListener('submit', function (e) {
  e.preventDefault();
  const userIn = document.getElementById('log-email') as HTMLInputElement;
  const emailClean = userIn.value.trim();
  const passIn = document.getElementById('log-pass') as HTMLInputElement;
  const correctPass = passIn.value;

  const userValid: IUser | undefined = users.find(
    (u) => u.email.toLocaleLowerCase() === emailClean.toLowerCase() && u.password === correctPass
  );
  if (userValid) {
    showAlert('inicio de sesion exitoso', 'alerta-exito');
    console.log(
      `el usuario ${userValid.name}, con el correo ${userValid.email} ha iniciado sesion`
    );
  } else {
    showAlert('Usuario o contraseña incorrectos, verifica', 'alerta-error');
  }
});
