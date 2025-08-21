const bcrypt = require('bcryptjs');

async function hashPassword() {
  const password = 'admin123';
  const hashed = await bcrypt.hash(password, 12);
  console.log(hashed);
}

hashPassword();
