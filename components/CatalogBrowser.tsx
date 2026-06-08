"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ChevronDown, FileText, Grid3X3, List, Plus, RotateCcw, X } from "lucide-react";

type FilterKey = "outputType" | "dimming" | "power" | "more";
type SortMode = "az" | "za";
type ViewMode = "grid" | "list";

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

type Category = {
  slug: string;
  title: string;
  count: number;
};

type Filters = Record<FilterKey, string[]>;

const initialFilters: Filters = {
  outputType: [],
  dimming: [],
  power: [],
  more: []
};

const filterGroups: Array<{
  key: FilterKey;
  label: string;
  options: string[];
}> = [
  {
    key: "outputType",
    label: "Output Type",
    options: ["Constant Current", "Constant Voltage"]
  },
  {
    key: "dimming",
    label: "Dimming",
    options: ["TRIAC", "0-10V", "DALI", "DT8"]
  },
  {
    key: "power",
    label: "Power",
    options: ["10-20W", "20-40W", "40-60W", "60-100W"]
  },
  {
    key: "more",
    label: "Add Filters",
    options: ["NFC", "DIP Switch", "Programmable", "Class P", "UL", "FCC"]
  }
];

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

function getProductValues(product: Product): Filters {
  const text = productText(product);
  const title = product.title.toUpperCase();
  const output = normalize(product.output ?? "");
  const values: Filters = {
    outputType: [],
    dimming: [],
    power: [],
    more: []
  };

  if (output.includes("constant voltage") || text.includes("constant-voltage")) {
    values.outputType.push("Constant Voltage");
  }
  if (output.includes("constant current") || text.includes("constant-current")) {
    values.outputType.push("Constant Current");
  }

  if (text.includes("triac")) values.dimming.push("TRIAC");
  if (text.includes("0-10v")) values.dimming.push("0-10V");
  if (text.includes("dali")) values.dimming.push("DALI");
  if (text.includes("dt8")) values.dimming.push("DT8");

  const wattages = [...title.matchAll(/(\d+)\s*W/g)].map((match) => Number(match[1]));
  if (wattages.some((watt) => watt >= 10 && watt <= 20)) values.power.push("10-20W");
  if (wattages.some((watt) => watt > 20 && watt <= 40)) values.power.push("20-40W");
  if (wattages.some((watt) => watt > 40 && watt <= 60)) values.power.push("40-60W");
  if (wattages.some((watt) => watt > 60 && watt <= 100)) values.power.push("60-100W");

  if (text.includes("nfc")) values.more.push("NFC");
  if (text.includes("dip switch") || text.includes("dip-switch")) values.more.push("DIP Switch");
  if (text.includes("programmable") || text.includes("programming")) values.more.push("Programmable");
  if (text.includes("class p")) values.more.push("Class P");
  if (text.includes("ul")) values.more.push("UL");
  if (text.includes("fcc")) values.more.push("FCC");

  return values;
}

function matchesFilters(product: Product, filters: Filters) {
  const productValues = getProductValues(product);

  return (Object.entries(filters) as Array<[FilterKey, string[]]>).every(([key, selected]) => {
    if (!selected.length) return true;
    return selected.some((value) => productValues[key].includes(value));
  });
}

