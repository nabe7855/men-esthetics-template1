import {
  ChevronRight,
  Clock,
  MessageCircle,
  Phone,
  ShieldCheck,
  Star,
} from "lucide-react";
import Link from "next/link";
import TherapistCard from "../components/TherapistCard";
import { PHONE_NUMBER, THERAPISTS } from "../constants";

export default function Home() {
  const workingTherapists = THERAPISTS.filter((t) => t.isWorkingToday);
  const pickupTherapists = THERAPISTS.filter((t) => t.isPopular).slice(0, 3);

  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1578991624414-276ef23a534f?auto=format&fit=crop&q=80&w=1920"
            alt="Luxury Interior in Tokyo"
            className="w-full h-full object-cover brightness-[0.4]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-luxury-black/30 via-transparent to-luxury-black" />
        </div>

        <div className="relative z-10 text-center px-4 max-w-4xl">
          <p className="text-gold-500 tracking-[0.5em] text-sm md:text-lg mb-4 font-serif uppercase">
            The Ultimate Escapism
          </p>
          <h1 className="text-4xl md:text-7xl font-serif gold-gradient mb-8 leading-tight font-bold">
            都会の喧騒を忘れさせる
            <br />
            至高の癒やしを貴方に。
          </h1>
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <Link
              href="/therapists"
              className="w-full md:w-auto px-10 py-4 bg-gold-600 text-white rounded-full font-bold tracking-widest hover:bg-gold-500 transition-all border border-gold-400"
            >
              セラピスト一覧を見る
            </Link>
            <Link
              href="/concept"
              className="w-full md:w-auto px-10 py-4 bg-white/10 backdrop-blur-md text-white border border-white/20 rounded-full font-bold tracking-widest hover:bg-white/20 transition-all"
            >
              当店のこだわり
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-0.5 h-16 bg-gradient-to-b from-transparent via-gold-500 to-transparent" />
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-24 px-4 bg-luxury-black relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12 text-center">
          <div className="group">
            <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center rounded-full bg-gold-900/20 border border-gold-900/50 group-hover:border-gold-500 transition-colors">
              <Star className="text-gold-500" size={32} />
            </div>
            <h3 className="text-xl font-serif text-gold-300 mb-4">
              厳選されたキャスト
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              容姿端麗なだけでなく、高度な技術と最高のおもてなしの心を持つセラピストのみが在籍しております。
            </p>
          </div>
          <div className="group">
            <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center rounded-full bg-gold-900/20 border border-gold-900/50 group-hover:border-gold-500 transition-colors">
              <ShieldCheck className="text-gold-500" size={32} />
            </div>
            <h3 className="text-xl font-serif text-gold-300 mb-4">
              完全個室の贅沢空間
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              プライバシーに配慮したラグジュアリーな完全個室。都会の中心で静かなひとときを。
            </p>
          </div>
          <div className="group">
            <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center rounded-full bg-gold-900/20 border border-gold-900/50 group-hover:border-gold-500 transition-colors">
              <Clock className="text-gold-500" size={32} />
            </div>
            <h3 className="text-xl font-serif text-gold-300 mb-4">
              深夜・早朝まで営業
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              お仕事帰りや飲み会の後でも。朝5時まで、あなたの心身を癒やす準備を整えております。
            </p>
          </div>
        </div>
      </section>

      {/* Today's Working Therapists */}
      <section className="py-24 bg-luxury-dark">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
            <div>
              <p className="text-gold-500 tracking-[0.3em] text-xs mb-2 uppercase">
                Today's Schedule
              </p>
              <h2 className="text-3xl md:text-5xl font-serif text-white font-bold">
                本日出勤中のセラピスト
              </h2>
            </div>
            <Link
              href="/schedule"
              className="text-gold-400 flex items-center gap-1 hover:text-gold-300 transition-colors text-sm font-bold tracking-widest"
            >
              全てのスケジュールを見る <ChevronRight size={18} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {workingTherapists.map((t) => (
              <TherapistCard key={t.id} therapist={t} />
            ))}
          </div>
        </div>
      </section>

      {/* Campaign Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-gold-900/10 border border-gold-500/30 rounded-3xl p-8 md:p-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/10 blur-[100px] rounded-full" />
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
              <div className="md:w-1/2">
                <span className="bg-gold-600 text-white text-xs px-3 py-1 rounded-full font-bold mb-6 inline-block">
                  期間限定キャンペーン
                </span>
                <h2 className="text-3xl md:text-4xl font-serif text-white mb-6 leading-tight">
                  ご新規様限定特典
                  <br />
                  <span className="gold-gradient font-bold">
                    全コース 3,000円 OFF
                  </span>
                </h2>
                <p className="text-gray-400 mb-8 leading-relaxed">
                  当店を初めてご利用のお客様に、特別なプライスで至高の癒やしをご体験いただけるキャンペーンを実施中です。ご予約時に「HPの新規特典を見た」とお伝えください。
                </p>
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="bg-green-600 text-white px-8 py-3 rounded-full flex items-center gap-2 font-bold hover:bg-green-500 transition-colors"
                  >
                    <MessageCircle size={20} /> LINEで今すぐ予約
                  </a>
                </div>
              </div>
              <div className="md:w-1/2">
                <img
                  src="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=800"
                  alt="Japanese Luxury Spa Massage"
                  className="rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pick Up Section */}
      <section className="py-24 bg-luxury-black">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-gold-500 tracking-[0.3em] text-xs mb-2 uppercase">
              Recommended Cast
            </p>
            <h2 className="text-3xl md:text-5xl font-serif text-white font-bold">
              注目のセラピスト
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {pickupTherapists.map((t) => (
              <TherapistCard key={t.id} therapist={t} />
            ))}
          </div>
        </div>
      </section>

      {/* Quick Booking */}
      <section className="py-24 bg-luxury-dark text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-serif text-white mb-8">
            ご予約・お問い合わせ
          </h2>
          <p className="text-gray-400 mb-12">
            施術中など電話に出られない場合がございます。その際はLINEにてメッセージをお送りいただければ、折り返しご連絡させていただきます。
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a
              href={`tel:${PHONE_NUMBER}`}
              className="flex-1 flex flex-col items-center p-8 bg-luxury-black border border-gold-900 rounded-2xl hover:border-gold-500 transition-all group"
            >
              <Phone
                className="text-gold-500 mb-4 group-hover:scale-110 transition-transform"
                size={40}
              />
              <span className="text-xs text-gray-500 mb-1 tracking-widest uppercase">
                Phone Reservation
              </span>
              <span className="text-2xl font-bold text-white tracking-widest">
                {PHONE_NUMBER}
              </span>
            </a>
            <a
              href="#"
              className="flex-1 flex flex-col items-center p-8 bg-luxury-black border border-gold-900 rounded-2xl hover:border-gold-500 transition-all group"
            >
              <MessageCircle
                className="text-green-500 mb-4 group-hover:scale-110 transition-transform"
                size={40}
              />
              <span className="text-xs text-gray-500 mb-1 tracking-widest uppercase">
                Line Reservation
              </span>
              <span className="text-2xl font-bold text-white tracking-widest">
                @GRANDLUXE
              </span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
