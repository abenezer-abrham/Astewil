import { useState } from 'react';
import { Printer } from 'lucide-react';
import type { CharacterId, ClothingItemId } from '../types';
import { CharacterSvg, ClothingThumbnail, type CharacterMood } from './CharacterSvg';
import { ThermometerWidget } from './ThermometerWidget';

interface WorksheetDef {
  id: 'cold' | 'sunny' | 'rain' | 'wind' | 'hot' | 'dusk';
  title: string;
  tempC: number;
  mood: CharacterMood;
  skyBg: string;
  groundBg: string;
  bodyBg: string;
  items: ClothingItemId[];
}

const WORKSHEETS: WorksheetDef[] = [
  {
    id: 'cold',
    title: 'ለብርድ ቀን የሚሆኑትን ልብሶች ክበብ!',
    tempC: 7,
    mood: 'cold',
    skyBg: '#BDD6EA',
    groundBg: '#EAF2F8',
    bodyBg: '#F4F8FC',
    items: [
      'sweater',
      'sandals',
      'gloves',
      'sunglasses',
      'beanie',
      'shorts',
      'scarf',
      'tshirt',
      'coat',
      'sunhat',
      'rainboots',
      'raincoat',
      'boots',
      'pants',
      'gabi',
      'umbrella',
    ],
  },
  {
    id: 'sunny',
    title: 'ለፀሐያማ ቀን የሚሆኑትን ልብሶች ክበብ!',
    tempC: 34,
    mood: 'happy',
    skyBg: '#FBF0B7',
    groundBg: '#8FD17A',
    bodyBg: '#FCF9EE',
    items: [
      'tshirt',
      'sweater',
      'shorts',
      'gloves',
      'sunhat',
      'boots',
      'sunglasses',
      'coat',
      'sandals',
      'scarf',
      'raincoat',
      'beanie',
      'pants',
      'gabi',
      'umbrella',
      'rainboots',
    ],
  },
  {
    id: 'rain',
    title: 'ለዝናባማ ቀን የሚሆኑትን ልብሶች ክበብ!',
    tempC: 13,
    mood: 'cold',
    skyBg: '#B5C8D4',
    groundBg: '#7E9C8E',
    bodyBg: '#F1F5F7',
    items: [
      'raincoat',
      'sandals',
      'umbrella',
      'sunglasses',
      'rainboots',
      'shorts',
      'sweater',
      'sunhat',
      'scarf',
      'tshirt',
      'pants',
      'beanie',
      'gloves',
      'coat',
      'gabi',
      'boots',
    ],
  },
  {
    id: 'wind',
    title: 'ለነፋሻማ ቀን የሚሆኑትን ልብሶች ክበብ!',
    tempC: 16,
    mood: 'neutral',
    skyBg: '#D4E4E6',
    groundBg: '#C4B387',
    bodyBg: '#F7F5EE',
    items: [
      'scarf',
      'shorts',
      'coat',
      'umbrella',
      'cap',
      'sandals',
      'longsleeve',
      'rainboots',
      'sneakers',
      'tshirt',
      'pants',
      'sunglasses',
      'sweater',
      'sunhat',
      'gabi',
      'gloves',
    ],
  },
  {
    id: 'hot',
    title: 'ለሞቃት ቆላ ቀን የሚሆኑትን ልብሶች ክበብ!',
    tempC: 36,
    mood: 'happy',
    skyBg: '#FDE0A8',
    groundBg: '#D9AE73',
    bodyBg: '#FDF6EA',
    items: [
      'tshirt',
      'coat',
      'waterbottle',
      'beanie',
      'sandals',
      'sweater',
      'cap',
      'scarf',
      'sunglasses',
      'gloves',
      'shorts',
      'boots',
      'umbrella',
      'pants',
      'sunhat',
      'gabi',
    ],
  },
  {
    id: 'dusk',
    title: 'ለቀዝቃዛና ዝናባማ ምሽት የሚሆኑትን ልብሶች ክበብ!',
    tempC: 9,
    mood: 'cold',
    skyBg: '#9CB4C9',
    groundBg: '#526D63',
    bodyBg: '#F1F4F8',
    items: [
      'sweater',
      'sandals',
      'raincoat',
      'sunglasses',
      'gloves',
      'shorts',
      'rainboots',
      'sunhat',
      'scarf',
      'tshirt',
      'umbrella',
      'waterbottle',
      'pants',
      'beanie',
      'coat',
      'boots',
    ],
  },
];

