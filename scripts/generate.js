require('dotenv').config({ path: '.env.local' });
const { execSync } = require('child_process');

try {
    execSync('pnpm exec prisma generate', { stdio: 'inherit' });
} catch (e) {
    console.error(e);
    process.exit(1);
}
