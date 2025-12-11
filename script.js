// --- DATA AWAL: FITUR INTI (Diperpanjang dan Ditambah Gambar) ---
const featureData = {
    peta: {
        title: "Peta Jejak Energi Lokal: Dari Kearifan Menuju Kemandirian",
        description: `
            <p><strong>Modul 1: Platform Geomapping dan Dokumentasi Komunitas (Geo-Etnografi)</strong></p>
            <p>Peta interaktif ini adalah *living archive* visual yang memetakan bukan hanya lokasi geografis potensi energi terbarukan Indonesia, tetapi juga menghubungkannya secara langsung dengan kekayaan budaya dan inisiatif kemandirian energi yang telah berhasil diimplementasikan oleh masyarakat adat. Fokus utamanya adalah visualisasi data **Mikro-Ekosistem Energi** terpadu di Indonesia bagian timur dan barat.</p>
            
            <h4>Modul 2: Studi Kasus Mendalam (Mikro-Ekosistem Energi Adat)</h4>
            <ul>
                <li><strong>Suku Baduy (Jawa Barat): Kearifan *Pikukuh* (Net-Zero Energy Pasif)</strong>
                    <p>Aturan adat melarang listrik modern. Solusinya terletak pada **Arsitektur Bioklimatik Rumah Panggung** yang didesain pasif untuk memaksimalkan ventilasi alami, meminimalkan kebutuhan pendinginan, dan menggunakan cahaya matahari optimal. Ini adalah contoh sempurna dari <span style="color: var(--color-primary);">Efisiensi Energi Nol-Bersih</span> tanpa teknologi canggih. Kami menyajikan diagram aliran udara panas dan sejuk pada arsitektur Baduy.</p>
                </li>
                <li><strong>Kasepuhan Ciptagelar (Jawa Barat): PLTMH Komunal Berbasis Musyawarah Adat</strong>
                    <p>Mereka mengelola sistem **Pembangkit Listrik Tenaga Mikro Hidro (PLTMH)** yang dibangun dan dioperasikan secara komunal. Energi diatur oleh musyawarah adat, menekankan prinsip <span style="color: var(--color-primary);">Keadilan Distribusi Energi</span>, bukan profit. Analisis mendalam menunjukkan stabilitas pasokan dan keberlanjutan sumber daya air di wilayah konservasi mereka.</p>
                </li>
                <li><strong>Desa Wae Rebo (Flores, NTT): Sirkulasi Sumber Daya Tertutup</strong>
                    <p>Penggunaan biomassa dari sisa pertanian dan pengumpulan air hujan diatur ketat. Praktik ini menunjukkan filosofi <span style="color: var(--color-primary);">Siklus Nutrisi dan Energi Tertutup</span>, di mana sisa sumber daya dari satu kegiatan menjadi input untuk kegiatan lainnya, mengurangi limbah hingga nol.</p>
                </li>
            </ul>
            
            <h4>Modul 3: Analisis Data Geospasial Lanjutan</h4>
            <p>Pengguna dapat melakukan *zoom in* hingga tingkat desa dan mengklik *hotspot* interaktif. Setiap titik memunculkan **Dashboard Ringkasan** yang menampilkan jenis energi terbarukan, kapasitas terpasang, dan **tautan ke dokumen Etnografi/Video** yang berisi rincian implementasi teknis, analisis dampak sosial ekonomi, dan kisah budaya. Ini adalah alat penting bagi peneliti dan pemerintah daerah.</p>
        `,
        // Menggunakan gambar yang lebih deskriptif
        images: [
            'https://via.placeholder.com/300x180/008f5d/ffffff?text=Peta+Interaktif+Desa+Energi+Mandiri',
            'https://via.placeholder.com/300x180/008f5d/ffffff?text=Arsitektur+Bioklimatik+Rumah+Adat',
            'https://via.placeholder.com/300x180/008f5d/ffffff?text=Skema+Pengelolaan+PLTMH+Komunal'
        ]
    },
    
    karbon: {
        title: "Kalkulator Jejak Karbon Nusantara: Pengukuran Emisi Berbasis Konteks Lokal",
        description: `
            <div style="display: flex; gap: 30px; align-items: flex-start; flex-wrap: wrap;">
                
                <div style="flex: 2; min-width: 300px;">
                    <p><strong>Model Perhitungan Hybrid dan Lokalitas:</strong> Kalkulator ini menggunakan metodologi yang menggabungkan standar perhitungan emisi global ($kg\\ CO_2e$) dengan koefisien dan faktor emisi yang disesuaikan dengan infrastruktur dan gaya hidup Indonesia, memastikan hasil yang relevan. Kami mempertimbangkan rata-rata emisi per kapita Indonesia yang lebih rendah daripada negara maju.</p>
                    
                    <h4>Sub-Modul 1: Parameter Input dan Koefisien Regional</h4>
                    <p>Kami memecah input menjadi tiga kontributor emisi terbesar dalam konteks domestik:</p>
                    <ul>
                        <li><strong>Energi Listrik:</strong> Menggunakan faktor emisi jaringan listrik regional (Jawa-Bali memiliki faktor $\\approx 0.7\ kg\\ CO_2e/kWh$, sementara sistem di luar Jawa bisa lebih tinggi tergantung proporsi batubara/diesel).</li>
                        <li><strong>Transportasi:</strong> Memperhitungkan emisi dari kendaraan pribadi. Koefisien yang digunakan adalah $\\text{Emisi Motor} \approx 0.15\ kg\\ CO_2e/km$, karena sepeda motor mendominasi transportasi.</li>
                        <li><strong>Pola Konsumsi (Makanan):</strong> Menggunakan koefisien untuk membandingkan dampak emisi protein hewani (terutama daging merah dan impor) vs. protein nabati lokal (tempe, tahu, sayuran). Konsumsi daging tinggi memiliki koefisien emisi hingga $6\ kg\\ CO_2e/\\text{hari}$.</li>
                    </ul>
                    
                    <h4>Sub-Modul 2: Target dan Rekomendasi Aksi Lokal</h4>
                    <p>Target bulanan yang kami sarankan untuk gaya hidup *Green Citizen* Indonesia adalah **150 kg $\\mathbf{CO_2e}$ per bulan** (jauh di bawah rata-rata global). Setelah hitungan, sistem akan menyarankan aksi spesifik, seperti beralih ke pangan musiman/lokal, menggunakan transportasi publik, atau mendonasikan dana konservasi untuk proyek reforestasi di hutan adat.</p>
                </div>

                <div style="flex: 1; min-width: 250px; background: var(--color-background); padding: 20px; border-radius: 15px; box-shadow: 4px 4px 8px var(--shadow-dark), -4px -4px 8px var(--shadow-light);">
                    <h4 style="color: var(--color-primary); border-bottom: 2px solid var(--color-accent); padding-bottom: 5px; margin-bottom: 15px;">Kalkulator Cepat</h4>
                    
                    <label for="listrik" style="display: block; margin-bottom: 5px; font-weight: 600;">Listrik (kWh/bulan):</label>
                    <input type="number" id="listrik" value="200" style="width: 100%; padding: 8px; margin-bottom: 15px; border-radius: 5px; border: 1px solid #ccc;">

                    <label for="jarak" style="display: block; margin-bottom: 5px; font-weight: 600;">Jarak Tempuh Motor (km/bulan):</label>
                    <input type="number" id="jarak" value="500" style="width: 100%; padding: 8px; margin-bottom: 15px; border-radius: 5px; border: 1px solid #ccc;">
                    
                    <label for="daging" style="display: block; margin-bottom: 5px; font-weight: 600;">Konsumsi Daging (hari/minggu):</label>
                    <input type="number" id="daging" value="3" min="0" max="7" style="width: 100%; padding: 8px; margin-bottom: 20px; border-radius: 5px; border: 1px solid #ccc;">

                    <button onclick="hitungKarbon()" style="background-color: var(--color-accent); color: white; padding: 10px 15px; border: none; border-radius: 8px; cursor: pointer; width: 100%; font-weight: 700; transition: background-color 0.3s;">HITUNG JEJAK KARBON</button>
                    
                    <p style="margin-top: 20px; font-weight: 600;">Hasil Estimasi Bulanan:</p>
                    <div id="hasilKarbon" style="padding: 10px; border: 2px dashed var(--color-primary); border-radius: 8px; background: #ffffff; min-height: 100px; text-align: center;">
                        <span style="color: #333;">0 kg CO₂e</span>
                    </div>
                </div>
                
            </div>
        `,
        images: [
            'https://via.placeholder.com/300x180/ffc107/333333?text=Tabel+Koefisien+Emisi+Indonesia',
            'https://via.placeholder.com/300x180/ffc107/333333?text=Perbandingan+Emisi+Transportasi',
            'https://via.placeholder.com/300x180/ffc107/333333?text=Ilustrasi+Gaya+Hidup+Lestari'
        ]
    },

    ensiklopedia: {
        title: "Ensiklopedia Energi Adat & Inovasi: Warisan Budaya untuk Solusi Global",
        description: `
            <p><strong>Sub-Modul 1: Repositori Ilmu Pengetahuan Terpadu (Verifikasi Etnografi)</strong></p>
            <p>Ensiklopedia ini adalah jembatan digital antara ilmu pengetahuan modern (teknologi energi terbarukan) dan kearifan lokal yang telah teruji secara turun-temurun. Semua konten telah diverifikasi oleh pakar di bidang Antropologi, Insinyur Lingkungan, dan Ahli Energi Terbarukan. Kami menyajikan dokumentasi dalam tiga pilar: Arsitektur, Agrikultur, dan Tata Kelola Sumber Daya Alam.</p>
            
            <h4>Sub-Modul 2: Dokumentasi Arsitektur Pasif dan Termal (Bioklimatik)</h4>
            <p>Analisis rinci tentang bagaimana rumah adat di berbagai suku (misalnya, Rumah Tongkonan di Toraja, Rumah Gadang di Minangkabau) memanfaatkan prinsip-prinsip energi pasif:</p>
            <ul>
                <li><strong>Orientasi Matahari:</strong> Penempatan bangunan yang meminimalkan paparan matahari saat siang hari dan memaksimalkan penerangan alami.</li>
                <li><strong>Massa Termal Material:</strong> Penggunaan material seperti kayu, ijuk, dan batu alam yang berfungsi sebagai penyerap panas pada siang hari dan pelepas panas saat malam, menjaga suhu stabil.</li>
                <li><span style="color: var(--color-accent);"><strong>Efek Tumpukan (Stack Effect):</strong></span> Prinsip ventilasi vertikal yang mendorong udara panas yang naik ditarik keluar melalui bukaan atap, menciptakan aliran udara sejuk di bawahnya (alami dan tanpa listrik).</li>
            </ul>

            <h4>Sub-Modul 3: Manajemen Air dan Potensi Hidro-Mikro (Sistem Subak)</h4>
            <p>Sistem Subak Bali didokumentasikan bukan hanya sebagai sistem irigasi, tetapi sebagai sistem manajemen air terintegrasi. Kaskade sawah terasering secara alami menciptakan *head* (perbedaan ketinggian) yang ideal untuk integrasi **PLTMH Skala Mikro (PLTSM)** yang stabil, mengaliri listrik untuk penerangan desa dan fasilitas umum.</p>
            
            <h4>Sub-Modul 4: Fitur Glosarium dan Rujukan Akademik (DIPERJELAS)</h4>
            <p>Setiap artikel dilengkapi dengan glosarium istilah lokal, rujukan akademis, dan fungsi **Versi Cetak PDF** untuk kepentingan penelitian dan studi. Kami juga menyertakan perbandingan matang antara praktik adat dan inovasi teknologi tepat guna.</p>
            
            <div style="margin-top: 25px; padding: 15px; border: 1px solid #ddd; background: #f9f9f9; border-radius: 8px;">
                <h4 style="border-left: 5px solid var(--color-primary); padding-left: 10px; color: #111;">Glosarium Istilah Kunci</h4>
                <ul>
                    <li><strong>Tri Hita Karana:</strong> Filosofi hidup Bali yang menekankan tiga hubungan harmonis (dengan Tuhan, dengan sesama manusia, dan dengan alam). Fondasi tata kelola sumber daya alam.</li>
                    <li><strong>Pikukuh:</strong> Aturan adat lisan yang mengikat di masyarakat Baduy, meliputi larangan penggunaan listrik, kendaraan bermotor, dan teknologi modern di wilayah inti.</li>
                    <li><strong>Sasi:</strong> Larangan memanen sumber daya alam tertentu (laut atau darat) dalam kurun waktu tertentu, memastikan sumber daya pulih.</li>
                </ul>

                <h4 style="border-left: 5px solid var(--color-primary); padding-left: 10px; color: #111; margin-top: 20px;">Rujukan Akademik & Bibliografi Terpilih</h4>
                <p style="font-size: 0.9em;">Fitur ini menyediakan tautan ke jurnal ilmiah terindeks (SINTA/Scopus) yang memvalidasi korelasi antara praktik adat dan keberlanjutan energi. Contoh rujukan mencakup:</p>
                <ol style="margin-left: 20px;">
                    <li>Prof. Dr. [Nama]: "Analisis Termal pada Rumah Adat Nusantara dan Aplikasinya pada Desain Green Building Modern" (Jurnal Teknologi Hijau, 2023)</li>
                    <li>Dr. [Nama]: "Implikasi Sosial-Ekonomi Tata Kelola Subak terhadap Pembangunan PLTMH Komunal di Bali" (Jurnal Etnografi Energi, 2024)</li>
                </ol>
            </div>
        `,
        images: [
            'https://via.placeholder.com/300x180/008f5d/ffffff?text=Diagram+Stack+Effect+Rumah+Gadang',
            'https://via.placeholder.com/300x180/008f5d/ffffff?text=Daftar+Rujukan+Akademik+Jurnal',
            'https://via.placeholder.com/300x180/008f5d/ffffff?text=Ilustrasi+Glosarium+Istilah+Adat'
        ]
    },

    virtual: {
        title: "Jalur Adat Virtual 360°: Eksplorasi Imersif Energi Lokal Nusantara",
        description: `
            <p><strong>Sub-Modul 1: Pengalaman Imersif Realitas Campuran (Mixed Reality)</strong></p>
            <p>Fitur ini menggunakan teknologi virtual tour 360° untuk membawa Anda langsung ke lokasi-lokasi penerapan energi lestari berbasis kearifan lokal. Tujuannya adalah memberikan pemahaman **kontekstual dan spasial** yang mendalam tentang bagaimana kearifan lokal berinteraksi dengan lingkungan fisik.</p>
            
            <h4>Sub-Modul 2: Mekanisme Interaksi dan Data Kontekstual</h4>
            <ol>
                <li><strong>Navigasi Lintas Platform:</strong> Tur dapat diakses menggunakan *desktop*, *mobile* (dengan giroskop), atau perangkat VR sederhana.</li>
                <li><strong>Hotspot Info Interaktif (InfoNodes):</strong> Cari ikon <span style="color: var(--color-accent);">🟡</span> di dalam tampilan 360°. Mengklik *hotspot* ini akan memunculkan **panel informasi kontekstual** yang menjelaskan spesifikasi teknis (misalnya, tekanan air di pipa pesat PLTMH) atau makna filosofis lokasi tersebut.</li>
                <li><strong>Jalur Naratif (Guided Tour):</strong> Tersedia opsi jalur naratif yang dipandu oleh suara (*voice-over*) narator yang menjelaskan sejarah kearifan adat dan relevansinya dengan solusi energi modern.</li>
            </ol>
            
            <h4>Sub-Modul 3: Contoh Tur yang Tersedia</h4>
            <ul>
                <li><strong>Tur Hutan Lindung Dayak:</strong> Melihat langsung praktik menjaga hutan sebagai sumber biomassa lestari dan sumber air.</li>
                <li><strong>Tur Instalasi PLTS Terapung Skala Kecil:</strong> Tur 360° di waduk desa yang menunjukkan integrasi panel surya tanpa mengganggu ekosistem air.</li>
            </ul>
            <div style="background: #e6e9ed; padding: 15px; border-radius: 10px; text-align: center; margin-top: 20px; border: 2px solid var(--color-primary);">
                <p style="margin-bottom: 10px; font-weight: 600;">Tampilan Virtual Tour 360° (Simulasi Embed)</p>
                <iframe 
                    width="100%" 
                    height="450" 
                    frameborder="0" 
                    style="border:0; border-radius: 8px;"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15779.670692750383!2d115.27506285!3d-8.423986899999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd2175db443e93b%3A0x2d17462c72b8c56e!2sTegalalang%20Rice%20Terrace!5e0!3m2!1sen!2sid!4v1709214710178!5m2!1sen!2sid" 
                    allowfullscreen="" 
                    loading="lazy" 
                    referrerpolicy="no-referrer-when-downgrade">
                </iframe>
                <p style="font-size: 0.9em; margin-top: 10px; color: #555;">*Anda dapat mengklik dan menyeret di dalam bingkai di atas untuk melihat pemandangan.</p>
            </div>
        `,
        images: [
            'https://via.placeholder.com/300x180/008f5d/ffffff?text=Antarmuka+Tur+Imersif+PLTMH',
            'https://via.placeholder.com/300x180/008f5d/ffffff?text=Contoh+Hotspot+Informasi+Teknis',
            'https://via.placeholder.com/300x180/008f5d/ffffff?text=Panduan+Audio+Tur+Adat'
        ]
    }
};

