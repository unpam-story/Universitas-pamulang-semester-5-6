# 🚴‍♂️ UNPAM Bike Admin Dashboard

**Dashboard Administratif Modern untuk Sistem Bike Sharing Unpam**

<div align="center">
  <img src="public/Campus-Bike-lo.png" alt="Campus Bike Logo" width="200"/>
</div>

---

## 📸 Screenshot Aplikasi

### 🔐 Login & Registrasi
<div align="center">
  <img src="public/readme/login-.png" alt="Login Page" width="45%"/>
  <img src="public/readme/registrasi.png" alt="Registration Page" width="45%"/>
</div>

### 📊 Dashboard Utama
<div align="center">
  <img src="public/readme/dashboard.png" alt="Main Dashboard" width="90%"/>
</div>

### 📈 Monitoring Real-time
<div align="center">
  <img src="public/readme/realtime-monitor.png" alt="Real-time Monitoring" width="90%"/>
</div>

### 💰 Dashboard Keuangan
<div align="center">
  <img src="public/readme/dashboard-keuangan.png" alt="Financial Dashboard" width="90%"/>
</div>

### 📋 Manajemen Pengguna
<div align="center">
  <img src="public/readme/manajemen-pengguna.png" alt="User Management" width="90%"/>
</div>

### 🏥 Pusat Darurat
<div align="center">
  <img src="public/readme/pusat-darurat.png" alt="Emergency Center" width="90%"/>
</div>

### 📊 Analytics Dashboard
<div align="center">
  <img src="public/readme/dashboard-analytik.png" alt="Analytics Dashboard" width="90%"/>
</div>

### 🚲 Manajemen Stasiun
<div align="center">
  <img src="public/readme/manajemen-stasiun.png" alt="Station Management" width="90%"/>
</div>

### 👤 Profil & Pengaturan
<div align="center">
  <img src="public/readme/profil.png" alt="Profile Page" width="45%"/>
  <img src="public/readme/pengaturan.png" alt="Settings Page" width="45%"/>
</div>

---

## 🎯 Tentang Proyek

UNPAM Bike Admin Dashboard adalah sistem manajemen administratif yang comprehensive dan modern untuk mengelola ekosistem bike sharing Unpam. Dashboard ini dirancang khusus untuk administrator, operator lapangan, dan manajemen dengan interface yang profesional namun tetap mempertahankan identitas visual Islami modern Unpam.

### ✨ Fitur Utama

- **📊 Real-time Monitoring**: Pemantauan sistem secara real-time dengan WebSocket
- **👥 Manajemen Pengguna**: Pengelolaan civitas akademika dengan integrasi SIAKAD
- **💰 Dashboard Keuangan**: Analytics pendapatan dan optimasi biaya operasional
- **🚨 Pusat Darurat**: Sistem respons darurat terintegrasi
- **📈 Analytics Komprehensif**: Insights mendalam dengan predictive analytics
- **🚲 Manajemen Stasiun**: Kontrol penuh atas infrastruktur bike sharing
- **🎨 Islamic Modern Design**: Interface yang mencerminkan nilai-nilai Islami Unpam

---

## 🔑 Login Credentials

### 👑 Administrator
- **Email**: `admin@unpam.ac.id`
- **Password**: `admin123`
- **Role**: Super Administrator
- **Akses**: Full access ke semua fitur dashboard

### 👨‍🎓 Civitas Akademika

#### Mahasiswa
- **Email**: `arif.suwadji@mhs.unpam.ac.id` | **Password**: `arif123` | **Fakultas**: FIK
- **Email**: `della.atika@mhs.unpam.ac.id` | **Password**: `dey123` | **Fakultas**: FEB
- **Email**: `putri.hamidah@mhs.unpam.ac.id` | **Password**: `putri123` | **Fakultas**: FISIP
- **Email**: `rahmadanty.miliana@mhs.unpam.ac.id` | **Password**: `rahma123` | **Fakultas**: FKIK
- **Email**: `muhammad.ariq@mhs.unpam.ac.id` | **Password**: `ariq123` | **Fakultas**: FITK

#### Dosen & Staff
- **Email**: `dr.nurhayati@unpam.ac.id` | **Password**: `nurhayati123` | **Unit**: Rektorat
- **Email**: `drs.abdullah@unpam.ac.id` | **Password**: `abdullah123` | **Unit**: BAAK

---

## 🛠️ Teknologi Stack

### Frontend
- **SolidJS** dengan TypeScript - Reactive framework modern
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide Solid** - Icon library yang elegant
- **SolidJS Router** - Routing dengan protected routes

