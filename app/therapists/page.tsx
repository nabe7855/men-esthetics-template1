"use client";

import TherapistCard from "@/components/TherapistCard";
import { THERAPISTS } from "@/constants";
import { Search } from "lucide-react";
import { useState } from "react";

export default function TherapistsPage() {
  const [filter, setFilter] = useState<"all" | "working" | "new" | "popular">(
    "all",
  );

  const filteredTherapists = THERAPISTS.filter((t) => {
    if (filter === "working") return t.isWorkingToday;
    if (filter === "new") return t.isNew;
    if (filter === "popular") return t.isPopular;
    return true;
  });

  return (
    <div className="py-20 px-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16 text-center">
          <p className="text-gold-500 tracking-[0.3em] text-xs mb-2 uppercase">
            Our Cast
          </p>
          <h1 className="text-4xl md:text-5xl font-serif text-white font-bold mb-6">
            セラピスト一覧
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm leading-relaxed">
            経験豊かなベテランから、フレッシュな新人まで。当店自慢のセラピストたちが、あなたにぴったりの癒やしを提供いたします。
          </p>
        </header>

        {/* Filters */}
        <div className="mb-12 flex flex-col md:flex-row justify-between items-center gap-6 border-b border-gold-900/30 pb-8">
          <div className="flex flex-wrap justify-center gap-2">
            {[
              { id: "all", label: "すべて" },
              { id: "working", label: "本日出勤中" },
              { id: "new", label: "新人キャスト" },
              { id: "popular", label: "人気キャスト" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setFilter(item.id as any)}
                className={`px-6 py-2 rounded-full text-xs font-bold tracking-widest transition-all border ${
                  filter === item.id
                    ? "bg-gold-600 border-gold-500 text-white"
                    : "bg-luxury-dark border-gold-900 text-gray-400 hover:border-gold-500"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <input
              type="text"
              placeholder="キャスト名で検索..."
              className="w-full bg-luxury-dark border border-gold-900 rounded-full py-2.5 px-5 pl-12 text-sm text-white focus:outline-none focus:border-gold-500 transition-colors"
            />
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-900"
              size={18}
            />
          </div>
        </div>

        {/* Results */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
          {filteredTherapists.map((t) => (
            <TherapistCard key={t.id} therapist={t} />
          ))}
        </div>

        {filteredTherapists.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-gray-500 italic">
              該当するセラピストは見つかりませんでした。
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
