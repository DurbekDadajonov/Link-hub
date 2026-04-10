document.addEventListener('DOMContentLoaded', () => {
    // Initialize Telegram Web App API
    const tg = window.Telegram?.WebApp;
  
    if (tg) {
        tg.expand(); // Expand to maximum available height
        
        // Dynamically apply Telegram theme colors if available, falling back to CSS variables
        if (tg.themeParams.bg_color) {
            document.documentElement.style.setProperty('--tg-theme-bg-color', tg.themeParams.bg_color);
        }
        if (tg.themeParams.text_color) {
            document.documentElement.style.setProperty('--tg-theme-text-color', tg.themeParams.text_color);
        }
        if (tg.themeParams.hint_color) {
            document.documentElement.style.setProperty('--tg-theme-hint-color', tg.themeParams.hint_color);
        }
        if (tg.themeParams.link_color) {
            document.documentElement.style.setProperty('--tg-theme-link-color', tg.themeParams.link_color);
        }
        if (tg.themeParams.button_color) {
            document.documentElement.style.setProperty('--tg-theme-button-color', tg.themeParams.button_color);
        }
        if (tg.themeParams.button_text_color) {
            document.documentElement.style.setProperty('--tg-theme-button-text-color', tg.themeParams.button_text_color);
        }
    }

    // Phone number formatting (+998 mask)
    const phoneInput = document.getElementById('phoneNumber');
    
    phoneInput.addEventListener('input', function (e) {
        let x = e.target.value.replace(/\D/g, '');
        
        // Ensure the number starts with 998
        if (!x.startsWith('998') && x.length > 0) {
            x = '998' + x;
        }

        // Apply formatting: +998 (XX) XXX-XX-XX
        let formatted = '';
        if (x.length > 0) {
            formatted = '+' + x.substring(0, 3);
            if (x.length > 3) {
                formatted += ' (' + x.substring(3, 5);
            }
            if (x.length > 5) {
                formatted += ') ' + x.substring(5, 8);
            }
            if (x.length > 8) {
                formatted += '-' + x.substring(8, 10);
            }
            if (x.length > 10) {
                formatted += '-' + x.substring(10, 12);
            }
        }
        e.target.value = formatted;
    });

    // Handle form submission
    const form = document.getElementById('registration-form');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const fullName = document.getElementById('fullName').value;
        const phoneNumber = document.getElementById('phoneNumber').value;
        const courseLevel = document.getElementById('courseLevel').value;
        
        const data = {
            fullName,
            phoneNumber,
            courseLevel
        };

        if (tg) {
            // Send data back to Telegram bot
            tg.sendData(JSON.stringify(data));
            tg.showAlert("Ro'yxatdan muvaffaqiyatli o'tdingiz!");
            // Optionally close the Web App
            // tg.close();
        } else {
            // Fallback for testing in a regular browser
            alert(`Sizning ma'lumotlaringiz yuborildi!\nIsm: ${fullName}\nTelefon: ${phoneNumber}\nDaraja: ${courseLevel}`);
        }
    });
});