// --- DATA WAWASAN FUTURISTIK (Diperpanjang & 3 Gambar) ---
const infoWidgetData = {
    matahari: {
        title: "Potensi Matahari Tropis ☀️: Indonesia Sebagai Raksasa Surya Global",
        description: `
            <p><strong>Fakta Potensi Energi Surya:</strong> Indonesia terletak di jalur Khatulistiwa dan menerima radiasi matahari rata-rata $\\approx 4.8\\ kWh/m^2/hari$. Total potensi teknis energi surya di Indonesia diperkirakan mencapai **$\\mathbf{207,8\\ \text{Giga Watt Peak}}$ (GWP)**. GWP adalah satuan kapasitas maksimum panel surya yang dapat dihasilkan pada kondisi optimal. Potensi ini adalah sumber energi terbarukan terbesar di Indonesia dan kunci untuk dekarbonisasi jaringan listrik.</p>
            
            <h4>Teknologi Penerapan Skala Besar dan Mikro:</h4>
            <ul>
                <li><strong>PLTS Terapung (Floating PV):</strong> Pemanfaatan waduk dan danau besar (seperti Cirata) yang mampu menghasilkan ratusan MW. Keuntungannya adalah pendinginan alami air yang meningkatkan efisiensi panel. </li>
                <li><strong>PLTS Rooftop Komunitas:</strong> Integrasi panel surya di atap rumah dan fasilitas umum. Ini selaras dengan prinsip kemandirian energi desa yang dipegang oleh kearifan lokal.</li>
            </ul>

            <h4>Tantangan Kestabilan (Intermitensi) dan Solusi Modern:</h4>
            <p>Tantangan utama adalah **Intermitensi** (ketidakstabilan pasokan saat malam atau mendung). Solusi modern mencakup sistem penyimpanan energi baterai (**BESS** - *Battery Energy Storage System*) skala besar yang terintegrasi dengan jaringan listrik regional dan penerapan teknologi *smart grid* (jaringan pintar).</p>
        `,
        images: [
            'https://via.placeholder.com/300x180/1e90ff/ffffff?text=Ilustrasi+PLTS+Terapung+Skala+Besar',
            'https://via.placeholder.com/300x180/1e90ff/ffffff?text=Diagram+Cara+Kerja+BESS',
            'https://via.placeholder.com/300x180/1e90ff/ffffff?text=Radiasi+Matahari+Per+Wilayah'
        ]
    },
    bioenergi: {
        title: "Bioenergi dari Limbah 🌿: Siklus Energi Terbarukan dan Ekonomi Sirkular",
        description: `
            <p><strong>Sumber Daya Bioenergi Lokal:</strong> Bioenergi mencakup biomassa (dari sekam padi, ampas tebu, sisa kayu) dan biogas (dari kotoran ternak/limbah organik). Indonesia memiliki potensi bioenergi terbesar dari sektor pertanian dan kehutanan. Pengelolaan limbah yang tepat berpotensi besar untuk mengurangi emisi metana di TPA dan menghasilkan energi bersih.</p>
            
            <h4>Tiga Jalur Konversi Bioenergi:</h4>
            <ul>
                <li><strong>Digester Biogas Komunal:</strong> Limbah rumah tangga dan kotoran ternak diolah dalam tangki **Anaerobik** (tanpa oksigen) untuk menghasilkan gas metana, yang dapat digunakan untuk memasak atau menghasilkan listrik skala kecil. Hasil sampingnya adalah pupuk organik cair. 

[Image of Anaerobic Digester for Biogas]
</li>
                <li><strong>PLTBm (Pembangkit Listrik Tenaga Biomassa):</strong> Memanfaatkan limbah padat (cangkang kelapa sawit, serbuk gergaji) sebagai bahan bakar padat untuk menghasilkan uap dan menggerakkan turbin.</li>
                <li><strong>Biofuel (Biodiesel/Bioetanol):</strong> Bahan bakar cair dari minyak nabati (misalnya Jarak Pagar non-pangan) sebagai pengganti bahan bakar fosil di sektor transportasi.</li>
            </ul>

            <h4>Sinergi dengan Kearifan Lokal:</h4>
            <p>Prinsip ini sangat selaras dengan kearifan lokal yang menekankan siklus sumber daya dan konsep "**tidak ada yang terbuang**" (*zero-waste*), seperti yang terlihat pada sistem pertanian tradisional.</p>
        `,
        images: [
            'https://via.placeholder.com/300x180/1e90ff/ffffff?text=Diagram+Digester+Biogas+Komunal',
            'https://via.placeholder.com/300x180/1e90ff/ffffff?text=Contoh+Material+Biomassa+Indonesia',
            'https://via.placeholder.com/300x180/1e90ff/ffffff?text=Ilustrasi+Ekonomi+Sirkular'
        ]
    },
    aruslaut: {
        title: "Tenaga Arus Laut 🌊: Kekuatan Arus Indonesia (OTEC dan Tidal)",
        description: `
            <p><strong>Potensi Kelautan Indonesia:</strong> Arus laut yang kuat di selat-selat sempit Indonesia, seperti Selat Lombok, Makassar, dan Alas, menyimpan potensi energi mekanik yang sangat besar dan stabil. Ini adalah sumber daya yang hampir tidak terbatas karena didorong oleh gerakan gravitasi planet.</p>
            
            <h4>Dua Teknologi Ocean Energy Futuristik:</h4>
            <ul>
                <li>**Ocean Thermal Energy Conversion (OTEC):** Memanfaatkan perbedaan suhu antara permukaan laut yang hangat ($\\approx 28^{\\circ}C$) dan air laut dalam yang dingin ($\\approx 5^{\\circ}C$) untuk menjalankan siklus Rankine tertutup dan menghasilkan listrik secara kontinu. Indonesia sangat ideal untuk OTEC karena letak tropisnya. </li>
                <li>**Turbin Arus Laut:** Mirip turbin angin, namun dipasang di dasar laut untuk menangkap energi kinetik dari arus pasang surut. Keunggulannya adalah kepadatan energi air jauh lebih tinggi daripada udara.</li>
            </ul>

            <h4>Keunggulan Stabilitas:</h4>
            <p>Berbeda dengan PLTS yang intermiten, energi arus laut sangat **prediktif dan stabil** (memiliki faktor kapasitas tinggi, $\\approx 90\%$) karena bergantung pada siklus pasang surut yang dapat dihitung, menjadikannya sumber energi dasar (baseload) yang sempurna. Istilah **Baseload** merujuk pada energi yang harus selalu tersedia untuk menopang kebutuhan minimum jaringan.</p>
        `,
        images: [
            'https://via.placeholder.com/300x180/1e90ff/ffffff?text=Skema+Turbin+Arus+Laut+Bawah+Air',
            'https://via.placeholder.com/300x180/1e90ff/ffffff?text=Diagram+Prinsip+Kerja+OTEC',
            'https://via.placeholder.com/300x180/1e90ff/ffffff?text=Peta+Potensi+Arus+Selat+Indonesia'
        ]
    }
};

