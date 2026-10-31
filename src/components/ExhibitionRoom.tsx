import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import ArtCard from './ArtCard';
import PictureFrame from './PictureFrame'; 
import { EXHIBITION_NAMES, PERMANENT_CATEGORIES, SPECIAL_LINKS } from '../constants';
import type { Artwork, ExhibitionEvent } from '../types';

interface ExhibitionRoomProps {
  publicArtworks: Artwork[];
  categories: string[];
  activeEvent: ExhibitionEvent | undefined;
}

interface SpecialLink {
  path: string;
  label: string;
  color: string;
  start: Date;
  end: Date;
}

export default function ExhibitionRoom({ publicArtworks, categories }: ExhibitionRoomProps) {
  const { categoryId } = useParams(); 
  const activeCategory = categoryId || null;

  const today = new Date();
  const activeSpecialLinks = SPECIAL_LINKS.filter((link: SpecialLink) => {
    const endOfDay = new Date(link.end);
    endOfDay.setHours(23, 59, 59, 999);
    return today >= link.start && today <= endOfDay;
  });

  const displayArtworks = activeCategory === null
    ? publicArtworks.slice(0, 1) 
    : publicArtworks.filter((art: any) => {
        const raw = art.category;
        const catName = typeof raw === 'string' ? raw : (Array.isArray(raw) ? raw[0] : raw?.name);
        return catName === activeCategory;
      });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeCategory]);

  return (
    <>
      <nav className="exhibition-menu">
        <Link 
          to="/" 
          className={`btn-default ${activeCategory === null ? 'active' : ''}`}
          style={{ textDecoration: 'none' }}
        >
          最新の作品
        </Link>

        {/* 🧠 ここに神経衰弱ボタンを追加 */}
        <Link 
          to="/memory"
          className="btn-special"
          style={{ textDecoration: 'none', backgroundColor: '#ffd966' }}
        >
          🧠 神経衰弱
        </Link>

        {activeSpecialLinks.map((link: SpecialLink) => (
          <Link 
            key={link.path}
            to={link.path} 
            className="btn-special"
            style={{ textDecoration: 'none', backgroundColor: link.color }}
          >
            {link.label}
          </Link>
        ))}

        {categories.map((cat: string) => {
          const isPermanent = PERMANENT_CATEGORIES.includes(cat);
          let buttonClass = isPermanent ? 'btn-permanent' : 'btn-special';
          if (activeCategory === cat) buttonClass += ' active';

          return (
            <Link 
              key={cat} 
              to={`/room/${cat}`} 
              className={buttonClass}
              style={{ textDecoration: 'none' }}
            >
              {EXHIBITION_NAMES[cat] || cat}
            </Link>
          );
        })}
      </nav>

      <main className="museum-main">

        {activeCategory && (
          <div className="section-title">
            <h2>{EXHIBITION_NAMES[activeCategory] || activeCategory}</h2>
          </div>
        )}

        <div className={activeCategory === null ? 'spotlight-grid' : 'gallery-grid'}>
          {displayArtworks.map((art: any) => {
            const isAbsoluteLatest = publicArtworks.length > 0 && art.id === publicArtworks[0].id;
            const frameTheme = isAbsoluteLatest ? 'candy' : 'classic';

            return (
              <PictureFrame key={art.id} theme={frameTheme}>
                <ArtCard art={art} hideExplanation={activeCategory === 'quiz'} />
              </PictureFrame>
            );
          })}
        </div>

        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
          className="scroll-to-top-btn"
          title="一番上に戻る"
        >
          ⬆️
        </button>
      </main>
    </>
  );
}
