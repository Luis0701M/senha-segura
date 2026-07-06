document.addEventListener('DOMContentLoaded', function() {
  const lengthInput = document.getElementById('length');
  const lengthValue = document.getElementById('lengthValue');
  const includeUppercase = document.getElementById('includeUppercase');
  const includeLowercase = document.getElementById('includeLowercase');
  const includeNumbers = document.getElementById('includeNumbers');
  const includeSymbols = document.getElementById('includeSymbols');
  const generateBtn = document.getElementById('generateBtn');
  const passwordOutput = document.getElementById('password');
  const toggleVisibilityBtn = document.getElementById('toggleVisibility');
  const strengthBar = document.getElementById('strengthBar');
  const strengthText = document.getElementById('strengthText');
  const copyBtn = document.getElementById('copyBtn');
  
  const toggleHistoryBtn = document.getElementById('toggleHistory');
  const historyWrapper = document.getElementById('historyWrapper');
  const historyList = document.getElementById('historyList');
  const clearHistoryBtn = document.getElementById('clearHistoryBtn');

  let passwordVisible = true;
  let savedPasswords = JSON.parse(localStorage.getItem('cyber_passwords')) || [];

  const CHAR_SETS = {
    uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lowercase: 'abcdefghijklmnopqrstuvwxyz',
    numbers: '0123456789',
    symbols: '!@#$%^&*()_+-=[]{}|;:,.<>?/~'
  };

  updateHistoryUI();
  generatePassword();

  lengthInput.addEventListener('input', () => {
    lengthValue.textContent = lengthInput.value;
    generatePassword();
  });

  [includeUppercase, includeLowercase, includeNumbers, includeSymbols].forEach(cb => {
    cb.addEventListener('change', generatePassword);
  });

  generateBtn.addEventListener('click', generatePassword);

  toggleVisibilityBtn.addEventListener('click', () => {
    passwordVisible = !passwordVisible;
    passwordOutput.style.webkitTextSecurity = passwordVisible ? 'none' : 'disc';
    toggleVisibilityBtn.textContent = passwordVisible ? '👁️' : '🙈';
  });

  copyBtn.addEventListener('click', () => {
    copyToClipboard(passwordOutput.value, copyBtn);
  });

  toggleHistoryBtn.addEventListener('click', () => {
    historyWrapper.classList.toggle('hidden');
    toggleHistoryBtn.textContent = historyWrapper.classList.contains('hidden') 
      ? `LOG_DE_SENHAS (${savedPasswords.length}) ▼` 
      : `LOG_DE_SENHAS (${savedPasswords.length}) ▲`;
  });

  clearHistoryBtn.addEventListener('click', () => {
    savedPasswords = [];
    localStorage.removeItem('cyber_passwords');
    updateHistoryUI();
  });

  function generatePassword() {
    let length = Number(lengthInput.value);
    let charPool = '';
    if (includeUppercase.checked) charPool += CHAR_SETS.uppercase;
    if (includeLowercase.checked) charPool += CHAR_SETS.lowercase;
    if (includeNumbers.checked) charPool += CHAR_SETS.numbers;
    if (includeSymbols.checked) charPool += CHAR_SETS.symbols;
    
    if (!charPool) {
      passwordOutput.value = '';
      updateStrength('', 0);
      return;
    }
    
    let password = [];
    if (includeUppercase.checked) password.push(randomChar(CHAR_SETS.uppercase));
    if (includeLowercase.checked) password.push(randomChar(CHAR_SETS.lowercase));
    if (includeNumbers.checked) password.push(randomChar(CHAR_SETS.numbers));
    if (includeSymbols.checked) password.push(randomChar(CHAR_SETS.symbols));
    
    while (password.length < length) {
      password.push(randomChar(charPool));
    }
    
    password = password.sort(() => Math.random() - 0.5).join('');
    
    animatePasswordRevelation(password, charPool);
  }

  function animatePasswordRevelation(finalPassword, charPool) {
    let iterations = 0;
    clearInterval(window.scrambleInterval);

    window.scrambleInterval = setInterval(() => {
      passwordOutput.value = finalPassword
        .split('')
        .map((char, index) => {
          if (index < iterations) return finalPassword[index];
          return randomChar(charPool);
        })
        .join('');

      if (iterations >= finalPassword.length) {
        clearInterval(window.scrambleInterval);
        passwordOutput.value = finalPassword;

        saveToHistory(finalPassword);
        updateStrength(finalPassword, charPool.length);
      }
      iterations += 1 / 2;
    }, 30);
  }

  function randomChar(str) {
    return str[Math.floor(Math.random() * str.length)];
  }

  function copyToClipboard(text, buttonElement) {
    if (!text) return;
    navigator.clipboard.writeText(text).then(() => {
      const originalText = buttonElement.textContent;
      buttonElement.textContent = "COPIADO!";
      buttonElement.style.color = "#00ff66";
      setTimeout(() => {
        buttonElement.textContent = originalText;
        buttonElement.style.color = "";
      }, 1200);
    });
  }

  function updateStrength(password, poolSize) {
    if (!password) {
      strengthBar.style.width = '0%';
      strengthText.textContent = '';
      return;
    }
    let entropy = password.length * Math.log2(poolSize);
    let pct = Math.min(entropy / 120, 1) * 100;
    
    let color = '#00ff66'; 
    let status = 'CRÍTICA_FORTE';
    if (entropy < 50) {
      color = '#ff0055';
      status = 'VULNERÁVEL_FRACA';
    } else if (entropy < 80) {
      color = '#ffaa00';
      status = 'SEGURANÇA_MÉDIA';
    }

    strengthBar.style.width = `${pct}%`;
    strengthBar.style.backgroundColor = color;
    strengthBar.style.boxShadow = `0 0 10px ${color}`;
    
    strengthText.innerHTML = `SEGURANÇA: <span style="color:${color}">${status}</span> | ENTROPIA: ${entropy.toFixed(1)} BITS`;
  }

  function saveToHistory(pass) {
    if (savedPasswords.includes(pass)) return;
    savedPasswords.unshift(pass);
    if (savedPasswords.length > 5) savedPasswords.pop();
    localStorage.setItem('cyber_passwords', JSON.stringify(savedPasswords));
    updateHistoryUI();
  }

  function updateHistoryUI() {
    historyList.innerHTML = '';
    savedPasswords.forEach(pass => {
      const li = document.createElement('li');
      li.className = 'history-item';
      li.innerHTML = `
        <span class="truncated-pass">${pass}</span>
        <button class="copy-history-btn">📋</button>
      `;
      li.querySelector('.copy-history-btn').addEventListener('click', (e) => {
        copyToClipboard(pass, e.target);
      });
      historyList.appendChild(li);
    });
    toggleHistoryBtn.textContent = historyWrapper.classList.contains('hidden') 
      ? `LOG_DE_SENHAS (${savedPasswords.length}) ▼` 
      : `LOG_DE_SENHAS (${savedPasswords.length}) ▲`;
  }
});