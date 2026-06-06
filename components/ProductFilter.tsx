"use client";

import Link from "next/link";
import { useState } from "react";
import { RotateCcw, SlidersHorizontal } from "lucide-react";

type FilterKey = "outputType" | "dimming" | "programming" | "certification" | "power";

type Filters = Record<FilterKey, string[]>;

type Product = {
  slug: string;
  title: string;
  description: string;
  image: string;
  group?: string;
  series?: string;
  output?: string;
  type?: string;
  tags?: string[];
  features?: string[];
  specs?: Array<[string, string]>;
};

const filterGroups: Array<{
  key: FilterKey;
  title: string;
  options: string[];
}> = [
  {
    key: "outputType",
    title: "Output Type",
    options: ["Constant Current", "Constant Voltage"]
  },
  {
    key: "dimming",
    title: "Dimming",
    options: ["TRIAC", "0-10V", "DALI", "DT8"]
  },
  {
    key: "programming",
    title: "Programming",
    options: ["NFC", "DIP Switch", "Programmable"]
  },
  {
    key: "certification",
    title: "Certification",
    options: ["Class P", "UL", "FCC"]
  },
  {
    key: "power",
    title: "Power",
    options: ["10-20W", "20-40W", "40-60W", "60-100W"]
  }
];

const initialFilters: Filters = {
  outputType: [],
  dimming: [],
  programming: [],
  certification: [],
  power: []
};

function normalize(value: string) {
  return value.toLowerCase().replace(/\s+/g, " ").trim();
}

function productText(product: Product) {
  return normalize(
    [
      product.title,
      product.description,
      product.group,
      product.series,
      product.output,
      product.type,
      ...(product.tags ?? []),
      ...(product.features ?? []),
      ...(product.specs ?? []).flat()
    ]
      .filter(Boolean)
      .join(" ")
  );
}

function getProductFilterValues(product: Product): Filters {
  const text = productText(product);
  const title = product.title.toUpperCase();
  const output = normalize(product.output ?? "");

  const values: Filters = {
    outputType: [],
    dimming: [],
    programming: [],
    certification: [],
    power: []
  };

  if (output.includes("constant voltage") || text.includes("constant-voltage")) {
    values.outputType.push("Constant Voltage");
  }

  if (
    output.includes("constant current") ||
    output.includes("programmable constant current") ||
    text.includes("constant-current")
  ) {
    values.outputType.push("Constant Current");
  }

  if (text.includes("triac")) values.dimming.push("TRIAC");
  if (text.includes("0-10v")) values.dimming.push("0-10V");
  if (text.includes("dali")) values.dimming.push("DALI");
  if (text.includes("dt8")) values.dimming.push("DT8");

  if (text.includes("nfc")) values.programming.push("NFC");
  if (text.includes("dip switch") || text.includes("dip-switch")) values.programming.push("DIP Switch");
  if (text.includes("programmable") || text.includes("programming")) {
    values.programming.push("Programmable");
  }

  if (text.includes("class p")) values.certification.push("Class P");
  if (text.includes("ul")) values.certification.push("UL");
  if (text.includes("fcc")) values.certification.push("FCC");

  const wattages = [...title.matchAll(/(\d+)\s*W/g)].map((match) => Number(match[1]));
  if (wattages.some((watt) => watt >= 10 && watt <= 20)) values.power.push("10-20W");
  if (wattages.some((watt) => watt > 20 && watt <= 40)) values.power.push("20-40W");
  if (wattages.some((watt) => watt > 40 && watt <= 60)) values.power.push("40-60W");
  if (wattages.some((watt) => watt > 60 && watt <= 100)) values.power.push("60-100W");

  return values;
}

function matchesFilters(product: Product, filters: Filters) {
  const productValues = getProductFilterValues(product);

  // Frontend local filtering example:
  // products.filter((product) =>
  //   Object.entries(filters).every(([key, selected]) => {
  //     if (!selected.length) return true;
  //     return selected.some((value) => productValues[key as FilterKey].includes(value));
  //   })
  // );
  return (Object.entries(filters) as Array<[FilterKey, string[]]>).every(([key, selected]) => {
    if (!selected.length) return true;
    return selected.some((value) => productValues[key].includes(value));
  });
}

