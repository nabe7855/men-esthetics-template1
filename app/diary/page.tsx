"use client";

import { BLOG_POSTS, THERAPISTS } from "@/constants";
import { Calendar, ChevronRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function DiaryListPage() {
  const [selectedTherapistId, setSelectedTherapistId] = useState<
    string | "all"
  >("all");

  const diaries = BLOG_POSTS.filter((post) => post.category === "Diary");
  const filteredDiaries =
    selectedTherapistId === "all"
      ? diaries
      : diaries.filter((d) => d.therapistId === selectedTherapistId);

  return (
    <div className="py-20 px-4 animate-in fade-in duration-700">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16 text-center">
          <p className="text-gold-500 tracking-[0.3em] text-xs mb-2 uppercase">
            Cast Diary
          </p>
          <h1 className="text-4xl md:text-5xl font-serif text-white font-bold mb-6">
            写メ日記一覧
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm leading-relaxed">
            セラピストたちの日常や、ここだけの特別な一枚を。気になるキャストの最新情報をチェックしましょう。
          </p>
        </header>

        {/* Filter by Therapist */}
        <div className="mb-12 flex overflow-x-auto pb-4 gap-4 scrollbar-hide justify-center">
          <button
            onClick={() => setSelectedTherapistId("all")}
            className={`flex-shrink-0 px-6 py-2 rounded-full text-xs font-bold transition-all border ${
              selectedTherapistId === "all"
                ? "bg-gold-600 border-gold-500 text-white"
                : "bg-luxury-dark border-gold-900 text-gray-400 hover:border-gold-500"
            }`}
          >
            全員
          </button>
          {THERAPISTS.map((t) => (
            <button
              key={t.id}
              onClick={() => setSelectedTherapistId(t.id)}
              className={`flex-shrink-0 px-6 py-2 rounded-full text-xs font-bold transition-all border ${
                selectedTherapistId === t.id
                  ? "bg-gold-600 border-gold-500 text-white"
                  : "bg-luxury-dark border-gold-900 text-gray-400 hover:border-gold-500"
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>

        {/* Diary Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDiaries.map((diary) => {
            const therapist = THERAPISTS.find(
              (t) => t.id === diary.therapistId,
            );
            return (
              <Link
                key={diary.id}
                href={`/diary/${diary.id}`}
                className="group bg-luxury-dark border border-gold-900/30 rounded-2xl overflow-hidden hover:border-gold-500 transition-all"
              >
                <div className="aspect-square relative overflow-hidden">
                  <img
                    src={diary.image}
                    alt={diary.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent opacity-60" />
                  <div className="absolute bottom-4 left-4">
                    <div className="flex items-center gap-2 text-white">
                      <div className="w-8 h-8 rounded-full border border-gold-500 overflow-hidden bg-luxury-black">
                        <img
                          src={therapist?.image}
                          alt={therapist?.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="text-xs font-bold tracking-widest">
                        {therapist?.name}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-[10px] text-gray-500 mb-3">
                    <Calendar size={12} className="text-gold-600" />
                    {diary.date.replace(/-/g, ".")}
                  </div>
                  <h3 className="text-white font-bold leading-relaxed mb-4 line-clamp-2 group-hover:text-gold-400 transition-colors">
                    {diary.title}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-gold-500 font-bold tracking-[0.2em] uppercase">
                      Read More
                    </span>
                    <ChevronRight
                      size={16}
                      className="text-gold-500 transform group-hover:translate-x-1 transition-transform"
                    />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {filteredDiaries.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-gray-500 italic">
              まだ日記が投稿されていません。
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
