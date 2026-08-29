const mongoose = require('mongoose');
const dns = require('dns');
require('dotenv').config({ path: './config/config.env' });
dns.setServers(['8.8.8.8', '1.1.1.1']);

const User = require('./models/User');
const Project = require('./models/Project');
const Lead = require('./models/Lead');
const Task = require('./models/Task');
const Attendance = require('./models/Attendance');
const ChannelPartner = require('./models/ChannelPartner');
const Group = require('./models/Group');
const ActivityLog = require('./models/ActivityLog');
const Notification = require('./models/Notification');
const Plot = require('./models/Plot');
const Counter = require('./models/Counter');

const seed = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('Connected to MongoDB');

  await Promise.all([
    User.deleteMany({}), Project.deleteMany({}), Lead.deleteMany({}),
    Task.deleteMany({}), Attendance.deleteMany({}), ChannelPartner.deleteMany({}),
    Group.deleteMany({}), ActivityLog.deleteMany({}), Notification.deleteMany({}),
    Plot.deleteMany({}), Counter.deleteMany({}),
  ]);
  await User.collection.dropIndexes().catch(() => {});
  await ChannelPartner.collection.dropIndexes().catch(() => {});
  console.log('Cleared all collections & counters');

  const pass = '12345678';

  // 1. Create Admin
  const admin = await User.create({
    name: 'Admin User',
    initials: 'AU',
    role: 'admin',
    designation: 'System Administrator',
    email: 'admin@gmail.com',
    phone: '+91 76674 24977',
    avatarBg: 'bg-blue-600',
    isActive: true,
    password: pass,
    displayId: 'AD-1',
    employeeId: 'AD001',
  });

  // 2. Create Staff
  const staff = await User.create({
    name: 'Staff Member',
    initials: 'SM',
    role: 'staff',
    designation: 'Sales Executive',
    email: 'staff@gmail.com',
    phone: '+91 76674 24977',
    avatarBg: 'bg-emerald-600',
    isActive: true,
    password: pass,
    displayId: 'ST-1',
    employeeId: 'ST001',
  });

  // 3. Create Channel Partner
  const cpUser = await User.create({
    name: 'Channel Partner',
    initials: 'CP',
    role: 'partner',
    designation: 'Channel Partner',
    email: 'cp@gmail.com',
    phone: '+91 76674 24977',
    avatarBg: 'bg-purple-600',
    isActive: true,
    password: pass,
    displayId: 'CP-1',
    employeeId: 'CP001',
  });

  await ChannelPartner.create({
    userId: cpUser._id,
    name: 'Channel Partner',
    companyName: 'MGM Properties Partner',
    phone: '+91 76674 24977',
    email: 'cp@gmail.com',
    city: 'Madurai',
    isActive: true,
    initials: 'CP',
    avatarBg: 'bg-purple-600',
  });

  console.log('\n✅ Clean seed completed successfully with NO mock data!');
  console.log('\nActive Logins (password: 12345678):');
  console.log('  Admin:   admin@gmail.com');
  console.log('  Staff:   staff@gmail.com');
  console.log('  Partner: cp@gmail.com\n');

  process.exit(0);
};

seed().catch(err => { console.error(err); process.exit(1); });