export default function ProductFilter({ products }: { products: Product[] }) {
  const [filters, setFilters] = useState<Filters>(initialFilters);

  const filteredProducts = products.filter((product) => matchesFilters(product, filters));
  const activeCount = Object.values(filters).reduce((total, selected) => total + selected.length, 0);
  const activeFilters = (Object.entries(filters) as Array<[FilterKey, string[]]>).flatMap(([key, values]) =>
    values.map((value) => ({ key, value }))
  );

  function toggleFilter(key: FilterKey, value: string) {
    setFilters((current) => {
      const selected = current[key];
      const nextSelected = selected.includes(value)
        ? selected.filter((item) => item !== value)
        : [...selected, value];

      return {
        ...current,
        [key]: nextSelected
      };
    });
  }

  function resetFilters() {
    setFilters(initialFilters);
  }

  return (
    <section className="bg-[#f2f5f4] py-20">
      <div className="mx-auto grid w-[min(1180px,calc(100%_-_40px))] grid-cols-[300px_minmax(0,1fr)] gap-8 max-lg:grid-cols-1">
        <aside className="h-fit rounded-md border border-[#cbd7d8] bg-gradient-to-b from-white to-[#f8faf9] p-5 shadow-[0_8px_24px_rgba(7,18,20,0.075)]">
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <p className="mb-1 text-xs font-extrabold uppercase tracking-[0.08em] text-[#c99b2e]">
                Filter Products
              </p>
              <h2 className="text-xl font-extrabold text-[#0b1719]">LED Drivers</h2>
              <p className="mt-1 text-sm text-[#687a7e]">
                {filteredProducts.length} of {products.length} products shown
              </p>
            </div>
            <SlidersHorizontal className="mt-1 text-[#00868d]" size={22} aria-hidden="true" />
          </div>

          {activeFilters.length ? (
            <div className="mb-5 flex flex-wrap gap-2">
              {activeFilters.map(({ key, value }) => (
                <button
                  className="rounded-full bg-[#e1f0ef] px-3 py-1.5 text-xs font-extrabold text-[#005d63] transition hover:bg-[#d7e9e8] hover:text-[#071214]"
                  key={`${key}-${value}`}
                  type="button"
                  onClick={() => toggleFilter(key, value)}
                >
                  {value} x
                </button>
              ))}
            </div>
          ) : null}

          <div className="grid gap-5">
            {filterGroups.map((group) => (
              <fieldset className="border-t border-[#dfe8e8] pt-4" key={group.key}>
                <legend className="mb-3 text-sm font-extrabold text-[#0b1719]">
                  {group.title}
                </legend>
                <div className="grid gap-2">
                  {group.options.map((option) => {
                    const checked = filters[group.key].includes(option);

                    return (
                      <label
                        className="flex cursor-pointer items-center gap-3 rounded-md px-2 py-2 text-sm font-semibold text-[#34484c] transition hover:bg-[#e1f0ef] hover:text-[#005d63]"
                        key={option}
                      >
                        <input
                          checked={checked}
                          className="size-4 accent-[#007c82]"
                          type="checkbox"
                          onChange={() => toggleFilter(group.key, option)}
                        />
                        <span>{option}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            ))}
          </div>

          <button
            className="mt-6 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-md border border-[#cbd7d8] bg-white px-4 py-2 text-sm font-extrabold text-[#071214] transition hover:border-[#007c82] hover:bg-[#e1f0ef] disabled:cursor-not-allowed disabled:opacity-45"
            disabled={!activeCount}
            type="button"
            onClick={resetFilters}
          >
            <RotateCcw size={16} aria-hidden="true" />
            Reset Filters
          </button>
        </aside>

        <div>
          <div className="mb-5 flex items-end justify-between gap-4 max-sm:flex-col max-sm:items-start">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-[0.08em] text-[#c99b2e]">
                Matching Products
              </p>
              <h2 className="text-3xl font-extrabold text-[#0b1719]">
                {activeCount ? "Filtered LED drivers" : "All LED drivers"}
              </h2>
            </div>
            {activeCount ? (
              <p className="rounded-full bg-[#e1f0ef] px-3 py-1 text-sm font-bold text-[#005d63]">
                {activeCount} active filters
              </p>
            ) : null}
          </div>

          {filteredProducts.length ? (
            <div className="grid grid-cols-3 gap-5 max-xl:grid-cols-2 max-sm:grid-cols-1">
              {filteredProducts.map((product) => (
                <article
                  className="overflow-hidden rounded-md border border-[#cbd7d8] bg-white shadow-[0_8px_24px_rgba(7,18,20,0.075)] transition duration-200 hover:-translate-y-0.5 hover:border-[#007c82]/35 hover:shadow-[0_18px_44px_rgba(7,18,20,0.15)]"
                  key={product.slug}
                >
                  <Link href={`/product/${product.slug}/`}>
                    <img
                      alt={product.title}
                      className="aspect-[4/3] w-full object-cover transition duration-300 hover:scale-[1.035]"
                      loading="lazy"
                      src={product.image}
                    />
                  </Link>
                  <div className="flex min-h-64 flex-col p-5">
                    <div className="mb-3 flex flex-wrap gap-2">
                      {[product.series, product.output].filter(Boolean).map((item, index) => (
                        <span
                          className="rounded-full bg-[#e1f0ef] px-2.5 py-1 text-xs font-extrabold text-[#005d63]"
                          key={`${product.slug}-${item}-${index}`}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                    <h3 className="text-xl font-extrabold leading-tight text-[#0b1719]">
                      <Link href={`/product/${product.slug}/`}>{product.title}</Link>
                    </h3>
                    <p className="mt-3 line-clamp-3 text-sm text-[#687a7e]">
                      {product.description}
                    </p>
                    <Link
                      className="mt-auto inline-flex pt-5 text-sm font-extrabold text-[#007c82] transition hover:text-[#005d63]"
                      href={`/product/${product.slug}/`}
                    >
                      View details
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-md border border-dashed border-[#cbd7d8] bg-white p-10 text-center">
              <h3 className="text-xl font-extrabold text-[#0b1719]">No products match these filters.</h3>
              <p className="mt-2 text-[#687a7e]">Try removing one or more filters.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
