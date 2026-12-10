const dotenv = require('dotenv');
dotenv.config({ path: 'c:\\Users\\Admin\\OneDrive\\Desktop\\chandan projects\\Jyoti-Enterprises\\backend\\.env' });

console.log('EMAIL_USER:', process.env.EMAIL_USER);
console.log('EMAIL_PASS length:', process.env.EMAIL_PASS ? process.env.EMAIL_PASS.length : 0);
console.log('EMAIL_TO:', process.env.EMAIL_TO);
console.log('isEmailConfigured:', Boolean(process.env.EMAIL_USER?.trim() && process.env.EMAIL_PASS?.trim()));