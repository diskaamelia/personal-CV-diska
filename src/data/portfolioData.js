import portraitOutdoor from '../assets/images/diska-portrait-outdoor.jpg';
import portraitFormal from '../assets/images/diska-portrait-formal.jpg';
import ftthFieldCable from '../assets/images/ftth-field-cable.jpg';
import ftthFusionSplicer from '../assets/images/ftth-fusion-splicer.jpg';
import ftthJointClosure from '../assets/images/instalasi jaringan serat optik.jpg';
import rfeCertificationPhoto from '../assets/images/foto teknik frequency radio.jpg';
import iotHeartMonitorPhoto from '../assets/images/detak jantung.jpg';
import practicumAntennaPhoto from '../assets/images/pengalaman praktikum.jpg';
import broadcastingInterviewPhoto from '../assets/images/foto penyiaran.jpg';
import broadcastingTalkshowPhoto from '../assets/images/foto talkshow.jpg';
import waterMeterWebPhoto from '../assets/images/foto website pencatatan meteran air.jpg';

export const PROFILE = {
  name: 'DISKA AMELIA',
  initials: 'DA',
  roleLabel: 'MAHASISWI D4 TEKNIK TELEKOMUNIKASI',
  tagline: 'Pikiran Kreatif. Keterampilan Teknis. Rasa Ingin Tahu Tanpa Batas.',
  description:
    'Pembelajar teknologi yang antusias dengan minat pada bidang telekomunikasi, jaringan komputer, Teknik Frekuensi Radio (RFE), Internet of Things, dan pengembangan web. Bersemangat mengeksplorasi teknologi baru dan mengubah ide menjadi solusi praktis.',
  cvUrl: '/CV_Diska_Amelia.pdf',
  email: 'diskaamelia027@gmail.com',
  formalPhoto: {
    src: portraitFormal,
    alt: 'Foto formal Diska Amelia berlatar belakang merah',
    caption: 'DISKA AMELIA',
  },
  socials: [
    {
      id: 'email',
      label: 'Email',
      value: 'diskaamelia027@gmail.com',
      href: 'mailto:diskaamelia027@gmail.com',
      isPlaceholder: false,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/diska-amelia',
      href: 'https://www.linkedin.com/in/diska-amelia/',
      isPlaceholder: false,
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'github.com/diskaamelia',
      href: 'https://github.com/diskaamelia',
      isPlaceholder: false,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      value: '@ameliadiskaa',
      href: 'https://www.instagram.com/ameliadiskaa?dmpr=MWkyd2h6MHFnb3Bzeg==',
      isPlaceholder: false,
    },
  ],
};

export const ABOUT_DATA = {
  heading: 'TENTANG SAYA',
  paragraphs: [
    'Saya Diska Amelia, mahasiswi D4 Teknik Telekomunikasi di Politeknik Negeri Semarang dengan latar belakang Teknik Komputer dan Jaringan (TKJ) dari SMKN 1 Pati. Saya senang menjembatani infrastruktur telekomunikasi lapangan dengan sistem digital yang terstruktur.',
    'Mulai dari instalasi dan penyambungan serat optik FTTH, konfigurasi jaringan Cisco & MikroTik, dasar Teknik Frekuensi Radio (RFE), pengembangan prototipe IoT, penyiaran (broadcasting), hingga pengembangan web, saya terus belajar bagaimana teknologi menghubungkan manusia dan memecahkan masalah nyata.',
  ],
  interests: [
    'Telekomunikasi',
    'Jaringan Komputer',
    'Teknik Frekuensi Radio (RFE)',
    'Fiber Optik & FTTH',
    'Internet of Things (IoT)',
    'Pengembangan Web',
    'Inovasi Teknologi',
  ],
  traits: [
    'Pemikir Kreatif',
    'Antusias Teknologi',
    'Pembelajar Berkelanjutan',
    'Pemecah Masalah',
  ],
  photo: portraitOutdoor,
};

