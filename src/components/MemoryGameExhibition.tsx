// src/components/MemoryGameExhibition.tsx
import { useState, useEffect } from "react";

type Card = {
  id: number;
  value: string;        // ← 画像URLを入れる
  isFlipped: boolean;
  isMatched: boolean;
};

export default function MemoryGameExhibition() {

  // ★ MicroCMS の画像URL（あなたが指定した4枚）
  const imageValues = [
    "https://images.microcms-assets.io/assets/ef1b2541897644b2b7e8388bcb855cf1/c79465888ddb4597a9dad9825838ff5d/IMG_2040.jpeg",
    "https://images.microcms-assets.io/assets/ef1b2541897644b2b7e8388bcb855cf1/54d2a253ad5e456294ea4d97f2115bb3/IMG_1770.jpeg",
    "https://images.microcms-assets.io/assets/ef1b2541897644b2b7e8388bcb855cf1/6771f52e8667478e9e817ad0b24a5bba/IMG_1539.jpeg",
    "https://images.microcms-assets.io/assets/ef1b2541897644b2b7e8388bcb855cf1/9002a4a275814e46bf577e7d1ffbbf66/IMG_1614.jpeg"
  ];

  const createShuffledCards = (): Card[] => {
    // 8枚分のペアカード（4種類 × 2枚）
    const doubled = [...imageValues, ...imageValues];

    // シャッフルして Card 型に変換
    const shuffled: Card[] = doubled
      .sort(() => Math.random() - 0.5)
      .map((url, index) => ({
        id: index,
        value: url,
        isFlipped: false,
        isMatched: false
      }));

    // 中央の特別カード（index = 4）
    const specialCard: Card = {
      id: 999,
      value: "⭐",        // ← 特別カードは絵文字のままでも画像でもOK
      isFlipped: true,
      isMatched: true
    };

    // 3×3 の中央に特別カードを挿入
    const cards: Card[] = [
      ...shuffled.slice(0, 4),
      specialCard,
      ...shuffled.slice(4)
    ];

    return cards;
  };

  const [cards, setCards] = useState<Card[]>(createShuffledCards());
  const [flippedCards, setFlippedCards] = useState<Card[]>([]);
  const [isChecking, setIsChecking] = useState(false);

  const flipCard = (card: Card) => {
    if (isChecking || card.isFlipped || card.isMatched) return;

    const updated = cards.map((c) =>
      c.id === card.id ? { ...c, isFlipped: true } : c
    );
    setCards(updated);

    const newFlipped = [...flippedCards, { ...card, isFlipped: true }];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setIsChecking(true);
      setTimeout(() => checkMatch(newFlipped), 800);
    }
  };

  const checkMatch = (pair: Card[]) => {
    const [a, b] = pair;

    if (a.value === b.value) {
      const updated = cards.map((c) =>
        c.value === a.value ? { ...c, isMatched: true } : c
      );
      setCards(updated);
    } else {
      const updated = cards.map((c) =>
        c.id === a.id || c.id === b.id ? { ...c, isFlipped: false } : c
      );
      setCards(updated);
    }

    setFlippedCards([]);
    setIsChecking(false);
  };

  useEffect(() => {
    const normalCards = cards.filter((c) => c.id !== 999);
    if (normalCards.every((c) => c.isMatched)) {
      alert("🎉 クリア！ 全ペアそろったよ！");
    }
  }, [cards]);

  const resetGame = () => {
    setCards(createShuffledCards());
    setFlippedCards([]);
    setIsChecking(false);
  };

  return (
    <div className="memory-exhibition">
      <h2>🧠 神経衰弱 ひかりの企画展</h2>

      <div className="memory-grid">
        {cards.map((card) => (
          <div
            key={card.id}
            className={`memory-card ${
              card.isFlipped || card.isMatched ? "flipped" : ""
            }`}
            onClick={() => flipCard(card)}
          >
            <div className="card-inner">
              <div className="card-front">❓</div>

              <div className="card-back">
                {card.value.startsWith("http")
                  ? <img src={card.value} alt="art" style={{ width: "100%", height: "100%", borderRadius: "12px" }} />
                  : card.value}
              </div>

            </div>
          </div>
        ))}
      </div>

      <button className="memory-reset-btn" onClick={resetGame}>
        🔄 リセット
      </button>
    </div>
  );
}
