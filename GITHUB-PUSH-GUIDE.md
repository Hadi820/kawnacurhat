# 📤 Panduan Push ke GitHub

Panduan lengkap untuk push project ke GitHub dengan aman.

## ⚠️ PENTING: Cek Sebelum Push

### 1. Pastikan File Sensitif Tidak Ter-commit

File-file ini **TIDAK BOLEH** di-push ke GitHub:

- ❌ `.env`
- ❌ `.env.local`
- ❌ `.env.production`
- ❌ `node_modules/`
- ❌ `dist/`

File `.gitignore` sudah dikonfigurasi untuk mengabaikan file-file ini.

### 2. Verifikasi .gitignore

Cek file `.gitignore` sudah include:

```gitignore
# Environment variables
.env
.env.local
.env.production

# Dependencies
node_modules

# Build
dist
```

✅ Sudah dikonfigurasi dengan benar!

### 3. Hapus Credentials dari File yang Akan Di-commit

File yang **AMAN** untuk di-commit:
- ✅ `.env.example` (template tanpa credentials asli)
- ✅ `README.md`
- ✅ Source code (`.tsx`, `.ts`, `.css`)
- ✅ Documentation (`.md`)

---

## 🚀 Langkah Push ke GitHub

### 1. Initialize Git (Jika Belum)

```bash
git init
```

### 2. Add Remote Repository

```bash
git remote add origin https://github.com/nopianhadii819-eng/kawancuhrat.git
```

### 3. Cek Status

```bash
git status
```

Pastikan file `.env` dan `.env.local` **TIDAK** muncul di list.

### 4. Add Files

```bash
# Add semua file kecuali yang di .gitignore
git add .
```

### 5. Commit

```bash
git commit -m "Initial commit: Kawan Curhat website with Supabase integration"
```

### 6. Set Branch ke Main

```bash
git branch -M main
```

### 7. Push ke GitHub

```bash
git push -u origin main
```

---

## 🔐 Setelah Push

### 1. Setup GitHub Secrets (untuk CI/CD)

Jika menggunakan GitHub Actions, tambahkan secrets:

1. Buka repository di GitHub
2. Settings > Secrets and variables > Actions
3. Tambahkan secrets:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`

### 2. Update README di GitHub

README.md sudah dibuat dengan informasi lengkap. Pastikan:
- ❌ Tidak ada credentials asli
- ✅ Ada instruksi setup untuk developer lain
- ✅ Ada link ke dokumentasi

### 3. Setup Branch Protection (Optional)

1. Settings > Branches
2. Add rule untuk `main` branch
3. Enable:
   - Require pull request reviews
   - Require status checks to pass

---

## 🆘 Troubleshooting

### Error: "remote origin already exists"

**Solusi**:
```bash
git remote remove origin
git remote add origin https://github.com/nopianhadii819-eng/kawancuhrat.git
```

### Error: "failed to push some refs"

**Solusi**:
```bash
# Pull terlebih dahulu
git pull origin main --allow-unrelated-histories

# Lalu push lagi
git push -u origin main
```

### Accidentally Committed .env

**Solusi**:
```bash
# Remove from git (tapi tetap di local)
git rm --cached .env
git rm --cached .env.local

# Commit removal
git commit -m "Remove sensitive files"

# Push
git push origin main

# PENTING: Ganti credentials di Supabase!
# Karena sudah ter-expose di git history
```

### Ingin Hapus Git History

**Solusi** (HATI-HATI!):
```bash
# Backup dulu!
cp -r . ../kawancuhrat-backup

# Hapus .git
rm -rf .git

# Init ulang
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/nopianhadii819-eng/kawancuhrat.git
git push -u origin main --force
```

---

## ✅ Checklist Sebelum Push

- [ ] File `.env` dan `.env.local` ada di `.gitignore`
- [ ] Tidak ada credentials di source code
- [ ] README.md sudah lengkap
- [ ] Documentation files sudah ada
- [ ] `.env.example` hanya berisi template
- [ ] `git status` tidak menampilkan file sensitif
- [ ] Sudah test build: `npm run build`

---

## 📝 Git Commands Cheat Sheet

```bash
# Status
git status

# Add files
git add .
git add <file>

# Commit
git commit -m "message"

# Push
git push origin main

# Pull
git pull origin main

# Branch
git branch                    # List branches
git branch <name>             # Create branch
git checkout <name>           # Switch branch
git checkout -b <name>        # Create & switch

# Remote
git remote -v                 # List remotes
git remote add origin <url>   # Add remote
git remote remove origin      # Remove remote

# History
git log                       # View commits
git log --oneline             # Compact view

# Undo
git reset HEAD <file>         # Unstage file
git checkout -- <file>        # Discard changes
git revert <commit>           # Revert commit
```

---

## 🎯 Next Steps Setelah Push

1. ✅ Setup Vercel/Netlify untuk deployment
2. ✅ Add GitHub Actions untuk CI/CD (optional)
3. ✅ Setup branch protection rules
4. ✅ Invite collaborators (jika ada)
5. ✅ Add badges ke README (build status, etc)

---

**Ready to push! 🚀**

## 🔥 Quick Push Commands

Jika sudah yakin semua aman:

```bash
git init
git add .
git commit -m "Initial commit: Kawan Curhat website"
git branch -M main
git remote add origin https://github.com/nopianhadii819-eng/kawancuhrat.git
git push -u origin main
```

---

**INGAT: Jangan pernah commit file `.env` atau credentials! 🔒**
