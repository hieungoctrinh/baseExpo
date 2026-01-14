const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const iosPath = path.join(__dirname, '..', 'ios');
const androidPath = path.join(__dirname, '..', 'android');

const hasNativeFolders = fs.existsSync(iosPath) && fs.existsSync(androidPath);

if (!hasNativeFolders) {
  console.log('⚠️  Native folders (ios/ và android/) chưa tồn tại!');
  console.log('📦 Đang chạy prebuild để tạo native folders...\n');
  
  try {
    execSync('npx expo prebuild', { 
      stdio: 'inherit',
      cwd: path.join(__dirname, '..')
    });
    console.log('\n✅ Prebuild thành công! Bây giờ bạn có thể chạy app.\n');
  } catch (error) {
    console.error('\n❌ Prebuild thất bại! Vui lòng chạy thủ công:');
    console.error('   npm run prebuild\n');
    process.exit(1);
  }
} else {
  console.log('✅ Native folders đã tồn tại, tiếp tục...\n');
}
