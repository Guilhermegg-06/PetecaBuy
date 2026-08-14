import Image from "next/image";

export default function Home() {
  return (
    <main className="brand-screen">
      <header className="brand-lockup" aria-label="PetecaBuy">
        <Image
          className="brand-logo"
          src="/petecabuy-mark.png"
          width={64}
          height={64}
          priority
          alt="Símbolo da PetecaBuy"
        />
        <h1 className="brand-name">
          Peteca<span>Buy</span>
        </h1>
      </header>
    </main>
  );
}
