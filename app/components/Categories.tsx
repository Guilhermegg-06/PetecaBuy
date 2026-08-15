"use client";

import { categories } from "../data/content";
import { CategoryCard } from "./CategoryCard";

export function Categories() {
  return (
    <section className="categories page-shell" id="produtos" aria-label="Categorias de produtos">
      <div className="categories__grid">
        {categories.map((category, index) => <CategoryCard key={category.title} category={category} index={index} />)}
      </div>
    </section>
  );
}
