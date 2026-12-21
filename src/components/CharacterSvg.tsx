import type { CharacterId, ClothingItemId } from '../types';
import { CLOTHING_ITEMS } from '../data/clothing';

export type CharacterMood = 'neutral' | 'happy' | 'cold' | 'warm' | 'celebrating' | 'thinking';

interface CharacterSvgProps {
  character: CharacterId;
  worn: ClothingItemId[];
  mood?: CharacterMood;
}

/**
 * Compact geometric Ethiopian tibeb diamond row helper
 */
function TibebDiamonds({
  x,
  y,
  count,
  step = 11,
  size = 3.2,
  fill = '#EBC04C',
  accent = '#B84233',
}: {
  x: number;
  y: number;
  count: number;
  step?: number;
  size?: number;
  fill?: string;
  accent?: string;
}) {
  return (
    <g>
      {Array.from({ length: count }).map((_, i) => {
        const cx = x + i * step;
        return (
          <g key={i}>
            <polygon
              points={`${cx},${y - size} ${cx + size},${y} ${cx},${y + size} ${cx - size},${y}`}
              fill={fill}
            />
            <circle cx={cx} cy={y} r={size * 0.34} fill={accent} />
          </g>
        );
      })}
    </g>
  );
}

/**
 * Shared clothing layer renderer — used BOTH directly on the character
 * AND inside cropped 1:1 clothing selection cards so artwork always matches.
 */
