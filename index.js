import { connectToWhatsApp, sessions, serializeMessage } from "./base.js";

// 🔄 ASCII Art BARU (Wajah/Smiley)
const cloverArt = `

          ░░░░░░░
     ░░░░░░░░░░░░░░░░░
   │░░░░░░░░░░░░░░░░░░░│
   │░░░░░░░░░░░░░░░░░░░│
  ░└┐░░░░░░░░░░░░░░░░░┌┘░
  ░░└┐░░░░░░░░░░░░░░░┌┘░░
  ░░┌┘▄▄▄▄▄░░░░░▄▄▄▄▄└┐░░
   ░│██████▌░░░▐██████│░
   ░│▐███▀▀░░▄░░▀▀███▌│░
   ─┘░░░░░░░▐█▌░░░░░░░└─
   ░░░▄▄▄▓░░▀█▀░░▓▄▄▄░░░
     ─┘██▌░░░░░░░▐██└─
     ░░▐█─┬┬┬┬┬┬┬─█▌░░
     ░░░▀┬┼┼┼┼┼┼┼┬▀░░░
      ░░░└┴┴┴┴┴┴┴┘░░░
        ░░░░░░░░░░░

`;

// Pisahkan Clover Art menjadi baris-baris
const cloverArtLines = cloverArt.split('\n');

// Teks CLOVER MAX tanpa bingkai (Menggunakan blok karakter)
const plainCloverMaxText = [
    "", // Padding atas agar sejajar dengan gambar Clover
    "██████╗██╗      ██████╗ ██╗  ██╗███████╗██████╗ ", // C L O V E R
    "██╔════╝██║      ██╔═══██╗██║  ██║██╔════╝██╔══██╗",
    "██║     ██║      ██║  ██║██║  ██║█████╗  ██████╔╝",
    "██║     ██║      ██║  ██║╚██╗██╔╝██╔══╝  ██╔══██╗",
    "╚██████╗███████╗╚██████╔╝  ╚████╔╝ ███████╗██║  ██║",
    " ╚═════╝╚══════╝ ╚═════╝    ╚═══╝  ╚══════╝╚═╝  ╚═╝",
    "", // Padding
    "███╗  ███╗ █████╗ ██╗ ██╗", // M A X
    "████╗████║██╔══██╗╚██╗██╔╝",
    "██╔████╔██║███████║ ╚███╔╝",
    "██║╚██╔╝██║██╔══██║ ██╔██╗",
    "██║ ╚═╝ ██║██║  ██║██╔╝ ██╗",
    "╚═╝     ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝",
    "", // Padding
    "🤖 BOT KKN ACTIVATED 🤖",
    "🚀 Starting System... 🚀",
    "", // Padding Kosong (Case ke-10, sekarang baris ke-18)
    "⚙️ GITHUB: fiko-nanda", // GITHUB (Case ke-11, sekarang baris ke-19)
    "🔗 LINK: https://github.com/fikko-nanda" // Link GitHub (sekarang baris ke-20)
];

// Gabungkan ASCII Art (Kiri) dan Teks (Kanan) dengan warna biru
const startupBanner = plainCloverMaxText.map((textLine, index) => {
    let imageLine = '';
    const blueColor = '\x1b[34m'; // ANSI escape code for Blue
    const resetColor = '\x1b[0m'; // ANSI reset code
    
    // Ambil baris gambar jika index-nya masih dalam batas cloverArtLines
    if (index < cloverArtLines.length) {
        imageLine = cloverArtLines[index];
    }

    // Tentukan padding untuk memisahkan gambar dan teks.
    // Sesuaikan padding agar rapih (panjang ASCII art baru sekitar 27 karakter)
    const paddedLine = imageLine.padEnd(35); 

    // Gabungkan baris ASCII dengan Teks dan beri warna biru keseluruhan
    return `${blueColor}${paddedLine} ${textLine}${resetColor}`;
}).join('\n');

