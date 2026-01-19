
import React from 'react';
import { Therapist, Course, BlogPost } from './types';

export const STORE_NAME = "GRAND LUXE TOKYO";
export const PHONE_NUMBER = "03-1234-5678";
export const LINE_ID = "@grandluxe_tokyo";
export const ADDRESS = "東京都港区六本木X-X-X LUXEビル 4F";

export const THERAPISTS: Therapist[] = [
  {
    id: "1",
    name: "麗華 (Reika)",
    age: 22,
    height: 162,
    bust: "E",
    waist: 58,
    hip: 86,
    catchphrase: "圧倒的透明感と極上の癒やしを貴方に",
    description: "プロのモデル経験もある、洗練された容姿と気品溢れる接客が自慢です。心地よいリズムの施術で、日々の疲れを根本から解きほぐします。",
    image: "https://images.unsplash.com/photo-1542156822-6924d1a71aba?auto=format&fit=crop&q=80&w=600",
    isNew: false,
    isPopular: true,
    isWorkingToday: true,
    tags: ["癒やし系", "スレンダー", "テクニシャン"]
  },
  {
    id: "2",
    name: "美結 (Miyu)",
    age: 24,
    height: 158,
    bust: "F",
    waist: 60,
    hip: 88,
    catchphrase: "包み込むような優しさで最高のひとときを",
    description: "明るく親しみやすい性格で、初めてのお客様でもリラックスしていただけます。力加減にこだわったアロマオイルマッサージが得意です。",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=600",
    isNew: true,
    isPopular: false,
    isWorkingToday: true,
    tags: ["愛嬌", "グラマラス", "マッサージ重視"]
  },
  {
    id: "3",
    name: "沙羅 (Sara)",
    age: 26,
    height: 165,
    bust: "D",
    waist: 59,
    hip: 85,
    catchphrase: "都会の喧騒を忘れさせるラグジュアリー体験",
    description: "落ち着いた大人の女性の魅力を持ち合わせています。細かい気配りと丁寧な施術で、心身ともに最高のリフレッシュをお約束します。",
    image: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=600",
    isNew: false,
    isPopular: true,
    isWorkingToday: false,
    tags: ["大人系", "美脚", "聞き上手"]
  },
  {
    id: "4",
    name: "ひまり (Himari)",
    age: 21,
    height: 155,
    bust: "C",
    waist: 57,
    hip: 84,
    catchphrase: "可憐な笑顔とフレッシュな感性",
    description: "一生懸命で丁寧な施術が好評です。フレッシュな感性で、お客様お一人おひとりに寄り添ったサービスを提供いたします。",
    image: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&q=80&w=600",
    isNew: true,
    isPopular: false,
    isWorkingToday: true,
    tags: ["新人", "小柄", "一生懸命"]
  }
];

export const COURSES: Course[] = [
  { id: "c1", name: "スタンダードアロマコース", duration: 60, price: 15000, description: "全身を丁寧にほぐす、当店標準のラグジュアリーコースです。" },
  { id: "c2", name: "プレミアムラグジュアリーコース", duration: 90, price: 22000, description: "お疲れの箇所を重点的にケアする、一番人気の充実コース。" },
  { id: "c3", name: "ロイヤルVIPエグゼクティブ", duration: 120, price: 30000, description: "至高の癒やしを追求した、完全プライベートな極上の2時間。" }
];

export const BLOG_POSTS: BlogPost[] = [
  { id: "d1", title: "麗華です、おやすみの日に美術館へ", category: "Diary", date: "2024-03-20", content: "今日は久々のお休みをいただき、六本木の美術館に行ってきました。\n素敵なアートに触れて、心もリフレッシュ。明日からまた皆様を最高の癒やしでお迎えしますね。", image: "https://images.unsplash.com/photo-1516239482977-b550ba7253f2?auto=format&fit=crop&q=80&w=800", therapistId: "1" },
  { id: "d2", title: "ランチに美味しいパスタを食べました♪", category: "Diary", date: "2024-03-19", content: "今日は美結と一緒にランチへ！\nふわふわのパンケーキも食べてお腹いっぱいです。夜の出勤、元気に頑張ります！", image: "https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?auto=format&fit=crop&q=80&w=800", therapistId: "2" },
  { id: "d3", title: "新しい入浴剤がお気に入りです", category: "Diary", date: "2024-03-18", content: "沙羅です。最近お気に入りのバスソルトを見つけました。\nラベンダーの香りでぐっすり眠れます。皆様のおすすめのリラックス法もぜひ教えてくださいね。", image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800", therapistId: "3" },
  { id: "d4", title: "一生懸命練習しています！", category: "Diary", date: "2024-03-17", content: "ひまりです！今日は研修でした。\nもっともっとお客様に喜んでいただけるよう、マッサージの技術を磨いています。ぜひ会いに来てください！", image: "https://images.unsplash.com/photo-1515377662630-6c73f5a54457?auto=format&fit=crop&q=80&w=800", therapistId: "4" },
  { id: "d5", title: "自撮り練習中...笑", category: "Diary", date: "2024-03-16", content: "麗華です。自撮りって難しいですね...！\n今日のメイクはいつもより少し大人っぽくしてみました。お店でお待ちしています。", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800", therapistId: "1" },
  { id: "b1", title: "冬の乾燥対策キャンペーン実施中", category: "Campaign", date: "2024-01-20", content: "寒い日が続きますが、皆様いかがお過ごしでしょうか...", image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&q=80&w=800" },
];