function renderClothingLayer(itemId: ClothingItemId, worn: ClothingItemId[] = []) {
  switch (itemId) {
    /* ---------- BOTTOMS ---------- */
    case 'shorts':
      return (
        <g>
          <path
            d="M138 264 L222 264 L226 320 L185 320 L180 296 L175 320 L134 320 Z"
            fill="#2E4C5E"
            stroke="#1F3440"
            strokeWidth="1.5"
          />
          <rect x="138" y="264" width="84" height="9" rx="3" fill="#233B49" />
          {/* Subtle woven tibeb hem trim */}
          <rect x="135" y="311" width="40" height="5" fill="#1F4E3D" />
          <line x1="135" y1="313.5" x2="175" y2="313.5" stroke="#EBC04C" strokeWidth="1.8" strokeDasharray="4 3" />
          <rect x="185" y="311" width="40" height="5" fill="#1F4E3D" />
          <line x1="185" y1="313.5" x2="225" y2="313.5" stroke="#EBC04C" strokeWidth="1.8" strokeDasharray="4 3" />
          <line x1="180" y1="273" x2="180" y2="294" stroke="#1B2E39" strokeWidth="1.6" />
        </g>
      );

    case 'pants':
      return (
        <g>
          <path
            d="M137 264 L223 264 L221 384 L188 384 L180 302 L172 384 L139 384 Z"
            fill="#3B4D5C"
            stroke="#24313B"
            strokeWidth="1.5"
          />
          <rect x="137" y="264" width="86" height="10" rx="3" fill="#2B3945" />
          {/* Woven Ethiopian belt accent */}
          <line x1="139" y1="269" x2="221" y2="269" stroke="#D9A426" strokeWidth="2" strokeDasharray="6 4" />
          {/* Habesha tibeb ankle cuff trim */}
          <rect x="139" y="372" width="33" height="6" fill="#1F4E3D" />
          <line x1="139" y1="375" x2="172" y2="375" stroke="#EBC04C" strokeWidth="1.6" strokeDasharray="4 3" />
          <rect x="188" y="372" width="33" height="6" fill="#1F4E3D" />
          <line x1="188" y1="375" x2="221" y2="375" stroke="#EBC04C" strokeWidth="1.6" strokeDasharray="4 3" />
          <line x1="180" y1="274" x2="180" y2="298" stroke="#24313B" strokeWidth="1.5" />
        </g>
      );

    /* ---------- FEET ---------- */
    case 'sandals':
      return (
        <g>
          {/* Classic hand-stitched Ethiopian leather sandals */}
          <rect x="128" y="399" width="48" height="10" rx="5" fill="#5D3A23" />
          <rect x="130" y="397" width="44" height="3" rx="1.5" fill="#8C5B38" />
          <path d="M134 399 Q152 383 170 399" fill="none" stroke="#9D6A43" strokeWidth="4.8" strokeLinecap="round" />
          <path d="M142 390 L164 399" stroke="#C9966B" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M158 390 L140 399" stroke="#C9966B" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="152" cy="390" r="2.6" fill="#EBC04C" stroke="#7A560A" strokeWidth="0.9" />
          {/* Right sandal */}
          <rect x="184" y="399" width="48" height="10" rx="5" fill="#5D3A23" />
          <rect x="186" y="397" width="44" height="3" rx="1.5" fill="#8C5B38" />
          <path d="M190 399 Q208 383 226 399" fill="none" stroke="#9D6A43" strokeWidth="4.8" strokeLinecap="round" />
          <path d="M218 390 L196 399" stroke="#C9966B" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M202 390 L220 399" stroke="#C9966B" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="208" cy="390" r="2.6" fill="#EBC04C" stroke="#7A560A" strokeWidth="0.9" />
        </g>
      );

    case 'sneakers':
      return (
        <g>
          {/* Left cream canvas sneaker with subtle tibeb heel stripe */}
          <path d="M126 402 C126 384 146 381 174 384 L176 404 C176 408 172 410 166 410 L132 410 C127 410 126 406 126 402 Z" fill="#F7F3EA" stroke="#232624" strokeWidth="1.6" />
          <path d="M126 403 L176 403 L176 408 C176 410 172 411 168 411 L132 411 C128 411 126 409 126 403 Z" fill="#1F4E3D" />
          <path d="M132 396 L172 396" stroke="#EBC04C" strokeWidth="2.2" />
          <path d="M132 399 L172 399" stroke="#B84233" strokeWidth="1.8" />
          <path d="M144 386 L158 389 M146 391 L160 394" stroke="#B84233" strokeWidth="2.2" strokeLinecap="round" />
          {/* Right sneaker */}
          <path d="M234 402 C234 384 214 381 186 384 L184 404 C184 408 188 410 194 410 L228 410 C233 410 234 406 234 402 Z" fill="#F7F3EA" stroke="#232624" strokeWidth="1.6" />
          <path d="M234 403 L184 403 L184 408 C184 410 188 411 192 411 L228 411 C232 411 234 409 234 403 Z" fill="#1F4E3D" />
          <path d="M188 396 L228 396" stroke="#EBC04C" strokeWidth="2.2" />
          <path d="M188 399 L228 399" stroke="#B84233" strokeWidth="1.8" />
          <path d="M216 386 L202 389 M214 391 L200 394" stroke="#B84233" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      );

    case 'boots':
      return (
        <g>
          {/* Left warm leather boot with woven tibeb collar */}
          <path d="M135 364 L175 364 L176 390 L177 408 L123 408 C123 396 129 390 135 388 Z" fill="#6E4B32" stroke="#452D1C" strokeWidth="1.6" />
          <rect x="133" y="362" width="44" height="10" rx="3" fill="#1F4E3D" stroke="#133328" strokeWidth="1" />
          <TibebDiamonds x={140} y={367} count={4} step={9.5} size={2.6} />
          <rect x="123" y="404" width="54" height="7" rx="3" fill="#3B2618" />
          {/* Right warm boot */}
          <path d="M225 364 L185 364 L184 390 L183 408 L237 408 C237 396 231 390 225 388 Z" fill="#6E4B32" stroke="#452D1C" strokeWidth="1.6" />
          <rect x="183" y="362" width="44" height="10" rx="3" fill="#1F4E3D" stroke="#133328" strokeWidth="1" />
          <TibebDiamonds x={190} y={367} count={4} step={9.5} size={2.6} />
          <rect x="183" y="404" width="54" height="7" rx="3" fill="#3B2618" />
        </g>
      );

    case 'rainboots':
      return (
        <g>
          {/* Left yellow rainboot with crisp tibeb cuff trim */}
          <path d="M135 358 L175 358 L176 390 L177 409 L122 409 C122 395 129 389 135 387 Z" fill="#D9A426" stroke="#8F690F" strokeWidth="1.6" />
          <rect x="133" y="356" width="44" height="9" rx="2.5" fill="#1F4E3D" />
          <line x1="134" y1="360.5" x2="176" y2="360.5" stroke="#B84233" strokeWidth="2.2" strokeDasharray="5 3" />
          <rect x="122" y="404" width="55" height="7" rx="3" fill="#1F4E3D" />
          <path d="M144 372 L144 388" stroke="#FFFDF8" strokeWidth="2.5" strokeOpacity="0.45" strokeLinecap="round" />
          {/* Right yellow rainboot */}
          <path d="M225 358 L185 358 L184 390 L183 409 L238 409 C238 395 231 389 225 387 Z" fill="#D9A426" stroke="#8F690F" strokeWidth="1.6" />
          <rect x="183" y="356" width="44" height="9" rx="2.5" fill="#1F4E3D" />
          <line x1="184" y1="360.5" x2="226" y2="360.5" stroke="#B84233" strokeWidth="2.2" strokeDasharray="5 3" />
          <rect x="183" y="404" width="55" height="7" rx="3" fill="#1F4E3D" />
          <path d="M216 372 L216 388" stroke="#FFFDF8" strokeWidth="2.5" strokeOpacity="0.45" strokeLinecap="round" />
        </g>
      );

    /* ---------- INNER TOPS ---------- */
    case 'tshirt':
      return (
        <g>
          {/* Handwoven shemma-inspired cream cotton tee */}
          <path d="M134 166 L108 192 L124 208 L142 192 Z" fill="#FAF5E8" stroke="#C8BFA8" strokeWidth="1.4" />
          <path d="M226 166 L252 192 L236 208 L218 192 Z" fill="#FAF5E8" stroke="#C8BFA8" strokeWidth="1.4" />
          {/* Sleeve edge tibeb trim */}
          <path d="M109 193 L125 207" stroke="#1F4E3D" strokeWidth="4" />
          <path d="M111 195 L123 205" stroke="#EBC04C" strokeWidth="1.6" strokeDasharray="3 2" />
          <path d="M251 193 L235 207" stroke="#1F4E3D" strokeWidth="4" />
          <path d="M249 195 L237 205" stroke="#EBC04C" strokeWidth="1.6" strokeDasharray="3 2" />
          {/* Torso */}
          <path d="M134 166 C152 161 168 159 180 159 C192 159 208 161 226 166 L225 270 L135 270 Z" fill="#FFFDF6" stroke="#C8BFA8" strokeWidth="1.5" />
          {/* Subtle vertical front Habesha placket */}
          <rect x="174" y="166" width="12" height="52" rx="2" fill="#1F4E3D" />
          <line x1="180" y1="170" x2="180" y2="215" stroke="#EBC04C" strokeWidth="2.2" strokeDasharray="4 3" />
          <circle cx="180" cy="218" r="2.5" fill="#B84233" />
          {/* Bottom hem tibeb border */}
          <rect x="135" y="256" width="90" height="10" fill="#1F4E3D" />
          <TibebDiamonds x={144} y={261} count={7} step={12} size={2.8} />
          <line x1="135" y1="268" x2="225" y2="268" stroke="#B84233" strokeWidth="2.5" />
          {/* Collar */}
          <path d="M161 161 Q180 176 199 161" fill="none" stroke="#1F4E3D" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      );

    case 'longsleeve':
      return (
        <g>
          {/* Modern Habesha tunic / Yeha-inspired woven cotton shirt */}
          <path d="M134 166 L94 252 L114 260 L142 194 Z" fill="#FAF5E8" stroke="#C8BFA8" strokeWidth="1.4" />
          <path d="M226 166 L266 252 L246 260 L218 194 Z" fill="#FAF5E8" stroke="#C8BFA8" strokeWidth="1.4" />
          {/* Woven tibeb sleeve cuffs */}
          <rect x="92" y="247" width="23" height="9" rx="2" transform="rotate(22 103 251)" fill="#1F4E3D" />
          <line x1="95" y1="248" x2="112" y2="255" stroke="#EBC04C" strokeWidth="2" strokeDasharray="3 2" />
          <rect x="245" y="247" width="23" height="9" rx="2" transform="rotate(-22 257 251)" fill="#1F4E3D" />
          <line x1="265" y1="248" x2="248" y2="255" stroke="#EBC04C" strokeWidth="2" strokeDasharray="3 2" />
          {/* Torso */}
          <path d="M134 166 C152 160 168 159 180 159 C192 159 208 160 226 166 L225 272 L135 272 Z" fill="#FFFDF6" stroke="#C8BFA8" strokeWidth="1.5" />
          {/* Ornate Habesha vertical chest embroidery (tilf/tibeb strip) */}
          <rect x="169" y="160" width="22" height="72" rx="3" fill="#1F4E3D" />
          <rect x="172" y="162" width="16" height="68" rx="2" fill="none" stroke="#EBC04C" strokeWidth="1.2" />
          {[172, 184, 196, 208, 220].map((cy) => (
            <g key={cy}>
              <polygon points={`180,${cy - 4.2} 184.5,${cy} 180,${cy + 4.2} 175.5,${cy}`} fill="#EBC04C" />
              <circle cx="180" cy={cy} r="1.6" fill="#B84233" />
            </g>
          ))}
          {/* Hem border */}
          <rect x="135" y="258" width="90" height="10" fill="#1F4E3D" />
          <line x1="135" y1="256" x2="225" y2="256" stroke="#B84233" strokeWidth="2.5" />
          <TibebDiamonds x={144} y={263} count={7} step={12} size={2.8} />
          {/* Mandarin-style Habesha neckline */}
          <path d="M159 160 Q180 171 201 160" fill="none" stroke="#B84233" strokeWidth="3.2" strokeLinecap="round" />
        </g>
      );

    /* ---------- MID TOP ---------- */
    case 'sweater':
      return (
        <g>
          {/* Sleeves */}
          <path d="M131 166 L89 252 L113 262 L144 196 Z" fill="#B84233" stroke="#82291E" strokeWidth="1.5" />
          <path d="M229 166 L271 252 L247 262 L216 196 Z" fill="#B84233" stroke="#82291E" strokeWidth="1.5" />
          {/* Woven tibeb cuffs */}
          <rect x="86" y="246" width="24" height="11" rx="4" transform="rotate(22 98 251)" fill="#1F4E3D" />
          <line x1="89" y1="248" x2="108" y2="256" stroke="#EBC04C" strokeWidth="2" strokeDasharray="3 2" />
          <rect x="250" y="246" width="24" height="11" rx="4" transform="rotate(-22 262 251)" fill="#1F4E3D" />
          <line x1="271" y1="248" x2="252" y2="256" stroke="#EBC04C" strokeWidth="2" strokeDasharray="3 2" />
          {/* Torso */}
          <path d="M130 165 C150 158 166 157 180 157 C194 157 210 158 230 165 L228 274 L132 274 Z" fill="#B84233" stroke="#82291E" strokeWidth="1.6" />
          {/* Rich Ethiopian woven diamond tibeb chest band */}
          <rect x="132" y="202" width="96" height="24" fill="#1F4E3D" />
          <line x1="132" y1="204" x2="228" y2="204" stroke="#EBC04C" strokeWidth="2" />
          <line x1="132" y1="224" x2="228" y2="224" stroke="#EBC04C" strokeWidth="2" />
          <TibebDiamonds x={141} y={214} count={8} step={11.1} size={4.2} fill="#EBC04C" accent="#B84233" />
          {/* Cream accent zigzag below chest band */}
          <path d="M135 233 L145 228 L155 233 L165 228 L175 233 L185 228 L195 233 L205 228 L215 233 L225 228" fill="none" stroke="#F7F3EA" strokeWidth="1.8" strokeOpacity="0.85" />
          {/* Ribbed hem with woven trim */}
          <rect x="132" y="263" width="96" height="12" rx="3" fill="#8F2E22" />
          <line x1="134" y1="266" x2="226" y2="266" stroke="#EBC04C" strokeWidth="1.6" strokeDasharray="5 4" />
          <path d="M159 159 Q180 173 201 159" fill="none" stroke="#1F4E3D" strokeWidth="5" strokeLinecap="round" />
          <path d="M161 159 Q180 171 199 159" fill="none" stroke="#EBC04C" strokeWidth="1.6" strokeDasharray="4 3" />
        </g>
      );

    /* ---------- OUTER TOPS ---------- */
    case 'coat':
      return (
        <g>
          {/* Tailored modern forest-green coat with subtle Habesha tibeb cuffs & pocket trim */}
          <path d="M126 164 L82 254 L110 266 L142 198 Z" fill="#1F4E3D" stroke="#133328" strokeWidth="1.6" />
          <path d="M234 164 L278 254 L250 266 L218 198 Z" fill="#1F4E3D" stroke="#133328" strokeWidth="1.6" />
          {/* Tibeb sleeve cuff accents */}
          <rect x="80" y="246" width="29" height="9" rx="2" transform="rotate(24 94 250)" fill="#B84233" />
          <line x1="84" y1="247" x2="106" y2="256" stroke="#EBC04C" strokeWidth="1.8" strokeDasharray="3 2" />
          <rect x="251" y="246" width="29" height="9" rx="2" transform="rotate(-24 266 250)" fill="#B84233" />
          <line x1="276" y1="247" x2="254" y2="256" stroke="#EBC04C" strokeWidth="1.8" strokeDasharray="3 2" />
          {/* Coat body */}
          <path d="M125 164 C146 156 165 154 180 154 C195 154 214 156 235 164 L236 294 L124 294 Z" fill="#1F4E3D" stroke="#133328" strokeWidth="1.8" />
          {/* Collar lapels */}
          <path d="M156 157 L180 198 L146 184 Z" fill="#2E6A54" stroke="#133328" strokeWidth="1.4" />
          <path d="M204 157 L180 198 L214 184 Z" fill="#2E6A54" stroke="#133328" strokeWidth="1.4" />
          {/* Subtle gold piping along lapel edge */}
          <path d="M156 158 L180 197 L204 158" fill="none" stroke="#EBC04C" strokeWidth="1.4" />
          {/* Center seam & brass buttons */}
          <line x1="180" y1="196" x2="180" y2="294" stroke="#133328" strokeWidth="2" />
          {[212, 236, 260].map((y) => (
            <circle key={y} cx="171" cy={y} r="3.6" fill="#EBC04C" stroke="#8C680D" strokeWidth="1" />
          ))}
          {/* Cozy side pockets with tibeb welt trim */}
          <rect x="136" y="242" width="26" height="20" rx="4" fill="#173D2F" stroke="#133328" strokeWidth="1.2" />
          <line x1="137" y1="244" x2="161" y2="244" stroke="#EBC04C" strokeWidth="2" strokeDasharray="4 2" />
          <rect x="198" y="242" width="26" height="20" rx="4" fill="#173D2F" stroke="#133328" strokeWidth="1.2" />
          <line x1="199" y1="244" x2="223" y2="244" stroke="#EBC04C" strokeWidth="2" strokeDasharray="4 2" />
          {/* Subtle woven bottom hem */}
          <line x1="125" y1="286" x2="235" y2="286" stroke="#B84233" strokeWidth="3.5" />
          <line x1="125" y1="289" x2="235" y2="289" stroke="#EBC04C" strokeWidth="1.8" strokeDasharray="6 4" />
        </g>
      );

    case 'raincoat':
      return (
        <g>
          {/* Waterproof sleeves */}
          <path d="M126 164 L82 254 L110 266 L142 198 Z" fill="#D9A426" stroke="#9B710D" strokeWidth="1.6" />
          <path d="M234 164 L278 254 L250 266 L218 198 Z" fill="#D9A426" stroke="#9B710D" strokeWidth="1.6" />
          {/* Hood collar behind neck */}
          <path d="M148 158 Q180 144 212 158 L208 176 Q180 164 152 176 Z" fill="#C4911C" stroke="#9B710D" strokeWidth="1.4" />
          {/* Jacket body */}
          <path d="M124 164 C146 156 165 154 180 154 C195 154 214 156 236 164 L238 298 L122 298 Z" fill="#E2AE2F" stroke="#9B710D" strokeWidth="1.8" />
          {/* Waterproof zipper placket with woven-inspired green & red accent */}
          <rect x="174" y="160" width="12" height="138" fill="#1F4E3D" />
          {[184, 214, 244, 274].map((y) => (
            <circle key={y} cx="180" cy={y} r="2.6" fill="#F7F3EA" />
          ))}
          {/* Subtle Habesha geometric bottom trim */}
          <rect x="123" y="282" width="114" height="10" fill="#1F4E3D" />
          <TibebDiamonds x={131} y={287} count={9} step={12.2} size={3} fill="#EBC04C" accent="#B84233" />
          {/* Flap pockets */}
          <rect x="134" y="246" width="28" height="22" rx="4" fill="#D09B1F" stroke="#9B710D" strokeWidth="1.3" />
          <path d="M133 248 L163 248 L160 256 L136 256 Z" fill="#B84233" />
          <rect x="198" y="246" width="28" height="22" rx="4" fill="#D09B1F" stroke="#9B710D" strokeWidth="1.3" />
          <path d="M197 248 L227 248 L224 256 L200 256 Z" fill="#B84233" />
        </g>
      );

    case 'gabi':
      return (
        <g>
          {/* Traditional hand-woven Ethiopian Gabi draped across both shoulders */}
          <path
            d="M122 158 C148 148 212 148 238 158 L258 254 C260 274 244 294 222 297 L132 295 C108 292 100 274 104 254 Z"
            fill="#FAF6EC"
            stroke="#C8BFA8"
            strokeWidth="1.8"
          />
          {/* Subtle woven cotton vertical texture lines */}
          <g stroke="#E6DFCE" strokeWidth="1" strokeOpacity="0.8">
            {[128, 146, 164, 182, 200, 218, 236].map((tx) => (
              <line key={tx} x1={tx} y1="162" x2={tx - 2} y2="286" />
            ))}
          </g>
          {/* Soft folded cotton drape shadows */}
          <path d="M136 164 Q188 214 242 186" fill="none" stroke="#DCD3BC" strokeWidth="3.8" strokeLinecap="round" />
          <path d="M120 198 Q178 248 246 222" fill="none" stroke="#E2DAC8" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M110 236 Q174 266 248 248" fill="none" stroke="#DCD3BC" strokeWidth="3.2" strokeLinecap="round" />
          {/* Iconic rich multi-stripe Habesha tibeb border along bottom hem */}
          <path d="M107 264 L250 266" stroke="#B84233" strokeWidth="3.2" />
          <path d="M106 274 L251 276" stroke="#1F4E3D" strokeWidth="13" />
          <TibebDiamonds x={118} y={275} count={11} step={12.4} size={3.6} fill="#EBC04C" accent="#B84233" />
          <path d="M106 284 L250 286" stroke="#B84233" strokeWidth="3.2" />
          {/* Delicate fringed cotton tassels along bottom */}
          <g stroke="#CFC4AA" strokeWidth="1.6" strokeLinecap="round">
            {[116, 128, 140, 152, 164, 176, 188, 200, 212, 224, 236].map((fx) => (
              <line key={fx} x1={fx} y1="292" x2={fx} y2="301" />
            ))}
          </g>
          {/* Diagonal shawl edge with fine woven stripe */}
          <path d="M126 162 L232 284" stroke="#1F4E3D" strokeWidth="2.8" strokeOpacity="0.4" />
          <path d="M128 160 L234 282" stroke="#D9A426" strokeWidth="1.4" strokeDasharray="5 4" strokeOpacity="0.7" />
        </g>
      );

    /* ---------- NECK ---------- */
    case 'scarf':
      return (
        <g>
          {/* Hanging scarf end with woven tibeb & cotton fringes */}
          <path d="M196 170 L214 234 L187 237 L178 172 Z" fill="#FAF5E8" stroke="#C5B99E" strokeWidth="1.4" />
          <path d="M182 184 L203 181" stroke="#B84233" strokeWidth="3" />
          <path d="M185 204 L208 201" stroke="#1F4E3D" strokeWidth="8" />
          <TibebDiamonds x={189} y={202.5} count={3} step={7.2} size={2.2} fill="#EBC04C" accent="#B84233" />
          <path d="M186 218 L212 215" stroke="#B84233" strokeWidth="4" />
          <path d="M187 227 L213 224" stroke="#1F4E3D" strokeWidth="4" />
          {/* Knotted cotton fringes */}
          <g stroke="#B84233" strokeWidth="1.6" strokeLinecap="round">
            {[190, 196, 202, 208, 213].map((tx, i) => (
              <line key={tx} x1={tx} y1={236 - i * 0.5} x2={tx + 1} y2={245 - i * 0.5} />
            ))}
          </g>
          {/* Neck wrap */}
          <path d="M144 150 Q180 166 216 150 L214 174 Q180 188 146 174 Z" fill="#B84233" stroke="#852B20" strokeWidth="1.5" />
          <path d="M146 161 Q180 175 214 161" fill="none" stroke="#1F4E3D" strokeWidth="6" />
          <TibebDiamonds x={156} y={165} count={5} step={12} size={2.6} fill="#EBC04C" accent="#FAF5E8" />
        </g>
      );

    /* ---------- HANDS ---------- */
    case 'gloves':
      return (
        <g>
          {/* Left mitten with Habesha tibeb knit cuff */}
          <g transform="translate(92, 266) rotate(18)">
            <ellipse cx="0" cy="4" rx="13" ry="15" fill="#B84233" stroke="#7A2419" strokeWidth="1.5" />
            <ellipse cx="11" cy="-1" rx="6" ry="8" fill="#B84233" stroke="#7A2419" strokeWidth="1.4" />
            <rect x="-12" y="-12" width="24" height="8" rx="3" fill="#1F4E3D" />
            <TibebDiamonds x={-7} y={-8} count={3} step={7} size={2.2} fill="#EBC04C" accent="#B84233" />
          </g>
          {/* Right mitten */}
          <g transform="translate(268, 266) rotate(-18)">
            <ellipse cx="0" cy="4" rx="13" ry="15" fill="#B84233" stroke="#7A2419" strokeWidth="1.5" />
            <ellipse cx="-11" cy="-1" rx="6" ry="8" fill="#B84233" stroke="#7A2419" strokeWidth="1.4" />
            <rect x="-12" y="-12" width="24" height="8" rx="3" fill="#1F4E3D" />
            <TibebDiamonds x={-7} y={-8} count={3} step={7} size={2.2} fill="#EBC04C" accent="#B84233" />
          </g>
        </g>
      );

    /* ---------- HEADWEAR ---------- */
    case 'beanie':
      return (
        <g>
          <path d="M132 86 C130 30 230 30 228 86 Z" fill="#B84233" stroke="#7D261B" strokeWidth="1.6" />
          {/* Subtle woven chevron crown stripe */}
          <path d="M142 62 L152 56 L162 62 L172 56 L182 62 L192 56 L202 62 L212 56 L220 62" fill="none" stroke="#EBC04C" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.85" />
          {/* Folded knit cuff with green & gold tibeb band */}
          <rect x="129" y="75" width="102" height="17" rx="8" fill="#1F4E3D" stroke="#133328" strokeWidth="1.5" />
          <TibebDiamonds x={142} y={83.5} count={7} step={12.6} size={3} fill="#EBC04C" accent="#B84233" />
          {/* Pom pom */}
          <circle cx="180" cy="36" r="10" fill="#EBC04C" stroke="#9B720C" strokeWidth="1.4" />
        </g>
      );

    case 'sunhat':
      return (
        <g>
          {/* Wide Ethiopian sefed-style braided grass sun hat */}
          <ellipse cx="180" cy="78" rx="76" ry="17" fill="#DEC078" stroke="#8F6B2E" strokeWidth="1.8" />
          <ellipse cx="180" cy="78" rx="64" ry="13" fill="none" stroke="#B68B44" strokeWidth="1.2" strokeDasharray="6 4" />
          {/* Decorative woven rim accent */}
          <ellipse cx="180" cy="78" rx="72" ry="15" fill="none" stroke="#B84233" strokeWidth="1.5" strokeDasharray="7 8" />
          {/* Crown */}
          <path d="M138 78 C138 42 222 42 222 78 Z" fill="#EAD08D" stroke="#8F6B2E" strokeWidth="1.6" />
          {/* Woven tibeb ribbon band */}
          <path d="M138 69 Q180 80 222 69 L222 79 Q180 89 138 79 Z" fill="#1F4E3D" />
          <TibebDiamonds x={148} y={76} count={6} step={12.8} size={2.7} fill="#EBC04C" accent="#B84233" />
          <line x1="152" y1="58" x2="208" y2="58" stroke="#C69D4F" strokeWidth="1.2" strokeDasharray="4 4" />
        </g>
      );

    case 'cap':
      return (
        <g>
          <path d="M134 84 C136 46 224 46 226 84 Z" fill="#1F4E3D" stroke="#133328" strokeWidth="1.6" />
          {/* Subtle woven front panel band */}
          <path d="M138 76 Q180 84 222 76" fill="none" stroke="#EBC04C" strokeWidth="2.4" strokeDasharray="5 3" />
          <path d="M134 82 Q180 94 236 86 Q216 98 176 96 Q146 92 134 82 Z" fill="#163A2D" stroke="#102920" strokeWidth="1.4" />
          <path d="M150 90 Q186 96 226 90" fill="none" stroke="#B84233" strokeWidth="2" />
          <circle cx="180" cy="54" r="3.8" fill="#EBC04C" />
        </g>
      );

    /* ---------- ACCESSORIES ---------- */
    case 'sunglasses':
      return (
        <g>
          <line x1="136" y1="92" x2="147" y2="96" stroke="#232624" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="224" y1="92" x2="213" y2="96" stroke="#232624" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="146" y="88" width="28" height="19" rx="6" fill="#232624" stroke="#6E4B32" strokeWidth="2" />
          <rect x="186" y="88" width="28" height="19" rx="6" fill="#232624" stroke="#6E4B32" strokeWidth="2" />
          <line x1="174" y1="95" x2="186" y2="95" stroke="#6E4B32" strokeWidth="2.6" />
          {/* Crisp lens glint */}
          <line x1="152" y1="92" x2="160" y2="102" stroke="#FFFDF8" strokeWidth="2" strokeOpacity="0.4" strokeLinecap="round" />
          <line x1="192" y1="92" x2="200" y2="102" stroke="#FFFDF8" strokeWidth="2" strokeOpacity="0.4" strokeLinecap="round" />
        </g>
      );

    case 'umbrella':
      return (
        <g>
          {/* Wooden shaft held near right hand */}
          <line x1="266" y1="268" x2="246" y2="10" stroke="#6E4B32" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M266 268 C268 282 254 286 252 276" fill="none" stroke="#4D3321" strokeWidth="4" strokeLinecap="round" />
          {/* Classic wide canopy lifted well above head & hair */}
          <path d="M114 48 C126 -6 306 -6 340 48 Q316 38 294 48 Q268 36 244 48 Q214 36 184 48 Q150 38 114 48 Z" fill="#1F4E3D" stroke="#143629" strokeWidth="1.8" />
          <path d="M184 48 C192 6 226 0 246 0 C272 0 292 8 294 48 Q268 36 244 48 Q214 36 184 48 Z" fill="#B84233" />
          <path d="M226 2 L244 48" stroke="#EBC04C" strokeWidth="2" strokeOpacity="0.7" />
          <circle cx="246" cy="-2" r="3.5" fill="#EBC04C" />
        </g>
      );

    case 'waterbottle': {
      // Shift to left hand if umbrella occupies right hand
      const onLeft = worn.includes('umbrella');
      const bx = onLeft ? 80 : 272;
      return (
        <g transform={`translate(${bx}, 272)`}>
          <rect x="-11" y="0" width="22" height="36" rx="6" fill="#2E6A54" stroke="#173A2D" strokeWidth="1.6" />
          <rect x="-10" y="13" width="20" height="9" fill="#EBC04C" />
          <rect x="-6" y="-7" width="12" height="8" rx="2" fill="#1F4E3D" />
          <rect x="-4" y="-11" width="8" height="4" rx="2" fill="#B84233" />
          <line x1="-6" y1="4" x2="-6" y2="28" stroke="#FFFDF8" strokeWidth="1.8" strokeOpacity="0.35" strokeLinecap="round" />
        </g>
      );
    }

    default:
      return null;
  }
}

