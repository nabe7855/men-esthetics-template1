import { BLOG_POSTS, PHONE_NUMBER, THERAPISTS } from "@/constants";
import {
  ArrowRight,
  Calendar,
  ChevronLeft,
  MessageCircle,
  Phone,
} from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const diary = BLOG_POSTS.find((p) => p.id === id);
  return {
    title: diary ? `${diary.title}` : "記事が見つかりませんでした",
  };
}

export default async function DiaryDetailPage({ params }: Props) {
  const { id } = await params;
  const diary = BLOG_POSTS.find((p) => p.id === id);
  const therapist = THERAPISTS.find((t) => t.id === diary?.therapistId);

  if (!diary || !therapist) {
    return (
      <div className="py-40 text-center">記事が見つかりませんでした。</div>
    );
  }

  // Related diaries by the same therapist
  const relatedDiaries = BLOG_POSTS.filter(
    (p) => p.therapistId === therapist.id && p.id !== diary.id,
  ).slice(0, 3);

  return (
    <div className="py-12 md:py-20 px-4 animate-in fade-in duration-700">
      <div className="max-w-4xl mx-auto">
        <Link
          href="/diary"
          className="inline-flex items-center gap-2 text-gold-500 mb-8 hover:text-gold-400 transition-colors text-sm font-bold"
        >
          <ChevronLeft size={18} /> 一覧に戻る
        </Link>

        <article className="bg-luxury-dark border border-gold-900/30 rounded-3xl overflow-hidden mb-12">
          {/* Main Content Area */}
          <div className="p-6 md:p-12">
            <header className="mb-8">
              <div className="flex items-center gap-3 text-xs text-gold-500 mb-4 font-bold tracking-widest uppercase">
                <Calendar size={14} />
                {diary.date.replace(/-/g, ".")}
                <span className="mx-2 text-gold-900">|</span>
                <span className="text-gray-400">
                  {therapist.name}の写メ日記
                </span>
              </div>
              <h1 className="text-2xl md:text-4xl font-serif text-white font-bold leading-snug">
                {diary.title}
              </h1>
            </header>

            {/* Photo */}
            <div className="mb-10 rounded-2xl overflow-hidden border border-gold-900/20 shadow-2xl">
              <img
                src={diary.image}
                alt={diary.title}
                className="w-full h-auto object-cover max-h-[800px]"
              />
            </div>

            {/* Text Body */}
            <div className="text-gray-300 leading-loose whitespace-pre-wrap mb-12 text-base md:text-lg">
              {diary.content}
            </div>

            {/* Author Profile Link */}
            <div className="bg-luxury-black/50 border border-gold-900/20 rounded-2xl p-6 flex items-center gap-6">
              <Link
                href={`/therapist/${therapist.id}`}
                className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-2 border-gold-500 flex-shrink-0"
              >
                <img
                  src={therapist.image}
                  alt={therapist.name}
                  className="w-full h-full object-cover"
                />
              </Link>
              <div className="flex-grow">
                <p className="text-gold-500 text-[10px] font-bold tracking-widest mb-1 uppercase">
                  Cast Profile
                </p>
                <h3 className="text-xl font-serif text-white font-bold mb-2">
                  {therapist.name}
                </h3>
                <Link
                  href={`/therapist/${therapist.id}`}
                  className="inline-flex items-center gap-1 text-xs text-gray-400 hover:text-gold-400 transition-colors"
                >
                  プロフィールの詳細を見る <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </article>

        {/* Reservation CTAs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-20">
          <a
            href={`tel:${PHONE_NUMBER}`}
            className="flex items-center justify-center gap-3 bg-gold-600 text-white py-5 rounded-xl font-bold tracking-[0.2em] hover:bg-gold-500 transition-all shadow-xl"
          >
            <Phone size={24} /> {therapist.name}を指名で電話予約
          </a>
          <a
            href="#"
            className="flex items-center justify-center gap-3 bg-green-600 text-white py-5 rounded-xl font-bold tracking-[0.2em] hover:bg-green-500 transition-all shadow-xl"
          >
            <MessageCircle size={24} /> LINEで24時間予約
          </a>
        </div>

        {/* Related Entries */}
        {relatedDiaries.length > 0 && (
          <section className="border-t border-gold-900/30 pt-16">
            <h2 className="text-2xl font-serif text-white mb-8 text-center">
              {therapist.name}の過去の日記
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {relatedDiaries.map((d) => (
                <Link
                  key={d.id}
                  href={`/diary/${d.id}`}
                  className="group block"
                >
                  <div className="aspect-square rounded-xl overflow-hidden mb-3 border border-gold-900/20">
                    <img
                      src={d.image}
                      alt={d.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <p className="text-xs text-gray-400 mb-1">
                    {d.date.replace(/-/g, ".")}
                  </p>
                  <h4 className="text-white text-sm font-bold line-clamp-1 group-hover:text-gold-500 transition-colors">
                    {d.title}
                  </h4>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