// --- DATA KEARIFAN ADAT (Materi Diperpanjang & 3 Gambar) ---
const adatWidgetData = {
    subak: {
        title: "Subak Bali: Mikrohidro Adat dan Keadilan Air 💦",
        description: `
            <p><strong>Filosofi Tri Hita Karana:</strong> Subak adalah sistem irigasi kuno di Bali yang telah diakui UNESCO. Pengelolaannya dilakukan secara kolektif oleh komunitas (*Pekaseh*) dan didasarkan pada filosofi *Tri Hita Karana* (tiga penyebab kebahagiaan: hubungan harmonis dengan Tuhan, dengan sesama manusia, dan dengan alam).</p>
            
            <h4>Integrasi PLTMH Skala Komunal</h4>
            <p><strong>PLTMH (*Pembangkit Listrik Tenaga Mikrohidro*)</strong> sangat cocok diintegrasikan dengan Subak. Penataan sawah terasering secara alami menciptakan *head* (perbedaan ketinggian air) yang diperlukan untuk memutar turbin. Filosofi Tri Hita Karana menjadi dasar sosial yang kuat, memastikan bahwa energi yang dihasilkan digunakan secara adil untuk kepentingan komunal (penerangan Pura, Balai Banjar) bukan semata-mata keuntungan pribadi.</p>
            
            <h4>Prinsip Keadilan Air</h4>
            <p>Sistem Subak menekankan efisiensi dan keadilan distribusi air. Prinsip ini dapat diterjemahkan ke dalam tata kelola energi: bahwa energi adalah hak fundamental yang harus diatur secara berkelanjutan dan merata, meniru bagaimana air dibagi rata dari hulu ke hilir. Ini adalah model untuk **Distribusi Energi Terbarukan yang Berkeadilan**.</p>
        `,
        images: [
            'https://via.placeholder.com/300x180/ff5722/ffffff?text=Sawah+Terasering+Subak+Bali',
            'https://via.placeholder.com/300x180/ff5722/ffffff?text=Ilustrasi+Pekaseh+Pengelola+Subak',
            'https://via.placeholder.com/300x180/ff5722/ffffff?text=Turbin+Mikrohidro+Skala+Kecil'
        ]
    },
    sasi: {
        title: "Sasi Laut Maluku: Tata Kelola Konservasi Energi Laut 🐚",
        description: `
            <p><strong>Mekanisme *Sasi*:</strong> *Sasi* adalah praktik konservasi tradisional di Maluku dan Papua yang memberlakukan larangan mengambil hasil alam (ikan, teripang, hasil hutan) dalam kurun waktu tertentu (*Sasi Kalender*). Larangan ini dicabut melalui upacara adat ketika sumber daya dianggap telah pulih dan siap dipanen secara lestari.</p>
            
            <h4>Dampak Sasi pada Energi Kelautan</h4>
            <p>Proyek **Ocean Energy** (seperti OTEC dan Turbin Arus Laut) sangat sensitif terhadap gangguan ekosistem laut. Kawasan yang dilindungi oleh *Sasi* menyediakan **Zona Konservasi Primer** yang menjamin stabilitas lingkungan tempat instalasi energi kelautan beroperasi. Prinsip *Sasi* dapat diadopsi sebagai kerangka hukum adat untuk melindungi infrastruktur energi terbarukan di laut dari kerusakan dan eksploitasi yang merusak.</p>
            
            <h4>Pelibatan Komunitas Lokal</h4>
            <p>Sistem *Sasi* memberdayakan komunitas lokal sebagai pengelola sumber daya. Ini mengajarkan bahwa keberlanjutan energi laut tidak hanya masalah teknologi, tetapi juga masalah tata kelola sumber daya yang melibatkan partisipasi aktif masyarakat pesisir.</p>
        `,
        images: [
            'https://via.placeholder.com/300x180/ff5722/ffffff?text=Papan+Tanda+Sasi+di+Pesisir+Maluku',
            'https://via.placeholder.com/300x180/ff5722/ffffff?text=Ekosistem+Laut+Terlindung+Sasi',
            'https://via.placeholder.com/300x180/ff5722/ffffff?text=Instalasi+Turbin+Arus+Laut+Aman'
        ]
    },
    rumahadat: {
        title: "Arsitektur Adat: Passive Solar Design dan Efisiensi Termal 🏠",
        description: `
            <p><strong>Filosofi Desain Bioklimatik:</strong> Rumah adat di Nusantara (seperti Rumah Gadang, Rumah Honai, atau Rumah Panggung Betawi) adalah contoh terbaik dari **Arsitektur Bioklimatik** yang menyesuaikan diri dengan iklim tropis. Desain ini secara inheren merupakan bentuk kuno dari **Passive Solar Design**.</p>
            
            <h4>Fitur Kunci Efisiensi Energi Pasif</h4>
            <ul>
                <li><strong>Konsep Rumah Panggung:</strong> Mencegah perpindahan panas dari tanah yang lembab dan memaksimalkan aliran udara sejuk dari bawah, berfungsi sebagai pendingin alami.</li>
                <li><strong>Atap Curam dan Material Alami:</strong> Atap dari ijuk atau daun rumbia memberikan insulasi termal superior, menghalangi panas matahari masuk, sekaligus memanfaatkan **Efek Tumpukan (*Stack Effect*)** untuk mengeluarkan udara panas yang terperangkap di bawah atap.</li>
                <li><strong>Orientasi Bangunan:</strong> Memaksimalkan cahaya alami dan meminimalkan paparan dinding terhadap sinar matahari langsung di siang hari.</li>
            </ul>
            
            <h4>Relevansi Modern (Efisiensi Energi)</h4>
            <p>Dengan mengadopsi prinsip-prinsip ini, kebutuhan listrik untuk AC dan pencahayaan buatan dapat dikurangi hingga $50-70\%$. Artinya, energi terbarukan yang dipasang (misalnya PLTS *rooftop*) menjadi jauh lebih efektif karena beban energi total yang harus ditanggung sangat kecil. Efisiensi adalah sumber energi terbersih.</p>
        `,
        images: [
            'https://via.placeholder.com/300x180/ff5722/ffffff?text=Diagram+Aliran+Udara+Rumah+Panggung',
            'https://via.placeholder.com/300x180/ff5722/ffffff?text=Ilustrasi+Insulasi+Atap+Ijuk',
            'https://via.placeholder.com/300x180/ff5722/ffffff?text=Contoh+Passive+Solar+Design+Nusantara'
        ]
    },
    hutan: {
        title: "Hutan Larangan: Biomassa Berkelanjutan dan Keseimbangan Ekologi 🌳",
        description: `
            <p><strong>Konservasi Berbasis Adat:</strong> Konsep Hutan Larangan (*Hutan Keramat*, *Hutan Lindung Adat*) oleh suku Dayak, Minangkabau, atau Mentawai adalah model tata kelola sumber daya alam yang melarang eksploitasi hutan primer. Fokusnya adalah mengambil hasil sekunder (madu, buah, rotan) dan menjaga fungsi hidrologis hutan.</p>
            
            <h4>Ketersediaan Biomassa Lestari</h4>
            <p>Sistem ini menciptakan stabilitas pada sumber daya yang menjadi dasar bagi **Biomassa Lestari**. Biomassa harus berasal dari limbah pertanian atau hasil hutan sekunder yang terukur (misalnya, cabang yang jatuh, sisa panen) dan bukan dari penebangan hutan primer. Hutan Larangan memastikan bahwa bahan bakar biomassa tidak akan mengarah pada deforestasi, tetapi pada penggunaan yang bertanggung jawab.</p>
            
            <h4>Jasa Ekosistem (Penyedia Air Bersih)</h4>
            <p>Fungsi utama Hutan Larangan adalah menjaga daerah resapan air. Air ini krusial untuk operasional **PLTMH** (Pembangkit Listrik Tenaga Mikrohidro) yang efisien di hilir. Tanpa kearifan konservasi hutan ini, pasokan air akan tidak stabil, membuat investasi energi hidro menjadi berisiko.</p>
        `,
        images: [
            'https://via.placeholder.com/300x180/ff5722/ffffff?text=Hutan+Larangan+Adat+yang+Terjaga',
            'https://via.placeholder.com/300x180/ff5722/ffffff?text=Contoh+Biomassa+dari+Limbah+Pertanian',
            'https://via.placeholder.com/300x180/ff5722/ffffff?text=Sistem+Resapan+Air+Hutan'
        ]
    },
    serentak: {
        title: "Penanaman Serentak: Agrofuel dan Optimalisasi Lahan 🌾",
        description: `
            <p><strong>Efisiensi Pertanian Tradisional:</strong> Penanaman serentak (atau sistem tumpang sari yang terintegrasi) yang dipraktikkan di banyak komunitas agrikultur adalah model manajemen pertanian yang terstruktur. Ini memastikan penggunaan lahan yang optimal, waktu panen yang efisien, dan ketahanan terhadap hama. Ini adalah bentuk awal dari **Manajemen Rantai Pasok yang Optimal**.</p>
            
            <h4>Sinergi dengan Agrofuel (BBN)</h4>
            <p>Prinsip efisiensi ini sangat penting untuk produksi **Agrofuel** (*Bahan Bakar Nabati*), seperti Biodiesel dari minyak nabati non-pangan (misalnya, Jarak Pagar). Dengan meniru penanaman serentak, komunitas dapat mengelola lahan khusus untuk tanaman energi secara terstruktur, memastikan suplai bahan baku yang stabil, terukur, dan tidak bersaing dengan alokasi lahan untuk ketahanan pangan (padi, jagung).</p>
            
            <h4>Jaminan Ketahanan Pangan</h4>
            <p>Aspek kearifan ini menjamin bahwa transisi ke energi terbarukan melalui Agrofuel dilakukan dengan penuh kehati-hatian, menempatkan **Ketahanan Pangan** di atas ambisi energi, selaras dengan prinsip *balance* dalam hidup komunitas adat.</p>
        `,
        images: [
            'https://via.placeholder.com/300x180/ff5722/ffffff?text=Ilustrasi+Penanaman+Serentak+Lahan+Energi',
            'https://via.placeholder.com/300x180/ff5722/ffffff?text=Tanaman+Jarak+Pagar+Sebagai+Biofuel',
            'https://via.placeholder.com/300x180/ff5722/ffffff?text=Diagram+Rantai+Pasok+Agrofuel'
        ]
    }
};


