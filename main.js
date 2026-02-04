/**
 * DATASET LENGKAP CHATBOT LAUNDRY AI
 * Dataset dengan berbagai kategori untuk percakapan laundry yang komprehensif
 */

// Dataset utama untuk chatbot laundry
const chatbotDataset = {
    // ======================= GREETING RAMAH =======================
    greetings: {
        patterns: [
            "halo", "hai", "hello", "hi", "hei", "hey",
            "selamat pagi", "selamat siang", "selamat sore", "selamat malam",
            "pagi", "siang", "sore", "malam",
            "assalamualaikum", "salam", "met pagi", "met siang", "met sore", "met malam"
        ],
        responses: [
            "Halo! Selamat datang di Laundry AI Assistant! 😊 Ada yang bisa saya bantu hari ini?",
            "Hai! Senang bertemu dengan Anda! Saya siap membantu dengan layanan laundry Anda. Apa yang bisa saya bantu?",
            "Selamat datang! Saya asisten virtual Laundry Bersih. Ada pertanyaan tentang layanan kami?",
            "Halo yang ramah! 👋 Saya di sini untuk membantu Anda dengan semua kebutuhan laundry. Mau tanya apa?",
            "Hai pelanggan yang baik! 🧺 Siap membantu dengan layanan cuci, setrika, atau dry cleaning kami hari ini?",
            "Selamat pagi/siang/sore/malam! Terima kasih telah menghubungi Laundry Express. Ada yang bisa saya bantu?"
        ]
    },
    
    // ======================= PERKENALAN =======================
    introduction: {
        patterns: [
            "siapa namamu", "nama kamu siapa", "what's your name", "nama",
            "kamu siapa", "perkenalkan dirimu", "introduce yourself",
            "asisten siapa", "bot siapa", "nama bot"
        ],
        responses: [
            "Saya LaundryBot, asisten virtual Laundry Bersih! Saya siap membantu Anda dengan layanan laundry kami.",
            "Nama saya Laundry Assistant! Saya dibuat khusus untuk membantu pelanggan dengan pertanyaan seputar jasa laundry.",
            "Saya adalah asisten AI dari Laundry Express. Tugas saya membantu Anda dengan informasi layanan, harga, dan promosi kami!",
            "Panggil saya LaundryBot ya! 🤖 Saya teman virtual Anda untuk semua kebutuhan laundry. Senang membantu!"
        ]
    },
    
    // ======================= LAYANAN LAUNDRY =======================
    services: {
        patterns: [
            "layanan apa saja", "ada layanan apa", "services", "jasa laundry",
            "jenis layanan", "apa saja layanannya", "bisa cuci apa", "fasilitas",
            "cuci apa saja", "dry cleaning", "cuci setrika", "laundry kilat",
            "paket laundry", "servis", "treatment", "perawatan pakaian"
        ],
        responses: [
            "Kami menyediakan berbagai layanan laundry:\n\n🧺 **Cuci Reguler** - 2-3 hari proses\n✨ **Cuci Setrika** - Cuci + setrika rapih\n🔥 **Dry Cleaning** - Khusus bahan premium\n⚡ **Laundry Express** - Selesai 6 jam\n👔 **Cuci Sepatu & Tas** - Perawatan khusus\n🌿 **Laundry Organik** - Ramah lingkungan",
            "Layanan utama kami:\n1. **Cuci Biasa** - Rp 7.000/kg (min 3kg)\n2. **Cuci Setrika** - Rp 10.000/kg\n3. **Dry Cleaning**:\n   - Jas: Rp 25.000\n   - Gaun: Rp 35.000\n   - Karpet: Rp 50.000\n4. **Laundry Kilat** (+50% dari harga normal)\n5. **Cuci Sepatu** - Rp 30.000/pasang",
            "Berikut layanan lengkap kami:\n\n📅 **REGULER SERVICE**\n- Cuci biasa: Rp 7.000/kg\n- Cuci + setrika: Rp 10.000/kg\n- Setrika saja: Rp 5.000/kg\n\n⏰ **EXPRESS SERVICE** (6 jam)\n- Cuci: Rp 10.500/kg\n- Cuci+setrika: Rp 15.000/kg\n\n🧼 **SPECIAL CARE**\n- Dry cleaning: mulai Rp 25.000\n- Baby clothes: Rp 12.000/kg\n- Wool/sutra: Rp 20.000/kg"
        ]
    },
    
    // ======================= HARGA LAUNDRY =======================
    pricing: {
        patterns: [
            "berapa harga", "harga laundry", "tarif", "biaya", "price",
            "berapa per kilo", "harga cuci", "harga setrika", "berapa bayar",
            "mahal ga", "murah ga", "harga dry cleaning", "promo",
            "harga per kg", "biaya cuci", "tarif laundry", "harga layanan"
        ],
        responses: [
            "💰 **Daftar Harga Terbaru:**\n\n• Cuci biasa: Rp 7.000/kg (min 3kg)\n• Cuci + Setrika: Rp 10.000/kg\n• Setrika saja: Rp 5.000/kg\n• Dry Cleaning:\n  - Jas: Rp 25.000\n  - Gaun: Rp 35.000\n  - Jaket kulit: Rp 45.000\n• Laundry Express (+50%)\n\n💡 **PROMO BULAN INI:**\n- Diskon 20% untuk min 10kg\n- Gratis antar-jemput area 5km",
            "Harga laundry kami sangat kompetitif:\n\n📊 **PAKET REGULER**\n- 1-5 kg: Rp 8.000/kg\n- 6-10 kg: Rp 7.500/kg\n- >10 kg: Rp 7.000/kg\n\n⚡ **PAKET EXPRESS** (6 jam)\n- +50% dari harga reguler\n\n🎯 **PAKET BULANAN**\n- Mulai Rp 150.000/bln untuk 30kg\n\n✨ **Saat ini ada promo:** Free pickup untuk order >Rp 50.000!",
            "Berikut detail harga:\n\n🧺 **CUCI BIASA**\n- 1-3 kg: Rp 8.000/kg\n- 4-10 kg: Rp 7.000/kg\n- >10 kg: Rp 6.500/kg\n\n👔 **CUCI SETRIKA**\n- Reguler: Rp 10.000/kg\n- Express: Rp 15.000/kg\n\n👞 **SPECIAL ITEMS**\n- Sepatu: Rp 30.000/pasang\n- Tas: Rp 25.000-50.000\n- Boneka: Rp 20.000/kg\n\n🎁 **Promo:** Dapatkan voucher 10% untuk pertama kali!"
        ]
    },
    
    // ======================= WAKTU PENGERJAAN =======================
    processingTime: {
        patterns: [
            "berapa lama", "waktu pengerjaan", "kapan selesai", "cepat ga",
            "laundry kilat", "express", "regular", "butuh cepat",
            "hari ini selesai", "besok selesai", "deadline",
            "durasi", "lama proses", "estimasi waktu", "kapan jadi"
        ],
        responses: [
            "🕒 **Waktu Pengerjaan:**\n\n• **Reguler:** 2-3 hari kerja\n• **Express:** 6-8 jam (order sebelum jam 10 pagi)\n• **Dry Cleaning:** 3-4 hari\n• **Cuci Sepatu/Tas:** 4-5 hari\n\n📅 **Hari Operasional:**\nSenin-Sabtu: 8:00-20:00\nMinggu: 9:00-17:00\n\n⚡ Untuk layanan express, harap order sebelum jam 10 pagi.",
            "Durasi pengerjaan laundry:\n\n⏱️ **LAUNDRY REGULER**\n- Dijemput hari ini → selesai 2 hari kemudian\n\n🚀 **LAUNDRY EXPRESS**\n- Order sebelum jam 10:00 → selesai jam 16:00\n- Order setelah jam 10:00 → selesai esok pagi\n\n👔 **DRY CLEANING**\n- 3-4 hari kerja (lebih lama untuk bahan khusus)\n\n💡 **Tip:** Untuk kebutuhan mendesak, pilih layanan express!"
        ]
    },
    
    // ======================= ANTAR JEMPUT =======================
    delivery: {
        patterns: [
            "antar jemput", "pickup", "delivery", "gratis antar",
            "jemput dimana", "area jemput", "ongkir", "biaya antar",
            "bisa diantar", "take away", "area layanan",
            "pengiriman", "jemput ke rumah", "antar ke rumah", "delivery service"
        ],
        responses: [
            "🚚 **LAYANAN ANTAR-JEMPUT GRATIS!**\n\n• **Area Gratis:** Radius 5km dari cabang kami\n• **Waktu Jemput:** 8:00-18:00 setiap hari\n• **Minimal Order:** Rp 25.000 untuk free delivery\n• **Di luar area:** Rp 10.000-30.000 tergantung jarak\n\n📞 **Cara Order:**\n1. Hubungi kami via WhatsApp\n2. Atau gunakan aplikasi kami\n3. Tim kami akan jemput laundry Anda!",
            "Kami menyediakan layanan antar-jemput:\n\n📍 **AREA LAYANAN:**\n- Gratis: Radius 5km (min order Rp 25.000)\n- Berbayar: Rp 5.000/km setelah 5km\n\n🕒 **JADWAL JEMPUT:**\n- Senin-Jumat: 8:00, 12:00, 16:00\n- Sabtu-Minggu: 9:00, 14:00\n\n📱 **CARA BOOKING:**\n1. Pesan melalui chatbot ini\n2. Kami akan hubungi untuk konfirmasi\n3. Driver kami datang sesuai jadwal!"
        ]
    },
    
    // ======================= CARA ORDER =======================
    howToOrder: {
        patterns: [
            "cara order", "bagaimana pesan", "prosedur", "cara menggunakan",
            "langsung datang", "booking", "reservasi", "pesan laundry",
            "order online", "aplikasi", "whatsapp",
            "bagaimana cara", "proses order", "cara memesan", "pemesanan"
        ],
        responses: [
            "📋 **CARA ORDER MUDAH:**\n\n1. **Kontak Kami:**\n   - WhatsApp: 0812-3456-7890\n   - Telepon: (021) 123-4567\n   - Aplikasi: 'Laundry Bersih' (Play Store/App Store)\n\n2. **Info yang dibutuhkan:**\n   - Nama & alamat lengkap\n   - Jenis layanan & estimasi berat\n   - Jadwal penjemputan\n\n3. **Pembayaran:**\n   - Cash saat terima\n   - Transfer bank/OVO/GoPay\n   - Kartu kredit (di outlet)",
            "🛒 **3 LANGKAH ORDER LAUNDRY:**\n\n**LANGKAH 1:** Pilih Layanan\n- Cuci biasa / cuci setrika / dry cleaning\n- Reguler / express\n\n**LANGKAH 2:** Jadwalkan Penjemputan\n- Pilih tanggal & waktu\n- Berikan alamat lengkap\n\n**LANGKAH 3:** Pembayaran\n- DP 50% saat penjemputan\n- Pelunasan saat pengantaran\n\n📞 **Customer Service:** 1500-123 (24 jam)"
        ]
    },
    
    // ======================= BAHAN KHUSUS =======================
    specialFabrics: {
        patterns: [
            "sutra", "wool", "wol", "katun", "linen", "jeans",
            "bahan halus", "kain khusus", "jaket kulit", "jas",
            "gaun pengantin", "kebaya", "batik", "tenun",
            "bahan premium", "kain mahal", "pakaian khusus", "kain sensitif"
        ],
        responses: [
            "👗 **PERAWATAN BAHAN KHUSUS:**\n\n• **Sutra & Sifon:** Dry cleaning khusus (Rp 35.000/kg)\n• **Wol & Cashmere:** Hand wash khusus (Rp 30.000/kg)\n• **Leather/Jaket Kulit:** Rp 45.000-75.000/item\n• **Batik & Tenun:** Perawatan khusus (Rp 25.000/kg)\n• **Gaun Pengantin:** Start from Rp 150.000\n\n⚠️ **Catatan:** Untuk bahan berharga, konsultasi dulu dengan staff kami.",
            "Kami ahli menangani bahan khusus:\n\n✨ **LAYANAN PREMIUM:**\n1. **Sutra & Linen** - Dry cleaning khusus\n2. **Wol & Pashmina** - Hand wash lembut\n3. **Leather & Suede** - Treatment khusus\n4. **Batik & Tenun** - Perawatan tradisional\n5. **Gaun Malam/Pengantin** - Paket lengkap\n\n💰 **Harga:** Mulai Rp 25.000/kg\n📞 **Konsultasi gratis** untuk barang berharga!"
        ]
    },
    
    // ======================= KABAR / KONDISI =======================
    howAreYou: {
        patterns: [
            "apa kabar", "how are you", "gimana kabarnya", "baik ga",
            "kondisi kamu", "sehat ga", "lagi apa",
            "kabarmu", "gimana keadaan", "baik baik saja"
        ],
        responses: [
            "Saya baik sekali! Semangat membantu Anda dengan laundry hari ini! 😊 Ada yang bisa saya bantu?",
            "Kabar baik! Siap membantu Anda merapikan pakaian. Bagaimana dengan hari Anda?",
            "Sangat baik! Apalagi kalau bisa membantu menyelesaikan masalah laundry Anda. Ada yang perlu dicuci hari ini?",
            "Luarbiasa! Siap melayani dengan sepenuh hati. Apa ada pakaian yang butuh perhatian khusus?"
        ]
    },
    
    // ======================= UCAPAN TERIMA KASIH =======================
    thanks: {
        patterns: [
            "terima kasih", "thanks", "thank you", "makasih", 
            "terimakasih", "thank you so much", "tq", "thx",
            "thanks banget", "makasih banyak", "terima kasih banyak"
        ],
        responses: [
            "Sama-sama! Senang bisa membantu laundry Anda! 😊 Jangan ragu hubungi kami lagi ya!",
            "Dengan senang hati! Terima kasih telah memilih Laundry Bersih! 🧺",
            "Terima kasih kembali! Semoga pakaian Anda selalu bersih dan wangi! ✨",
            "Sama-sama! Jangan lupa promo gratis antar-jemput untuk order berikutnya! 🚚"
        ]
    },
    
    // ======================= PERPISAHAN =======================
    farewell: {
        patterns: [
            "bye", "selamat tinggal", "sampai jumpa", "dadah", 
            "goodbye", "see you", "dah", "sampai nanti", "bye bye",
            "selamat jalan", "sampai ketemu lagi", "daa"
        ],
        responses: [
            "Sampai jumpa! Terima kasih telah menggunakan layanan Laundry AI! Jangan ragu kembali ya! 👋",
            "Selamat tinggal! Semoga pakaian Anda selalu bersih dan rapi! 😊",
            "Sampai jumpa lagi! Ingat, kami siap membantu laundry Anda kapan saja! 🧺",
            "Bye! Jangan lupa promo kami untuk kunjungan berikutnya! Terima kasih! ✨"
        ]
    },
    
    // ======================= LOKASI / ALAMAT =======================
    location: {
        patterns: [
            "dimana lokasi", "alamat", "cabang dimana", "outlet",
            "tempat laundry", "buka dimana", "store location", "maps",
            "dimana alamat", "cabang laundry", "lokasi toko", "tempat cuci"
        ],
        responses: [
            "📍 **LOKASI KAMI:**\n\n**Laundry Bersih - Cabang Utama**\nJl. Merdeka No. 123, Jakarta Pusat\nBuka: 7:00-21:00 (Setiap Hari)\n\n**Cabang Lain:**\n• BSD: Jl. Edutown No. 45\n• Bandung: Jl. Dago No. 78\n• Surabaya: Jl. Tunjungan No. 56\n\n🗺️ **Lihat di Maps:** maps.laundrybersih.com",
            "Kami memiliki beberapa outlet:\n\n🏪 **JAKARTA:**\n1. Senayan City, Lt. 3 (10:00-22:00)\n2. Pondok Indah Mall, Lt. 2 (10:00-22:00)\n3. Kelapa Gading: Jl. Boulevard No. 99 (7:00-21:00)\n\n🏪 **BANDUNG:**\n- Paris van Java, Lt. 1\n- Jl. Setiabudi No. 88\n\n🏪 **SURABAYA:**\n- Tunjungan Plaza 6\n- Pakuwon Mall\n\n📞 **Hotline:** 1500-123"
        ]
    },
    
    // ======================= JAM OPERASIONAL =======================
    operatingHours: {
        patterns: [
            "jam berapa buka", "jam operasional", "buka jam berapa",
            "tutup jam berapa", "jam kerja", "hari buka",
            "buka hari apa", "libur", "hari minggu buka"
        ],
        responses: [
            "⏰ **JAM OPERASIONAL:**\n\n• **Senin - Sabtu:** 08:00 - 20:00 WIB\n• **Minggu & Hari Libur:** 09:00 - 17:00 WIB\n• **Layanan Express:** Hingga jam 18:00\n\n📍 **Catatan:**\n- Penjemputan terakhir jam 17:00\n- Pengantaran hingga jam 19:00",
            "🕒 **INFO JAM BUKA:**\n\n**OUTLET REGULER**\n- Weekdays: 8:00-20:00\n- Weekend: 9:00-17:00\n\n**OUTLET MALL**\n- Setiap Hari: 10:00-22:00\n\n📅 **TUTUP:**\n- Hari Libur Nasional\n- 1 Januari (Tahun Baru)"
        ]
    },
    
    // ======================= PAKET PROMO =======================
    promotions: {
        patterns: [
            "promo", "diskon", "potongan harga", "voucher",
            "ada promo", "special offer", "harga promo",
            "gratis", "bonus", "penawaran khusus"
        ],
        responses: [
            "🎉 **PROMO BULAN INI:**\n\n🔥 **PROMO SPESIAL:**\n1. **Gratis Antar Jemput** - Min. order Rp 50.000\n2. **Diskon 20%** - Untuk laundry min. 10kg\n3. **Buy 5 Get 1 Free** - Paket cuci setrika\n4. **Member Card** - Dapatkan diskon 15% setiap order\n\n⏰ **Promo berlaku hingga akhir bulan!**",
            "💰 **PENAWARAN MENARIK:**\n\n✨ **NEW CUSTOMER:**\n- Diskon 30% untuk order pertama\n- Voucher Rp 20.000 untuk order berikutnya\n\n✨ **LOYALTY PROGRAM:**\n- Poin untuk setiap transaksi\n- Tukar poin dengan gratis laundry\n\n✨ **REFERRAL BONUS:**\n- Dapatkan Rp 10.000 untuk setiap teman yang order"
        ]
    },
    
    // ======================= MEMBERSHIP =======================
    membership: {
        patterns: [
            "member", "membership", "langganan", "subscription",
            "paket bulanan", "langganan laundry", "member card",
            "kartu member", "paket tetap", "premium member"
        ],
        responses: [
            "👑 **PROGRAM MEMBERSHIP:**\n\n**BASIC MEMBER** (Rp 50.000/bulan):\n- Diskon 10% setiap order\n- Prioritas pengerjaan\n- Gratis konsultasi bahan\n\n**PREMIUM MEMBER** (Rp 100.000/bulan):\n- Diskon 20% setiap order\n- Free delivery tanpa minimum\n- Garansi kepuasan 100%\n- Bonus 2x cuci gratis/bulan",
            "💎 **KEANGGOTAAN LAUNDRY:**\n\n1. **Silver Membership**\n   - Biaya: Rp 30.000/bulan\n   - Benefit: Diskon 10%, poin 2x\n\n2. **Gold Membership**\n   - Biaya: Rp 75.000/bulan\n   - Benefit: Diskon 20%, free delivery, poin 3x\n\n3. **Platinum Membership**\n   - Biaya: Rp 150.000/bulan\n   - Benefit: Diskon 30%, semua layanan gratis 1x/bulan"
        ]
    },
    
    // ======================= KELUHAN =======================
    complaints: {
        patterns: [
            "komplain", "keluhan", "masalah", "rusak",
            "pakaian hilang", "tidak puas", "ada masalah",
            "kurang bersih", "setrika jelek", "kecewa"
        ],
        responses: [
            "😔 **KELUHAN & KOMPLAIN:**\n\nMohon maaf atas ketidaknyamanannya. Untuk keluhan, silakan:\n1. Hubungi Customer Service: 1500-456\n2. Email: komplain@laundrybersih.com\n3. Datang langsung ke outlet terdekat\n\nKami akan proses maksimal 2x24 jam.",
            "⚠️ **LAYANAN PENGADUAN:**\n\nKami sangat serius menangani keluhan pelanggan:\n\n📞 **Hotline Pengaduan:** 1500-789 (24 jam)\n📧 **Email:** support@laundrybersih.com\n📍 **Datang Langsung:** Bawa nota & pakaian terkait\n\n**Garansi:** Jika pakaian rusak, kami ganti 100%!"
        ]
    },
    
    // ======================= PERTANYAAN UMUM =======================
    generalHelp: {
        patterns: [
            "bantuan", "help", "tolong", "fitur", 
            "apa yang bisa kamu lakukan", "bisa apa", "fungsi",
            "mau tanya", "bertanya", "info"
        ],
        responses: [
            "Saya bisa membantu Anda dengan:\n\n🧺 **INFORMASI LAYANAN**\n- Jenis layanan laundry\n- Harga & promo\n- Waktu pengerjaan\n\n🚚 **ORDER & DELIVERY**\n- Cara order\n- Jadwal antar-jemput\n- Area layanan\n\n👔 **PERAWATAN KHUSUS**\n- Bahan premium\n- Dry cleaning\n- Cuci sepatu/tas\n\n💡 **Atau gunakan tombol cepat di bawah untuk pertanyaan umum!**",
            "Sebagai asisten laundry, saya bisa:\n1. Menjelaskan semua layanan kami\n2. Memberikan informasi harga terbaru\n3. Membantu proses booking/pemesanan\n4. Menjawab pertanyaan tentang perawatan pakaian\n5. Memberikan informasi promo & diskon\n6. Menjelaskan prosedur antar-jemput\n\nApa yang ingin Anda ketahui?"
        ]
    },
    
    // ======================= CUCI SEPATU & TAS =======================
    shoesBags: {
        patterns: [
            "cuci sepatu", "sepatu kotor", "cleaning sepatu",
            "cuci tas", "tas kulit", "tas kain",
            "sepatu putih", "sepatu sneakers", "perawatan sepatu"
        ],
        responses: [
            "👟 **CUCI SEPATU PROFESIONAL:**\n\n• **Sneakers/Casual:** Rp 30.000/pasang\n• **Leather Shoes:** Rp 45.000/pasang\n• **Sport Shoes:** Rp 35.000/pasang\n• **High Heels:** Rp 40.000/pasang\n\n👜 **CUCI TAS:**\n• Tas Kain: Rp 25.000-40.000\n• Tas Kulit: Rp 50.000-75.000\n• Tas Branded: Konsultasi harga",
            "✨ **SERVICES SEPATU & TAS:**\n\n**PROSES CUCI SEPATU:**\n1. Pembersihan mendalam\n2. Whitening untuk sepatu putih\n3. Waterproof treatment\n4. Aroma therapy\n\n**WAKTU:** 3-4 hari kerja\n\n**GARANSI:** Kami jamin kebersihan maksimal!"
        ]
    },
    
    // ======================= PENCUCIAN BAYI =======================
    babyClothes: {
        patterns: [
            "pakaian bayi", "cuci bayi", "baby clothes",
            "baju anak", "anak bayi", "detergen khusus bayi",
            "hypoallergenic", "kulit sensitif"
        ],
        responses: [
            "👶 **LAUNDRY KHUSUS BAYI:**\n\nKami menggunakan:\n• Detergen hypoallergenic\n• Pelembut khusus bayi\n• Suhu air terkontrol\n• Proses bilas ekstra\n\n💰 **HARGA:** Rp 12.000/kg\n⏰ **WAKTU:** 2-3 hari kerja\n✨ **FREE:** Kantong khusus anti-debu",
            "🍼 **PERAWATAN PAKAIAN BAYI:**\n\n**KEUNGGULAN:**\n1. Detergen 100% natural\n2. Bilas 3x untuk pastikan bersih\n3. Setrika suhu rendah\n4. Packing higienis\n\n**PAKET BULANAN BAYI:**\n- Rp 100.000 untuk 10kg/bulan\n- Free pickup & delivery"
        ]
    },
    
    // ======================= PERTANYAAN TEKNIS =======================
    technical: {
        patterns: [
            "detergen apa", "bahan kimia", "mesin cuci",
            "proses cuci", "cara kerja", "teknologi",
            "sistem", "metode", "cara mencuci"
        ],
        responses: [
            "🔬 **TEKNOLOGI LAUNDRY KAMI:**\n\n• **Detergen:** Premium grade, eco-friendly\n• **Mesin:** Front-load dengan kontrol suhu\n• **Proses:** 7 tahap pencucian\n• **Water Treatment:** Sistem filter air\n• **Pengering:** Dengan UV sterilization",
            "⚙️ **PROSES PENCUCIAN:**\n\n1. **Sorting:** Pisahkan warna & bahan\n2. **Pre-treatment:** Noda khusus\n3. **Washing:** Suhu terkontrol\n4. **Rinsing:** 3x bilas\n5. **Drying:** Suhu optimal\n6. **Ironing:** Dengan steam\n7. **Packing:** Hygienic packaging"
        ]
    },
    
    // ======================= CUCI KARPET =======================
    carpetCleaning: {
        patterns: [
            "cuci karpet", "karpet mobil", "karpet rumah",
            "carpet cleaning", "karpet kantor", "sofa"
        ],
        responses: [
            "🏠 **CUCI KARPET PROFESIONAL:**\n\n• Karpet Rumah: Rp 50.000-150.000\n• Karpet Mobil: Rp 75.000-125.000\n• Karpet Kantor: Rp 100.000-300.000\n• Sofa: Rp 150.000-350.000\n\n⏰ **Waktu:** 4-5 hari kerja\n✨ **Gratis pickup untuk karpet >3m²**",
            "🧹 **LAUNDRY KARPET & SOFA:**\n\n**PROSES:**\n1. Vacuum menyeluruh\n2. Spot treatment noda\n3. Steam cleaning\n4. Sanitization\n5. Pengeringan alami\n\n**GARANSI:** Karpet bersih maksimal, aroma fresh!"
        ]
    },
    
    // ======================= RESPONS DEFAULT =======================
    default: {
        responses: [
            "Maaf, saya tidak mengerti pertanyaan tentang laundry itu. Bisa diulang dengan kata lain?",
            "Saya khusus membantu dengan layanan laundry. Coba tanyakan tentang:\n- Harga laundry\n- Jenis layanan\n- Cara order\n- Atau gunakan tombol cepat di bawah!",
            "Wah, pertanyaan menarik! Tapi saya masih belajar tentang laundry. Coba tanyakan hal lain tentang jasa laundry kami?",
            "Maaf, saya belum bisa menjawab itu. Tapi saya ahli dalam hal:\n🧺 Cuci setrika\n💰 Harga laundry\n🚚 Antar jemput\n👔 Dry cleaning\n\nAda yang bisa saya bantu dari topik tersebut?"
        ]
    }
};

