let menuIcon =document.querySelector('#menu-icon');
let navbar =document.querySelector('.navbar');

menuIcon.onclick = ()=>{
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active')
};

// Typing Animation
const nameText = "Aman";
const roleText = "MERN Stack Developer";

let i = 0;
let j = 0;
let deletingName = false;
let deletingRole = false;

function typeName() {
    const name = document.querySelector("#typing-name");

    if (!deletingName) {
        name.textContent = nameText.substring(0, i + 1);
        i++;

        if (i === nameText.length) {
            deletingName = true;
            setTimeout(typeName, 1500);
            return;
        }
    } else {
        name.textContent = nameText.substring(0, i - 1);
        i--;

        if (i === 0) {
            deletingName = false;
        }
    }

    setTimeout(typeName, deletingName ? 100 : 150);
}

function typeRole() {
    const role = document.querySelector("#typing-role");

    if (!deletingRole) {
        role.textContent = roleText.substring(0, j + 1);
        j++;

        if (j === roleText.length) {
            deletingRole = true;
            setTimeout(typeRole, 1500);
            return;
        }
    } else {
        role.textContent = roleText.substring(0, j - 1);
        j--;

        if (j === 0) {
            deletingRole = false;
        }
    }

    setTimeout(typeRole, deletingRole ? 50 : 100);
}

typeName();
typeRole();