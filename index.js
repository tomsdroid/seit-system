const express = require('express');
const path = require('path');
const Redis = require('ioredis');
require("dotenv").config()

const app = express();
const redis = new Redis(process.env.REDIS_URL);

// --- Konfigurasi App ---
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

// --- Route Utama ---
app.get('/', async (req, res) => {
    try {
        // Ambil data grup dari Redis
        const rawData = await redis.get('seit_bot_db');
        const db = rawData ? JSON.parse(rawData) : { groups: [] };
        
        // Render halaman
        res.render('index', { 
            groups: db.groups || [],
            totalGroups: (db.groups || []).length,
            ownerId: process.env.OWNER_ID || "5803538088", // Menggunakan Owner ID Anda
            botName: "SEIT Bot"
        });
    } catch (err) {
        console.error("Dashboard Error:", err);
        res.status(500).send("Gagal memuat database Redis. Pastikan server Redis menyala.");
    }
});

// --- Menjalankan Server ---
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`\n🌐 Dashboard SEIT Aktif`);
    console.log(`🚀 URL: http://localhost:${PORT}`);
});
