"use client";

const links = [
  {
    title: "По Эстонии",
    desc: "Экскурсии, мастер классы, лекции, спектакли, концерты",
    href: "#estonia",
    icon: "🇪🇪",
  },
  {
    title: "За границу",
    desc: "Авторские туры",
    href: "#abroad",
    icon: "✈️",
  },
  {
    title: "Праздники",
    desc: "Для детей и взрослых, банкетный зал",
    href: "#celebrations",
    icon: "🎉",
  },
  {
    title: "Школам",
    desc: "Экскурсии, праздники и обучающие программы",
    href: "#schools",
    icon: "📚",
  },
  {
    title: "Лагеря",
    desc: "Выездные и городские",
    href: "#camp",
    icon: "🏕️",
  },
  {
    title: "Обучение",
    desc: "Курсы вожатых, гидов, аниматоров. Зал для семинаров",
    href: "#mys-events",
    icon: "🎓",
  },
];

export function QuickLinks() {
  return (
    <section className="border-amber-100 bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group flex gap-4 rounded-2xl border border-amber-100 bg-amber-50/30 p-6 transition hover:border-amber-200 hover:bg-amber-50 hover:shadow-md"
            >
              <span className="text-3xl" role="img" aria-hidden>
                {item.icon}
              </span>
              <div>
                <h3 className="font-semibold text-amber-900 group-hover:text-amber-800">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-stone-600">{item.desc}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
