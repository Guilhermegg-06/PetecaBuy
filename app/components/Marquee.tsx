const words = [
  "Tecnologia",
  "Acessórios",
  "Áudio",
  "Informática",
  "Carregadores",
  "Wearables",
  "PetecaBuy",
];

export function Marquee({ reverse = false }: { reverse?: boolean }) {
  return (
    <div className={"marquee" + (reverse ? " marquee--reverse" : "")} aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((group) => (
          <div className="marquee__group" key={group}>
            {words.map((word) => (
              <span key={word + group}>
                {word}
                <i />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