export const EDUCATION_DATA = [
  {
    number: '01',
    institution: 'SMKN 1 Pati',
    period: '2020–2023',
    program: 'Teknik Komputer dan Jaringan (TKJ)',
    location: 'Pati, Jawa Tengah',
    description:
      'Mempelajari dasar-dasar teknologi komputer dan jaringan secara komprehensif melalui praktik laboratorium dan konfigurasi perangkat jaringan.',
    topics: [
      'Jaringan Cisco',
      'Dasar Jaringan Komputer',
      'Pengalamatan IP & Subnetting',
      'Routing & Switching',
      'Administrasi Server',
      'Konfigurasi & Pemecahan Masalah Jaringan',
    ],
  },
  {
    number: '02',
    institution: 'Politeknik Negeri Semarang',
    period: '2023 – Sekarang',
    program: 'D4 Teknik Telekomunikasi | Sarjana Terapan',
    location: 'Semarang, Jawa Tengah',
    description:
      'Berfokus pada bidang telekomunikasi modern dan teknologi jaringan terapan, mulai dari infrastruktur optik dan radio hingga sistem digital serta keamanan siber.',
    topics: [
      'Telekomunikasi & Jaringan Cisco',
      'Fiber Optik & FTTH',
      'Frekuensi Radio (RF)',
      'Penyiaran (Broadcasting)',
      'Internet of Things (IoT)',
      'Kecerdasan Buatan (AI)',
      'Keamanan Siber (Cybersecurity)',
      'Sistem Operasi',
      'Konfigurasi Jaringan MikroTik',
    ],
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'networking',
    code: 'A',
    title: 'Jaringan & Telekomunikasi',
    summary:
      'Kompetensi infrastruktur jaringan komputer, konfigurasi perangkat Cisco & MikroTik, serta instalasi jaringan Fiber To The Home (FTTH).',
    skills: [
      'Jaringan Komputer',
      'Konfigurasi Jaringan',
      'Dasar Jaringan Cisco',
      'Konfigurasi MikroTik',
      'Instalasi Fiber Optik',
      'Infrastruktur FTTH',
      'Pemecahan Masalah Jaringan',
      'Pemeliharaan Jaringan',
    ],
  },
  {
    id: 'rf-engineering',
    code: 'B',
    title: 'Teknik Frekuensi Radio (RFE)',
    featured: true,
    summary:
      'Kompetensi tersertifikasi BNSP / LSP Telekomunikasi dalam pemahaman sinyal radio, pengukuran jaringan seluler, analisis kualitas sinyal, serta optimasi jaringan.',
    skills: [
      'Dasar Teknik Frekuensi Radio',
      'Analisis Drive Test 2G, 3G, dan 4G',
      'Pengumpulan Data Pengukuran Jaringan',
      'Pengumpulan Data Pengalaman Pengguna',
      'Pemantauan Base Station',
      'Pemantauan Alarm Tingkat Sel',
      'Pemantauan Pengukuran Statistik',
      'Pemantauan Pemeriksaan Konsistensi',
      'Rekomendasi Optimasi Fisik Antena',
      'Pemantauan Performa Jaringan Seluler',
    ],
  },
  {
    id: 'web-dev',
    code: 'C',
    title: 'Pengembangan Web',
    summary:
      'Pengembangan antarmuka website responsif dan sistem informasi berbasis web yang terstruktur dan ramah pengguna.',
    skills: [
      'HTML5',
      'CSS3',
      'JavaScript',
      'Pengembangan Antarmuka Website',
      'Desain Web Responsif',
      'Dasar React',
    ],
  },
  {
    id: 'iot',
    code: 'D',
    title: 'Internet of Things (IoT)',
    summary:
      'Integrasi sensor dan mikrokontroler untuk membangun perangkat pemantauan digital berbasis IoT secara terhubung.',
    skills: [
      'Internet of Things (IoT)',
      'Integrasi Sensor',
      'Dasar Mikrokontroler',
      'Pengembangan Sistem IoT',
      'Pemantauan Data Digital',
      'Konsep Perangkat Terhubung',
    ],
  },
  {
    id: 'soft-skills',
    code: 'E',
    title: 'Keterampilan Profesional',
    summary:
      'Kemampuan komunikasi efektif, kolaborasi tim, dan pemecahan masalah dalam proyek akademik maupun pekerjaan lapangan.',
    skills: [
      'Komunikasi Efektif',
      'Kerja Sama Tim',
      'Pemecahan Masalah',
      'Adaptabilitas',
      'Berpikir Kritis',
      'Pembelajaran Berkelanjutan',
    ],
  },
];

