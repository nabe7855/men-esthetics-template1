import { COURSES } from "@/constants";
import { Banknote, Check, CreditCard, Info } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "料金・システム",
};

export default function PricingPage() {
  return (
    <div className="py-20 px-4 animate-in fade-in duration-700">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16 text-center">
          <p className="text-gold-500 tracking-[0.3em] text-xs mb-2 uppercase">
            Menu & Pricing
          </p>
          <h1 className="text-4xl md:text-5xl font-serif text-white font-bold mb-6">
            コース・料金案内
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto text-sm leading-relaxed">
            明朗会計で、最高級の癒やしを提供いたします。表示料金はすべて税込みとなっております。
          </p>
        </header>

        {/* Pricing Table */}
        <div className="grid md:grid-cols-3 gap-8 mb-20">
          {COURSES.map((course) => (
            <div
              key={course.id}
              className="bg-luxury-dark border border-gold-900/50 rounded-2xl p-8 hover:border-gold-500 transition-all relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold-500/5 blur-[40px] rounded-full -mr-16 -mt-16" />
              <h3 className="text-xl font-serif text-gold-300 mb-4">
                {course.name}
              </h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-bold text-white">
                  ¥{course.price.toLocaleString()}
                </span>
                <span className="text-gray-500 text-sm">
                  / {course.duration}分
                </span>
              </div>
              <p className="text-gray-400 text-sm mb-8 leading-relaxed h-12">
                {course.description}
              </p>
              <ul className="space-y-3 mb-10">
                <li className="flex items-center gap-3 text-xs text-gray-300">
                  <Check className="text-gold-500" size={16} /> 入会金・年会費
                  無料
                </li>
                <li className="flex items-center gap-3 text-xs text-gray-300">
                  <Check className="text-gold-500" size={16} />{" "}
                  シャワー・アメニティ完備
                </li>
                <li className="flex items-center gap-3 text-xs text-gray-300">
                  <Check className="text-gold-500" size={16} /> 厳選オイル使用
                </li>
              </ul>
              <button className="w-full py-4 bg-transparent border border-gold-500 text-gold-500 rounded-xl font-bold tracking-widest hover:bg-gold-600 hover:text-white transition-all">
                このコースで予約する
              </button>
            </div>
          ))}
        </div>

        {/* Additional Fees */}
        <div className="bg-luxury-black border border-gold-900/30 rounded-2xl p-8 md:p-12 mb-20">
          <h3 className="text-2xl font-serif text-white mb-8 border-b border-gold-900 pb-4">
            その他の料金
          </h3>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6">
              <div className="flex justify-between items-center py-4 border-b border-gold-900/20">
                <span className="text-gray-300">指名料</span>
                <span className="text-gold-400 font-bold">¥2,000</span>
              </div>
              <div className="flex justify-between items-center py-4 border-b border-gold-900/20">
                <span className="text-gray-300">本指名料 (2回目以降)</span>
                <span className="text-gold-400 font-bold">¥3,000</span>
              </div>
              <div className="flex justify-between items-center py-4 border-b border-gold-900/20">
                <span className="text-gray-300">延長 (30分)</span>
                <span className="text-gold-400 font-bold">¥7,000</span>
              </div>
            </div>
            <div className="bg-gold-900/5 p-6 rounded-xl border border-gold-900/20">
              <div className="flex items-center gap-3 text-gold-500 mb-4">
                <Info size={20} />
                <h4 className="font-bold">注意事項</h4>
              </div>
              <ul className="space-y-3 text-xs text-gray-400 leading-relaxed list-disc pl-4">
                <li>当店は回春・性風俗店ではございません。</li>
                <li>
                  飲酒されている方、迷惑行為をされる方は入店をお断りいたします。
                </li>
                <li>予約キャンセルは前日までにご連絡ください。</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="text-center">
          <h3 className="text-2xl font-serif text-white mb-8">お支払い方法</h3>
          <div className="flex justify-center gap-12">
            <div className="flex flex-col items-center gap-2">
              <Banknote className="text-gold-500" size={40} />
              <span className="text-xs text-gray-400 font-bold uppercase tracking-widest">
                Cash
              </span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <CreditCard className="text-gold-500" size={40} />
              <span className="text-xs text-gray-400 font-bold uppercase tracking-widest">
                Credit Card
              </span>
            </div>
          </div>
          <p className="mt-6 text-[10px] text-gray-500">
            VISA / MASTER / AMEX / JCB 各種ご利用いただけます。
          </p>
        </div>
      </div>
    </div>
  );
}
