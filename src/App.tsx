// src/App.tsx
import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ExhibitionRoom from './components/ExhibitionRoom';
import ScratchArtRoom from './components/ScratchArtRoom';
import NewsList from './components/NewsList';
import NavigationBar from './components/NavigationBar';
import GhostExhibition from './components/GhostExhibition';
import SpecialQuizExhibition from "./components/SpecialQuizExhibition";
import MemoryGameExhibition from "./components/MemoryGameExhibition";

import type { Artwork } from './types';
import { EXHIBITION_SCHEDULE, PERMANENT_CATEGORIES } from './constants';
import './App.css';

export default function App() {
  const [artworks, setArtworks] = useState<Artwork[] | null>(null);
  
  useEffect(() => {
    const SERVICE_DOMAIN = 'y3scy93hal';
    const API_KEY = 'rSrEE2AyKedsAWFehddImURmlgNucTzu8PHB';
    fetch(`https://${SERVICE_DOMAIN}.microcms.io/api/v1/artworks?limit=100`, {
      headers: { 'X-MICROCMS-API-KEY': API_KEY }
    })
      .then(res => res.json())
      .then(data => setArtworks(data.contents))
      .catch(err => console.error(err));
  }, []);

  const getCategoryName = (raw: any): string | null => {
    if (!raw) return null;
    return typeof raw === 'string' ? raw : (Array.isArray(raw) ? raw[0] : raw.name);
  };

  if (!artworks) return <div className="loading-screen">作品搬入中...</div>;

  const today = new Date();

  // ▼▼▼ 🎄 クリスマス判定・カウントダウン計算（日本時間 JST） ▼▼▼
  const jstTime = new Date(today.getTime() + 9 * 60 * 60 * 1000);
  const currentYear = jstTime.getUTCFullYear();
  let currentMonth = jstTime.getUTCMonth() + 1;
  let currentDate = jstTime.getUTCDate();

  // 🛠️ テスト用スイッチ：開発中に見え方を確認したいときは、以下の「//」を消して保存してください
  // currentMonth = 12; currentDate = 24; // ← イブ（あと1日！）の表示テスト
  // currentMonth = 12; currentDate = 25; // ← クリスマス当日（壁紙＆額縁チェンジ！）の表示テスト

  const todayUtc = Date.UTC(currentYear, currentMonth - 1, currentDate);
  const christmasUtc = Date.UTC(currentYear, 11, 25); // 12月25日（月は0始まりのため11）
  const daysUntilChristmas = Math.ceil((christmasUtc - todayUtc) / (1000 * 60 * 60 * 24));
  const isChristmasDay = currentMonth === 12 && currentDate === 25;
  // ▲▲▲ クリスマス計算ここまで ▲▲▲
  
  // 今日の日付が start と end の間にあるイベントを探す
  const activeEvent = EXHIBITION_SCHEDULE.find(ev => {
    const endOfDay = new Date(ev.end);
    endOfDay.setHours(23, 59, 59, 999);
    return today >= ev.start && today <= endOfDay;
  });

  const publicArtworks = artworks.filter(art => {
    const catName = getCategoryName(art.category);
    if (!catName) return true;
    if (PERMANENT_CATEGORIES.includes(catName)) return true;
    if (activeEvent && catName === activeEvent.category) return true;
    return false;
  });

  const ghostArts = artworks.filter(art => getCategoryName(art.category) === 'august-ghost');

  const categories: string[] = Array.from(
    new Set(publicArtworks.map(art => getCategoryName(art.category)).filter(Boolean) as string[])
  );

  return (
    <BrowserRouter>
      {/* ✨ 12月25日当日だけ 'christmas-mode' クラスと特別壁紙を適用 */}
      <div 
        className={isChristmasDay ? 'museum-container christmas-mode' : 'museum-container'}
        style={
          isChristmasDay
            ? {
                background: 'radial-gradient(circle at top, #1b4332 0%, #081c15 100%)',
                minHeight: '100vh',
                transition: 'background 0.5s ease',
              }
            : undefined
        }
      >
        <NavigationBar categories={categories} />

        {/* ▼▼▼ テロップ（マーキー）部分 ▼▼▼ */}
        {activeEvent && activeEvent.message && (
          <div className="ticker-wrap cute-ticker">
            <div className="ticker-move">
              <span className="ticker-item">
                {activeEvent.message}
              </span>
            </div>
          </div>
        )}
        {/* ▲▲▲ テロップここまで ▲▲▲ */}

        {/* ▼▼▼ 🎄 クリスマス・カウントダウン＆当日バナー ▼▼▼ */}
        {isChristmasDay ? (
          // 🎅 12月25日（当日）の表示
          <div style={{ textAlign: 'center', margin: '20px auto', padding: '0 16px', zIndex: 10, position: 'relative' }}>
            <div style={{
              display: 'inline-block',
              background: 'linear-gradient(135deg, #b91c1c, #991b1b)',
              color: '#fef08a',
              padding: '12px 28px',
              borderRadius: '9999px',
              border: '2px solid #facc15',
              fontWeight: 'bold',
              boxShadow: '0 4px 15px rgba(250, 204, 21, 0.35)'
            }}>
              🎅 MERRY CHRISTMAS！本日は額縁がクリスマス特別仕様です 🎄
            </div>
          </div>
        ) : daysUntilChristmas > 0 ? (
          // ⏳ 12月24日までのカウントダウン表示（12月26日以降は自動で消えます）
          <div style={{ textAlign: 'center', margin: '20px auto', padding: '0 16px', zIndex: 10, position: 'relative' }}>
            <div style={{
              display: 'inline-block',
              backgroundColor: '#fef2f2',
              color: '#991b1b',
              border: '2px solid #dc2626',
              padding: '10px 24px',
              borderRadius: '9999px',
              fontWeight: 'bold',
              boxShadow: '0 4px 6px rgba(0,0,0,0.08)'
            }}>
              {daysUntilChristmas === 1 ? (
                <span>🕯️ クリスマスまで あと <strong style={{ fontSize: '1.3rem', color: '#dc2626' }}>1</strong> 日！明日は額縁が特別仕様に変身します ✨</span>
              ) : (
                <span>🎄 クリスマスまで あと <strong style={{ fontSize: '1.3rem', color: '#dc2626' }}>{daysUntilChristmas}</strong> 日！ 🎄</span>
              )}
            </div>
          </div>
        ) : null}
        {/* ▲▲▲ クリスマスバナーここまで ▲▲▲ */}

        <Routes>
          <Route 
            path="/" 
            element={<ExhibitionRoom publicArtworks={publicArtworks} categories={categories} activeEvent={activeEvent} />} 
          />
          <Route 
            path="/room/:categoryId" 
            element={<ExhibitionRoom publicArtworks={publicArtworks} categories={categories} activeEvent={activeEvent} />} 
          />
          <Route 
            path="/scratch" 
            element={<ScratchArtRoom latestArt={publicArtworks[0]} />} 
          />
          <Route 
            path="/news" 
            element={<NewsList />} 
          />
          <Route 
            path="/ghost" 
            element={<GhostExhibition ghostArts={ghostArts} />} 
          />
          <Route 
            path="/quiz" 
            element={<SpecialQuizExhibition />} 
          />
          <Route 
            path="/memory" 
            element={<MemoryGameExhibition />} 
          />
        </Routes>
        
        <footer className="museum-footer" style={isChristmasDay ? { color: '#d1fae5' } : undefined}>
          <div className="footer-bottom">
            <p>© 2026 ひかりARTMUSEUM</p>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}