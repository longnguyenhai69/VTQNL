# Hệ thống quản lý đề xuất vật tư công trường

Số hóa quy trình: **Công trường → Phòng kỹ thuật → Phó TGĐ → Phòng vật tư**

## Cấu trúc dự án

```
XNVT/
├── frontend/   # React + Vite
└── backend/    # Node.js + Express
```

## Cài đặt

### 1. Tạo Firebase project
1. Vào [Firebase Console](https://console.firebase.google.com), tạo project mới
2. Bật **Authentication** → Email/Password
3. Bật **Firestore Database**
4. Vào Project Settings → **Service Accounts** → Generate new private key → lưu file JSON

### 2. Cấu hình Frontend
```bash
cd frontend
cp .env.example .env
```
Điền các giá trị từ Firebase Console → Project Settings → Your apps → Web app:
```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
VITE_API_URL=http://localhost:3001
```

### 3. Cấu hình Backend
```bash
cd backend
cp .env.example .env
```
Điền từ file JSON service account đã tải:
```
PORT=3001
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-xxx@your-project.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

### 4. Tạo tài khoản người dùng trong Firestore

Sau khi tạo user trong Firebase Auth, thêm document vào collection `users`:

```json
// Document ID = UID của user
{
  "ho_ten": "Nguyễn Văn A",
  "email": "nva@congty.com",
  "role": "cong_truong",
  "ten_cong_truong": "Công trường A"
}
```

Các giá trị `role` hợp lệ:
| Role | Mô tả |
|------|-------|
| `cong_truong` | Nhân viên công trường (tạo phiếu) |
| `ky_thuat` | Phòng kỹ thuật (duyệt bước 1) |
| `pho_tgd` | Phó TGĐ (duyệt bước 2) |
| `vat_tu` | Phòng vật tư (tiếp nhận) |

### 5. Chạy ứng dụng

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

Truy cập: http://localhost:5173

## Firestore Index

Tạo composite index cho collection `phieu_de_xuat`:
- `nguoi_lap_uid` ASC + `created_at` DESC
- `trang_thai` ASC + `created_at` DESC
- `ma_phieu` ASC (cho auto-numbering)

Firebase sẽ tự gợi ý tạo index khi lần đầu chạy query.
