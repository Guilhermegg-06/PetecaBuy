import { heroBenefits } from "../data/content";

export function BenefitsBar() {
  return (
    <div className="hero-benefits" aria-label="Diferenciais PetecaBuy">
      {heroBenefits.map((benefit) => {
        const Icon = benefit.icon;
        return (
          <div key={benefit.title}>
            <Icon size={18} strokeWidth={1.8} aria-hidden="true" />
            <span>{benefit.title}</span>
          </div>
        );
      })}
    </div>
  );
}