export const RFE_CAPABILITY = {
  heading: 'Apa yang Bisa Saya Lakukan di Bidang Teknik Frekuensi Radio (RFE)',
  eyebrow: 'KEMAMPUAN TERAPAN RFE • SERTIFIKASI BNSP',
  intro:
    'Sebagai pemegang sertifikat kompetensi nasional RF Engineer (BNSP / LSP Telekomunikasi), saya memiliki pemahaman praktis dalam menganalisis propagasi sinyal radio, mengevaluasi kualitas jaringan seluler 2G/3G/4G, serta menyusun rekomendasi optimasi fisik antena berdasarkan data pengukuran lapangan.',
  photo: {
    src: rfeCertificationPhoto,
    alt: 'Dokumentasi kegiatan sertifikasi skema RF Engineer VSGA Komdigi bersama LSP Telekomunikasi dan BNSP',
    caption: 'Sertifikasi Kompetensi Nasional Skema RF Engineer — VSGA Komdigi, BNSP & LSP Telekomunikasi (2025).',
  },
  capabilities: [
    {
      title: 'Perencanaan & Simulasi Cakupan Sinyal',
      detail:
        'Memahami prinsip propagasi gelombang radio dan pemetaan area layanan seluler menggunakan Atoll untuk simulasi cakupan serta perencanaan jaringan radio.',
    },
    {
      title: 'Pemetaan Lokasi & Visualisasi Area',
      detail:
        'Memanfaatkan Google Earth Pro untuk memvisualisasikan koordinat site, lintasan pengukuran lapangan, serta kondisi geografis area pengamatan.',
    },
    {
      title: 'Pengukuran & Analisis Drive Test Jaringan',
      detail:
        'Melakukan pengamatan parameter kualitas sinyal seluler 2G, 3G, dan 4G menggunakan TEMS Investigation guna mengevaluasi performa jaringan serta pengalaman pengguna.',
    },
    {
      title: 'Pengolahan Statistik & Rekomendasi Optimasi',
      detail:
        'Mengolah data hasil pengukuran dan statistik performa jaringan dengan Microsoft Excel untuk memantau alarm sel, konsistensi parameter, hingga menyusun rekomendasi optimasi fisik antena.',
    },
  ],
};

export const RF_COMPETENCY_UNITS = [
  { code: 'J.612000.001.01', title: 'Menerapkan Bahasa dan Budaya Kerja Indonesia (Applying the Language and Indonesia Culture)' },
  { code: 'J.612001.018.01', title: 'Analisis Drive Test pada Jaringan 2G (Perform Drive Test Analysis on 2G Networks)' },
  { code: 'J.612001.019.01', title: 'Analisis Drive Test pada Jaringan 3G (Perform Drive Test Analysis on 3G Networks)' },
  { code: 'J.612001.020.01', title: 'Analisis Drive Test pada Jaringan 4G (Perform Drive Test Analysis on 4G Networks)' },
  { code: 'J.612001.004.01', title: 'Pengumpulan Data Pengukuran Statistik (Conducting Statistical Measurement Data Collection)' },
  { code: 'J.612001.005.01', title: 'Pengumpulan Data Pengalaman Pengguna (User Experience Data Collection)' },
  { code: 'J.612001.008.01', title: 'Pemantauan Terkait Base Station (Base Station Related Monitoring)' },
  { code: 'J.612001.009.01', title: 'Pemantauan Alarm Tingkat Sel (Relate-To-Cell Alarm Monitoring)' },
  { code: 'J.612001.010.01', title: 'Pemantauan Melalui Pengukuran Statistik (Monitoring by Statistical Measurement)' },
  { code: 'J.612001.011.01', title: 'Pemantauan Pemeriksaan Konsistensi (Consistency Check Monitoring)' },
  { code: 'J.612001.012.01', title: 'Pemantauan Pengalaman Pengguna Melalui Probing (Probing User Experience Monitoring)' },
  { code: 'J.612001.025.01', title: 'Rekomendasi Optimasi Fisik Antena 2G (Recommend Physical Optimization 2G Antenna)' },
  { code: 'J.612001.029.01', title: 'Rekomendasi Optimasi Fisik Antena 3G (Recommend Physical Optimization 3G Antenna)' },
  { code: 'J.612001.033.01', title: 'Rekomendasi Optimasi Fisik Antena 4G (Recommend Physical Optimization 4G Antenna)' },
];

