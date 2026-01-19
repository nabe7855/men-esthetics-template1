import { Heart, Shield, Sparkles } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "コンセプト",
};

export default function ConceptPage() {
  return (
    <div className="animate-in fade-in duration-1000">
      {/* Hero */}
      <section className="h-[60vh] relative flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&q=80&w=1920"
            alt="Luxury Spa Concept"
            className="w-full h-full object-cover brightness-[0.3]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-luxury-black" />
        </div>
        <div className="relative z-10 text-center">
          <p className="text-gold-500 tracking-[0.5em] text-sm mb-4 uppercase">
            Our Philosophy
          </p>
          <h1 className="text-4xl md:text-6xl font-serif text-white font-bold tracking-widest leading-tight">
            コンセプト
          </h1>
        </div>
      </section>

      {/* Philosophy Content */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-serif text-gold-300 mb-12 tracking-widest leading-loose">
            都会に佇む「静寂」と「高揚」の境界線。
            <br />
            日常を脱ぎ捨て、魂から癒やされる至福の刻を。
          </h2>
          <div className="space-y-12 text-gray-400 leading-relaxed text-sm md:text-base">
            <p>
              GRAND LUXE TOKYOは、単なるマッサージサロンではありません。
              <br />
              日々第一線で活躍される紳士の皆様に、心身ともに真の安らぎを提供するための「隠れ家」です。
            </p>
            <p>
              私たちが追求するのは、視覚、聴覚、嗅覚、そして触覚。五感すべてを満たす極上の体験。
              <br />
              一歩足を踏み入れれば、そこは喧騒から切り離された別世界。
            </p>
            <p>
              選び抜かれたセラピストたちによる、献的には洗練されたサービス。
              <br />
              一人ひとりのお客様に寄り添い、その日のコンディションに合わせた最高の癒やしをお約束いたします。
            </p>
          </div>
        </div>
      </section>

      {/* Commitment */}
      <section className="py-24 bg-luxury-dark">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif text-white mb-4">
              ３つのこだわり
            </h2>
            <div className="w-24 h-px bg-gold-600 mx-auto" />
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto bg-gold-900/20 border border-gold-900 flex items-center justify-center rounded-full mb-8">
                <Shield className="text-gold-500" size={32} />
              </div>
              <h3 className="text-xl font-serif text-white mb-6">
                Privacy & Safety
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                完全個室・完全予約制。誰にも邪魔されないプライベート空間で、安心してお過ごしいただけます。セキュリティも万全を期しております。
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 mx-auto bg-gold-900/20 border border-gold-900 flex items-center justify-center rounded-full mb-8">
                <Sparkles className="text-gold-500" size={32} />
              </div>
              <h3 className="text-xl font-serif text-white mb-6">
                High Quality Casting
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                セラピストの採用基準は、業界最高水準。技術はもちろん、品格と知性を兼ね備えたキャストのみが在籍しております。
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 mx-auto bg-gold-900/20 border border-gold-900 flex items-center justify-center rounded-full mb-8">
                <Heart className="text-gold-500" size={32} />
              </div>
              <h3 className="text-xl font-serif text-white mb-6">
                Hospitality
              </h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                マニュアルを超えた「真心」のおもてなし。お客様の小さな変化にも気づき、最高にリラックスできる時間を作り上げます。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interior Gallery */}
      <section className="py-24 bg-luxury-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-serif text-white mb-8">
                空間へのこだわり
              </h2>
              <p className="text-gray-400 mb-8 leading-relaxed">
                インテリア一つひとつにこだわり、落ち着いたダークトーンの色彩と柔らかな照明で、非日常的な空間を演出。忙しい日常を忘れ、自分自身を取り戻すための特別な場所をご用意いたしました。
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&q=80&w=600"
                alt="Luxury Spa Room 1"
                className="rounded-xl"
              />
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=600"
                alt="Luxury Spa Room 2"
                className="rounded-xl translate-y-8"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
