import { BLOG_POSTS, PHONE_NUMBER, THERAPISTS } from "@/constants";
import {
  Calendar,
  ChevronLeft,
  Heart,
  Image as ImageIcon,
  MessageCircle,
  Phone,
  Ruler,
  User,
} from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const therapist = THERAPISTS.find((t) => t.id === id);
  return {
    title: therapist
      ? `${therapist.name} - プロフィール`
      : "セラピストが見つかりませんでした",
  };
}

export default async function TherapistDetailPage({ params }: Props) {
  const { id } = await params;
  const therapist = THERAPISTS.find((t) => t.id === id);
  // Related diaries
  const diaryEntries = BLOG_POSTS.filter(
    (p) => p.therapistId === id && p.category === "Diary",
  ).slice(0, 3);

  if (!therapist) {
    return (
      <div className="py-40 text-center">
        セラピストが見つかりませんでした。
      </div>
    );
  }

  // Placeholder gallery for the specific Japanese therapist
  const galleryImages = [
    therapist.image,
    "https://images.unsplash.com/photo-1542156822-6924d1a71aba?auto=format&fit=crop&q=80&w=300",
    "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=300",
  ];

  return (
    <div className="py-12 md:py-20 px-4 animate-in fade-in duration-700">
      <div className="max-w-6xl mx-auto">
        <Link
          href="/therapists"
          className="inline-flex items-center gap-2 text-gold-500 mb-8 hover:text-gold-400 transition-colors text-sm font-bold"
        >
          <ChevronLeft size={20} /> キャスト一覧に戻る
        </Link>

        <div className="grid md:grid-cols-5 gap-12">
          {/* Main Photo */}
          <div className="md:col-span-2">
            <div className="sticky top-24">
              <img
                src={therapist.image}
                alt={therapist.name}
                className="w-full h-auto rounded-2xl shadow-2xl border border-gold-900/20"
              />
              <div className="mt-6 grid grid-cols-3 gap-4">
                {galleryImages.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    className="rounded-lg opacity-60 hover:opacity-100 transition-opacity cursor-pointer aspect-square object-cover"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Profile Details */}
          <div className="md:col-span-3">
            <header className="mb-10">
              <span className="text-gold-500 tracking-[0.3em] text-xs font-bold mb-2 block uppercase">
                {therapist.catchphrase}
              </span>
              <div className="flex items-end gap-6">
                <h1 className="text-5xl font-serif text-white font-bold">
                  {therapist.name}
                </h1>
                <span className="text-gray-500 text-lg">{therapist.age}歳</span>
              </div>
            </header>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
              <div className="bg-luxury-dark border border-gold-900/30 p-4 rounded-xl text-center">
                <Ruler className="text-gold-500 mx-auto mb-2" size={20} />
                <p className="text-[10px] text-gray-500 mb-1 font-bold uppercase tracking-tighter">
                  Height
                </p>
                <p className="text-white font-bold">{therapist.height}cm</p>
              </div>
              <div className="bg-luxury-dark border border-gold-900/30 p-4 rounded-xl text-center">
                <User className="text-gold-500 mx-auto mb-2" size={20} />
                <p className="text-[10px] text-gray-500 mb-1 font-bold uppercase tracking-tighter">
                  Bust
                </p>
                <p className="text-white font-bold">{therapist.bust}カップ</p>
              </div>
              <div className="bg-luxury-dark border border-gold-900/30 p-4 rounded-xl text-center">
                <span className="text-gold-500 text-lg font-bold block mb-2">
                  W
                </span>
                <p className="text-[10px] text-gray-500 mb-1 font-bold uppercase tracking-tighter">
                  Waist
                </p>
                <p className="text-white font-bold">{therapist.waist}cm</p>
              </div>
              <div className="bg-luxury-dark border border-gold-900/30 p-4 rounded-xl text-center">
                <span className="text-gold-500 text-lg font-bold block mb-2">
                  H
                </span>
                <p className="text-[10px] text-gray-500 mb-1 font-bold uppercase tracking-tighter">
                  Hip
                </p>
                <p className="text-white font-bold">{therapist.hip}cm</p>
              </div>
            </div>

            <section className="mb-12">
              <h3 className="text-xl font-serif text-gold-300 mb-6 flex items-center gap-3">
                <Heart className="text-gold-500" size={20} />{" "}
                セラピストからのメッセージ
              </h3>
              <p className="text-gray-400 leading-relaxed whitespace-pre-wrap mb-6">
                {therapist.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {therapist.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-gold-900/20 border border-gold-900 text-gold-500 text-xs rounded-full"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </section>

            {/* Photo Diary Section */}
            {diaryEntries.length > 0 && (
              <section className="mb-12">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-serif text-gold-300 flex items-center gap-3">
                    <ImageIcon className="text-gold-500" size={20} /> 写メ日記
                  </h3>
                  <Link
                    href="/diary"
                    className="text-xs text-gray-400 hover:text-gold-500 transition-colors"
                  >
                    一覧を見る
                  </Link>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {diaryEntries.map((diary) => (
                    <Link
                      key={diary.id}
                      href={`/diary/${diary.id}`}
                      className="group block"
                    >
                      <div className="aspect-square rounded-xl overflow-hidden mb-2 border border-gold-900/20">
                        <img
                          src={diary.image}
                          alt={diary.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>
                      <p className="text-[10px] text-gray-500 line-clamp-1 group-hover:text-gold-400">
                        {diary.title}
                      </p>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            <section className="mb-12">
              <h3 className="text-xl font-serif text-gold-300 mb-6 flex items-center gap-3">
                <Calendar className="text-gold-500" size={20} /> 本日の出勤時間
              </h3>
              <div className="bg-luxury-dark border border-gold-900/30 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-2 h-2 rounded-full ${therapist.isWorkingToday ? "bg-green-500" : "bg-gray-600"}`}
                    />
                    <span className="text-white font-bold">
                      {therapist.isWorkingToday
                        ? "11:00 - 22:00 本日出勤中"
                        : "本日お休み"}
                    </span>
                  </div>
                  <Link
                    href="/schedule"
                    className="text-gold-500 text-xs hover:underline"
                  >
                    他の日程を確認する
                  </Link>
                </div>
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                  {[
                    "11:00",
                    "12:30",
                    "14:00",
                    "15:30",
                    "17:00",
                    "18:30",
                    "20:00",
                    "21:30",
                  ].map((t) => {
                    const isOk = Math.random() > 0.4;
                    return (
                      <div
                        key={t}
                        className={`py-2 text-center text-[10px] rounded border ${isOk ? "bg-gold-500/10 border-gold-500/30 text-gold-400 font-bold" : "bg-gray-900 border-gray-800 text-gray-700 line-through"}`}
                      >
                        {t}
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* CTAs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <a
                href={`tel:${PHONE_NUMBER}`}
                className="flex items-center justify-center gap-3 bg-gold-600 text-white py-5 rounded-xl font-bold tracking-[0.2em] hover:bg-gold-500 transition-all"
              >
                <Phone size={24} /> {therapist.name}を指名で電話予約
              </a>
              <a
                href="#"
                className="flex items-center justify-center gap-3 bg-green-600 text-white py-5 rounded-xl font-bold tracking-[0.2em] hover:bg-green-500 transition-all"
              >
                <MessageCircle size={24} /> LINEで24時間予約
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