export const EXPERIENCE_CATEGORIES = [
  {
    id: 'internship',
    code: 'A',
    badge: 'MAGANG INDUSTRI',
    title: 'PT Mega Data Perkasa (Perkasa Networks)',
    subtitle: 'Instalasi & Pemeliharaan Jaringan Fiber To The Home (FTTH)',
    period: 'Pengalaman Magang Industri',
    description:
      'Terlibat langsung dalam pembangunan, instalasi lapangan, penyambungan serat optik, aktivasi pelanggan baru, hingga pengenalan pemantauan jaringan FTTH bersama tim teknisi.',
    activities: [
      'Instalasi jaringan Fiber To The Home (FTTH).',
      'Pembangunan dan pemasangan ODC dan ODP.',
      'Penyambungan kabel fiber optik menggunakan fusion splicer.',
      'Pemasangan dan penataan joint closure.',
      'Penarikan dan distribusi kabel fiber optik di lapangan.',
      'Pemecahan masalah (troubleshooting) gangguan jaringan fiber optik.',
      'Instalasi pemasangan baru pelanggan (PSB).',
      'Aktivasi layanan pelanggan dan pengenalan operasional NOC.',
    ],
    photos: [
      {
        id: 'exp-splice',
        src: ftthFusionSplicer,
        alt: 'Diska Amelia melakukan penyambungan kabel fiber optik menggunakan fusion splicer COMWAY C10S',
        caption: 'Penyambungan inti serat optik menggunakan fusion splicer COMWAY C10S.',
      },
      {
        id: 'exp-field',
        src: ftthFieldCable,
        alt: 'Dokumentasi penarikan dan distribusi kabel fiber optik di lapangan bersama tim',
        caption: 'Distribusi kabel fiber optik dan instalasi jalur FTTH bersama tim lapangan.',
      },
      {
        id: 'exp-closure',
        src: ftthJointClosure,
        alt: 'Penataan core fiber optik di dalam kotak ODP/joint closure bersama mesin fusion splicer',
        caption: 'Penataan dan manajemen core serat optik pada kotak ODP/closure lapangan.',
      },
    ],
  },
  {
    id: 'practicum',
    code: 'B',
    badge: 'PRAKTIKUM & PRAKTIK TEKNIK',
    title: 'Pengalaman Praktikum dan Praktik Teknik',
    subtitle: 'Laboratorium Telekomunikasi, Antena, Jaringan Komputer & Sistem Terintegrasi',
    period: 'Selama Perkuliahan — Politeknik Negeri Semarang',
    description:
      'Pengalaman praktik laboratorium dan perancangan teknik di bidang antena, sistem IoT, jaringan komputer, serta infrastruktur fiber optik.',
    activities: [
      'Perancangan dan pembuatan antena mikrostrip.',
      'Pengarahan dan pengujian perangkat antena satelit/parabola di area praktik.',
      'Pengembangan proyek Internet of Things (IoT) terintegrasi sensor.',
      'Perancangan topologi jaringan komputer.',
      'Konfigurasi perangkat jaringan Cisco dan MikroTik.',
      'Praktik instalasi dan penyambungan kabel fiber optik.',
      'Praktik pengujian serta pemecahan masalah jaringan.',
    ],
    photos: [
      {
        id: 'prac-antenna',
        src: practicumAntennaPhoto,
        alt: 'Praktik pengaturan dan pengarahan perangkat antena parabola di Politeknik Negeri Semarang',
        caption: 'Praktik pengarahan dan pengujian sistem antena telekomunikasi di lapangan kampus.',
      },
    ],
  },
  {
    id: 'broadcasting',
    code: 'C',
    badge: 'PENYIARAN & MEDIA',
    title: 'Pengalaman Penyiaran (Broadcasting) dan Media',
    subtitle: 'Produksi Video, Pengoperasian Kamera & Liputan Wawancara',
    period: 'Proyek & Kegiatan Media Kampus',
    description:
      'Keterlibatan aktif di bidang penyiaran (broadcasting) dan dokumentasi media edukatif dalam peran teknis kamera maupun wawancara jurnalistik.',
    roles: [
      {
        number: '01',
        roleTitle: 'Juru Kamera (Camera Person) — Talkshow Edukatif',
        description:
          'Bertugas mengoperasikan kamera, mengatur komposisi pengambilan gambar (framing), serta mendokumentasikan jalannya acara talkshow edukatif.',
      },
      {
        number: '02',
        roleTitle: 'Reporter dan Pewawancara — Proyek Penyiaran',
        interviewTheme:
          'Peran dari Wakil Direktur dalam Bidang Kerja Sama, Humas, dan Sistem Informasi terhadap Kampus Berdampak.',
        description:
          'Berperan sebagai reporter dan pewawancara dalam kegiatan proyek penyiaran, melakukan wawancara langsung, menyampaikan pertanyaan sesuai tema, serta mendokumentasikan hasil liputan.',
      },
    ],
    photos: [
      {
        id: 'bc-talkshow',
        src: broadcastingTalkshowPhoto,
        alt: 'Tim produksi talkshow edukatif di studio Politeknik Negeri Semarang',
        caption: 'Dokumentasi tim produksi acara talkshow edukatif di Politeknik Negeri Semarang.',
      },
      {
        id: 'bc-interview',
        src: broadcastingInterviewPhoto,
        alt: 'Sesi wawancara proyek penyiaran bersama narasumber kampus Politeknik Negeri Semarang',
        caption: 'Sesi liputan wawancara proyek penyiaran mengenai peran kehumasan dan kerja sama kampus.',
      },
    ],
  },
];

