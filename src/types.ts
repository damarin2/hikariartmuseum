// src/types.ts

export interface Artwork {
  id: string;
  title: string;
  category?: any;
  comments?: string;
  photo?: { url: string };
  createdAt: string;
  adventDay?: number; // 👈 追加：アドベントカレンダー用の日付（1〜24）
}

export interface ExhibitionEvent {
  start: Date;
  end: Date;
  category: string;
  message: string;
  type: string;
}