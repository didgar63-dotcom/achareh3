"use client";
import { motion } from "framer-motion";
import Link from "next/link";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute -top-10 -left-40 pointer-events-none opacity-30">
        <svg width="560" height="560" viewBox="0 0 560 560" fill="none" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="g1" x1="0" x2="1">
              <stop offset="0" stopColor="#2fb2ff" stopOpacity="0.25" />
              <stop offset="1" stopColor="#1096e6" stopOpacity="0.12" />
            </linearGradient>
          </defs>
          <circle cx="280" cy="280" r="200" fill="url(#g1)"></circle>
        </svg>
      </div>
      <div className="container-max py-24 md:py-32 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <motion.h1
            className="text-4xl md:text-6xl font-extrabold tracking-tight leading-tight"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            خدمات خانگی لوکس، با یک لمس.
          </motion.h1>
          <motion.p
            className="mt-5 text-lg text-gray-600 max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            تیمی از متخصصان تاییدشده، برنامه‌ریزی ساده، قیمت شفاف و تجربه‌ای درجه‌یک.
          </motion.p>
          <motion.div
            className="mt-8 flex items-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <Link href="/book" className="btn-primary">رزرو سرویس</Link>
            <Link href="/services" className="btn-outline">بررسی خدمات</Link>
          </motion.div>
          <div className="mt-6 text-sm text-gray-500">پشتیبانی ۲۴/۷ • پرداخت امن • ضمانت کیفیت</div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6 }}
          className="card-lux p-6 rounded-3xl border border-gray-100"
        >
          <div className="grid grid-cols-2 gap-4">
            {["نظافت حرفه‌ای","سرویس کولر","لوله‌کشی فوری","تعمیرات برق","نقاشی داخلی","کارواش در محل"].map((s)=> (
              <div key={s} className="rounded-2xl p-4 bg-white/80 service-hover">
                <div className="text-sm font-semibold">{s}</div>
                <div className="text-xs text-gray-500">از $29</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