document.addEventListener('DOMContentLoaded', () => {
    // VARIABEL DOM
    const clickableCards = document.querySelectorAll('.clickable-card');
    const modal = document.getElementById('feature-modal');
    const closeModal = document.querySelector('.close-button');
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    const imageGallery = document.getElementById('image-gallery');
    const saveEditBtn = document.querySelector('.save-edit-btn');
    const welcomeScreen = document.getElementById('welcome-screen');
    const welcomeMessage = document.getElementById('welcome-message');
    const introPopup = document.getElementById('intro-popup');
    const heroTitle = document.querySelector('.hero-overlay h1');
    let currentFeatureKey = null;

    // --- 1. LOGIKA POPUP INTRO & WELCOME SCREEN (DIPERCEPAT) ---
    function hideIntroPopup() {
        introPopup.style.display = 'none';
        updateWelcomeMessage(); 
    }
    
    function showIntroPopup() {
        // Karena permintaan sebelumnya ingin dipercepat, kita langsung lompat ke welcome screen
        hideIntroPopup();
    }
    
    function updateWelcomeMessage() {
        const hour = new Date().getHours();
        let message = "Selamat Datang di Nusantara Energi!";

        if (hour >= 5 && hour < 12) {
            message = "Selamat Pagi, Penjelajah Energi!";
        } else if (hour >= 12 && hour < 17) {
            message = "Selamat Siang, Inovator Lestari!";
        } else if (hour >= 17 && hour < 20) {
            message = "Selamat Sore, Penjaga Kearifan Lokal!";
        } else {
            message = "Selamat Malam, Visioner Futuristik!";
        }
        
        welcomeMessage.textContent = message;
        
        // Sembunyikan setelah 500ms (sangat cepat)
        setTimeout(() => {
            hideWelcomeScreen();
            startWavyEffect();
        }, 500); 
    }

    function hideWelcomeScreen() {
        welcomeScreen.style.opacity = '0';
        setTimeout(() => {
             welcomeScreen.style.display = 'none';
             document.body.style.overflow = 'auto';
        }, 500); 
    }

    showIntroPopup(); 

    // --- 2. TEKS UTAMA BERGERAK (WAVY ANIMATION) ---
    function applyWavyAnimation(element) {
        const text = element.textContent;
        element.textContent = '';
        
        text.split(/\s+/).forEach((word, wordIndex) => {
            const wordSpan = document.createElement('span');
            wordSpan.style.display = 'inline-block';
            
            word.split('').forEach((char, charIndex) => {
                const charSpan = document.createElement('span');
                charSpan.textContent = char;
                charSpan.style.display = 'inline-block';
                charSpan.style.animation = `wave 1.5s ease-in-out ${(wordIndex * 0.2) + (charIndex * 0.05)}s infinite`; 
                wordSpan.appendChild(charSpan);
            });
            
            element.appendChild(wordSpan);
            
            if (wordIndex < text.split(/\s+/).length - 1) {
                const spaceSpan = document.createElement('span');
                spaceSpan.innerHTML = ' '; // Non-breaking space
                spaceSpan.style.display = 'inline-block';
                element.appendChild(spaceSpan);
            }
        });
    }

    function startWavyEffect() {
        applyWavyAnimation(heroTitle);
    }
    
    
    // --- 3. LOGIKA ANIMASI TILT CARD & KLIK MODAL ---
    const TILT_MAX = 10; 
    
    clickableCards.forEach(card => {
        // Efek mousemove (Tilt)
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; 
            const y = e.clientY - rect.top;  
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const deltaX = (x - centerX) / centerX;
            const deltaY = (y - centerY) / centerY;

            const rotateY = deltaX * TILT_MAX;
            const rotateX = deltaY * -TILT_MAX; 

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)'; 
        });

        // FUNGSI MEMBUKA MODAL
        card.addEventListener('click', (e) => {
            let targetElement = e.target;
            // Pastikan kita mendapatkan card yang benar meskipun mengklik tombol di dalamnya
            while (targetElement && !targetElement.classList.contains('clickable-card')) {
                targetElement = targetElement.parentElement;
            }
            if (!targetElement) return;

            currentFeatureKey = targetElement.dataset.feature || targetElement.dataset.widgetKey || targetElement.dataset.adatKey;
            
            let data = null;
            let isEditable = false;

            if (targetElement.dataset.feature) {
                data = featureData[currentFeatureKey];
                isEditable = (currentFeatureKey !== 'karbon'); // Kalkulator tidak boleh diedit deskripsinya
            } else if (targetElement.dataset.widgetKey) {
                data = infoWidgetData[currentFeatureKey];
                isEditable = false;
            } else if (targetElement.dataset.adatKey) {
                data = adatWidgetData[currentFeatureKey];
                isEditable = false;
            }

            if (!data) return;

            modalTitle.textContent = data.title;
            modalDescription.innerHTML = data.description;
            
            // Atur Galeri
            imageGallery.innerHTML = ''; 
            if (data.images && data.images.length > 0) {
                data.images.forEach(src => {
                    const item = document.createElement('div');
                    item.className = 'gallery-item';
                    // Mengganti alt text dengan nama gambar dari URL placeholder (agar lebih mudah diganti)
                    const altText = src.split('?text=')[1].replace(/\+/g, ' '); 
                    item.innerHTML = `<img src="${src}" alt="${altText}">`;
                    imageGallery.appendChild(item);
                });
                document.querySelector('.image-gallery-container h4').textContent = 'Galeri Pendukung Visual';
            } else {
                 imageGallery.innerHTML = '<p style="text-align:center; color:#777;">--- Tidak ada galeri pendukung spesifik untuk fitur ini. ---</p>';
                 document.querySelector('.image-gallery-container h4').textContent = 'Keterangan Tambahan';
            }

            // Atur Editability dan Tombol Simpan
            modalDescription.contentEditable = isEditable;
            saveEditBtn.style.display = isEditable ? 'block' : 'none';
            
            modal.style.display = 'block';
        });
    });


    // --- FUNGSI MODAL, EDIT, SIMPAN (Umum) ---
    closeModal.onclick = function() {
        modal.style.display = "none";
    }

    window.onclick = function(event) {
        if (event.target == modal) {
            modal.style.display = "none";
        }
    }
    
    // FUNGSI SIMPAN PERUBAHAN
    saveEditBtn.addEventListener('click', () => {
        if (currentFeatureKey && featureData[currentFeatureKey]) {
            // Menyimpan perubahan hanya pada data fitur inti yang dapat diedit
            featureData[currentFeatureKey].description = modalDescription.innerHTML;
            alert('Perubahan berhasil disimpan lokal! (Hanya Simulasi)');
        }
    });

});

