import { Printer, Scissors } from 'lucide-react';
import { ALL_CLOTHING_LIST } from '../data/clothing';
import { PHASES } from '../data/phases';
import { AdeyLogo } from './AdeyLogo';
import { CharacterSvg, ClothingThumbnail } from './CharacterSvg';
import { EnvironmentScene } from './EnvironmentScene';
import { ThermometerWidget } from './ThermometerWidget';

const GARMENTS_SHEET_1 = ALL_CLOTHING_LIST.filter((i) =>
  [
    'tshirt',
    'longsleeve',
    'sweater',
    'coat',
    'raincoat',
    'gabi',
    'shorts',
    'pants',
    'scarf',
    'gloves',
  ].includes(i.id)
);

const GARMENTS_SHEET_2 = ALL_CLOTHING_LIST.filter((i) =>
  [
    'beanie',
    'sunhat',
    'cap',
    'boots',
    'rainboots',
    'sneakers',
    'sandals',
    'sunglasses',
    'umbrella',
    'waterbottle',
  ].includes(i.id)
);

export function PrintablePage() {
  const handlePrint = () => {
    window.print();
  };

  return (
    <main className="print-page-wrap" aria-label="የሚታተም የወረቀት ጨዋታ">
      {/* Screen-only toolbar */}
      <section className="print-toolbar no-print">
        <div>
          <h1>የሚታተም የወረቀት ጨዋታ (A4)</h1>
          <p>
            በጨዋታው ውስጥ ያሉትን ትክክለኛ ስዕሎች በ4 የA4 ገጾች አዘጋጅተናል። አትመው በመቀስ ቆርጠው ልጆች በእጃቸው እንዲጫወቱ ያድርጉ!
          </p>
        </div>
        <button type="button" className="action-btn accent print-cta-btn" onClick={handlePrint}>
          <Printer size={18} />
          <span>አትም / PDF አስቀምጥ</span>
        </button>
      </section>

      {/* ========= PAGE 1: PAPER DOLLS (SELAM & DAWIT) ========= */}
      <section className="print-sheet">
        <header className="sheet-header">
          <div className="sheet-brand">
            <AdeyLogo size={36} />
            <div>
              <h2>አስተውል — የሚቆረጥ የልብስ ጨዋታ</h2>
              <span>ገጽ 1 / 4 · የወረቀት ገጸ-ባሕርያት (ሰላም እና ዳዊት)</span>
            </div>
          </div>
          <div className="sheet-name-line">
            ስም፡ ________________________
          </div>
        </header>

        <div className="sheet-instructions">
          <Scissors size={14} />
          <span>
            በነጠብጣብ መስመር ዙሪያ ይቁረጡ። ከታች ያለውን "ማቆሚያ" አጥፈው ገጸ-ባሕርያቱን ያቁሙ!
          </span>
        </div>

        <div className="dolls-grid">
          <div className="doll-cutout-card">
            <div className="cut-label">
              <Scissors size={12} /> ሰላም
            </div>
            <div className="doll-svg-box">
              <CharacterSvg character="selam" worn={[]} mood="happy" />
            </div>
            <div className="fold-stand-tab">ማቆሚያ · እዚህ እጠፍ</div>
          </div>

          <div className="doll-cutout-card">
            <div className="cut-label">
              <Scissors size={12} /> ዳዊት
            </div>
            <div className="doll-svg-box">
              <CharacterSvg character="dawit" worn={[]} mood="happy" />
            </div>
            <div className="fold-stand-tab">ማቆሚያ · እዚህ እጠፍ</div>
          </div>
        </div>

        <div className="sheet-steps">
          <div>
            <strong>1. ቁረጥ</strong>
            <span>ገጸ-ባሕርያቱንና በገጽ 2–3 ያሉትን ልብሶች በነጠብጣብ ይቁረጡ።</span>
          </div>
          <div>
            <strong>2. አየር ምረጥ</strong>
            <span>በገጽ 4 ካሉት 6 የአየር ሁኔታ ካርዶች አንዱን ይምረጡ።</span>
          </div>
          <div>
            <strong>3. አልብስ</strong>
            <span>ለአየሩ የሚስማሙ ልብሶችን በሰላም ወይም ዳዊት ላይ ያድርጉ!</span>
          </div>
        </div>
      </section>

      {/* ========= PAGE 2: CUT-OUT GARMENTS SHEET 1 ========= */}
      <section className="print-sheet">
        <header className="sheet-header">
          <div className="sheet-brand">
            <AdeyLogo size={32} />
            <div>
              <h2>የሚቆረጡ የሐበሻ ልብሶች (ክፍል 1)</h2>
              <span>ገጽ 2 / 4 · ሸሚዝ፣ ሹራብ፣ ኮት፣ ጋቢ፣ ሱሪ፣ ስካርፍና ጓንት</span>
            </div>
          </div>
          <span className="sheet-cut-tag">
            <Scissors size={13} /> ቁረጥ
          </span>
        </header>

        <div className="cutout-wardrobe-grid">
          {GARMENTS_SHEET_1.map((item) => (
            <div key={item.id} className="garment-cutout-card">
              <div className="glue-tab">ማጣበቂያ / እጠፍ</div>
              <div className="garment-svg-box">
                <ClothingThumbnail itemId={item.id} />
              </div>
              <div className="garment-cutout-name">{item.name.am}</div>
              <div className="garment-cutout-desc">{item.shortDesc.am}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ========= PAGE 3: CUT-OUT GARMENTS SHEET 2 ========= */}
      <section className="print-sheet">
        <header className="sheet-header">
          <div className="sheet-brand">
            <AdeyLogo size={32} />
            <div>
              <h2>የሚቆረጡ ልብሶችና መገልገያዎች (ክፍል 2)</h2>
              <span>ገጽ 3 / 4 · ቆብ፣ ባርኔጣ፣ ካፕ፣ ጫማዎች፣ መነጽር፣ ጃንጥላና ውሃ</span>
            </div>
          </div>
          <span className="sheet-cut-tag">
            <Scissors size={13} /> ቁረጥ
          </span>
        </header>

        <div className="cutout-wardrobe-grid">
          {GARMENTS_SHEET_2.map((item) => (
            <div key={item.id} className="garment-cutout-card">
              <div className="glue-tab">ማጣበቂያ / እጠፍ</div>
              <div className="garment-svg-box">
                <ClothingThumbnail itemId={item.id} />
              </div>
              <div className="garment-cutout-name">{item.name.am}</div>
              <div className="garment-cutout-desc">{item.shortDesc.am}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ========= PAGE 4: 6 WEATHER SCENE CARDS & MATCHING CHECKLIST ========= */}
      <section className="print-sheet">
        <header className="sheet-header">
          <div className="sheet-brand">
            <AdeyLogo size={32} />
            <div>
              <h2>የአየር ሁኔታ ካርዶች (6 ወቅቶች)</h2>
              <span>ገጽ 4 / 4 · ለእያንዳንዱ አየር ትክክለኛዎቹን ልብሶች በ ✓ ምልክት አድርግ!</span>
            </div>
          </div>
          <span className="sheet-cut-tag">
            <Scissors size={13} /> ቁረጥ / ምልክት አድርግ
          </span>
        </header>

        <div className="weather-cards-print-grid">
          {PHASES.map((phase) => (
            <article key={phase.id} className="weather-print-card">
              <div className="weather-print-scene">
                <EnvironmentScene scene={phase.scene} compact />
                <div className="weather-print-temp">
                  <ThermometerWidget tempC={phase.tempC} />
                  <span>{phase.tempC}°C</span>
                </div>
                <span className="weather-print-badge">{phase.shortLabel}</span>
              </div>
              <div className="weather-print-body">
                <h3>{phase.lessonTitle}</h3>
                <p>{phase.checklistPrompt}</p>
                <div className="weather-print-checks">
                  {phase.items.map((it) => (
                    <span key={it.id} className="print-check-pill">
                      ☐ {it.label}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <footer className="answer-key-strip">
          <strong>ለወላጆችና መምህራን መልስ፡</strong>{' '}
          {PHASES.map((p) => (
            <span key={p.id}>
              <b>{p.shortLabel}:</b>{' '}
              {p.items
                .filter((i) => i.correct)
                .map((i) => i.label)
                .join('፣ ')}{' '}
              |{' '}
            </span>
          ))}
        </footer>
      </section>
    </main>
  );
}
