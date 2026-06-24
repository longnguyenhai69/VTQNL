/**
 * Tạo 4 tài khoản test trong Firebase Emulator.
 * Chạy: node seed.js  (sau khi emulator đã khởi động)
 */

process.env.FIREBASE_AUTH_EMULATOR_HOST = 'localhost:9099';
process.env.FIRESTORE_EMULATOR_HOST = 'localhost:8080';

const { initializeApp } = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');
const { getFirestore } = require('firebase-admin/firestore');

initializeApp({ projectId: 'demo-xnvt' });
const auth = getAuth();
const db = getFirestore();

const USERS = [
  {
    email: 'admin@demo.com',
    password: '123456',
    ho_ten: 'Quản Trị Viên',
    role: 'admin',
  },
  {
    email: 'congtruong@demo.com',
    password: '123456',
    ho_ten: 'Trần Văn Bình',
    role: 'cong_truong',
    ten_cong_truong: 'Công trường Cầu Bình Lợi',
  },
  {
    email: 'nvkythuat@demo.com',
    password: '123456',
    ho_ten: 'Nguyễn Văn Kỹ',
    role: 'nv_ky_thuat',
  },
  {
    email: 'tpkythuat@demo.com',
    password: '123456',
    ho_ten: 'Trần Thị Trưởng',
    role: 'tp_ky_thuat',
  },
  {
    email: 'photgd@demo.com',
    password: '123456',
    ho_ten: 'Lê Phó Tổng',
    role: 'pho_tgd',
  },
  {
    email: 'vattu@demo.com',
    password: '123456',
    ho_ten: 'Phạm Thị Vật Tư',
    role: 'vat_tu',
  },
];

async function seed() {
  console.log('Đang tạo tài khoản test...\n');
  for (const u of USERS) {
    try {
      const existing = await auth.getUserByEmail(u.email).catch(() => null);
      const uid = existing
        ? existing.uid
        : (await auth.createUser({ email: u.email, password: u.password })).uid;

      await db.collection('users').doc(uid).set({
        uid,
        email: u.email,
        ho_ten: u.ho_ten,
        role: u.role,
        ...(u.ten_cong_truong ? { ten_cong_truong: u.ten_cong_truong, cong_truong_id: uid } : {}),
      });

      console.log(`  OK  ${u.role.padEnd(12)} ${u.email}  /  mat khau: ${u.password}`);
    } catch (err) {
      console.error(`  LOI ${u.email}: ${err.message}`);
    }
  }
  console.log('\nHoan tat! Mo http://localhost:5173 de dang nhap.\n');
  process.exit(0);
}

seed();
