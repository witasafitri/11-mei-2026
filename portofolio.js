import express from 'express'

const app = express();

app.get('/', (req, res) => {
    res.send(`
        <h1>PORTOFOLIO</h1>
        <h2>Wita Safitri</h2>

        <p>
            Saya Wita Safitri, mahasiswi aktif 
            Jurusan Teknik Elektro yang memiliki minat 
            pada bidang elektronika.
        </p>

        <p>
            Selain mengikuti kegiatan perkuliahan, saya juga aktif 
            dalam organisasi Himpunan Mahasiswa Jurusan Teknik Elektro (HMJE) 
            dan saat ini menjabat sebagai Bendahara Umum.
        </p>

        <p>
            Selain tertarik pada bidang elektronika, saya juga memiliki 
            hobi berhitung serta mengurus pembukuan dan manajemen keuangan.
        </p>

        <hr>

        <h3>Data Diri</h3>
        <ul>
            <li>Nama : Wita Safitri</li>
            <li>Tempat, Tanggal Lahir : Solok, 14 Mei 2004</li>
            <li>Organisasi : Himpunan Mahasiswa Jurusan Teknik Elektro (HMJE)</li>
            <li>Jabatan : Bendahara Umum</li>
        </ul>

        <h3>Pengalaman</h3>
        <ul>
            <li>Bendahara Umum HMJE</li>
            <li>Bendahara Acara Elektro Cup Sumbar-Jambi</li>
            <li>Mengikuti lomba essay bidang teknologi di Malaysia</li>
        </ul>

        <h3>Keahlian</h3>
        <ul>
            <li>Elektronika Dasar</li>
            <li>Manajemen Pembukuan</li>
            <li>Pengelolaan Keuangan</li>
            <li>Komunikasi Organisasi</li>
        </ul>

        <p>
            <b>Motto:</b> "Belajar, berkembang, dan bertanggung jawab dalam setiap kesempatan."
        </p>
    `);
});

app.get('/about', (req, res) => {
    res.json({
        status: 'ok',
        message: 'Tentang Saya',
        data: {
            nama: 'Wita Safitri',
            ttl: 'Solok, 14 Mei 2004',
            organisasi: 'Himpunan Mahasiswa Jurusan Teknik Elektro (HMJE)',
            jabatan: 'Bendahara Umum',
            minat: 'Elektronika dan Manajemen Pembukuan',
            pengalaman: [
                'Bendahara Umum HMJE',
                'Bendahara Acara Elektro Cup Sumbar-Jambi',
                'Peserta lomba essay teknologi di Malaysia'
            ]
        }
    });
});

app.listen(5000, () => {
    console.info('Aplikasi jalan di http://localhost:5000')
});