export function ClothingThumbnail({ itemId }: { itemId: ClothingItemId }) {
  const item = CLOTHING_ITEMS[itemId];
  if (itemId === 'gloves') {
    // Render paired gloves with matching Habesha tibeb knit cuffs
    return (
      <svg viewBox="0 0 88 60" width="68" height="54" aria-hidden="true">
        <g transform="translate(26, 30) rotate(-10)">
          <ellipse cx="0" cy="4" rx="13" ry="15" fill="#B84233" stroke="#7A2419" strokeWidth="1.5" />
          <ellipse cx="11" cy="-1" rx="6" ry="8" fill="#B84233" stroke="#7A2419" strokeWidth="1.4" />
          <rect x="-12" y="-12" width="24" height="8" rx="3" fill="#1F4E3D" />
          <TibebDiamonds x={-7} y={-8} count={3} step={7} size={2.2} fill="#EBC04C" accent="#B84233" />
        </g>
        <g transform="translate(62, 30) rotate(10)">
          <ellipse cx="0" cy="4" rx="13" ry="15" fill="#B84233" stroke="#7A2419" strokeWidth="1.5" />
          <ellipse cx="-11" cy="-1" rx="6" ry="8" fill="#B84233" stroke="#7A2419" strokeWidth="1.4" />
          <rect x="-12" y="-12" width="24" height="8" rx="3" fill="#1F4E3D" />
          <TibebDiamonds x={-7} y={-8} count={3} step={7} size={2.2} fill="#EBC04C" accent="#B84233" />
        </g>
      </svg>
    );
  }
  return (
    <svg
      viewBox={item.thumbViewBox}
      width="72"
      height="62"
      style={{ overflow: 'visible' }}
      aria-hidden="true"
    >
      {renderClothingLayer(itemId)}
    </svg>
  );
}