export const PROJECTS_DATA = [
  {
    id: 'iot-health-monitoring',
    number: '01',
    name: 'IoT Patient Health Monitoring System',
    category: 'Internet of Things / Teknologi Kesehatan',
    badge: 'IOT & KESEHATAN',
    shortDesc:
      'Sistem pemantauan kesehatan pasien berbasis Internet of Things (IoT) yang mengintegrasikan sensor detak jantung dan mikrokontroler untuk memantau data kesehatan pasien secara digital.',
    fullDesc:
      'Proyek pengembangan sistem pemantauan kesehatan pasien berbasis Internet of Things (IoT). Sistem ini mengintegrasikan perangkat sensor kesehatan dan mikrokontroler untuk mengumpulkan serta memantau data kondisi pasien melalui protokol MQTT dan dashboard web secara digital agar lebih mudah diamati dan dianalisis.',
    objective:
      'Menghadirkan prototipe pemantauan kondisi kesehatan pasien yang terintegrasi secara digital menggunakan sensor, mikrokontroler, dan antarmuka pemantauan berbasis web.',
    process: [
      'Perancangan arsitektur komunikasi IoT antara sensor kesehatan, mikrokontroler, Access Point, dan broker MQTT.',
      'Integrasi pembacaan sensor untuk menangkap data kesehatan dan detak jantung pasien secara waktu nyata.',
      'Pengiriman serta visualisasi data melalui antarmuka dashboard pemantauan berbasis web.',
    ],
    highlights: [
      'Pemantauan kesehatan berbasis IoT',
      'Integrasi sensor & mikrokontroler',
      'Komunikasi data protokol MQTT',
      'Visualisasi dashboard pemantauan',
      'Prototipe teknologi kesehatan terhubung',
    ],
    technologies: ['Sensor IoT', 'Mikrokontroler', 'MQTT Broker', 'Pemantauan Data Web'],
    visualType: 'iot-health',
    photos: [
      {
        src: iotHeartMonitorPhoto,
        caption: 'Dokumentasi presentasi dan uji coba proyek IoT Patient Health Monitoring System di laboratorium.',
      },
    ],
    documentationNote: 'Dokumentasi uji coba laboratorium serta diagram arsitektur sensor, mikrokontroler, dan dashboard IoT.',
  },
  {
    id: 'water-meter-web',
    number: '02',
    name: 'Website Pencatatan Meteran Air (Water Management System)',
    category: 'Pengembangan Web / Sistem Informasi Pengelolaan Air',
    badge: 'TUGAS BESAR SEMESTER 4',
    subtitleNote: 'Tugas Besar Semester 4',
    shortDesc:
      'Website pencatatan meteran air untuk membantu pengelolaan dan pencatatan data penggunaan air pelanggan secara terstruktur melalui sistem informasi berbasis web.',
    fullDesc:
      'Proyek pengembangan website pencatatan meteran air yang dirancang untuk membantu proses pengelolaan dan pencatatan data penggunaan air pelanggan secara digital. Website ini berfokus pada pengelolaan informasi meteran air dan penyajian data pencatatan secara terstruktur sehingga proses administrasi dan pemantauan penggunaan air dapat dilakukan dengan lebih mudah.',
    objective:
      'Mempermudah pencatatan angka meteran air pelanggan dan pengelolaan informasi penggunaan air dalam format web yang rapi, responsif, dan mudah digunakan.',
    process: [
      'Identifikasi kebutuhan administrasi pencatatan meteran air pelanggan sebagai Tugas Besar Semester 4.',
      'Perancangan struktur informasi data pelanggan dan pencatatan pemakaian air.',
      'Pengembangan antarmuka web responsif untuk desktop dan ponsel pintar agar pencatatan lapangan lebih praktis.',
    ],
    highlights: [
      'Sistem pencatatan meteran air digital',
      'Pengelolaan data pemakaian air pelanggan',
      'Penyajian informasi pelanggan terstruktur',
      'Antarmuka web responsif desktop & seluler',
      'Sistem informasi berbasis web yang ramah pengguna',
    ],
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Antarmuka Web Responsif', 'Sistem Informasi'],
    visualType: 'water-web',
    photos: [
      {
        src: waterMeterWebPhoto,
        caption: 'Dokumentasi presentasi dan uji coba proyek Website Pencatatan Meteran Air.',
      },
    ],
    documentationNote: 'Simulasi antarmuka desktop & ponsel pintar untuk pencatatan data meteran air terstruktur.',
  },
  {
    id: 'fiber-optic-installation',
    number: '03',
    name: 'Instalasi Jaringan Fiber Optik (FTTH)',
    category: 'Telekomunikasi / Infrastruktur Fiber Optik',
    badge: 'INFRASTRUKTUR FTTH',
    shortDesc:
      'Implementasi pembangunan infrastruktur jaringan Fiber To The Home (FTTH) meliputi penarikan kabel, penyambungan serat optik dengan fusion splicer, pemasangan ODC/ODP, hingga troubleshooting.',
    fullDesc:
      'Proyek instalasi jaringan fiber optik yang berfokus pada pembangunan infrastruktur Fiber To The Home (FTTH). Kegiatan meliputi penarikan kabel distribusi, penyambungan serat optik (splicing), pemasangan ODC dan ODP, penataan joint closure, serta pemecahan masalah jaringan untuk mendukung konektivitas telekomunikasi pelanggan.',
    objective:
      'Membangun dan menjaga keandalan jalur distribusi optik FTTH agar konektivitas pelanggan berjalan stabil dan sesuai standar instalasi lapangan.',
    process: [
      'Penarikan dan penataan kabel distribusi serta kabel drop fiber optik di lapangan.',
      'Penyambungan inti serat optik menggunakan fusion splicer COMWAY C10S dan penataan rapi di dalam joint closure.',
      'Pemasangan Optical Distribution Cabinet (ODC) dan Optical Distribution Point (ODP), dilanjutkan aktivasi serta troubleshooting.',
    ],
    highlights: [
      'Instalasi kabel jaringan fiber optik',
      'Penyambungan serat optik (fusion splicing)',
      'Pemasangan dan penataan ODC & ODP',
      'Distribusi jaringan FTTH lapangan',
      'Pemecahan masalah dan pemeliharaan jaringan',
    ],
    technologies: ['FTTH', 'COMWAY C10S Fusion Splicer', 'ODC & ODP', 'Joint Closure', 'Troubleshooting Optik'],
    visualType: 'fiber-ftth',
  },
];