export default function CatalogBrowser({
  products,
  categories,
  activeCategorySlug
}: {
  products: Product[];
  categories: Category[];
  activeCategorySlug: string;
}) {
  const [filters, setFilters] = useState<Filters>(initialFilters);
  const [openFilter, setOpenFilter] = useState<FilterKey | null>(null);
  const [sortMode, setSortMode] = useState<SortMode>("az");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");

  const activeFilters = (Object.entries(filters) as Array<[FilterKey, string[]]>).flatMap(([key, values]) =>
    values.map((value) => ({ key, value }))
  );

  const visibleProducts = useMemo(() => {
    const nextProducts = products.filter((product) => matchesFilters(product, filters));
    return nextProducts.sort((a, b) =>
      sortMode === "az" ? a.title.localeCompare(b.title) : b.title.localeCompare(a.title)
    );
  }, [filters, products, sortMode]);

  function toggleFilter(key: FilterKey, value: string) {
    setFilters((current) => {
      const selected = current[key];
      return {
        ...current,
        [key]: selected.includes(value)
          ? selected.filter((item) => item !== value)
          : [...selected, value]
      };
    });
  }

  function resetFilters() {
    setFilters(initialFilters);
    setOpenFilter(null);
  }

  return (
    <>
      <div className="catalog-category-strip" aria-label="Product categories">
        {categories.map((item) => (
          <Link
            className={item.slug === activeCategorySlug ? "is-active" : undefined}
            href={`/product-category/${item.slug}/`}
            key={item.slug}
          >
            <span>{item.title}</span>
            <em>{item.count}</em>
          </Link>
        ))}
      </div>

      <div className="catalog-toolbar">
        <div className="catalog-filters">
          {filterGroups.map((group) => (
            <div className="catalog-filter-menu" key={group.key}>
              <button
                className={filters[group.key].length ? "is-active" : undefined}
                type="button"
                aria-expanded={openFilter === group.key}
                onClick={() => setOpenFilter((current) => (current === group.key ? null : group.key))}
              >
                {group.label}
                {group.key === "more" ? (
                  <Plus size={17} aria-hidden="true" />
                ) : (
                  <ChevronDown size={16} aria-hidden="true" />
                )}
              </button>
              {openFilter === group.key ? (
                <div className="catalog-filter-popover">
                  {group.options.map((option) => (
                    <label key={option}>
                      <input
                        checked={filters[group.key].includes(option)}
                        type="checkbox"
                        onChange={() => toggleFilter(group.key, option)}
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              ) : null}
            </div>
          ))}
          {activeFilters.length ? (
            <button className="catalog-reset" type="button" onClick={resetFilters}>
              <RotateCcw size={15} aria-hidden="true" />
              Reset
            </button>
          ) : null}
        </div>

        <div className="catalog-actions">
          <button
            className="is-active"
            type="button"
            aria-label="Toggle sort order"
            onClick={() => setSortMode((current) => (current === "az" ? "za" : "az"))}
          >
            {sortMode === "az" ? "A-Z" : "Z-A"} <ChevronDown size={15} aria-hidden="true" />
          </button>
          <span aria-hidden="true" />
          <button
            className={viewMode === "grid" ? "is-active" : undefined}
            type="button"
            aria-label="Grid view"
            onClick={() => setViewMode("grid")}
          >
            <Grid3X3 size={17} aria-hidden="true" />
          </button>
          <button
            className={viewMode === "list" ? "is-active" : undefined}
            type="button"
            aria-label="List view"
            onClick={() => setViewMode("list")}
          >
            <List size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      {activeFilters.length ? (
        <div className="catalog-active-filters">
          {activeFilters.map(({ key, value }) => (
            <button key={`${key}-${value}`} type="button" onClick={() => toggleFilter(key, value)}>
              {value}
              <X size={14} aria-hidden="true" />
            </button>
          ))}
          <span>{visibleProducts.length} matching products</span>
        </div>
      ) : null}

      {visibleProducts.length ? (
        <div className={viewMode === "list" ? "catalog-grid catalog-grid--list" : "catalog-grid"}>
          {visibleProducts.map((product) => (
            <article className="catalog-card" key={product.slug}>
              <Link className="catalog-card__media" href={`/product/${product.slug}/`}>
                <img src={product.image} alt={product.title} loading="lazy" />
              </Link>
              <div className="catalog-card__body">
                <div className="catalog-card__meta">
                  <span>{product.series}</span>
                  <span>{product.output}</span>
                </div>
                <h2>
                  <Link href={`/product/${product.slug}/`}>{product.title}</Link>
                </h2>
                <p>{product.description}</p>
              </div>
              <Link className="catalog-card__footer" href={`/product/${product.slug}/`}>
                <FileText size={16} aria-hidden="true" />
                Product details
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <div className="catalog-empty">
          <h2>No products match these filters.</h2>
          <p>Try removing one or more filters.</p>
          <button type="button" onClick={resetFilters}>
            Reset filters
          </button>
        </div>
      )}
    </>
  );
}
