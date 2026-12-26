// src/components/NavigationBar.tsx

import { useState } from 'react';
import { Link } from 'react-router-dom';

interface NavigationBarProps {
  categories: string[];
}

export default function NavigationBar({ categories }: NavigationBarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-header">

        {/* 美術館ロゴ */}
        <Link
          to="/"
          className="navbar-logo"
          onClick={closeMenu}
        >
          🎨 ひかりART MUSEUM
        </Link>

        {/* ハンバーガーメニュー */}
        <button
          type="button"
          className="hamburger-btn"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? 'メニューを閉じる' : 'メニューを開く'}
          aria-expanded={isOpen}
        >
          {isOpen ? '✖' : '☰'}
        </button>

      </div>

      <div className={`navbar-links ${isOpen ? 'open' : ''}`}>

        {/* ホーム */}
        <Link to="/" onClick={closeMenu}>
          🏠 ホーム
        </Link>

        {/* スクラッチアート */}
        <Link to="/scratch" onClick={closeMenu}>
          ✨ スクラッチ
        </Link>

        {/* カテゴリー別展示室 */}
        {categories.map(cat => (
          <Link
            key={cat}
            to={`/room/${cat}`}
            onClick={closeMenu}
          >
            🖼️ {cat}展
          </Link>
        ))}

      </div>
    </nav>
  );
}