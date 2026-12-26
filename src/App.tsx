// src/App.tsx

import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import ExhibitionRoom from './components/ExhibitionRoom';
import ScratchArtRoom from './components/ScratchArtRoom';
import NewsList from './components/NewsList';
import NavigationBar from './components/NavigationBar';

// 🎍 新春アートおみくじ
import ArtOmikuji from './components/ArtOmikuji';

import type { Artwork } from './types';
import {
  EXHIBITION_SCHEDULE,
  PERMANENT_CATEGORIES
} from './constants';

import './App.css';

export default function App() {

  const [artworks, setArtworks] = useState<Artwork[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  // ========================================
  // microCMSから作品データを取得
  // ========================================
  useEffect(() => {
    const SERVICE_DOMAIN = 'y3scy93hal';

    // 元のAPIキー（変更なし）
    const API_KEY = 'rSrEE2AyKedsAWFehddImURmlgNucTzu8PHB';

    fetch(
      `https://${SERVICE_DOMAIN}.microcms.io/api/v1/artworks?limit=100`,
      {
        headers: {
          'X-MICROCMS-API-KEY': API_KEY
        }
      }
    )
      .then(res => {
        if (!res.ok) {
          throw new Error(`作品取得エラー: ${res.status}`);
        }

        return res.json();
      })
      .then(data => {
        if (!Array.isArray(data.contents)) {
          throw new Error('作品データの形式が正しくありません');
        }

        setArtworks(data.contents);
      })
      .catch(err => {
        console.error(err);
        setError('作品データを読み込めませんでした。');
      });
  }, []);

  // ========================================
  // カテゴリー名を取得
  // ========================================
  const getCategoryName = (raw: any): string | null => {
    if (!raw) return null;

    return typeof raw === 'string'
      ? raw
      : Array.isArray(raw)
        ? raw[0]
        : raw.name;
  };

  // ========================================
  // エラー表示
  // ========================================
  if (error) {
    return (
      <div className="loading-screen">
        <p>{error}</p>

        <button onClick={() => window.location.reload()}>
          再読み込み
        </button>
      </div>
    );
  }

  // ========================================
  // 読み込み中
  // ========================================
  if (!artworks) {
    return (
      <div className="loading-screen">
        作品搬入中...
      </div>
    );
  }

  // ========================================
  // 今日の日付
  // ========================================
  const today = new Date();

  // ========================================
  // 🎍 新春アートおみくじ開催期間
  // 2027年1月1日〜1月31日
  // ========================================
  const isOmikujiPeriod =
    today >= new Date(2027, 0, 1) &&
    today < new Date(2027, 1, 1);

  // ========================================
  // 開催中の企画展を判定
  // ========================================
  const activeEvent = EXHIBITION_SCHEDULE.find(ev => {
    const endOfDay = new Date(ev.end);
    endOfDay.setHours(23, 59, 59, 999);

    return today >= ev.start && today <= endOfDay;
  });

  // ========================================
  // 公開する作品を取得
  // ========================================
  const publicArtworks = artworks.filter(art => {
    const catName = getCategoryName(art.category);

    if (!catName) return true;

    if (PERMANENT_CATEGORIES.includes(catName)) {
      return true;
    }

    if (activeEvent && catName === activeEvent.category) {
      return true;
    }

    return false;
  });

  // ========================================
  // 公開カテゴリー一覧
  // ========================================
  const categories: string[] = Array.from(
    new Set(
      publicArtworks
        .map(art => getCategoryName(art.category))
        .filter(Boolean) as string[]
    )
  );

  // ========================================
  // 画面表示
  // ========================================
  return (
    <BrowserRouter>

      <div className="museum-container">

        {/* ナビゲーション */}
        <NavigationBar categories={categories} />

        {/* 開催中の企画展テロップ */}
        {activeEvent && activeEvent.message && (
          <div className="ticker-wrap cute-ticker">

            <div className="ticker-move">
              <span className="ticker-item">
                {activeEvent.message}
              </span>
            </div>

          </div>
        )}

        {/* ページルーティング */}
        <Routes>

          {/* メイン展示室 */}
          <Route
            path="/"
            element={
              <ExhibitionRoom
                publicArtworks={publicArtworks}
                categories={categories}
                activeEvent={activeEvent}
              />
            }
          />

          {/* カテゴリー別展示室 */}
          <Route
            path="/room/:categoryId"
            element={
              <ExhibitionRoom
                publicArtworks={publicArtworks}
                categories={categories}
                activeEvent={activeEvent}
              />
            }
          />

          {/* スクラッチアート */}
          <Route
            path="/scratch"
            element={
              <ScratchArtRoom
                latestArt={publicArtworks[0]}
              />
            }
          />

          {/* お知らせ */}
          <Route
            path="/news"
            element={<NewsList />}
          />

          {/* 🎍 2027年1月限定 新春アートおみくじ */}
          {isOmikujiPeriod && (
            <Route
              path="/omikuji"
              element={
                <ArtOmikuji artworks={artworks} />
              }
            />
          )}

        </Routes>

        {/* フッター */}
        <footer className="museum-footer">
          <div className="footer-bottom">
            <p>© 2026 ひかりARTMUSEUM</p>
          </div>
        </footer>

      </div>

    </BrowserRouter>
  );
}