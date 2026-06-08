const lampSwitch = document.getElementById('lampSwitch');

lampSwitch.addEventListener('click', () => {
  document.body.classList.toggle('system-online');
});

const form = document.getElementById('retroForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const successMsg = document.getElementById('successMsg');

// Essential Form Validation Regex
const nameRegex = /^[A-Za-z\s]{2,50}$/;
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

function showError(groupId) {
  document.getElementById(groupId).classList.add('error');
}

function removeError(groupId) {
  document.getElementById(groupId).classList.remove('error');
}

function checkName() {
  if (!nameRegex.test(nameInput.value.trim())) {
    showError('groupName');
    return false;
  }
  removeError('groupName');
  return true;
}

function checkEmail() {
  if (!emailRegex.test(emailInput.value.trim())) {
    showError('groupEmail');
    return false;
  }
  removeError('groupEmail');
  return true;
}

function checkMessage() {
  if (messageInput.value.trim() === '') {
    showError('groupMessage');
    return false;
  }
  removeError('groupMessage');
  return true;
}

form.addEventListener('submit', function(event) {
  event.preventDefault();

  const isNameValid = checkName();
  const isEmailValid = checkEmail();
  const isMessageValid = checkMessage();

  if (isNameValid && isEmailValid && isMessageValid) {
    successMsg.style.display = 'block';
    form.reset(); 
    
    setTimeout(() => {
      successMsg.style.display = 'none';
    }, 4000);
  } else {
    successMsg.style.display = 'none';
  }
});

nameInput.addEventListener('input', () => removeError('groupName'));
emailInput.addEventListener('input', () => removeError('groupEmail'));
messageInput.addEventListener('input', () => removeError('groupMessage'));