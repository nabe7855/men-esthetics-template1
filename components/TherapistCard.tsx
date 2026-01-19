import Link from "next/link";
import React from "react";
import { Therapist } from "../types";

interface Props {
  therapist: Therapist;
}

const TherapistCard: React.FC<Props> = ({ therapist }) => {
  return (
    <Link
      href={`/therapist/${therapist.id}`}
      className="group relative block overflow-hidden rounded-lg bg-luxury-dark"
    >
      <div className="aspect-[3/4] overflow-hidden relative">
        <img
          src={therapist.image}
          alt={therapist.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {therapist.isNew && (
            <span className="bg-red-600 text-white text-[10px] px-2 py-0.5 rounded tracking-tighter font-bold uppercase">
              New
            </span>
          )}
          {therapist.isPopular && (
            <span className="bg-gold-500 text-white text-[10px] px-2 py-0.5 rounded tracking-tighter font-bold uppercase">
              Popular
            </span>
          )}
        </div>

        {/* Status Overlay */}
        <div className="absolute top-4 right-4">
          <span
            className={`flex items-center gap-1.5 text-[10px] font-bold px-2 py-1 rounded-full backdrop-blur-md border ${
              therapist.isWorkingToday
                ? "bg-green-500/80 text-white border-green-400"
                : "bg-gray-500/80 text-white border-gray-400"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${therapist.isWorkingToday ? "bg-white animate-pulse" : "bg-gray-300"}`}
            ></span>
            {therapist.isWorkingToday ? "本日出勤中" : "本日お休み"}
          </span>
        </div>

        {/* Info Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-transparent to-transparent opacity-80" />

        {/* Profile Summary */}
        <div className="absolute bottom-0 left-0 right-0 p-4 transform transition-transform duration-500">
          <p className="text-gold-300 text-[10px] tracking-widest font-bold mb-1">
            {therapist.catchphrase}
          </p>
          <div className="flex items-end justify-between">
            <div>
              <h3 className="font-serif text-xl text-white font-bold">
                {therapist.name}
              </h3>
              <p className="text-xs text-gray-300 mt-0.5">
                T{therapist.height} / {therapist.bust}カップ / {therapist.age}歳
              </p>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-gray-400 tracking-tighter">
                B{therapist.waist} H{therapist.hip}
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default TherapistCard;
