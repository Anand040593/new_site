document.addEventListener('DOMContentLoaded', () => {
    // VULNERABILITY 1: Hardcoded Credentials
    // The attacker can simply view this file to find the credentials
    const validUsers = {
        "admin": "supersecretP@ssw0rd",
        "guest": "guest123"
    };

    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const user = document.getElementById('username').value;
            const pass = document.getElementById('password').value;
            const errorMsg = document.getElementById('login-error');

            if (validUsers[user] && validUsers[user] === pass) {
                // VULNERABILITY 2: Client-side Authentication & Insecure Cookies
                // We trust the client to manage their role via a simple cookie
                document.cookie = `role=${user}; path=/`;
                document.cookie = `authenticated=true; path=/`;
                window.location.href = 'dashboard.html';
            } else {
                errorMsg.classList.remove('hidden');
            }
        });
    }

    // Dashboard Logic
    const dashboardArea = document.getElementById('dashboard-content');
    if (dashboardArea) {
        // VULNERABILITY 3: DOM-based XSS
        // Reading from URL parameters and writing directly to innerHTML without sanitization
        const urlParams = new URLSearchParams(window.location.search);
        const searchQuery = urlParams.get('query');

        if (searchQuery) {
            // Directly injecting user input into the DOM
            document.getElementById('search-results').innerHTML = `Search results for: <strong>${searchQuery}</strong>`;
        }

        // Welcome message based on insecure cookie
        const cookies = document.cookie.split(';');
        let role = 'guest';
        cookies.forEach(c => {
            if (c.trim().startsWith('role=')) {
                role = c.split('=')[1];
            }
        });

        document.getElementById('user-role').textContent = role;
        
        // Simulating conditional logic based on client-side cookie
        if (role === 'admin') {
            document.getElementById('admin-link').classList.remove('hidden');
        }
    }
});
