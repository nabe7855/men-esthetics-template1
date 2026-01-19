import { ADDRESS, PHONE_NUMBER, STORE_NAME } from "@/constants";
import { MapPin, Navigation, Train } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "アクセス",
};

export default function AccessPage() {
  return (
    <div className="py-20 px-4 animate-in fade-in duration-700">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16 text-center">
          <p className="text-gold-500 tracking-[0.3em] text-xs mb-2 uppercase">
            Access Map
          </p>
          <h1 className="text-4xl md:text-5xl font-serif text-white font-bold mb-6">
            アクセス
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm leading-relaxed">
            都会の隠れ家のような、静かで落ち着いた場所に位置しております。
            <br />
            道に迷われた際はお気軽にお電話ください。
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-12 items-start mb-20">
          <div className="space-y-12">
            <div className="bg-luxury-dark border border-gold-900/50 rounded-2xl p-8">
              <h2 className="text-xl font-serif text-gold-300 mb-8 flex items-center gap-3">
                <MapPin className="text-gold-500" /> 店舗情報
              </h2>
              <div className="space-y-6 text-sm">
                <div>
                  <label className="text-gray-500 block mb-1">店名</label>
                  <p className="text-white font-bold text-lg">{STORE_NAME}</p>
                </div>
                <div>
                  <label className="text-gray-500 block mb-1">住所</label>
                  <p className="text-white leading-relaxed">{ADDRESS}</p>
                </div>
                <div>
                  <label className="text-gray-500 block mb-1">電話番号</label>
                  <a
                    href={`tel:${PHONE_NUMBER}`}
                    className="text-gold-400 font-bold text-xl hover:text-gold-300 transition-colors"
                  >
                    {PHONE_NUMBER}
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-luxury-dark border border-gold-900/50 rounded-2xl p-8">
              <h2 className="text-xl font-serif text-gold-300 mb-8 flex items-center gap-3">
                <Train className="text-gold-500" /> 最寄り駅からのアクセス
              </h2>
              <div className="space-y-6 text-sm leading-relaxed">
                <div className="relative pl-6 border-l-2 border-gold-900">
                  <div className="absolute top-0 -left-[5px] w-2 h-2 rounded-full bg-gold-500" />
                  <p className="text-white font-bold mb-2">
                    東京メトロ 日比谷線「六本木駅」
                  </p>
                  <p className="text-gray-400">
                    4a出口より徒歩3分。交差点を抜けて2つ目の角を左に曲がります。
                  </p>
                </div>
                <div className="relative pl-6 border-l-2 border-gold-900">
                  <div className="absolute top-0 -left-[5px] w-2 h-2 rounded-full bg-gold-500" />
                  <p className="text-white font-bold mb-2">
                    都営大江戸線「六本木駅」
                  </p>
                  <p className="text-gray-400">
                    7番出口より徒歩5分。ミッドタウン方面へ進み、路地を一本入った場所にございます。
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="h-[500px] md:h-full bg-luxury-dark border border-gold-900/50 rounded-2xl overflow-hidden relative">
            {/* Mock Map View - Grayscale Tokyo street view */}
            <div className="absolute inset-0 grayscale opacity-40">
              <img
                src="https://images.unsplash.com/photo-1540959733332-e9ab279c1749?auto=format&fit=crop&q=80&w=800"
                alt="Map View Tokyo Roppongi"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-luxury-black/90 p-8 rounded-2xl border border-gold-500/50 text-center backdrop-blur-md max-w-xs">
                <Navigation className="text-gold-500 mx-auto mb-4" size={40} />
                <p className="text-white font-bold mb-4">
                  Googleマップでルートを確認する
                </p>
                <button className="bg-gold-600 text-white px-8 py-3 rounded-full text-sm font-bold tracking-widest hover:bg-gold-500 transition-all">
                  マップを開く
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Photos of entrance */}
        <section>
          <h2 className="text-2xl font-serif text-white mb-8 text-center">
            外観・道案内
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <img
              src="https://images.unsplash.com/photo-1540959733332-e9ab279c1749?auto=format&fit=crop&q=80&w=400"
              alt="外観"
              className="rounded-xl border border-gold-900/20 aspect-video object-cover"
            />
            <img
              src="https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&q=80&w=400"
              alt="入り口"
              className="rounded-xl border border-gold-900/20 aspect-video object-cover"
            />
            <img
              src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=400"
              alt="周辺"
              className="rounded-xl border border-gold-900/20 aspect-video object-cover"
            />
            <img
              src="https://images.unsplash.com/photo-1538947151057-0903d739b850?auto=format&fit=crop&q=80&w=400"
              alt="看板"
              className="rounded-xl border border-gold-900/20 aspect-video object-cover"
            />
          </div>
        </section>
      </div>
    </div>
  );
}
