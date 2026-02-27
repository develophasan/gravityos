# 🚀 Gravity OS — TASK MANAGER

> **Yönetim Metodolojisi:** Kanban (To-Do → In Progress → Done)
> **Son Güncelleme:** 2026-02-26

---

## 📋 Teknoloji Yığını

| Katman | Teknoloji |
|--------|-----------|
| Runtime | Electron (Chromium + Node.js) |
| Backend (OS-Daemon) | Node.js + TypeScript |
| IPC Köprüsü | Electron contextBridge / preload (Phase 1), Socket.io (Phase 2+) |
| Frontend Framework | React 18 + TypeScript |
| UI Kütüphanesi | Shadcn/ui + TailwindCSS + Radix UI |
| State Yönetimi | Zustand |
| Terminal | xterm.js (frontend) + node-pty (backend) |
| İkon Seti | Lucide React |
| Animasyon | Framer Motion |

---

## 🏗️ AŞAMA 1 — Temel Altyapı (IPC + Boş Pencere)

> Hedef: Electron uygulamasını ayağa kaldır, boş bir Chromium penceresi aç, React'i bağla, IPC köprüsünü kur.

| Durum | Görev | Detay |
|-------|-------|-------|
| `To-Do` | 1.1 Monorepo yapısını kur | Kök `package.json`, workspace tanımları (`backend/`, `frontend/`, `shared/`) |
| `To-Do` | 1.2 Electron main process | `backend/src/main.ts` — BrowserWindow oluştur, kiosk/fullscreen mod |
| `To-Do` | 1.3 Preload script | `backend/src/preload.ts` — contextBridge ile güvenli API expose et |
| `To-Do` | 1.4 React + Vite frontend | `frontend/` içinde Vite + React + TypeScript kurulumu |
| `To-Do` | 1.5 TailwindCSS + Shadcn/ui | Frontend styling altyapısını kur |
| `To-Do` | 1.6 IPC hello-world | Frontend'den backend'e ping/pong mesajı gönder-al (doğrulama testi) |
| `To-Do` | 1.7 Shared types | `shared/src/types/ipc.ts` — IPC mesaj tiplerini tanımla |
| `To-Do` | 1.8 Dev ortamı | `electron-builder` veya `electron-forge` + hot-reload (Vite HMR) |

---

## 🪟 AŞAMA 2 — Pencere Yöneticisi (Window Manager)

> Hedef: Sürüklenebilir, yeniden boyutlandırılabilir, minimize/maximize/close yapılabilen pencere sistemi.

| Durum | Görev | Detay |
|-------|-------|-------|
| `To-Do` | 2.1 Window Manager bileşeni | `frontend/src/components/window-manager/` — temel pencere çerçevesi |
| `To-Do` | 2.2 Sürükle & bırak | Pencere başlık çubuğundan sürükleme |
| `To-Do` | 2.3 Yeniden boyutlandırma | Kenarlardan ve köşelerden resize |
| `To-Do` | 2.4 Pencere durumları | Minimize, maximize, restore, close |
| `To-Do` | 2.5 Z-index yönetimi | Aktif pencere en üstte, focus yönetimi |
| `To-Do` | 2.6 Window store | Zustand ile açık pencerelerin state yönetimi |
| `To-Do` | 2.7 Snap/Tile desteği | Ekranın yarısına/çeyreğine yapıştırma |

---

## 📊 AŞAMA 3 — Görev Çubuğu & Masaüstü

> Hedef: Başlat menüsü, sistem tepsisi, saat ve masaüstü kısayolları.

| Durum | Görev | Detay |
|-------|-------|-------|
| `To-Do` | 3.1 Taskbar bileşeni | `frontend/src/components/taskbar/` — alt çubuk |
| `To-Do` | 3.2 Başlat menüsü | Uygulama listesi, arama |
| `To-Do` | 3.3 Sistem tepsisi | Saat, ses, ağ, pil göstergeleri |
| `To-Do` | 3.4 Pencere sekmeleri | Açık pencerelerin taskbar'da gösterimi |
| `To-Do` | 3.5 Masaüstü | Arkaplan, sağ-tık menüsü, kısayol ikonları |
| `To-Do` | 3.6 Bildirim sistemi | Toast/notification popup'ları |

---

## 💻 AŞAMA 4 — Terminal Uygulaması

> Hedef: Gerçek bir bash/zsh kabuğuna bağlı, tam fonksiyonlu terminal.

| Durum | Görev | Detay |
|-------|-------|-------|
| `To-Do` | 4.1 node-pty backend servisi | `backend/src/services/terminal.ts` — PTY oluştur/yönet |
| `To-Do` | 4.2 Terminal IPC kanalları | `pty:create`, `pty:data`, `pty:resize`, `pty:close` |
| `To-Do` | 4.3 xterm.js frontend | `frontend/src/apps/terminal/` — terminal UI |
| `To-Do` | 4.4 Çoklu sekme desteği | Aynı anda birden fazla terminal oturumu |
| `To-Do` | 4.5 Tema ve font ayarları | Monofonts, renk temaları |

---

## 📁 AŞAMA 5 — Dosya Yöneticisi

> Hedef: Dosya sistemi gezgini, oluştur/sil/taşı/kopyala işlemleri.

| Durum | Görev | Detay |
|-------|-------|-------|
| `To-Do` | 5.1 Filesystem backend servisi | `backend/src/services/filesystem.ts` — CRUD işlemleri |
| `To-Do` | 5.2 Dosya yöneticisi IPC | `fs:list`, `fs:read`, `fs:write`, `fs:delete`, `fs:move` |
| `To-Do` | 5.3 Dosya yöneticisi UI | `frontend/src/apps/file-manager/` — liste/grid görünümü |
| `To-Do` | 5.4 Breadcrumb navigasyon | Dizin yolu gezgini |
| `To-Do` | 5.5 Sürükle-bırak dosya taşıma | Dosyaları pencereler arası taşıma |
| `To-Do` | 5.6 Dosya önizleme | Metin, resim, video önizleme paneli |

---

## ⚙️ AŞAMA 6 — Sistem Ayarları & Bilgi

> Hedef: Donanım bilgisi, ağ yönetimi, görünüm ayarları.

| Durum | Görev | Detay |
|-------|-------|-------|
| `To-Do` | 6.1 System-info backend | `backend/src/services/system-info.ts` — CPU, RAM, Disk bilgisi |
| `To-Do` | 6.2 Network backend | `backend/src/services/network.ts` — Bağlantı yönetimi |
| `To-Do` | 6.3 Ayarlar UI | `frontend/src/apps/settings/` — ayarlar paneli |
| `To-Do` | 6.4 Tema değiştirme | Açık/Koyu mod, duvar kağıdı seçimi |
| `To-Do` | 6.5 Sistem monitörü | Canlı CPU/RAM/Disk kullanım grafikleri |

---

## 🔮 AŞAMA 7+ — Gelecek Özellikler

| Görev | Detay |
|-------|-------|
| Web tarayıcı uygulaması | Gömülü webview tabanlı tarayıcı |
| Metin editörü | Monaco Editor tabanlı kod editörü |
| Medya oynatıcı | Ses ve video oynatma |
| Paket yöneticisi | Uygulama mağazası / eklenti sistemi |
| Kullanıcı yönetimi | Oturum açma, profiller |
| Socket.io geçişi | IPC'yi ağ üzerinden de çalışabilir hale getir |

---

> **Not:** Her aşama tamamlandığında bu dosya güncellenecek ve bir sonraki aşamaya geçiş için onay istenecektir.
