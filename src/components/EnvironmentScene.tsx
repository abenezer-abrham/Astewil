import type { WeatherSceneId } from '../types';

interface Props {
  scene: WeatherSceneId;
  compact?: boolean;
}

/**
 * Refined, editorial Ethiopian outdoor landscapes:
 * - Highland ridges, tall slender eucalyptus trees, terraced hills
 * - Local plastered residential homes with corrugated tin roofs
 * - Acacia trees for Bega/Rift Valley settings
 * - Subtle CSS-animated mist, rainfall, ripples, sun rays & wind lines
 */
export function EnvironmentScene({ scene, compact = false }: Props) {
  return (
    <svg
      viewBox="0 0 640 480"
      preserveAspectRatio="xMidYMid slice"
      style={{ width: '100%', height: '100%', display: 'block' }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`sky-${scene}`} x1="0" y1="0" x2="0" y2="1">
          {scene === 'cold-highlands' && (
            <>
              <stop offset="0%" stopColor="#6B93B2" />
              <stop offset="52%" stopColor="#A9C8DC" />
              <stop offset="100%" stopColor="#E1EFF5" />
            </>
          )}
          {scene === 'sunny-neighborhood' && (
            <>
              <stop offset="0%" stopColor="#72B2CE" />
              <stop offset="60%" stopColor="#C8E4EC" />
              <stop offset="100%" stopColor="#F8EED3" />
            </>
          )}
          {scene === 'rainy-kiremt' && (
            <>
              <stop offset="0%" stopColor="#5D747A" />
              <stop offset="55%" stopColor="#83999E" />
              <stop offset="100%" stopColor="#B1C2C4" />
            </>
          )}
          {scene === 'breezy-bega' && (
            <>
              <stop offset="0%" stopColor="#94B6C4" />
              <stop offset="52%" stopColor="#E4DCC4" />
              <stop offset="100%" stopColor="#F4E6C5" />
            </>
          )}
          {scene === 'hot-lowlands' && (
            <>
              <stop offset="0%" stopColor="#D6A962" />
              <stop offset="45%" stopColor="#F2CE8A" />
              <stop offset="100%" stopColor="#FAF0D4" />
            </>
          )}
          {scene === 'highland-dusk' && (
            <>
              <stop offset="0%" stopColor="#1D3640" />
              <stop offset="50%" stopColor="#35585F" />
              <stop offset="100%" stopColor="#7D7B73" />
            </>
          )}
        </linearGradient>
      </defs>

      {/* Sky */}
      <rect width="640" height="480" fill={`url(#sky-${scene})`} />

      {/* Celestial bodies & clouds */}
      {scene === 'sunny-neighborhood' && (
        <g style={{ transformOrigin: '520px 88px', animation: 'sunPulse 4.5s ease-in-out infinite' }}>
          <circle cx="520" cy="88" r="68" fill="#F5D77A" fillOpacity="0.28" />
          <circle cx="520" cy="88" r="44" fill="#EBC04C" fillOpacity="0.55" />
          <circle cx="520" cy="88" r="32" fill="#F7DC7E" />
        </g>
      )}

      {scene === 'hot-lowlands' && (
        <g style={{ transformOrigin: '495px 96px', animation: 'sunPulse 3.8s ease-in-out infinite' }}>
          <circle cx="495" cy="96" r="84" fill="#FFF3C4" fillOpacity="0.34" />
          <circle cx="495" cy="96" r="48" fill="#F7CE5B" fillOpacity="0.7" />
          <circle cx="495" cy="96" r="36" fill="#FFF6CE" />
        </g>
      )}

      {scene === 'highland-dusk' && (
        <g>
          <path d="M518 60a22 22 0 1 0 18 32 17 17 0 1 1-18-32z" fill="#F7E6A8" />
          <circle cx="110" cy="64" r="1.7" fill="#FFFDF8" fillOpacity="0.75" />
          <circle cx="240" cy="48" r="1.4" fill="#FFFDF8" fillOpacity="0.65" />
          <circle cx="410" cy="70" r="1.8" fill="#FFFDF8" fillOpacity="0.7" />
          <circle cx="575" cy="118" r="1.4" fill="#FFFDF8" fillOpacity="0.6" />
        </g>
      )}

      {(scene === 'rainy-kiremt' || scene === 'highland-dusk') && (
        <g opacity={scene === 'rainy-kiremt' ? 0.9 : 0.45}>
          <path d="M40 96c0-20 18-34 40-34 10-22 38-34 64-24 18-16 52-14 68 8 24 0 42 18 42 40 0 14-8 24-22 26H62c-14-2-22-8-22-16z" fill={scene === 'rainy-kiremt' ? '#4F6368' : '#2C424A'} />
          <path d="M310 108c0-18 16-30 34-30 12-20 40-28 66-18 22-16 56-10 70 12 24 2 42 16 42 36 0 12-10 22-24 22H334c-14 0-24-10-24-22z" fill={scene === 'rainy-kiremt' ? '#586E74' : '#314B52'} />
        </g>
      )}

      {(scene === 'cold-highlands' || scene === 'breezy-bega') && (
        <g fill={scene === 'cold-highlands' ? '#F2F8FC' : '#FFFDF8'} fillOpacity={scene === 'cold-highlands' ? 0.72 : 0.58}>
          <path d="M70 98c0-14 14-24 30-24 8-14 28-20 46-12 16-8 38 0 44 16 14 2 24 10 24 22H70z" />
          <path d="M380 86c0-12 12-20 26-20 10-14 30-16 46-6 14-6 34 2 38 16 10 2 18 8 18 16H380z" />
        </g>
      )}

      {/* Distant Ethiopian Highlands / Rift Valley Ridges */}
      {scene === 'hot-lowlands' ? (
        <>
          <path d="M0 290 L110 225 L195 258 L315 205 L440 250 L545 212 L640 260 L640 480 L0 480 Z" fill="#C99962" />
          <path d="M0 315 Q160 278 330 310 T640 292 L640 480 L0 480 Z" fill="#B68049" />
          {/* Rift Valley shallow lake glint */}
          <path d="M180 340 Q320 330 460 344 Q320 356 180 340 Z" fill="#A9CDD4" fillOpacity="0.55" />
        </>
      ) : (
        <>
          <path
            d="M0 260 Q95 182 210 232 T430 198 T640 236 L640 480 L0 480 Z"
            fill={
              scene === 'cold-highlands'
                ? '#5C7E96'
                : scene === 'rainy-kiremt'
                  ? '#5B7670'
                  : scene === 'highland-dusk'
                    ? '#23403D'
                    : scene === 'breezy-bega'
                      ? '#9CA589'
                      : '#7FA592'
            }
          />
          <path
            d="M0 298 Q140 238 290 278 T640 258 L640 480 L0 480 Z"
            fill={
              scene === 'cold-highlands'
                ? '#3C5E73'
                : scene === 'rainy-kiremt'
                  ? '#3E5E53'
                  : scene === 'highland-dusk'
                    ? '#1C3631'
                    : scene === 'breezy-bega'
                      ? '#7D8B60'
                      : '#4D8067'
            }
          />
        </>
      )}

      {/* Mist bands for cold highlands */}
      {(scene === 'cold-highlands' || scene === 'highland-dusk') && (
        <g style={{ animation: 'mistDrift 9s ease-in-out infinite' }}>
          <ellipse cx="180" cy="285" rx="235" ry="30" fill="#EDF5FA" fillOpacity={scene === 'cold-highlands' ? 0.68 : 0.16} />
          <ellipse cx="480" cy="260" rx="225" ry="26" fill="#EDF5FA" fillOpacity={scene === 'cold-highlands' ? 0.6 : 0.12} />
          {scene === 'cold-highlands' && (
            <ellipse cx="320" cy="336" rx="310" ry="22" fill="#E6F2F8" fillOpacity="0.48" />
          )}
        </g>
      )}

      {/* Terraced field curves for breezy bega */}
      {scene === 'breezy-bega' && (
        <g fill="none" stroke="#626D47" strokeWidth="2" strokeOpacity="0.45">
          <path d="M20 315 Q160 285 310 312" />
          <path d="M60 330 Q200 302 360 326" />
          <path d="M360 310 Q490 286 630 308" />
        </g>
      )}

      {/* Midground ground slope */}
      <path
        d="M0 344 Q180 326 380 338 T640 332 L640 480 L0 480 Z"
        fill={
          scene === 'cold-highlands'
            ? '#335461'
            : scene === 'sunny-neighborhood'
              ? '#5E8A56'
              : scene === 'rainy-kiremt'
                ? '#2E4C41'
                : scene === 'breezy-bega'
                  ? '#9C8A5C'
                  : scene === 'hot-lowlands'
                    ? '#C89860'
                    : '#182E29'
        }
      />

      {/* Ethiopian residential house silhouettes */}
      {(scene === 'sunny-neighborhood' || scene === 'rainy-kiremt' || scene === 'cold-highlands' || scene === 'highland-dusk') && (
        <g>
          {/* Left plaster compound house with corrugated tin roof */}
          <rect
            x="44"
            y="272"
            width="118"
            height="72"
            rx="2"
            fill={
              scene === 'highland-dusk'
                ? '#49423B'
                : scene === 'rainy-kiremt'
                  ? '#B9AE9D'
                  : scene === 'cold-highlands'
                    ? '#CFD9DE'
                    : '#E8DCC4'
            }
          />
          <polygon
            points="32,276 103,242 174,276"
            fill={
              scene === 'rainy-kiremt'
                ? '#4F5A5B'
                : scene === 'highland-dusk'
                  ? '#2B3132'
                  : scene === 'cold-highlands'
                    ? '#5B7080'
                    : '#96493B'
            }
          />
          {scene === 'cold-highlands' && (
            <path d="M34 275 L103 243 L172 275" fill="none" stroke="#ECF5FA" strokeWidth="3.5" strokeLinecap="round" strokeOpacity="0.78" />
          )}
          {/* Door & window */}
          <rect x="66" y="298" width="24" height="46" rx="2" fill="#5D3E2B" />
          <rect
            x="108"
            y="296"
            width="30"
            height="24"
            rx="2"
            fill={scene === 'rainy-kiremt' || scene === 'highland-dusk' || scene === 'cold-highlands' ? '#F2CA6B' : '#4C7484'}
          />
          <line x1="123" y1="296" x2="123" y2="320" stroke="#5D3E2B" strokeWidth="2" />
          <line x1="108" y1="308" x2="138" y2="308" stroke="#5D3E2B" strokeWidth="2" />

          {/* Right neighborhood house */}
          <rect
            x="484"
            y="282"
            width="114"
            height="62"
            rx="2"
            fill={
              scene === 'highland-dusk'
                ? '#443E37'
                : scene === 'rainy-kiremt'
                  ? '#AEA494'
                  : scene === 'cold-highlands'
                    ? '#C5D1D8'
                    : '#DEC8AA'
            }
          />
          <polygon
            points="474,284 541,254 608,284"
            fill={
              scene === 'rainy-kiremt'
                ? '#424E50'
                : scene === 'highland-dusk'
                  ? '#282E2F'
                  : scene === 'cold-highlands'
                    ? '#4F6575'
                    : '#48685B'
            }
          />
          {scene === 'cold-highlands' && (
            <path d="M476 283 L541 255 L606 283" fill="none" stroke="#ECF5FA" strokeWidth="3.5" strokeLinecap="round" strokeOpacity="0.75" />
          )}
          <rect
            x="508"
            y="300"
            width="28"
            height="22"
            rx="2"
            fill={scene === 'rainy-kiremt' || scene === 'highland-dusk' || scene === 'cold-highlands' ? '#F2CA6B' : '#4C7484'}
          />
          <rect x="554" y="302" width="22" height="42" rx="2" fill="#5D3E2B" />

          {/* Low stone compound wall accent (sunny neighborhood) */}
          {scene === 'sunny-neighborhood' && (
            <g>
              <rect x="12" y="330" width="174" height="22" fill="#C9BFA8" />
              <rect x="12" y="328" width="174" height="4" fill="#A99B81" />
              {/* Bougainvillea blossoms */}
              <circle cx="164" cy="322" r="12" fill="#B84233" fillOpacity="0.88" />
              <circle cx="150" cy="328" r="9" fill="#CF5645" fillOpacity="0.88" />
              <circle cx="176" cy="329" r="8" fill="#A63529" fillOpacity="0.88" />
            </g>
          )}
        </g>
      )}

      {/* Tall Eucalyptus trees (signature Ethiopian highland motif!) */}
      {(scene === 'cold-highlands' || scene === 'sunny-neighborhood' || scene === 'rainy-kiremt' || scene === 'highland-dusk') && (
        <g>
          {/* Left eucalyptus pair */}
          <rect x="196" y="180" width="7" height="170" rx="3" fill="#B8AEA0" />
          <rect x="218" y="196" width="5" height="154" rx="2.5" fill="#C7BEB0" />
          <ellipse cx="199" cy="186" rx="24" ry="44" fill={scene === 'highland-dusk' ? '#173A32' : scene === 'rainy-kiremt' ? '#2C4E45' : scene === 'cold-highlands' ? '#29505C' : '#2E624F'} />
          <ellipse cx="222" cy="204" rx="18" ry="34" fill={scene === 'highland-dusk' ? '#1D443B' : scene === 'rainy-kiremt' ? '#365C52' : scene === 'cold-highlands' ? '#366875' : '#3B745D'} />

          {/* Right tall eucalyptus cluster */}
          <rect x="424" y="168" width="8" height="184" rx="3" fill="#B8AEA0" />
          <rect x="448" y="194" width="6" height="158" rx="3" fill="#CBC2B4" />
          <ellipse cx="428" cy="176" rx="26" ry="48" fill={scene === 'highland-dusk' ? '#15362E' : scene === 'rainy-kiremt' ? '#2A4B42' : scene === 'cold-highlands' ? '#264B57' : '#285946'} />
          <ellipse cx="452" cy="204" rx="20" ry="38" fill={scene === 'highland-dusk' ? '#1D433A' : scene === 'rainy-kiremt' ? '#365D53' : scene === 'cold-highlands' ? '#346470' : '#3C755F'} />
        </g>
      )}

      {/* Flat-topped Acacia trees for Bega & Rift Valley */}
      {(scene === 'breezy-bega' || scene === 'hot-lowlands') && (
        <g>
          {/* Left acacia */}
          <path d="M126 350 Q128 292 120 264 M124 300 L96 270 M124 294 L152 268" stroke="#5A3F2B" strokeWidth="7" strokeLinecap="round" fill="none" />
          <ellipse cx="122" cy="260" rx="68" ry="16" fill={scene === 'hot-lowlands' ? '#587442' : '#4E6B47'} />
          <ellipse cx="100" cy="252" rx="38" ry="10" fill={scene === 'hot-lowlands' ? '#6B894F' : '#5F7F55'} />
          {/* Right acacia */}
          <path d="M512 350 Q508 286 520 248 M513 288 L478 256 M514 282 L548 256" stroke="#5A3F2B" strokeWidth="8" strokeLinecap="round" fill="none" />
          <ellipse cx="516" cy="246" rx="82" ry="18" fill={scene === 'hot-lowlands' ? '#4F6A3B' : '#46613F'} />
          <ellipse cx="540" cy="236" rx="44" ry="11" fill={scene === 'hot-lowlands' ? '#6A874D' : '#5E7C53'} />
        </g>
      )}

      {/* Neighborhood walking path */}
      <path
        d="M0 378 Q210 364 380 372 T640 366 L640 480 L0 480 Z"
        fill={
          scene === 'rainy-kiremt'
            ? '#6D6659'
            : scene === 'cold-highlands'
              ? '#8596A1'
              : scene === 'highland-dusk'
                ? '#4A4943'
                : scene === 'hot-lowlands'
                  ? '#D8AF79'
                  : '#C7B08A'
        }
      />
      <path
        d="M0 402 Q260 390 640 404 L640 480 L0 480 Z"
        fill={
          scene === 'rainy-kiremt'
            ? '#5E584D'
            : scene === 'cold-highlands'
              ? '#70828E'
              : scene === 'highland-dusk'
                ? '#3F3E39'
                : scene === 'hot-lowlands'
                  ? '#CFA26B'
                  : '#B9A17A'
        }
      />

      {/* Golden Adey daisy accents along path edge (sunny scene only) */}
      {scene === 'sunny-neighborhood' && (
        <g>
          {[62, 82, 118, 502, 534, 578].map((x, idx) => (
            <g key={x} transform={`translate(${x}, ${360 + (idx % 2) * 8})`}>
              <line x1="0" y1="0" x2="0" y2="12" stroke="#1F4E3D" strokeWidth="1.6" />
              <circle cx="0" cy="0" r="4.5" fill="#EBC04C" />
              <circle cx="0" cy="0" r="1.8" fill="#6E4B32" />
            </g>
          ))}
        </g>
      )}

      {/* Rain puddles & ripples */}
      {scene === 'rainy-kiremt' && (
        <g>
          <ellipse cx="130" cy="428" rx="54" ry="12" fill="#8FB1B8" fillOpacity="0.58" />
          <ellipse cx="515" cy="432" rx="62" ry="13" fill="#8FB1B8" fillOpacity="0.52" />
          {!compact && (
            <>
              <ellipse
                cx="130"
                cy="428"
                rx="18"
                ry="4"
                fill="none"
                stroke="#E4F0F2"
                strokeWidth="1.5"
                style={{ transformOrigin: '130px 428px', animation: 'rippleExpand 2.2s ease-out infinite' }}
              />
              <ellipse
                cx="515"
                cy="432"
                rx="20"
                ry="4.5"
                fill="none"
                stroke="#E4F0F2"
                strokeWidth="1.5"
                style={{ transformOrigin: '515px 432px', animation: 'rippleExpand 2.6s ease-out 0.7s infinite' }}
              />
            </>
          )}
        </g>
      )}

      {/* Animated Rain streaks */}
      {(scene === 'rainy-kiremt' || (scene === 'highland-dusk' && !compact)) && (
        <g stroke="#E5F1F4" strokeWidth={scene === 'rainy-kiremt' ? 1.8 : 1.1} strokeLinecap="round" strokeOpacity={scene === 'rainy-kiremt' ? 0.65 : 0.3}>
          {[36, 88, 134, 184, 232, 286, 340, 392, 444, 496, 548, 602].map((x, idx) => (
            <line
              key={x}
              x1={x}
              y1={(idx * 37) % 120}
              x2={x - 10}
              y2={((idx * 37) % 120) + 28}
              style={
                compact
                  ? undefined
                  : {
                      animation: `rainFall ${1.1 + (idx % 4) * 0.22}s linear ${(idx * 0.17) % 1.2}s infinite`,
                    }
              }
            />
          ))}
        </g>
      )}

      {/* Animated Bega wind ribbons */}
      {scene === 'breezy-bega' && !compact && (
        <g fill="none" stroke="#FFFDF8" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.62">
          <path d="M20 180 Q90 168 150 182" style={{ animation: 'windDrift 4.8s linear infinite' }} />
          <path d="M40 245 Q110 232 180 246" style={{ animation: 'windDrift 5.6s linear 1.5s infinite' }} />
          <path d="M10 310 Q70 302 120 312" style={{ animation: 'windDrift 4.1s linear 2.6s infinite' }} />
        </g>
      )}

      {/* Cold highland crisp frosty drift & subtle icy chill atmosphere */}
      {scene === 'cold-highlands' && (
        <>
          <g fill="#F4FAFD" fillOpacity="0.82">
            {[
              { x: 52, y: 24, r: 3.4, d: 0 },
              { x: 118, y: 68, r: 2.6, d: 1.1 },
              { x: 184, y: 18, r: 3.2, d: 0.5 },
              { x: 256, y: 84, r: 2.4, d: 1.8 },
              { x: 382, y: 30, r: 3.5, d: 0.3 },
              { x: 452, y: 74, r: 2.8, d: 1.4 },
              { x: 524, y: 42, r: 3.1, d: 0.8 },
              { x: 590, y: 88, r: 2.5, d: 2.0 },
              { x: 86, y: 150, r: 2.5, d: 1.6 },
              { x: 548, y: 164, r: 2.9, d: 0.9 },
              { x: 148, y: 210, r: 2.2, d: 2.2 },
              { x: 492, y: 224, r: 2.4, d: 1.2 },
            ].map((flake, idx) => (
              <circle
                key={idx}
                cx={flake.x}
                cy={flake.y}
                r={flake.r}
                style={
                  compact
                    ? undefined
                    : {
                        animation: `frostFloat ${4.6 + (idx % 3) * 1.1}s ease-in-out ${flake.d}s infinite`,
                      }
                }
              />
            ))}
          </g>
          {/* Subtle cool chilly air ribbons along the sides */}
          {!compact && (
            <g fill="none" stroke="#EBF6FC" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.6">
              <path d="M18 192 Q66 180 118 192" style={{ animation: 'mistDrift 6.5s ease-in-out infinite' }} />
              <path d="M512 178 Q562 166 616 178" style={{ animation: 'mistDrift 7.2s ease-in-out 1.4s infinite' }} />
            </g>
          )}
          {/* Crisp subtle cool-blue frost border */}
          <rect
            x="0"
            y="0"
            width="640"
            height="480"
            fill="none"
            stroke="#DCEEF8"
            strokeWidth="22"
            strokeOpacity="0.34"
          />
        </>
      )}
    </svg>
  );
}