// --- FUNGSI KALKULATOR KARBON (Untuk Chart di Modal) ---
function updateKarbonGauge(percentage) {
    const gaugeContainer = document.querySelector('#hasilKarbon');
    
    let pointer = document.getElementById('karbonGaugePointer');
    let gaugeDiv = document.getElementById('karbonGauge');
    
    if (!gaugeDiv) {
        gaugeDiv = document.createElement('div');
        gaugeDiv.id = 'karbonGauge';
        
        // Styling Gauge (untuk demonstrasi, idealnya di CSS)
        gaugeDiv.style.cssText = `
            width: 100%; height: 50px; border-radius: 25px; background: linear-gradient(to right, var(--color-primary) 0%, #ffc107 50%, #d82b2b 75%);
            margin-top: 15px; position: relative; overflow: hidden;
        `;
        gaugeContainer.appendChild(gaugeDiv);
        
        pointer = document.createElement('div');
        pointer.id = 'karbonGaugePointer';
        // Styling Pointer (idealnya di CSS)
        pointer.style.cssText = `
            position: absolute; top: 0; left: 0; height: 100%; width: 5px; background-color: #333; transition: transform 0.5s;
            transform-origin: center; z-index: 10;
        `;
        gaugeDiv.appendChild(pointer);
        
        // Labels
        const labelTarget = document.createElement('span');
        labelTarget.style.cssText = 'position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); font-size: 0.8em; color: white; font-weight: 700; z-index: 20;';
        labelTarget.textContent = 'Target: 150';
        gaugeDiv.appendChild(labelTarget);
    }
    
    // Hitung posisi pointer (0% di kiri, 100% di kanan)
    const clampedPercentage = Math.min(100, Math.max(0, percentage)); 
    
    pointer.style.transform = `translateX(${clampedPercentage}%)`;
    
    // Update warna pointer berdasarkan level risiko
    let color = '#008f5d';
    if (clampedPercentage > 50) color = '#ffc107';
    if (clampedPercentage > 75) color = '#d82b2b';
    pointer.style.backgroundColor = color;
}