function WorksheetWeatherIcon({ id }: { id: WorksheetDef['id'] }) {
  if (id === 'cold') {
    return (
      <svg viewBox="0 0 180 180" className="ws-weather-icon" aria-hidden="true">
        <g stroke="#FFFFFF" strokeWidth="10" strokeLinecap="round">
          <line x1="90" y1="22" x2="90" y2="158" />
          <line x1="31" y1="56" x2="149" y2="124" />
          <line x1="31" y1="124" x2="149" y2="56" />
        </g>
        <circle cx="90" cy="90" r="10" fill="#FFFFFF" />
      </svg>
    );
  }

  if (id === 'sunny' || id === 'hot') {
    const rayColor = id === 'hot' ? '#F29D1F' : '#F6C624';
    const sunColor = id === 'hot' ? '#FFB92E' : '#FCD034';
    return (
      <svg viewBox="0 0 180 180" className="ws-weather-icon" aria-hidden="true">
        <g stroke={rayColor} strokeWidth="7" strokeLinecap="round">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <line
              key={angle}
              x1="90"
              y1="20"
              x2="90"
              y2="38"
              transform={`rotate(${angle} 90 90)`}
            />
          ))}
        </g>
        <circle cx="90" cy="90" r="42" fill={sunColor} />
        {id === 'hot' && <circle cx="90" cy="90" r="30" fill="#FFE07D" fillOpacity="0.65" />}
      </svg>
    );
  }

  if (id === 'rain') {
    return (
      <svg viewBox="0 0 180 180" className="ws-weather-icon" aria-hidden="true">
        <path
          d="M36 96c0-18 14-31 32-31 9-19 32-28 53-18 16-12 42-6 49 16 14 2 24 14 24 28 0 12-9 21-22 21H54c-11 0-18-7-18-16z"
          transform="translate(-14, -4) scale(0.92)"
          fill="#627B8A"
        />
        <g stroke="#2F80BA" strokeWidth="7" strokeLinecap="round">
          <line x1="60" y1="118" x2="50" y2="146" />
          <line x1="94" y1="118" x2="84" y2="152" />
          <line x1="126" y1="118" x2="116" y2="144" />
        </g>
      </svg>
    );
  }

  if (id === 'wind') {
    return (
      <svg viewBox="0 0 180 180" className="ws-weather-icon" aria-hidden="true">
        <g fill="none" stroke="#FFFFFF" strokeWidth="8.5" strokeLinecap="round">
          <path d="M22 68 H118 C134 68 140 50 126 42 C114 36 104 46 108 54" />
          <path d="M16 96 H138 C154 96 158 116 142 122 C130 126 122 118 124 110" />
          <path d="M36 124 H96" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 180 180" className="ws-weather-icon" aria-hidden="true">
      <path d="M104 34a46 46 0 1 0 38 72 36 36 0 1 1-38-72z" fill="#FBE592" />
      <circle cx="48" cy="52" r="5" fill="#FFFFFF" />
      <circle cx="144" cy="48" r="4" fill="#FFFFFF" />
      <circle cx="62" cy="140" r="3.5" fill="#FFFFFF" />
    </svg>
  );
}

const SNOW_DOTS = [
  { x: 18, y: 18, r: 4.2 },
  { x: 94, y: 26, r: 3.6 },
  { x: 162, y: 14, r: 5 },
  { x: 245, y: 34, r: 4 },
  { x: 356, y: 22, r: 4.5 },
  { x: 438, y: 58, r: 4 },
  { x: 520, y: 18, r: 4.6 },
  { x: 604, y: 36, r: 4.2 },
  { x: 682, y: 24, r: 3.5 },
  { x: 750, y: 54, r: 4.8 },
  { x: 68, y: 108, r: 4.5 },
  { x: 142, y: 138, r: 3.8 },
  { x: 288, y: 122, r: 4.4 },
  { x: 382, y: 148, r: 5 },
  { x: 492, y: 112, r: 3.8 },
  { x: 632, y: 136, r: 4.6 },
  { x: 734, y: 128, r: 3.8 },
  { x: 22, y: 170, r: 4.2 },
  { x: 454, y: 178, r: 4.2 },
  { x: 572, y: 166, r: 3.6 },
  { x: 696, y: 174, r: 4.4 },
];

