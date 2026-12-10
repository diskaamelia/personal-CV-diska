export default function ProjectVisual({ project, compact = false, preferDiagram = false }) {
  if (project.visualType === 'iot-health') {
    if (!preferDiagram && project.photos?.[0]?.src) {
      return (
        <img
          src={project.photos[0].src}
          alt={project.photos[0].caption || project.name}
          loading="lazy"
          style={{ objectPosition: 'center 42%' }}
        />
      );
    }

    return (
      <svg
        viewBox="0 0 560 350"
        width="100%"
        height="100%"
        role="img"
        aria-label="Ilustrasi arsitektur sistem IoT Patient Health Monitoring dengan sensor, mikrokontroler, dan dashboard digital"
        style={{ background: '#033807', display: 'block' }}
      >
        <defs>
          <pattern id="iotDots" width="20" height="20" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.2" fill="rgba(208,208,240,0.16)" />
          </pattern>
        </defs>
        <rect width="560" height="350" fill="url(#iotDots)" />

        {/* Node Sensor */}
        <g transform="translate(28, 86)">
          <rect width="128" height="154" rx="14" fill="#D0D0F0" stroke="#252A85" strokeWidth="2.5" />
          <text x="14" y="26" fill="#252A85" fontSize="11" fontWeight="700" fontFamily="Space Mono, monospace">
            SENSOR MEDIS
          </text>
          <rect x="16" y="42" width="96" height="54" rx="8" fill="#006008" stroke="#252A85" strokeWidth="2" />
          <path
            d="M24 72 L40 72 L48 52 L58 88 L68 62 L76 72 L102 72"
            fill="none"
            stroke="#F1E66A"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="16" y="108" width="96" height="30" rx="6" fill="#F8F8F2" />
          <text x="20" y="127" fill="#252A85" fontSize="9.5" fontWeight="700" fontFamily="Space Mono, monospace">
            DETAK JANTUNG
          </text>
        </g>

        <path d="M156 164 H202" stroke="#F1E66A" strokeWidth="4" strokeDasharray="6 4" />

        {/* Node Mikrokontroler */}
        <g transform="translate(202, 74)">
          <rect width="136" height="178" rx="14" fill="#F1E66A" stroke="#252A85" strokeWidth="2.5" />
          <text x="12" y="26" fill="#252A85" fontSize="10.5" fontWeight="700" fontFamily="Space Mono, monospace">
            MIKROKONTROLER
          </text>
          <rect x="26" y="46" width="84" height="84" rx="8" fill="#252A85" />
          <rect x="42" y="62" width="52" height="52" rx="4" fill="#D0D0F0" />
          <text x="49" y="92" fill="#252A85" fontSize="12" fontWeight="700" fontFamily="Space Mono, monospace">
            MCU
          </text>
          <text x="16" y="154" fill="#252A85" fontSize="10" fontWeight="700" fontFamily="Space Mono, monospace">
            PROSES DATA IOT
          </text>
        </g>

        <path d="M338 164 H378" stroke="#EFA58E" strokeWidth="4" strokeDasharray="6 4" />

        {/* Dashboard Pemantauan */}
        <g transform="translate(378, 52)">
          <rect width="154" height="226" rx="14" fill="#F8F8F2" stroke="#252A85" strokeWidth="2.5" />
          <rect x="12" y="14" width="130" height="26" rx="6" fill="#252A85" />
          <text x="20" y="31" fill="#F1E66A" fontSize="9.5" fontWeight="700" fontFamily="Space Mono, monospace">
            DASHBOARD IOT
          </text>
          <rect x="14" y="54" width="126" height="62" rx="8" fill="#D0D0F0" stroke="#252A85" strokeWidth="1.5" />
          <polyline
            points="22,96 42,84 62,92 84,68 106,80 130,66"
            fill="none"
            stroke="#006008"
            strokeWidth="3"
          />
          <rect x="14" y="128" width="58" height="40" rx="6" fill="#EFA58E" stroke="#252A85" strokeWidth="1.5" />
          <rect x="82" y="128" width="58" height="40" rx="6" fill="#F1E66A" stroke="#252A85" strokeWidth="1.5" />
          <text x="20" y="152" fill="#252A85" fontSize="9" fontWeight="700" fontFamily="Space Mono, monospace">
            SENSOR 1
          </text>
          <text x="88" y="152" fill="#252A85" fontSize="9" fontWeight="700" fontFamily="Space Mono, monospace">
            SENSOR 2
          </text>
          <rect x="14" y="178" width="126" height="32" rx="6" fill="#006008" />
          <text x="20" y="198" fill="#F8F8F2" fontSize="9" fontWeight="700" fontFamily="Space Mono, monospace">
            MONITOR PASIEN
          </text>
        </g>

        {!compact && (
          <text x="28" y="324" fill="#F1E66A" fontSize="11" fontWeight="700" fontFamily="Space Mono, monospace">
            ARSITEKTUR KESEHATAN TERHUBUNG &bull; SENSOR + MCU + MQTT
          </text>
        )}
      </svg>
    );
  }

  if (project.visualType === 'water-web') {
    if (!preferDiagram && project.photos?.[0]?.src) {
      return (
        <img
          src={project.photos[0].src}
          alt={project.photos[0].caption || project.name}
          loading="lazy"
          style={{ objectPosition: 'center 38%' }}
        />
      );
    }

    return (
      <svg
        viewBox="0 0 560 350"
        width="100%"
        height="100%"
        role="img"
        aria-label="Mockup desktop dan ponsel pintar Website Pencatatan Meteran Air"
        style={{ background: '#252A85', display: 'block' }}
      >
        <rect width="560" height="350" fill="#252A85" />
        {/* Mockup Browser Desktop */}
        <g transform="translate(24, 34)">
          <rect width="374" height="258" rx="12" fill="#F8F8F2" stroke="#F1E66A" strokeWidth="2.5" />
          <rect width="374" height="32" rx="12" fill="#D0D0F0" />
          <circle cx="18" cy="16" r="5" fill="#EFA58E" />
          <circle cx="34" cy="16" r="5" fill="#F1E66A" />
          <circle cx="50" cy="16" r="5" fill="#006008" />
          <text x="72" y="20" fill="#252A85" fontSize="10" fontWeight="700" fontFamily="Space Mono, monospace">
            PENCATATAN METERAN AIR
          </text>

          <rect x="16" y="46" width="342" height="38" rx="8" fill="#006008" />
          <text x="28" y="69" fill="#F1E66A" fontSize="11" fontWeight="700" fontFamily="Space Grotesk, sans-serif">
            SISTEM PENCATATAN DATA METERAN AIR PELANGGAN
          </text>

          <rect x="16" y="96" width="342" height="26" rx="4" fill="#D0D0F0" />
          <text x="26" y="113" fill="#252A85" fontSize="9.5" fontWeight="700" fontFamily="Space Mono, monospace">
            NO. METER  |  PELANGGAN  |  AWAL  |  AKHIR  |  M3
          </text>

          {[0, 1, 2, 3].map((row) => (
            <g key={row} transform={`translate(16, ${128 + row * 28})`}>
              <rect
                width="342"
                height="22"
                rx="4"
                fill={row % 2 === 0 ? '#FFFFFF' : '#E2E2F8'}
                stroke="rgba(37,42,133,0.18)"
              />
              <rect x="10" y="7" width="54" height="8" rx="3" fill="#252A85" opacity="0.65" />
              <rect x="86" y="7" width="84" height="8" rx="3" fill="#006008" opacity="0.7" />
              <rect x="188" y="7" width="38" height="8" rx="3" fill="#EFA58E" />
              <rect x="240" y="7" width="38" height="8" rx="3" fill="#F1E66A" />
              <rect x="294" y="7" width="34" height="8" rx="3" fill="#252A85" />
            </g>
          ))}
        </g>

        {/* Mockup Seluler */}
        <g transform="translate(382, 74)">
          <rect width="152" height="244" rx="18" fill="#F8F8F2" stroke="#EFA58E" strokeWidth="3" />
          <rect x="46" y="10" width="60" height="6" rx="3" fill="#252A85" />
          <rect x="12" y="28" width="128" height="44" rx="8" fill="#006008" />
          <text x="22" y="48" fill="#F1E66A" fontSize="9" fontWeight="700" fontFamily="Space Mono, monospace">
            METERAN AIR
          </text>
          <text x="22" y="62" fill="#F8F8F2" fontSize="8.5" fontFamily="DM Sans, sans-serif">
            Input Data Pelanggan
          </text>
          <rect x="12" y="84" width="128" height="28" rx="6" fill="#D0D0F0" />
          <rect x="12" y="120" width="128" height="28" rx="6" fill="#D0D0F0" />
          <rect x="12" y="156" width="128" height="28" rx="6" fill="#D0D0F0" />
          <rect x="12" y="196" width="128" height="32" rx="16" fill="#F1E66A" stroke="#252A85" strokeWidth="1.5" />
          <text x="36" y="216" fill="#252A85" fontSize="9.5" fontWeight="700" fontFamily="Space Mono, monospace">
            SIMPAN DATA
          </text>
        </g>

        <rect x="24" y="306" width="210" height="24" rx="12" fill="#F1E66A" />
        <text x="38" y="322" fill="#252A85" fontSize="10" fontWeight="700" fontFamily="Space Mono, monospace">
          TUGAS BESAR SEMESTER 4
        </text>
      </svg>
    );
  }

  if (!project.photos?.[0]?.src) {
    return null;
  }

  return (
    <img
      src={project.photos[0].src}
      alt={project.photos[0].caption || project.name}
      loading="lazy"
    />
  );
}