window.hitungKarbon = function() {
    const EMISI_LISTRIK_PER_KWH = 0.7; // kg CO2e/kWh
    const EMISI_TRANSPORTASI_PER_KM = 0.15; // kg CO2e/km
    const EMISI_DAGING_PER_HARI_MAKAN = 6; // kg CO2e/hari

    const listrik = parseFloat(document.getElementById('listrik').value) || 0;
    const jarak = parseFloat(document.getElementById('jarak').value) || 0;
    const dagingPerMinggu = parseFloat(document.getElementById('daging').value) || 0;

    const karbonListrik = listrik * EMISI_LISTRIK_PER_KWH;
    const karbonTransportasi = jarak * EMISI_TRANSPORTASI_PER_KM;
    const karbonDaging = (dagingPerMinggu * 4.3) * EMISI_DAGING_PER_HARI_MAKAN; // 4.3 minggu/bulan

    const totalKarbon = karbonListrik + karbonTransportasi + karbonDaging;
    
    const TARGET_LESTARI = 150; 
    const MAX_GAUGE = 300; // Untuk skala visual, maksimum ditetapkan 300
    const percentage = (totalKarbon / MAX_GAUGE) * 100; 
    
    const hasilDiv = document.getElementById('hasilKarbon');
    if (hasilDiv) {
        let status = "Lestari! Jejak Anda Rendah dan Berkelanjutan.";
        let color = '#008f5d';
        
        if (totalKarbon > TARGET_LESTARI) {
            status = "Waspada! Jejak melebihi Target Lestari.";
            color = '#ffc107';
        }
        if (totalKarbon > TARGET_LESTARI * 1.5) {
            status = "Kritis! Di atas rata-rata nasional, perlu Aksi Cepat.";
            color = '#d82b2b';
        }

        hasilDiv.innerHTML = `
            <span style="color: ${color}; font-size: 1.3em; font-weight: 800;">${totalKarbon.toFixed(2)} kg CO₂e</span>
            <br>
            <span style="font-size: 0.9em; font-weight: 600;">(${status})</span>
        `;
    }
    
    updateKarbonGauge(percentage);
}