export const CERTIFICATES_DATA = [
  {
    id: 'rf-engineer',
    title: 'RF Engineer — Sertifikat Kompetensi',
    shortTitle: 'RF Engineer',
    issuer: 'LSP Telekomunikasi (BNSP)',
    date: '10 September 2025',
    category: 'Sertifikasi Kompetensi Nasional',
    pdfUrl: '/certificates/rf-engineer-lsp-telekomunikasi.pdf',
    featured: true,
    details: {
      competency: 'RF Engineer (Telekomunikasi)',
      issuerFull: 'Badan Nasional Sertifikasi Profesi (BNSP) — Lembaga Sertifikasi Profesi Telekomunikasi',
      licenseNo: 'BNSP-LSP-229-ID',
      certificateNo: '61200 2153 0002410 2025',
      registrationNo: 'No. Reg. TEL 229 00082 2025',
      certificationDate: '10 September 2025 (Jakarta)',
      validity: '3 (tiga) Tahun — Berlaku hingga 10 September 2028',
      signatory: 'Edi Warsito (Direktur LSP Telekomunikasi)',
      pages: 4,
    },
    unitsCount: 14,
  },
  {
    id: 'ccna-enterprise',
    title: 'CCNA: Enterprise Networking, Security, and Automation',
    shortTitle: 'CCNA: Enterprise Networking',
    issuer: 'Cisco Networking Academy — Politeknik Negeri Semarang',
    date: '24 Februari 2026',
    category: 'Cisco Networking Academy',
    pdfUrl: '/certificates/ccna-enterprise-networking.pdf',
    details: {
      competency: 'Enterprise Networking, Security, and Automation',
      issuerFull: 'Diselenggarakan oleh Politeknik Negeri Semarang melalui Cisco Networking Academy',
      instructor: 'Catur Budi Waluyo',
      completionDate: '24 Februari 2026',
    },
  },
  {
    id: 'ccna-srwe',
    title: 'CCNA: Switching, Routing, and Wireless Essentials',
    shortTitle: 'CCNA: Switching & Routing',
    issuer: 'Cisco Networking Academy — Politeknik Negeri Semarang',
    date: '03 Juli 2025',
    category: 'Cisco Networking Academy',
    pdfUrl: '/certificates/ccna-switching-routing-wireless.pdf',
    details: {
      competency: 'Switching, Routing, and Wireless Essentials',
      issuerFull: 'Diselenggarakan oleh Politeknik Negeri Semarang melalui Cisco Networking Academy',
      instructor: 'Ari Sriyanto Nugroho',
      completionDate: '03 Juli 2025',
    },
  },
  {
    id: 'ccna-itn',
    title: 'CCNA: Introduction to Networks',
    shortTitle: 'CCNA: Introduction to Networks',
    issuer: 'Cisco Networking Academy — Politeknik Negeri Semarang',
    date: '19 Desember 2024',
    category: 'Cisco Networking Academy',
    pdfUrl: '/certificates/ccna-introduction-to-networks.pdf',
    details: {
      competency: 'Introduction to Networks',
      issuerFull: 'Diselenggarakan oleh Politeknik Negeri Semarang melalui Cisco Networking Academy',
      instructor: 'Catur Budi Waluyo',
      completionDate: '19 Desember 2024',
    },
  },
];
