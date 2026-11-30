// src/components/AdventCalendar.tsx
import { useState, useEffect } from 'react';
import type { Artwork } from '../types';

export default function AdventCalendar() {
  const [artworks, setArtworks] = useState<Artwork[]>([]);

  useEffect(() => {
    const SERVICE_DOMAIN = 'y3scy93hal';
    const API_KEY = 'rSrEE2AyKedsAWFehddImURmlgNucTzu8PHB';

    // ✨ 変更①：24日分の絞り込み（filters=adventDay...）を外し、展示作品を取得する
    // ※もしクリスマス用の絵だけに絞りたい場合は、元のURLに戻してもOKです
    fetch(`https://${SERVICE_DOMAIN}.microcms.io/api/v1/artworks?limit=50`, {
      headers: { 'X-MICROCMS-API-KEY': API_KEY }
    })
      .then(res => res.json())
      .then(data => setArtworks(data.contents))
      .catch(err => console.error(err));
  }, []);

  // 日本時間（JST）の取得
  const now = new Date();
  const jstTime = new Date(now.getTime() + 9 * 60 * 60 * 1000);
  const currentYear = jstTime.getUTCFullYear();
  let currentMonth = jstTime.getUTCMonth() + 1;
  let currentDate = jstTime.getUTCDate();

  // 🛠️ テスト用スイッチ：開発中に見え方を確認したいときは、以下の「//」を消してください！
  // currentMonth = 12; currentDate = 20; // ← イブ4日前のカウントダウンを確認
  // currentMonth = 12; currentDate = 24; // ← クリスマスイブ当日の表示を確認
  // currentMonth = 12; currentDate = 25; // ← クリスマス当日（壁紙＆額縁チェンジ！）を確認

  // ✨ 変更②：イブ（12/24）までの残り日数と、当日判定を計算する
  const todayUtc = Date.UTC(currentYear, currentMonth - 1, currentDate);
  const eveUtc = Date.UTC(currentYear, 11, 24); // JavaScriptの月は0始まりなので「11」が12月
  const daysUntilEve = Math.ceil((eveUtc - todayUtc) / (1000 * 60 * 60 * 24));

  const isChristmasEve = currentMonth === 12 && currentDate === 24;
  const isChristmasDay = currentMonth === 12 && currentDate === 25;

  // ✨ 変更③：クリスマス当日（12/25）だけ「壁紙（背景）」を切り替える設定
  const wallpaperStyle = isChristmasDay
    ? {
        // 🎄 12月25日限定：深いモミの木グリーンの特別壁紙
        background: 'radial-gradient(circle at top, #1b4332 0%, #081c15 100%)',
        color: '#fefce8',
      }
    : {
        // 🖼️ 通常・カウントダウン期間：温かみのある美術館の白壁
        backgroundColor: '#fdfbf7',
        color: '#333333',
      };

  return (
    <div style={{ ...wallpaperStyle, minHeight: '100vh', padding: '2rem', transition: 'all 0.5s ease' }}>
      <div style={{ maxWidth: '1024px', margin: '0 auto' }}>
        
        {/* ✨ 変更④：日付によって変わるカウントダウン＆お祝いメッセージ */}
        <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
          {isChristmasDay ? (
            // 🎅 12月25日当日のヘッダー
            <div>
              <p style={{ color: '#facc15', fontWeight: 'bold', letterSpacing: '0.1em', marginBottom: '0.5rem' }}>
                ✨ MERRY CHRISTMAS ✨
              </p>
              <h1 style={{ fontSize: '2.2rem', fontWeight: 'bold', color: '#ffffff', textShadow: '0 2px 10px rgba(250, 204, 21, 0.4)' }}>
                🎄 ひかりARTMUSEUM クリスマス特別展示室 🎄
              </h1>
              <p style={{ color: '#d1fae5', marginTop: '0.5rem' }}>
                きょうはクリスマス！美術館の壁紙と額縁が特別仕様になりました
              </p>
            </div>
          ) : isChristmasEve ? (
            // 🕯️ 12月24日（イブ）のヘッダー
            <div>
              <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#991b1b' }}>
                🕯️ 今夜はクリスマスイブ！ 🕯️
              </h1>
              <p style={{ color: '#b91c1c', fontWeight: 'bold', fontSize: '1.1rem', marginTop: '0.5rem' }}>
                あしたは美術館の壁紙と額縁がクリスマス仕様に変身しますお楽しみに！
              </p>
            </div>
          ) : (
            // ⏳ 12月23日以前のカウントダウンヘッダー
            <div>
              <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#166534', marginBottom: '1rem' }}>
                🎄 ひかりARTMUSEUM 🎄
              </h1>
              {daysUntilEve > 0 && (
                <div style={{
                  display: 'inline-block',
                  backgroundColor: '#fef2f2',
                  border: '2px solid #dc2626',
                  borderRadius: '999px',
                  padding: '0.6rem 1.8rem',
                  color: '#991b1b',
                  fontWeight: 'bold',
                  fontSize: '1.2rem',
                  boxShadow: '0 4px 12px rgba(220, 38, 38, 0.15)'
                }}>
                  🎅 クリスマスイブまで あと <span style={{ fontSize: '1.6rem', color: '#dc2626' }}>{daysUntilEve}</span> 日！
                </div>
              )}
            </div>
          )}
        </div>

        {/* ✨ 変更⑤：24個の扉をなくし、作品の額縁が日付によって切り替わるギャラリーにする */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '2rem' }}>
          {artworks.map((artwork) => (
            <div
              key={artwork.id}
              style={
                isChristmasDay
                  ? {
                      // 🎄 12月25日限定の特別額縁（ゴールドの枠 ＋ 赤いライン ＋ 豪華な影）
                      backgroundColor: '#fffbeb',
                      padding: '14px',
                      border: '12px solid #d4af37',
                      outline: '3px solid #b91c1c',
                      outlineOffset: '-8px',
                      borderRadius: '6px',
                      boxShadow: 'inset 0 4px 8px rgba(0,0,0,0.3), 0 12px 28px rgba(0,0,0,0.6)',
                      position: 'relative',
                    }
                  : {
                      // 🖼️ 普段の額縁（落ち着いた木目ブラウン ＋ 白マット）
                      backgroundColor: '#ffffff',
                      padding: '14px',
                      border: '12px solid #5C4033',
                      borderRadius: '4px',
                      boxShadow: 'inset 0 4px 8px rgba(0,0,0,0.3), 6px 10px 16px rgba(0,0,0,0.15)',
                      position: 'relative',
                    }
              }
            >
              {/* クリスマス当日だけ額縁の右上にリボンバッジをつける */}
              {isChristmasDay && (
                <div style={{ position: 'absolute', top: '-18px', right: '-14px', fontSize: '2rem', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.4))' }}>
                  🎀
                </div>
              )}

              {artwork.photo && (
                <img
                  src={artwork.photo.url}
                  alt={artwork.title || '作品'}
                  style={{ width: '100%', aspectRatio: '1/1', objectFit: 'cover', display: 'block' }}
                />
              )}

              {/* キャプション（作品名） */}
              {artwork.title && (
                <p style={{ textAlign: 'center', marginTop: '10px', marginBottom: 0, fontWeight: 'bold', color: '#333' }}>
                  {artwork.title}
                </p>
              )}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}