export function PrintablePage() {
  const [packMode, setPackMode] = useState<'core' | 'all'>('core');
  const [character, setCharacter] = useState<CharacterId>('selam');

  const sheets = packMode === 'core' ? WORKSHEETS.slice(0, 2) : WORKSHEETS;

  return (
    <main className="print-page-wrap" aria-label="የሚታተም የወረቀት ጨዋታ">
      {/* Screen-only toolbar */}
      <section className="print-toolbar no-print">
        <div>
          <h1>የሚታተም መልመጃ ወረቀት (A4)</h1>
          <p>ልጆች የሚስማሙትን ልብሶች በእርሳስ የሚያከብቡበት ስዕላዊ ገጾች — ከጨዋታው ትክክለኛ ስዕሎች ጋር።</p>
        </div>

        <div className="print-toolbar-controls">
          <div className="ws-toggle-group" role="group" aria-label="የገጽ ብዛት">
            <button
              type="button"
              className={`ws-toggle-btn ${packMode === 'core' ? 'active' : ''}`}
              onClick={() => setPackMode('core')}
            >
              ብርድና ፀሐይ (2 ገጽ)
            </button>
            <button
              type="button"
              className={`ws-toggle-btn ${packMode === 'all' ? 'active' : ''}`}
              onClick={() => setPackMode('all')}
            >
              ሁሉም ወቅቶች (6 ገጽ)
            </button>
          </div>

          <div className="ws-toggle-group" role="group" aria-label="ገጸ-ባሕርይ">
            <button
              type="button"
              className={`ws-toggle-btn ${character === 'selam' ? 'active' : ''}`}
              onClick={() => setCharacter('selam')}
            >
              ሰላም
            </button>
            <button
              type="button"
              className={`ws-toggle-btn ${character === 'dawit' ? 'active' : ''}`}
              onClick={() => setCharacter('dawit')}
            >
              ዳዊት
            </button>
          </div>

          <button
            type="button"
            className="action-btn accent print-cta-btn"
            onClick={() => window.print()}
          >
            <Printer size={18} />
            <span>አትም / PDF አስቀምጥ</span>
          </button>
        </div>
      </section>

      {sheets.map((ws) => (
        <section
          key={ws.id}
          className="ws-sheet"
          style={{ backgroundColor: ws.bodyBg }}
        >
          {/* Top Ethiopian block border */}
          <div className="ws-ethio-border" aria-hidden="true" />

          {/* Scene Header Banner */}
          <div className="ws-banner" style={{ backgroundColor: ws.skyBg }}>
            {(ws.id === 'cold' || ws.id === 'dusk') && (
              <svg
                viewBox="0 0 800 220"
                preserveAspectRatio="xMidYMid slice"
                className="ws-snow-bg"
                aria-hidden="true"
              >
                {SNOW_DOTS.map((d, i) => (
                  <circle
                    key={i}
                    cx={d.x}
                    cy={d.y}
                    r={d.r}
                    fill="#FFFFFF"
                    fillOpacity={ws.id === 'cold' ? 0.85 : 0.45}
                  />
                ))}
              </svg>
            )}

            <div className="ws-banner-inner">
              <div className="ws-thermo-col">
                <ThermometerWidget tempC={ws.tempC} />
              </div>

              <div className="ws-char-col">
                <CharacterSvg character={character} worn={[]} mood={ws.mood} />
              </div>

              <div className="ws-icon-col">
                <WorksheetWeatherIcon id={ws.id} />
              </div>
            </div>
          </div>

          {/* Ground horizon strip */}
          <div className="ws-ground-strip" style={{ backgroundColor: ws.groundBg }} />

          {/* Main Worksheet Content */}
          <div className="ws-body">
            <h2 className="ws-title">{ws.title}</h2>

            <div className="ws-grid">
              {ws.items.map((itemId, idx) => (
                <div key={`${ws.id}-${itemId}-${idx}`} className="ws-card">
                  <ClothingThumbnail itemId={itemId} />
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Ethiopian block border */}
          <div className="ws-ethio-border" aria-hidden="true" />
        </section>
      ))}
    </main>
  );
}
