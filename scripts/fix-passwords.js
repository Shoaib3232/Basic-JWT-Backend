// scripts/fix-passwords.js
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dns = require('dns'); // 👈 Add this

// 👈 Add this DNS fix (same as in your server.js)
dns.setServers(['8.8.8.8', '8.8.4.4']);
console.log('🌐 DNS set to Google DNS');

require('dotenv').config();

async function fixPasswords() {
  try {
    console.log('🔄 Connecting to MongoDB...');
    console.log('📌 Using URI:', process.env.MONGO_URI);
    
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    const db = mongoose.connection.db;
    const users = await db.collection('users').find({}).toArray();
    
    console.log(`📊 Found ${users.length} users`);

    for (let user of users) {
      // Check if password is already hashed (starts with $2a$)
      if (!user.password || !user.password.startsWith('$2a$')) {
        console.log(`🔧 Fixing password for: ${user.email}`);
        
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(user.password || '123456', salt);
        
        await db.collection('users').updateOne(
          { _id: user._id },
          { $set: { password: hashedPassword } }
        );
        
        console.log(`✅ Fixed password for ${user.email}`);
      } else {
        console.log(`✓ Password already hashed for ${user.email}`);
      }
    }

    console.log("🎉 All passwords fixed!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }
}

fixPasswords();