export function CharacterSvg({ character, worn, mood = 'neutral' }: CharacterSvgProps) {
  const has = (id: ClothingItemId) => worn.includes(id);

  // Subtle facial variations based on live feedback / weather
  const showBlush = mood === 'happy' || mood === 'celebrating' || mood === 'warm' || mood === 'cold';
  const mouthPath =
    mood === 'celebrating'
      ? 'M165 117 Q180 135 195 117 Z'
      : mood === 'happy' || mood === 'warm'
        ? 'M166 117 Q180 129 194 117'
        : mood === 'cold'
          ? 'M169 122 Q174 118 180 122 Q186 118 191 122'
          : mood === 'thinking'
            ? 'M171 121 Q180 119 189 122'
            : 'M169 118 Q180 125 191 118';

  const skinBase = '#7C5135';
  const skinShadow = '#68422A';

  return (
    <svg
      viewBox="0 -24 360 464"
      style={{ height: '100%', width: 'auto', maxWidth: '100%', display: 'block' }}
      role="img"
      aria-label={character === 'selam' ? 'Selam virtual character' : 'Dawit virtual character'}
    >
      {/* Ground contact shadow */}
      <ellipse cx="180" cy="414" rx="76" ry="11" fill="#232624" fillOpacity="0.18" />

      {/* Celebrating golden star accents */}
      {mood === 'celebrating' && (
        <g fill="#EBC04C" stroke="#B88712" strokeWidth="1">
          <path d="M84 96 l4 9 10 1 -7 7 2 10 -9-5 -9 5 2-10 -7-7 10-1z" />
          <path d="M276 88 l3.5 8 9 1 -6.5 6 1.5 9 -7.5-4.5 -7.5 4.5 1.5-9 -6.5-6 9-1z" />
          <path d="M126 32 l3 6.5 7 .8 -5 4.8 1.2 7 -6.2-3.5 -6.2 3.5 1.2-7 -5-4.8 7-.8z" />
          <circle cx="294" cy="154" r="5" fill="#B84233" stroke="none" />
          <circle cx="64" cy="166" r="4.5" fill="#1F4E3D" stroke="none" />
        </g>
      )}

      {/* ---------- BASE BODY ---------- */}
      {/* Ears */}
      <circle cx="136" cy="99" r="9" fill={skinBase} />
      <circle cx="224" cy="99" r="9" fill={skinBase} />
      <circle cx="137" cy="99" r="4.5" fill={skinShadow} />
      <circle cx="223" cy="99" r="4.5" fill={skinShadow} />

      {/* Back hair volume for Selam (behind head) */}
      {character === 'selam' && (
        <g fill="#231B16">
          <circle cx="136" cy="68" r="24" />
          <circle cx="224" cy="68" r="24" />
          <circle cx="148" cy="108" r="14" />
          <circle cx="212" cy="108" r="14" />
          {/* Colorful woven hair puffs ties */}
          <ellipse cx="142" cy="78" rx="7" ry="4" fill="#D9A426" transform="rotate(-32 142 78)" />
          <ellipse cx="218" cy="78" rx="7" ry="4" fill="#D9A426" transform="rotate(32 218 78)" />
        </g>
      )}

      {/* Neck */}
      <rect x="168" y="134" width="24" height="32" rx="8" fill={skinBase} />
      <rect x="168" y="134" width="24" height="10" fill={skinShadow} fillOpacity="0.45" />

      {/* Legs */}
      <rect x="142" y="294" width="28" height="100" rx="12" fill={skinBase} />
      <rect x="190" y="294" width="28" height="100" rx="12" fill={skinBase} />

      {/* Base bare feet / cozy socks */}
      <ellipse cx="152" cy="396" rx="20" ry="10" fill="#F2ECE0" />
      <ellipse cx="208" cy="396" rx="20" ry="10" fill="#F2ECE0" />

      {/* Arms (natural relaxed angle) */}
      <path d="M132 174 L94 264" stroke={skinBase} strokeWidth="22" strokeLinecap="round" />
      <path d="M228 174 L266 264" stroke={skinBase} strokeWidth="22" strokeLinecap="round" />
      {/* Hands */}
      <circle cx="92" cy="268" r="12" fill={skinBase} />
      <circle cx="268" cy="268" r="12" fill={skinBase} />

      {/* Base comfortable Habesha-inspired cotton home clothing (always visible underneath) */}
      <path d="M134 166 C152 160 168 159 180 159 C192 159 208 160 226 166 L224 268 L136 268 Z" fill="#FAF5E8" stroke="#CFC4AE" strokeWidth="1.4" />
      <path d="M162 161 Q180 172 198 161" fill="none" stroke="#1F4E3D" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="136" y1="262" x2="224" y2="262" stroke="#D9A426" strokeWidth="2" strokeDasharray="5 4" />
      <path d="M136 264 L224 264 L226 308 L185 308 L180 288 L175 308 L134 308 Z" fill="#3B515E" />

      {/* ---------- HEAD & FACE ---------- */}
      <ellipse cx="180" cy="98" rx="44" ry="47" fill={skinBase} />

      {/* Natural Ethiopian hair crown */}
      {character === 'selam' ? (
        <path
          d="M136 86 C134 44 226 44 224 86 C214 68 198 62 180 62 C162 62 146 68 136 86 Z"
          fill="#231B16"
        />
      ) : (
        <path
          d="M136 88 C134 50 158 46 180 46 C202 46 226 50 224 88 C216 74 202 68 180 68 C158 68 144 74 136 88 Z"
          fill="#231B16"
        />
      )}

      {/* Eyebrows */}
      <path d="M153 84 Q163 80 171 84" fill="none" stroke="#1E1612" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M189 84 Q197 80 207 84" fill="none" stroke="#1E1612" strokeWidth="3.2" strokeLinecap="round" />

      {/* Eyes */}
      <ellipse cx="163" cy="97" rx="5.5" ry="6.2" fill="#1D1612" />
      <ellipse cx="197" cy="97" rx="5.5" ry="6.2" fill="#1D1612" />
      <circle cx="165" cy="95" r="2" fill="#FFFDF8" />
      <circle cx="199" cy="95" r="2" fill="#FFFDF8" />

      {/* Nose */}
      <path d="M178 103 Q180 110 184 108" fill="none" stroke={skinShadow} strokeWidth="2.4" strokeLinecap="round" />

      {/* Cheeks */}
      {showBlush && (
        <g fill={mood === 'cold' ? '#D67B6B' : '#C95944'} fillOpacity={mood === 'cold' ? 0.34 : 0.28}>
          <ellipse cx="151" cy="110" rx="8" ry="4.5" />
          <ellipse cx="209" cy="110" rx="8" ry="4.5" />
        </g>
      )}

      {/* Mouth */}
      <path
        d={mouthPath}
        fill={mood === 'celebrating' ? '#FFFDF8' : 'none'}
        stroke="#2E1B12"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* ---------- STRICT Z-ORDER CLOTHING LAYERS ---------- */}
      {/* 1. Bottoms */}
      {has('shorts') && renderClothingLayer('shorts', worn)}
      {has('pants') && renderClothingLayer('pants', worn)}

      {/* 2. Footwear */}
      {has('sandals') && renderClothingLayer('sandals', worn)}
      {has('sneakers') && renderClothingLayer('sneakers', worn)}
      {has('boots') && renderClothingLayer('boots', worn)}
      {has('rainboots') && renderClothingLayer('rainboots', worn)}

      {/* 3. Inner Tops */}
      {has('tshirt') && renderClothingLayer('tshirt', worn)}
      {has('longsleeve') && renderClothingLayer('longsleeve', worn)}

      {/* 4. Mid Top */}
      {has('sweater') && renderClothingLayer('sweater', worn)}

      {/* 5. Outer Top / Coat / Gabi */}
      {has('coat') && renderClothingLayer('coat', worn)}
      {has('raincoat') && renderClothingLayer('raincoat', worn)}
      {has('gabi') && renderClothingLayer('gabi', worn)}

      {/* 6. Scarf (over outerwear neck!) */}
      {has('scarf') && renderClothingLayer('scarf', worn)}

      {/* 7. Gloves (over sleeve wrists!) */}
      {has('gloves') && renderClothingLayer('gloves', worn)}

      {/* 8. Sunglasses */}
      {has('sunglasses') && renderClothingLayer('sunglasses', worn)}

      {/* 9. Headwear */}
      {has('beanie') && renderClothingLayer('beanie', worn)}
      {has('sunhat') && renderClothingLayer('sunhat', worn)}
      {has('cap') && renderClothingLayer('cap', worn)}

      {/* 10. Handheld Accessories */}
      {has('waterbottle') && renderClothingLayer('waterbottle', worn)}
      {has('umbrella') && renderClothingLayer('umbrella', worn)}
    </svg>
  );
}
