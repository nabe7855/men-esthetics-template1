"use client";

import TherapistCard from "@/components/TherapistCard";
import { THERAPISTS } from "@/constants";
import { useState } from "react";

export default function SchedulePage() {
  const [activeTab, setActiveTab] = useState(0);

  const dates = [...Array(7)].map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    return {
      day: d.getDate(),
      label: ["日", "月", "火", "水", "木", "金", "土"][d.getDay()],
      full: d.toLocaleDateString("ja-JP", { month: "short", day: "numeric" }),
    };
  });

  return (
    <div className="py-20 px-4 animate-in fade-in duration-700">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16 text-center">
          <p className="text-gold-500 tracking-[0.3em] text-xs mb-2">
            SCHEDULE
          </p>
          <h1 className="text-4xl md:text-5xl font-serif text-white font-bold mb-6">
            出勤スケジュール
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm leading-relaxed">
            セラピストの出勤状況をご確認いただけます。人気セラピストは埋まりやすいため、お早めのご予約をお勧めいたします。
          </p>
        </header>

        {/* Date Selector */}
        <div className="flex overflow-x-auto pb-4 gap-2 mb-12 scrollbar-hide justify-center">
          {dates.map((d, i) => (
            <button
              key={i}
              onClick={() => setActiveTab(i)}
              className={`flex-shrink-0 w-20 py-4 rounded-xl border transition-all flex flex-col items-center justify-center ${
                activeTab === i
                  ? "bg-gold-600 border-gold-500 text-white"
                  : "bg-luxury-dark border-gold-900 text-gray-400 hover:border-gold-500"
              }`}
            >
              <span className="text-[10px] font-bold tracking-tighter mb-1 uppercase opacity-70">
                {d.label}
              </span>
              <span className="text-xl font-serif font-bold">{d.day}</span>
            </button>
          ))}
        </div>

        {/* Schedule Grid */}
        <div className="space-y-12">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-serif text-white gold-gradient font-bold">
              {dates[activeTab].full}（{dates[activeTab].label}）の出勤キャスト
            </h2>
            <div className="h-px flex-grow bg-gold-900/30" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
            {/* Logic: Mocking working status based on activeTab. 
                In a real app, this would query a backend with the specific date. */}
            {THERAPISTS.filter((_, idx) => (idx + activeTab) % 2 === 0).map(
              (t) => (
                <div key={t.id} className="relative">
                  <TherapistCard therapist={{ ...t, isWorkingToday: true }} />
                  <div className="mt-4 bg-luxury-black border border-gold-900/30 rounded-lg p-3">
                    <p className="text-[10px] text-gray-500 mb-2 font-bold tracking-widest">
                      RESERVATION STATUS
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {["11:00", "14:00", "18:00", "21:00", "00:00"].map(
                        (time) => {
                          const isAvailable = Math.random() > 0.4;
                          return (
                            <span
                              key={time}
                              className={`text-[9px] px-1.5 py-0.5 rounded border ${
                                isAvailable
                                  ? "text-gold-400 border-gold-500/30"
                                  : "text-gray-700 border-gray-900 line-through"
                              }`}
                            >
                              {time}
                            </span>
                          );
                        },
                      )}
                    </div>
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
