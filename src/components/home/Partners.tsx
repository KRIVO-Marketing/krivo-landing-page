const partners = [
  { name: "GDG Campinas", logo: "/partners/gdg-campinas.webp", width: 729, height: 252, className: "" },
  // Logo com fundo próprio (verde da marca): os cantos arredondados acompanham o resto da página.
  { name: "NewHack", logo: "/partners/newhack.webp", width: 700, height: 242, className: "rounded-[14px]" },
];

export function Partners() {
  return (
    <section
      id="parceiros"
      className="mx-auto box-border max-w-[1320px] px-[clamp(20px,4vw,48px)] pb-[clamp(64px,7.5vw,112px)] -mt-[clamp(0px,2.5vw,40px)]"
    >
      <div className="flex flex-col items-center gap-7 text-center">
        <h2 className="m-0 text-[13px] font-medium tracking-[0.24em] text-muted uppercase">
          Parceiros
        </h2>
        <ul className="m-0 flex list-none flex-wrap items-center justify-center gap-x-[clamp(40px,6vw,80px)] gap-y-8 p-0">
          {partners.map((p) => (
            <li key={p.name}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.logo}
                alt={p.name}
                width={p.width}
                height={p.height}
                loading="lazy"
                decoding="async"
                className={`block h-auto w-[clamp(150px,13vw,176px)] ${p.className}`}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