// 🛠️ PERUBAHAN 1: DEFINISI PREFIX BARU
const prefix = '/'; // Prefix diganti dari '!' menjadi '/'

// 🔧 INFO & VERSION DATA
const botInfo = {
    name: "Clover Max",
    github: "fiko-nanda",
    githubLink: "https://github.com/fikko-nanda",
    version: "v1.0",
    description: "Bot KKN Management System"
};

try {
    // Tampilkan banner startup
    console.log(startupBanner);
    
    const { sock, events } = await connectToWhatsApp({
        folder: "session",
        type_connection: "pairing", // atau "qr"
        phoneNumber: "628XXXXXXXXXX", // Nomor diganti dengan placeholder
        autoread: true,
    });

    // Bersihkan cache files
    sock.clearDirectory("tmp");

    console.log("🚀 Bot sedang menghubungkan ke WhatsApp...");

    // 📡 Event: ketika koneksi berhasil
    events.on("connected", () => {
        console.log("✅ Bot berhasil terhubung!");
        console.log("🤖 Bot KKN siap melayani!");
    });

    // 👥 DATA ANGGOTA KKN (DATA DUMMY UNTUK CONTOH)
    const anggotaKKN = [
        { nama: "Anggota 1", nim: "NIM001", divisi: "Ketua", telp: "08XXXXXXXXX1" },
        { nama: "Anggota 2", nim: "NIM002", divisi: "Wakil Ketua", telp: "08XXXXXXXXX2" },
        { nama: "Anggota 3", nim: "NIM003", divisi: "Sekretaris", telp: "08XXXXXXXXX3" },
        { nama: "Anggota 4", nim: "NIM004", divisi: "Sekretaris", telp: "08XXXXXXXXX4" },
        { nama: "Anggota 5", nim: "NIM005", divisi: "Bendahara", telp: "08XXXXXXXXX5" },
        { nama: "Anggota 6", nim: "NIM006", divisi: "Bendahara", telp: "08XXXXXXXXX6" },
        { nama: "Anggota 7", nim: "NIM007", divisi: "Humas", telp: "08XXXXXXXXX7" },
        { nama: "Anggota 8", nim: "NIM008", divisi: "Humas", telp: "08XXXXXXXXX8" },
        { nama: "Anggota 9", nim: "NIM009", divisi: "Perkap", telp: "08XXXXXXXXX9" },
        { nama: "Anggota 10", nim: "NIM010", divisi: "Perkap", telp: "08XXXXXXXXX10" },
        { nama: "Anggota 11", nim: "NIM011", divisi: "Acara", telp: "08XXXXXXXXX11" },
        { nama: "Anggota 12", nim: "NIM012", divisi: "Acara", telp: "08XXXXXXXXX12" },
        { nama: "Anggota 13", nim: "NIM013", divisi: "PDD", telp: "08XXXXXXXXX13" },
        { nama: "Anggota 14", nim: "NIM014", divisi: "PDD", telp: "08XXXXXXXXX14" },
        { nama: "Anggota 15", nim: "NIM015", divisi: "PDD", telp: "08XXXXXXXXX15" },
        { nama: "Anggota 16", nim: "NIM016", divisi: "Konsumsi", telp: "08XXXXXXXXX16" },
        { nama: "Anggota 17", nim: "NIM017", divisi: "Konsumsi", telp: "08XXXXXXXXX17" }
    ];

    // 👑 SISTEM ADMIN ASLI (DIBIARKAN, TAPI TIDAK DIPAKAI UNTUK GATE)
    const adminList = [
        "628XXXXXXXXXX", // Admin utama (placeholder)
        // Tambahkan nomor admin lainnya di sini (wakil, sekretaris, dll)
    ];

    // 📢 SISTEM PENGUMUMAN
    const pengumumanList = [];
    
    // 🔗 SISTEM LINK
    const linkList = {
        "perkap": "https://example.com/link-perkap",
        "proposal": "https://example.com/link-proposal",
        "dokumentasi": "https://example.com/link-dokumentasi",
        // Tautan default bisa ditambahkan di sini
    };

    // Fungsi cek admin (DIBIARKAN, TAPI TIDAK DIPAKAI UNTUK GATE PERINTAH)
    function isAdmin(sender) {
        return adminList.some(adminNumber => sender.includes(adminNumber));
    }

    // 💬 EVENT: PESAN MASUK
    events.on("message", async (msg) => {
        const { remoteJid, content, sender, pushName } = msg;
        
        // Cek apakah pengirim adalah admin (Variabel ini tetap ada, tapi tidak membatasi perintah)
        const isAdminUser = isAdmin(sender);

        console.log(`💬 Pesan dari ${pushName || sender}: ${content}`);

        // 🆕 FITUR INFO & VERSION
        if (content === `${prefix}info` || content === `${prefix}version`) {
            const infoText = 
                `┌──「 🌟 ${botInfo.name} 」──┐\n` +
                `│\n` +
                `│ 🤖 ${botInfo.description}\n` +
                `│ 📛 Name: ${botInfo.name}\n` +
                `│ 🔰 Version: ${botInfo.version}\n` +
                `│ 👨‍💻 GitHub: ${botInfo.github}\n` +
                `│ 🔗 Link: ${botInfo.githubLink}\n` +
                `│\n` +
                `└────────────────────`;
            
            await sock.sendMessage(remoteJid, { text: infoText });
            return;
        }

        // Ganti semua pengecekan prefix dari '!' menjadi variabel 'prefix'
        if (content.startsWith(`${prefix}link`)) {
            const parts = content.split(' ');
            const action = parts[1] ? parts[1].toLowerCase() : 'list';
            
            // Logika ADD (Hanya Admin) -> **DIHAPUS BATASAN ADMINNYA**
            if (action === 'add' /*&& isAdminUser*/) { // <= Hapus '&& isAdminUser'
                // Format: /link add nama_link="link_url" (Ganti !link add)
                const match = content.match(new RegExp(`\\${prefix}link add (.*?)="([^"]+)"`, 'i'));
                
                if (match && match[1] && match[2]) {
                    const key = match[1].toLowerCase().replace(/\s/g, '_');
                    const url = match[2];
                    
                    // **LOGIKA VALIDASI DIHAPUS, SEHINGGA BISA MENYIMPAN LINK APA PUN**
                    
                    linkList[key] = url;
                    await sock.sendMessage(remoteJid, { 
                        text: `✅ Berhasil menambahkan tautan: **${key}**\nURL: ${url}` 
                    });
                } else {
                    await sock.sendMessage(remoteJid, { 
                        text: `❌ Format salah. Gunakan: ${prefix}link add nama_link="URL"` 
                    });
                }
                return;
            }

            // Logika REMOVE (Hanya Admin) -> **DIHAPUS BATASAN ADMINNYA**
            if (action === 'remove' /*&& isAdminUser*/) { // <= Hapus '&& isAdminUser'
                const keyToRemove = parts[2] ? parts[2].toLowerCase().replace(/\s/g, '_') : null;
                
                if (keyToRemove && linkList[keyToRemove]) {
                    delete linkList[keyToRemove];
                    await sock.sendMessage(remoteJid, { 
                        text: `✅ Berhasil menghapus tautan: **${keyToRemove}**` 
                    });
                } else if (keyToRemove) {
                    await sock.sendMessage(remoteJid, { 
                        text: `❌ Tautan dengan nama **${keyToRemove}** tidak ditemukan` 
                    });
                } else {
                    await sock.sendMessage(remoteJid, { 
                        text: `❌ Format salah. Gunakan: ${prefix}link remove nama_link` 
                    });
                }
                return;
            }

            // Logika GET/LIST (Public) - Tetap Public
            if (action === 'list') {
                const keys = Object.keys(linkList);
                
                if (keys.length === 0) {
                    await sock.sendMessage(remoteJid, { text: "🔗 Daftar tautan masih kosong." });
                    return;
                }
                
                let linkText = `🔗 **DAFTAR TAUTAN PENTING KKN**\n\n`;
                
                keys.forEach((key, index) => {
                    linkText += `${index + 1}. **${key.toUpperCase().replace(/_/g, ' ')}**\n`;
                    linkText += `   *${linkList[key]}*\n\n`;
                });
                
                linkText += `_Total: ${keys.length} tautan_`;
                
                await sock.sendMessage(remoteJid, { text: linkText });
                return;
            }

            // Logika Get specific link (Public)
            if (linkList[action]) {
                await sock.sendMessage(remoteJid, { 
                    text: `🔗 **TAUTAN ${action.toUpperCase().replace(/_/g, ' ')}**\n\n${linkList[action]}` 
                });
                return;
            }
            
            // Menu bantuan link (dulu hanya admin) -> **SEKARANG UNTUK SEMUA**
            // if (isAdminUser) { <= Hapus pengecekan admin
            // Tambahkan pengecekan agar tidak bentrok dengan perintah spesifik lain
            if (action === 'add' || action === 'remove' || action === 'help' || action === 'manajemen') {
                 await sock.sendMessage(remoteJid, {
                    text: `🔗 **FITUR MANAJEMEN TAUTAN (SEMUA ANGGOTA)**\n\n` +
                        `• ${prefix}link add [nama]="[URL/Teks]" - Tambah tautan baru. *Contoh: ${prefix}link add Perkap="https://linkperkap.com"*\n` +
                        `• ${prefix}link remove [nama] - Hapus tautan. *Contoh: ${prefix}link remove perkap*\n` +
                        `• ${prefix}link list - Lihat semua tautan\n` +
                        `• ${prefix}link [nama] - Ambil tautan spesifik`
                });
                return;
            }
            
            // Jika Public, tampilkan list link
            await sock.sendMessage(remoteJid, { 
                text: `❌ Perintah **${prefix}link ${action}** tidak dikenali. Gunakan **${prefix}link list** untuk melihat semua tautan yang tersedia.` 
            });
            
            return;
        }

        // 📢 FITUR PENGUMUMAN
        // Ganti prefix dan HAPUS BATASAN ADMIN (&& isAdminUser)
        if (content.startsWith(`${prefix}umum`) /*&& isAdminUser*/) {
            const announcement = content.replace(`${prefix}umum`, '').trim();
            
            if (announcement) {
                const newAnnouncement = {
                    id: Date.now(),
                    waktu: new Date().toLocaleString('id-ID'),
                    isi: announcement,
                    pembuat: pushName || "Anggota KKN" // Ubah Admin KKN menjadi Anggota KKN
                };
                
                pengumumanList.push(newAnnouncement);
                
                // Simpan maksimal 20 pengumuman terakhir
                if (pengumumanList.length > 20) {
                    pengumumanList.shift();
                }
                
                await sock.sendMessage(remoteJid, {
                    text: `📢 **PENGUMUMAN RESMI**\n\n${announcement}\n\n_*Dikirim oleh ${newAnnouncement.pembuat} pada ${newAnnouncement.waktu}*_`
                });
            }
            return;
        }

        // 👥 FITUR TAG ALL - MODIFIKASI: TAG MEMBER GRUP
        // Ganti prefix dan HAPUS BATASAN ADMIN (&& isAdminUser)
        if (content.startsWith(`${prefix}tagall`) /*&& isAdminUser*/) {
            try {
                const pesan = content.replace(`${prefix}tagall`, '').trim();
                
                // Dapatkan data member grup
                const groupMetadata = await sock.groupMetadata(remoteJid);
                const participants = groupMetadata.participants;
                
                // Buat mention semua member grup
                let tagAllText = `📢 **PEMBERITAHUAN UNTUK SEMUA ANGGOTA**\n\n`;
                
                if (pesan) {
                    tagAllText += `${pesan}\n\n`;
                }
                
                tagAllText += `👥 **Ditujukan kepada:**\n`;
                
                // Format untuk mention semua participant
                participants.forEach((participant, index) => {
                    // Coba gunakan notifikasi nama jika ada, jika tidak gunakan ID
                    tagAllText += `${index + 1}. @${participant.id.split('@')[0]}\n`;
                });
                
                tagAllText += `\n_*Total: ${participants.length} member grup*_`;
                
                // Kirim pesan dengan mentions
                await sock.sendMessage(remoteJid, { 
                    text: tagAllText,
                    mentions: participants.map(p => p.id)
                });
                
            } catch (error) {
                console.error('Error tagall:', error);
                await sock.sendMessage(remoteJid, { 
                    text: '❌ Gagal melakukan tagall, pastikan ini adalah grup' 
                });
            }
            return;
        }

        // Tag per divisi (dulu hanya admin)
        // Ganti prefix dan HAPUS BATASAN ADMIN (&& isAdminUser)
        if (content.startsWith(`${prefix}tagdivisi`) /*&& isAdminUser*/) {
            const [, divisi, ...pesanArr] = content.split(' ');
            const pesan = pesanArr.join(' ').trim();
            
            const anggotaDivisi = anggotaKKN.filter(a => 
                a.divisi.toLowerCase().includes(divisi.toLowerCase())
            );
            
            if (anggotaDivisi.length === 0) {
                await sock.sendMessage(remoteJid, { 
                    text: `❌ Divisi "${divisi}" tidak ditemukan` 
                });
                return;
            }
            
            let tagDivisiText = `📢 **PEMBERITAHUAN DIVISI ${divisi.toUpperCase()}**\n\n`;
            
            if (pesan) {
                tagDivisiText += `${pesan}\n\n`;
            }
            
            tagDivisiText += `👥 **Anggota divisi:**\n`;
            anggotaDivisi.forEach((anggota, index) => {
                tagDivisiText += `${index + 1}. ${anggota.nama} (${anggota.telp})\n`;
            });
            
            await sock.sendMessage(remoteJid, { 
                text: tagDivisiText 
            });
            return;
        }

        // 👑 FITUR ADMIN MANAGEMENT (dulu hanya admin)
        // Ganti prefix dan HAPUS BATASAN ADMIN (&& isAdminUser)
        if (content.startsWith(`${prefix}admin`) /*&& isAdminUser*/) {
            const [, action, ...params] = content.split(' ');
            
            if (action === 'list') {
                let adminText = `👑 **DAFTAR PENGGUNA FITUR MANAJEMEN**\n\n`; // Ubah judul
                adminList.forEach((admin, index) => {
                    const adminData = anggotaKKN.find(a => a.telp === admin) || { nama: 'Unknown' };
                    adminText += `${index + 1}. ${adminData.nama} - ${admin}\n`;
                });
                adminText += `\n_Total: ${adminList.length} pengguna_`; // Ubah teks
                await sock.sendMessage(remoteJid, { text: adminText });
                return;
            }
            
            if (action === 'add' && params[0]) {
                const newAdmin = params[0].replace('+', '').replace(/\s/g, '');
                if (!adminList.includes(newAdmin)) {
                    adminList.push(newAdmin);
                    await sock.sendMessage(remoteJid, { 
                        text: `✅ Berhasil menambahkan ${newAdmin} ke daftar manajemen`  // Ubah teks
                    });
                } else {
                    await sock.sendMessage(remoteJid, { 
                        text: `❌ Nomor ${newAdmin} sudah ada dalam daftar manajemen`  // Ubah teks
                    });
                }
                return;
            }
            
            if (action === 'remove' && params[0]) {
                const removeAdmin = params[0].replace('+', '').replace(/\s/g, '');
                const index = adminList.indexOf(removeAdmin);
                if (index > -1) {
                    adminList.splice(index, 1);
                    await sock.sendMessage(remoteJid, { 
                        text: `✅ Berhasil menghapus ${removeAdmin} dari daftar manajemen`  // Ubah teks
                    });
                } else {
                    await sock.sendMessage(remoteJid, { 
                        text: `❌ Nomor ${removeAdmin} tidak ditemukan dalam daftar manajemen`  // Ubah teks
                    });
                }
                return;
            }
            
            // Help admin (dulu hanya muncul jika admin) -> **SEKARANG UNTUK SEMUA**
            // if (isAdminUser) { <= Hapus pengecekan admin
                await sock.sendMessage(remoteJid, {
                    text: `👑 **FITUR ADMIN MANAGEMENT (TERBUKA)**\n\n` + // Ubah judul
                        `• ${prefix}admin list - Lihat daftar pengguna manajemen\n` + // Ganti prefix dan teks
                        `• ${prefix}admin add [nomor] - Tambah pengguna baru\n` + // Ganti prefix dan teks
                        `• ${prefix}admin remove [nomor] - Hapus pengguna\n\n` + // Ganti prefix dan teks
                        `Contoh: ${prefix}admin add 628123456789` // Ganti prefix
                });
            // } <= Hapus kurung kurawal
            return;
        }

        // 📋 FITUR UNTUK SEMUA ANGGOTA (PUBLIC)
        // Ganti prefix
        if (content === `${prefix}pengumuman`) {
            if (pengumumanList.length === 0) {
                await sock.sendMessage(remoteJid, { text: "📭 Belum ada pengumuman" });
                return;
            }
            
            let pengumumanText = `📢 **DAFTAR PENGUMUMAN**\n\n`;
            
            // Tampilkan 5 pengumuman terakhir
            const lastAnnouncements = pengumumanList.slice(-5).reverse();
            
            lastAnnouncements.forEach((pengumuman, index) => {
                pengumumanText += `**${index + 1}. ${pengumuman.waktu}**\n`;
                pengumumanText += `${pengumuman.isi}\n`;
                pengumumanText += `_Oleh: ${pengumuman.pembuat}_\n\n`;
            });
            
            pengumumanText += `_Total: ${pengumumanList.length} pengumuman_`;
            
            await sock.sendMessage(remoteJid, { text: pengumumanText });
            return;
        }

        // Ganti prefix
        if (content === `${prefix}anggota`) {
            let anggotaText = `👥 **DATA ANGGOTA KKN**\n\n`;
            
            // Group by divisi
            const byDivisi = {};
            anggotaKKN.forEach(anggota => {
                if (!byDivisi[anggota.divisi]) {
                    byDivisi[anggota.divisi] = [];
                }
                byDivisi[anggota.divisi].push(anggota);
            });
            
            Object.keys(byDivisi).forEach(divisi => {
                anggotaText += `**🏷️ ${divisi}:**\n`;
                byDivisi[divisi].forEach((anggota, index) => {
                    anggotaText += `${index + 1}. ${anggota.nama} (${anggota.nim}) - ${anggota.telp}\n`;
                });
                anggotaText += '\n';
            });
            
            anggotaText += `_Total: ${anggotaKKN.length} anggota_`;
            
            await sock.sendMessage(remoteJid, { text: anggotaText });
            return;
        }

        // Ganti prefix
        if (content.startsWith(`${prefix}cari`)) {
            const keyword = content.replace(`${prefix}cari`, '').trim().toLowerCase();
            
            if (!keyword) {
                await sock.sendMessage(remoteJid, { 
                    text: `❌ Format: ${prefix}cari [nama/divisi/nim]` 
                });
                return;
            }
            
            const hasilPencarian = anggotaKKN.filter(anggota => 
                anggota.nama.toLowerCase().includes(keyword) ||
                anggota.divisi.toLowerCase().includes(keyword) ||
                anggota.nim.includes(keyword) ||
                anggota.telp.includes(keyword)
            );
            
            if (hasilPencarian.length === 0) {
                await sock.sendMessage(remoteJid, { 
                    text: `❌ Tidak ditemukan anggota dengan kata kunci "${keyword}"` 
                });
                return;
            }
            
            let hasilText = `🔍 **HASIL PENCARIAN: "${keyword}"**\n\n`;
            
            hasilPencarian.forEach((anggota, index) => {
                hasilText += `**${index + 1}. ${anggota.nama}**\n`;
                hasilText += `    NIM: ${anggota.nim}\n`;
                hasilText += `    Divisi: ${anggota.divisi}\n`;
                hasilText += `    Telp: ${anggota.telp}\n\n`;
            });
            
            await sock.sendMessage(remoteJid, { text: hasilText });
            return;
        }

        // Ganti prefix
        if (content === `${prefix}divisi`) {
            const divisiCount = {};
            anggotaKKN.forEach(anggota => {
                divisiCount[anggota.divisi] = (divisiCount[anggota.divisi] || 0) + 1;
            });
            
            let divisiText = `🏷️ **DATA DIVISI KKN**\n\n`;
            
            Object.keys(divisiCount).forEach(divisi => {
                divisiText += `**${divisi}:** ${divisiCount[divisi]} anggota\n`;
            });
            
            divisiText += `\n_Total divisi: ${Object.keys(divisiCount).length}_`;
            
            await sock.sendMessage(remoteJid, { text: divisiText });
            return;
        }

        // Ganti prefix
        if (content.startsWith(`${prefix}kontak`)) {
            const keyword = content.replace(`${prefix}kontak`, '').trim().toLowerCase();
            
            if (!keyword) {
                await sock.sendMessage(remoteJid, { 
                    text: `❌ Format: ${prefix}kontak [nama anggota]` 
                });
                return;
            }
            
            const anggotaDitemukan = anggotaKKN.filter(anggota => 
                anggota.nama.toLowerCase().includes(keyword)
            );
            
            if (anggotaDitemukan.length === 0) {
                await sock.sendMessage(remoteJid, { 
                    text: `❌ Tidak ditemukan anggota dengan nama "${keyword}"` 
                });
                return;
            }
            
            let kontakText = `📞 **KONTAK ANGGOTA**\n\n`;
            
            anggotaDitemukan.forEach((anggota, index) => {
                kontakText += `**${anggota.nama}**\n`;
                kontakText += `NIM: ${anggota.nim}\n`;
                kontakText += `Divisi: ${anggota.divisi}\n`;
                kontakText += `Telp: ${anggota.telp}\n\n`;
            });
            
            await sock.sendMessage(remoteJid, { text: kontakText });
            return;
        }

        // Cek status (dulu hanya admin)
        // Ganti prefix dan HAPUS BATASAN ADMIN (&& isAdminUser)
        if (content === `${prefix}status` /*&& isAdminUser*/) {
            await sock.sendMessage(remoteJid, {
                text: `👤 **STATUS PENGGUNA**\n\nNama: ${pushName || 'Tidak diketahui'}\nNomor: ${sender}\nStatus: ${isAdminUser ? 'ADMIN KKN' : 'Anggota KKN'}` // Ubah teks status
            });
            return;
        }

        // ℹ️ MENU HELP - MODIFIKASI: Hilangkan perbedaan admin/public
        // Ganti prefix
        if (content === `${prefix}help` || content === `${prefix}menu`) {
            // 🛠️ PERUBAHAN 2: HAPUS SISTEM ADMIN & PENGECUALIAN
            // Menu sekarang sama untuk semua (Semua fitur terbuka)
            const helpText = `🤝 **FITUR BOT KKN (SEMUA TERBUKA)**\n\n` +
                `📢 **PENGUMUMAN:**\n` +
                `• ${prefix}umum [pesan] - Buat pengumuman\n` +
                `• ${prefix}pengumuman - Lihat pengumuman terakhir\n\n` +
                `🔗 **TAUTAN PENTING:**\n` +
                `• ${prefix}link add [nama]="[URL/Teks]" - Tambah link\n` +
                `• ${prefix}link remove [nama] - Hapus link\n` +
                `• ${prefix}link list - Lihat semua link\n` +
                `• ${prefix}link [nama] - Ambil tautan spesifik\n\n` +
                `👥 **TAGGING:**\n` +
                `• ${prefix}tagall [pesan] - Tag semua member grup\n` +
                `• ${prefix}tagdivisi [divisi] [pesan] - Tag per divisi\n\n` +
                `📋 **ANGGOTA:**\n` +
                `• ${prefix}anggota - Lihat semua anggota\n` +
                `• ${prefix}divisi - Lihat data divisi\n` +
                `• ${prefix}cari [nama] - Cari anggota\n` +
                `• ${prefix}kontak [nama] - Lihat kontak anggota\n\n` +
                `👑 **MANAJEMEN:**\n` +
                `• ${prefix}admin list/add/remove - Kelola daftar pengguna manajemen\n` +
                `• ${prefix}status - Cek status Anda\n\n` +
                `ℹ️ **INFO:**\n` +
                `• ${prefix}info - Info tentang bot\n` +
                `• ${prefix}version - Versi bot\n\n` +
                `_*Gunakan @ untuk mention anggota*_`;
                
            await sock.sendMessage(remoteJid, { text: helpText });
            return;
        }

        // Fitur simple untuk testing - PING
        if (content === 'ping') {
            const startTime = Date.now(); // Waktu mulai
            
            await sock.sendMessage(remoteJid, {
                text: "Pong 👋 Bot KKN aktif!"
            });
            
            const endTime = Date.now(); // Waktu selesai
            const responseTime = endTime - startTime;
            
            // Dapatkan waktu saat ini yang akurat
            const now = new Date();
            const timestamp = now.toLocaleString('id-ID', {
                timeZone: 'Asia/Jakarta',
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
                second: '2-digit'
            });
            
            // Klasifikasi kecepatan
            let speedStatus = "";
            let emoji = "";
            
            if (responseTime < 100) {
                speedStatus = "Sangat Cepat 🚀";
                emoji = "⚡";
            } else if (responseTime < 500) {
                speedStatus = "Cepat 👍";
                emoji = "💨";
            } else if (responseTime < 1000) {
                speedStatus = "Normal 👌";
                emoji = "🐢";
            } else {
                speedStatus = "Lambat ⚠️";
                emoji = "🐌";
            }
            
            await sock.sendMessage(remoteJid, {
                text: `🏓 **HASIL PING**\n\n` +
                      `${emoji} **Kecepatan:** ${responseTime}ms\n` +
                      `📊 **Status:** ${speedStatus}\n` +
                      `🤖 **Bot:** Clover Max v1.0\n` +
                      `🌐 **Koneksi:** WhatsApp Web\n` +
                      `🕒 **Waktu Server:** ${timestamp}`
            });
            return;
        }
    });

    // 📞 Event: panggilan masuk
    events.on("call", ({ from }) =>
        console.log("📞 Panggilan masuk dari:", from)
    );

    // 👥 Event: grup diperbarui (member join/leave, nama, dll)
    events.on("group-update", (update) =>
        console.log("👥 Grup diperbarui:", update)
    );

    // ❌ Event: koneksi terputus
    events.on("disconnected", (reason) =>
        console.log("❌ Koneksi terputus:", reason)
    );
} catch (err) {
    console.error("❗ Gagal menghubungkan bot:", err.message);
}