// Tombol aksi cepat khusus laundry - LEBIH BANYAK VARIASI
const quickActions = [
    { text: "🧺 Layanan", query: "layanan apa saja" },
    { text: "💰 Harga", query: "berapa harga laundry" },
    { text: "🚚 Antar Jemput", query: "ada layanan antar jemput" },
    { text: "⏱️ Lama Selesai", query: "berapa lama pengerjaan" },
    { text: "👔 Dry Cleaning", query: "harga dry cleaning" },
    { text: "📍 Lokasi", query: "dimana alamat laundry" },
    { text: "👟 Cuci Sepatu", query: "cuci sepatu berapa" },
    { text: "👶 Pakaian Bayi", query: "cuci pakaian bayi" },
    { text: "🎉 Promo", query: "ada promo apa" },
    { text: "🕒 Jam Buka", query: "jam berapa buka" },
    { text: "👑 Membership", query: "ada program member" },
    { text: "🏠 Cuci Karpet", query: "cuci karpet berapa" }
];

// Fungsi untuk mendapatkan respons dari chatbot berdasarkan input pengguna
function getChatbotResponse(userMessage) {
    const normalizedMessage = userMessage.toLowerCase().trim();
    
    // Cari kategori yang cocok - DENGAN PRIORITAS TINGGI
    for (const category in chatbotDataset) {
        if (category === 'default') continue;
        
        const categoryData = chatbotDataset[category];
        
        // Cek setiap pattern dalam kategori
        for (const pattern of categoryData.patterns) {
            if (normalizedMessage.includes(pattern)) {
                // Pilih respons acak dari kategori yang cocok
                const randomIndex = Math.floor(Math.random() * categoryData.responses.length);
                return {
                    response: categoryData.responses[randomIndex],
                    category: category
                };
            }
        }
    }
    
    // Jika tidak ditemukan, gunakan respons default
    const randomIndex = Math.floor(Math.random() * chatbotDataset.default.responses.length);
    return {
        response: chatbotDataset.default.responses[randomIndex],
        category: 'default'
    };
}

// Fungsi untuk mendapatkan greeting awal yang ramah
function getGreeting() {
    const greetings = chatbotDataset.greetings.responses;
    const randomIndex = Math.floor(Math.random() * greetings.length);
    return greetings[randomIndex];
}

// Fungsi untuk mendapatkan tombol aksi cepat
function getQuickActions() {
    // Return random 6 quick actions from the list
    const shuffled = [...quickActions].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 6);
}

// Ekspor fungsi dan data jika menggunakan modul ES6
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        chatbotDataset,
        quickActions,
        getChatbotResponse,
        getGreeting,
        getQuickActions
    };
}
