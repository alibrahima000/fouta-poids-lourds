// Country codes list (Africa focused + popular)
const countries = [
    { name: "Guinée", flag: "🇬🇳", code: "+224" },
    { name: "Sénégal", flag: "🇸🇳", code: "+221" },
    { name: "Mali", flag: "🇲🇱", code: "+223" },
    { name: "Côte d'Ivoire", flag: "🇨🇮", code: "+225" },
    { name: "Burkina Faso", flag: "🇧🇫", code: "+226" },
    { name: "Niger", flag: "🇳🇪", code: "+227" },
    { name: "Togo", flag: "🇹🇬", code: "+228" },
    { name: "Bénin", flag: "🇧🇯", code: "+229" },
    { name: "Mauritanie", flag: "🇲🇷", code: "+222" },
    { name: "Sierra Leone", flag: "🇸🇱", code: "+232" },
    { name: "Libéria", flag: "🇱🇷", code: "+231" },
    { name: "Ghana", flag: "🇬🇭", code: "+233" },
    { name: "Nigéria", flag: "🇳🇬", code: "+234" },
    { name: "Cameroun", flag: "🇨🇲", code: "+237" },
    { name: "Gabon", flag: "🇬🇦", code: "+241" },
    { name: "Congo", flag: "🇨🇬", code: "+242" },
    { name: "RD Congo", flag: "🇨🇩", code: "+243" },
    { name: "Maroc", flag: "🇲🇦", code: "+212" },
    { name: "Algérie", flag: "🇩🇿", code: "+213" },
    { name: "Tunisie", flag: "🇹🇳", code: "+216" },
    { name: "France", flag: "🇫🇷", code: "+33" },
    { name: "Belgique", flag: "🇧🇪", code: "+32" },
    { name: "Suisse", flag: "🇨🇭", code: "+41" },
    { name: "Canada", flag: "🇨🇦", code: "+1" },
    { name: "États-Unis", flag: "🇺🇸", code: "+1" },
];

// DOM Elements
const countrySelect = document.getElementById('country-select');
const countryDropdown = document.getElementById('country-dropdown');
const countryList = document.getElementById('country-list');
const selectedFlag = document.getElementById('selected-flag');
const selectedCode = document.getElementById('selected-code');
const phoneInput = document.getElementById('phone-input');
const phoneForm = document.getElementById('phone-form');
const otpSection = document.getElementById('otp-section');
const otpPhoneDisplay = document.getElementById('otp-phone-display');

// Render country list
function renderCountries(filter = '') {
    const filtered = countries.filter(c =>
        c.name.toLowerCase().includes(filter.toLowerCase()) ||
        c.code.includes(filter)
    );
    
    countryList.innerHTML = filtered.map(c => `
        <div class="country-option" onclick="selectCountry('${c.flag}', '${c.code}', '${c.name}')">
            <span class="co-flag">${c.flag}</span>
            <span class="co-name">${c.name}</span>
            <span class="co-code">${c.code}</span>
        </div>
    `).join('');
}

// Toggle dropdown
function toggleCountryDropdown() {
    countryDropdown.classList.toggle('active');
    if (countryDropdown.classList.contains('active')) {
        document.getElementById('country-search').value = '';
        renderCountries();
        document.getElementById('country-search').focus();
    }
}

// Select a country
window.selectCountry = function(flag, code, name) {
    selectedFlag.textContent = flag;
    selectedCode.textContent = code;
    countryDropdown.classList.remove('active');
    phoneInput.focus();
};

// Filter countries
window.filterCountries = function(value) {
    renderCountries(value);
};

// Close dropdown on outside click
document.addEventListener('click', (e) => {
    if (!countrySelect.contains(e.target) && !countryDropdown.contains(e.target)) {
        countryDropdown.classList.remove('active');
    }
});

// Phone form submission
function handlePhoneSubmit(e) {
    e.preventDefault();
    const phone = phoneInput.value.trim();
    
    if (phone.length < 6) {
        phoneInput.style.borderColor = '#ef4444';
        setTimeout(() => phoneInput.style.borderColor = 'var(--border)', 2000);
        return;
    }

    const fullNumber = selectedCode.textContent + ' ' + phone;
    otpPhoneDisplay.textContent = fullNumber;
    
    // Hide phone form, show OTP
    phoneForm.style.display = 'none';
    document.querySelector('.auth-divider').style.display = 'none';
    document.querySelector('.btn-google').style.display = 'none';
    otpSection.style.display = 'block';
    
    // Focus first OTP box
    document.querySelector('.otp-box').focus();
}

window.handlePhoneSubmit = handlePhoneSubmit;

// OTP input auto-focus
document.querySelectorAll('.otp-box').forEach((box, i, boxes) => {
    box.addEventListener('input', (e) => {
        const val = e.target.value;
        if (val && i < boxes.length - 1) {
            boxes[i + 1].focus();
        }
    });

    box.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace' && !box.value && i > 0) {
            boxes[i - 1].focus();
        }
    });

    // Allow paste
    box.addEventListener('paste', (e) => {
        e.preventDefault();
        const paste = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
        paste.split('').forEach((char, j) => {
            if (boxes[i + j]) {
                boxes[i + j].value = char;
            }
        });
        const nextIndex = Math.min(i + paste.length, boxes.length - 1);
        boxes[nextIndex].focus();
    });
});

// Verify OTP
window.verifyOTP = function() {
    const otp = Array.from(document.querySelectorAll('.otp-box')).map(b => b.value).join('');
    
    if (otp.length < 6) {
        document.querySelectorAll('.otp-box').forEach(b => {
            b.style.borderColor = '#ef4444';
            setTimeout(() => b.style.borderColor = 'var(--border)', 2000);
        });
        return;
    }

    // Simulate success
    showSuccess();
};

// Resend code
window.resendCode = function() {
    const btn = document.getElementById('btn-resend');
    btn.textContent = 'Code renvoyé !';
    btn.style.color = '#25D366';
    setTimeout(() => {
        btn.textContent = 'Renvoyer le code';
        btn.style.color = '';
    }, 3000);
};

// Google Sign In (simulation)
window.signInWithGoogle = function() {
    // In production, integrate with Firebase Auth or Google Identity Services
    showSuccess();
};

// Success screen
function showSuccess() {
    // Set login flag
    localStorage.setItem('fpl_loggedIn', 'true');

    const overlay = document.createElement('div');
    overlay.className = 'success-overlay';
    overlay.innerHTML = `
        <div class="success-content">
            <div class="success-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
            </div>
            <h2>Compte créé avec succès !</h2>
            <p>Bienvenue chez Fouta Poids Lourds</p>
            <a href="index.html" style="display:inline-flex; align-items:center; gap:8px; padding:14px 28px; background:var(--accent); color:white; text-decoration:none; border-radius:10px; font-weight:600; transition:all 0.3s;">
                Accéder au catalogue
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
            </a>
        </div>
    `;
    document.body.appendChild(overlay);
}

// Init
renderCountries();
