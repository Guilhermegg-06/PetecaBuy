"use client";

import { categories } from "../data/content";
import { CategoryCard } from "./CategoryCard";
import { FadeIn } from "./ui/FadeIn";
import { SectionTitle } from "./ui/SectionTitle";

export function Categories() {
  return (
    <section className="categories section" id="produtos">
      <div className="section-shell">
        <FadeIn>
          <SectionTitle
            eyebrow="Produtos selecionados"
            title="Explore nossos produtos"
            description="Tecnologia e acessórios escolhidos para entregar mais praticidade, desempenho e confiança."
          />
        </FadeIn>

        <div className="categories__grid">
          {categories.map((category, index) => (
            <CategoryCard key={category.title} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