### UI/UX
- **Responsive Design** - Desktop-first dengan mobile responsive
- **Islamic Modern Theme** - Professional dengan identitas Unpam
- **Real-time Updates** - Live data dengan animasi smooth
- **Accessibility First** - Mudah digunakan untuk semua user

### Data & State
- **SolidJS Stores** - State management dengan reactive patterns
- **Ag-Grid** - Advanced data tables dengan virtual scrolling
- **Mock Authentication** - Demo dengan sistem login terintegrasi

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm atau yarn
- Git

### Installation

1. **Clone repository**
   ```bash
   git clone https://github.com/unpam-banten/unpambike-web.git
   cd unpambike-web
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open browser**
   ```
   http://localhost:5173
   ```

### Build untuk Production
```bash
npm run build
npm run preview
```

---

## 📱 Modul Dashboard

### 1. 📊 Real-time Monitoring
- Live system status dan bike fleet monitoring
- Network health dan performance metrics
- Emergency response center
- Weather integration

### 2. 👥 Manajemen Pengguna
- Database civitas akademika terintegrasi
- User analytics dan behavior tracking
- Permission management
- Violation tracking

### 3. 💰 Dashboard Keuangan
- Real-time revenue tracking
- Cost management dan optimization
- Payment system monitoring
- Subsidy & grant management

### 4. 🚨 Pusat Darurat
- Incident management system
- Crisis management protocols
- Health & safety monitoring
- Emergency analytics

### 5. 📈 Analytics Dashboard
- Usage pattern analysis
- Operational analytics
- Predictive analytics
- Business intelligence

### 6. 🚲 Manajemen Stasiun
- Physical station management
- Bike fleet distribution
- Environmental integration
- Station performance analytics

---

## 🎨 Design System

### Color Palette
- **Primary**: `#1E3A8A` (Blue 800) - Authority & Academic
- **Secondary**: `#059669` (Emerald 600) - Eco-friendly & Success
- **Accent**: `#D97706` (Amber 600) - Alerts & Important Actions
- **Islamic Green**: `#00A86B` - Islamic Identity
- **Gold Accent**: `#FFD700` - Premium Status

### Typography
- **Primary Font**: Figtree - Modern dan readable
- **Arabic Support**: Untuk konten Islami
- **Multi-language**: Indonesia, English, Arabic

---

## 🔐 Keamanan & Akses

### Authentication
- Role-based access control (Administrator, Civitas Akademika)
- Session management dengan localStorage
- Protected routes untuk area sensitif
- Multi-factor authentication ready

### Authorization
- Granular permissions per module
- Department-based access control
- Time-based restrictions
- Audit trail lengkap

---

## 📱 Responsive Design

### Desktop (1024px+)
- Full dashboard functionality
- Multi-panel layouts
- Advanced data visualization
- Keyboard shortcuts

### Tablet (768px - 1023px)
- Optimized management interface
- Touch-friendly controls
- Condensed navigation
- Essential features focus

### Mobile (< 768px)
- Core monitoring features
- Quick actions
- Emergency access
- Simplified UI

---

## 🔄 Scripts

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build untuk production
npm run preview      # Preview build
npm run typecheck    # TypeScript checking
```

---

## 📂 Struktur Proyek

```
src/
├── components/         # Reusable UI components
│   ├── auth/          # Authentication components
│   ├── layout/        # Layout components
│   ├── table/         # Data table components
│   └── common/        # Common UI elements
├── pages/             # Page components
├── stores/            # State management
├── types/             # TypeScript definitions
├── utils/             # Utility functions
├── assets/            # Static assets
└── styles/            # Global styles
```

---

## 🤝 Contributing

1. Fork repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## 📞 Kontak & Support

- **Project**: Unpam Bike Admin Dashboard
- **University**: Universitas Pamulang
- **Version**: 1.0.0
- **Author**: Unpam Bike Development Team

---

## 🎯 Islamic Values Integration

Dashboard ini dikembangkan dengan mempertimbangkan nilai-nilai Islami:
- **Amanah**: Transparansi dalam pengelolaan
- **Ihsan**: Excellence dalam pelayanan
- **Maslahah**: Kemaslahatan umat kampus
- **Taawun**: Kerjasama untuk kebaikan

---

<div align="center">
  <p><strong>🕌 Barakallahu fiikum - Semoga Allah memberkahi kalian 🤲</strong></p>
  <p>Developed with ❤️ for Unpam Community</p>
</div>
