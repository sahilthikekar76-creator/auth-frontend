import axios from 'axios';
const api=axios.create({
    baseURL: "http://localhost:5000/api",
    withCredentials: true,
});
export default api;
/*
1️⃣ Frontend Extras

Social Login Buttons (Google, Facebook, GitHub) – even just UI at first.

Remember Me / Stay Logged In – using cookies or localStorage.

Profile Avatar Upload – allow user to upload a profile picture.

Edit Profile – allow user to change name, email, password.

Dark/Light Mode – toggle theme.

Password Strength Indicator – show strength as user types.

Client-side Validation – email format, password rules, confirm password, etc.

Loading Spinners – for login, register, reset.

2️⃣ Backend Extras

Role-based Authentication – e.g., admin vs normal user.

Email Verification on Registration – send a link to confirm email.

JWT Refresh Tokens – allow longer sessions securely.

Rate Limiting – prevent brute-force attacks.

Audit Logs – log login attempts, password resets, profile updates.

Account Lockout – lock user after multiple failed login attempts.

3️⃣ Security Improvements

HTTPS / SSL – serve backend over HTTPS.

Hash & Salt Passwords – you’re doing this already ✅.

Environment Variables – don’t commit secrets.

HTTP Headers Security – using helmet in Express.

Two-Factor Authentication (2FA) – optional extra step on login.

4️⃣ User Experience

Forgot Password Flow – already done, maybe improve email templates.

Reset Password Page UI – make it clean and responsive.

Notifications – show toast messages on success/error.

Persistent Login – save token in cookie/localStorage safely.

5️⃣ Extra Fun Features

User Dashboard – show login history, profile stats.

Invite/Referral System – users can invite others.

Multi-language Support – i18n for login/register pages.

Dark/Light Mode toggle – small but nice UX touch.


*/ 