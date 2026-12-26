// src/components/ArtOmikuji.tsx

import { useState } from 'react';
import { Link } from 'react-router-dom';

import ArtCard from './ArtCard';
import PictureFrame from './PictureFrame';

import type { Artwork } from '../types';

interface ArtOmikujiProps {
  artworks: Artwork[];
}

// 過去の作品からランダムに1枚選ぶ
function drawArtwork(artworks: Artwork[]): Artwork | null {
  if (artworks.length === 0) {
    return null;
  }

  const randomIndex = Math.floor(Math.random() * artworks.length);

  return artworks[randomIndex];
}

export default function ArtOmikuji({ artworks }: ArtOmikujiProps) {

  // 最新作品を除いた過去の作品
  const pastArtworks = artworks.slice(1);

  // ページを開いた瞬間に抽選
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(
    () => drawArtwork(pastArtworks)
  );

  // もう一度引く
  const handleDraw = () => {
    setSelectedArtwork(drawArtwork(pastArtworks));
  };

  if (!selectedArtwork) {
    return (
      <main className="museum-main" style={{ textAlign: 'center' }}>
        <h2>🎍 新春アートおみくじ</h2>
        <p>おみくじに使える過去の作品がありません。</p>
        <Link to="/">美術館に戻る</Link>
      </main>
    );
  }

  return (
    <main
      className="museum-main"
      style={{
        textAlign: 'center',
        padding: '30px 16px'
      }}
    >

      <h1
        style={{
          color: '#b91c1c',
          fontSize: '2rem',
          marginBottom: '15px'
        }}
      >
        🎍 新春アートおみくじ 🎍
      </h1>

      <p
        style={{
          marginBottom: '30px',
          lineHeight: 1.8
        }}
      >
        新しい一年の始まりに、
        <br />
        美術館の作品と偶然の出会いを。
      </p>

      <div
        style={{
          maxWidth: '650px',
          margin: '0 auto',
          background: '#fffaf0',
          padding: '25px 16px',
          borderRadius: '20px',
          border: '3px solid #d4af37',
          boxShadow: '0 8px 25px rgba(0,0,0,0.1)'
        }}
      >

        <h2
          style={{
            color: '#b91c1c',
            fontSize: '1.5rem',
            marginBottom: '25px'
          }}
        >
          ✨ 今年最初に出会った作品 ✨
        </h2>

        {/* ランダムで選ばれた作品 */}
        <div style={{ margin: '25px auto' }}>
          <PictureFrame theme="classic">
            <ArtCard art={selectedArtwork} />
          </PictureFrame>
        </div>

        <p
          style={{
            color: '#7c2d12',
            marginTop: '20px'
          }}
        >
          🎨 どんな作品と出会えたかな？
        </p>

      </div>

      {/* もう一度引く */}
      <button
        type="button"
        onClick={handleDraw}
        style={{
          marginTop: '30px',
          padding: '14px 28px',
          background: '#b91c1c',
          color: 'white',
          border: 'none',
          borderRadius: '30px',
          fontSize: '1rem',
          fontWeight: 'bold',
          cursor: 'pointer'
        }}
      >
        🎋 もう一度引く
      </button>

      {/* 美術館に戻る */}
      <div style={{ marginTop: '30px' }}>
        <Link
          to="/"
          style={{
            color: '#555',
            textDecoration: 'underline'
          }}
        >
          🏠 美術館に戻る
        </Link>
      </div>

    </main>
  );
}