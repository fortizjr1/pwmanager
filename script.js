document.addEventListener('DOMContentLoaded', () => {
    const passwordDisplay = document.getElementById('passwordDisplay');
    const lengthSlider = document.getElementById('lengthSlider');
    const lengthValue = document.getElementById('lengthValue');
    const includeUppercase = document.getElementById('includeUppercase');
    const includeLowercase = document.getElementById('includeLowercase');
    const includeNumbers = document.getElementById('includeNumbers');
    const includeSymbols = document.getElementById('includeSymbols');
    const generateBtn = document.getElementById('generateBtn');
    const copyBtn = document.getElementById('copyBtn');

    const UPPERCASE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const LOWERCASE_CHARS = 'abcdefghijklmnopqrstuvwxyz';
    const NUMBER_CHARS = '0123456789';
    const SYMBOL_CHARS = '!@#$%^&*()_+~`|}{[]:;?><,./-=';

    // Update length value display and regenerate password
    lengthSlider.addEventListener('input', (e) => {
        lengthValue.textContent = e.target.value;
        generatePassword();
    });

    // Regenerate password when options change
    [includeUppercase, includeLowercase, includeNumbers, includeSymbols].forEach(el => {
        el.addEventListener('change', generatePassword);
    });

    generateBtn.addEventListener('click', generatePassword);

    copyBtn.addEventListener('click', () => {
        if (!passwordDisplay.value) return;
        
        navigator.clipboard.writeText(passwordDisplay.value).then(() => {
            // Visual feedback
            const originalIcon = copyBtn.innerHTML;
            copyBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="green" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>';
            setTimeout(() => {
                copyBtn.innerHTML = originalIcon;
            }, 2000);
        }).catch(err => {
            console.error('Failed to copy: ', err);
            alert('Failed to copy password.');
        });
    });

    function generatePassword() {
        const length = parseInt(lengthSlider.value);
        const hasUpper = includeUppercase.checked;
        const hasLower = includeLowercase.checked;
        const hasNumber = includeNumbers.checked;
        const hasSymbol = includeSymbols.checked;

        if (!hasUpper && !hasLower && !hasNumber && !hasSymbol) {
            alert('Please select at least one character type.');
            return;
        }

        let chars = '';
        if (hasUpper) chars += UPPERCASE_CHARS;
        if (hasLower) chars += LOWERCASE_CHARS;
        if (hasNumber) chars += NUMBER_CHARS;
        if (hasSymbol) chars += SYMBOL_CHARS;

        let password = '';
        const array = new Uint32Array(length);
        window.crypto.getRandomValues(array);

        for (let i = 0; i < length; i++) {
            password += chars[array[i] % chars.length];
        }

        passwordDisplay.value = password;
    }

    // Generate initial password
    generatePassword();
});
