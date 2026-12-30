
const stats = [
  { number: "77", label: "Mahalla" },
  { number: "77", label: "Yoshlar yetakchisi" },
  { number: "01", label: "Yagona platforma" },
];

const services = [
  {
    number: "01",
    title: "Yoshlar bilan ishlash",
    description: "Mahallalardagi yoshlar, bandlik va ijtimoiy holat bo‘yicha ma’lumotlar.",
  },
  {
    number: "02",
    title: "Brend loyihalar",
    description: "Yoshlar uchun amalga oshirilayotgan loyihalar va ularning natijalari.",
  },
  {
    number: "03",
    title: "Elektron boshqaruv",
    description: "Hisobotlar, topshiriqlar va mahallalar faoliyatini yagona tizimda boshqarish.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <a href="/" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#102C50] text-xl font-bold text-white">
              Y
            </div>
            <div>
              <p className="text-sm font-bold tracking-wide text-[#102C50]">
                ANDIJON TUMANI
              </p>
              <p className="text-xs font-medium text-slate-500">
                YOSHLAR ISHLARI
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium lg:flex">
            <a href="#home" className="hover:text-blue-700">Bosh sahifa</a>
            <a href="#about" className="hover:text-blue-700">Tashkilot haqida</a>
            <a href="#projects" className="hover:text-blue-700">Loyihalar</a>
            <a href="#contact" className="hover:text-blue-700">Aloqa</a>
          </nav>

          <a
            href="/login"
            className="rounded-lg bg-[#102C50] px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-900"
          >
            Tizimga kirish →
          </a>
        </div>
      </header>

      <section id="home" className="bg-[#102C50] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2">
          <div>
            <p className="mb-6 inline-block rounded-full border border-blue-300/30 px-4 py-2 text-sm text-blue-200">
              YOSHLAR BILAN ISHLASHNING YANGI BOSQICHI
            </p>

            <h1 className="text-4xl font-bold leading-tight md:text-6xl">
              Yoshlar kelajagi —
              <span className="text-blue-300"> yurt kelajagi.</span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-blue-100">
              Andijon tumani Yoshlar ishlari bo‘limining rasmiy
              elektron platformasiga xush kelibsiz.
              Biz yoshlar uchun yangi imkoniyatlar yaratamiz.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="/login"
                className="rounded-lg bg-white px-7 py-4 font-semibold text-[#102C50] hover:bg-blue-100"
              >
                Shaxsiy kabinet →
              </a>
              <a
                href="#about"
                className="rounded-lg border border-white/40 px-7 py-4 font-semibold text-white hover:bg-white/10"
              >
                Batafsil ma’lumot
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-white/15 bg-white/5 p-8">
            <p className="text-sm font-medium tracking-widest text-blue-200">
              BIZNING ASOSIY MAQSADIMIZ
            </p>
            <h2 className="mt-6 text-3xl font-bold leading-snug">
              Har bir yoshga e’tibor, har bir mahallaga imkoniyat.
            </h2>
            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white/10 p-5">
                <p className="text-4xl font-bold text-blue-300">77</p>
                <p className="mt-2 text-sm text-blue-100">Mahalla</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-5">
                <p className="text-4xl font-bold text-blue-300">1</p>
                <p className="mt-2 text-sm text-blue-100">Yagona tizim</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-20">
        <div className="max-w-2xl">
          <p className="font-bold tracking-widest text-blue-700">BIZ HAQIMIZDA</p>
          <h2 className="mt-4 text-3xl font-bold md:text-4xl">
            Yagona maqsad — yoshlar bilan samarali ishlash
          </h2>
          <p className="mt-5 leading-8 text-slate-600">
            Mahallalardagi yoshlar yetakchilari faoliyatini
            muvofiqlashtirish, loyihalarni amalga oshirish va
            natijalarni elektron shaklda boshqarish.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {stats.map((item) => (
            <div key={item.label} className="rounded-2xl border border-slate-200 p-7">
              <p className="text-4xl font-bold text-[#102C50]">{item.number}</p>
              <p className="mt-3 text-slate-600">{item.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="font-bold tracking-widest text-blue-700">FAOLIYAT YO‘NALISHLARI</p>
          <h2 className="mt-4 text-3xl font-bold">Bizning imkoniyatlarimiz</h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {services.map((service) => (
              <div key={service.number} className="rounded-2xl border border-slate-200 bg-white p-8 transition hover:-translate-y-1 hover:shadow-lg">
                <p className="text-sm font-bold text-blue-700">{service.number}</p>
                <h3 className="mt-5 text-xl font-bold">{service.title}</h3>
                <p className="mt-4 leading-7 text-slate-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer id="contact" className="bg-[#102C50] py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-6 px-6">
          <div>
            <h3 className="text-lg font-bold">ANDIJON TUMANI YOSHLAR ISHLARI</h3>
            <p className="mt-2 text-sm text-blue-200">
              Yoshlar uchun yangi imkoniyatlar sari.
            </p>
          </div>
          <p className="text-sm text-blue-200">
            © 2026 Andijon tumani Yoshlar ishlari
          </p>
        </div>
      </footer>
    </main>
  );
}
