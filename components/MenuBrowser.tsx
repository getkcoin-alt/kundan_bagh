"use client";

import { useId, useMemo, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Search, SlidersHorizontal, Sparkles, X } from "lucide-react";
import type { MenuCategory } from "@/config/business";
import { track } from "@/lib/analytics";

type MenuLanguage = "both" | "en" | "hi";
const priceFormat = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", minimumFractionDigits: 0, maximumFractionDigits: 2 });
function searchable(value: string) {
  return value.normalize("NFKC").toLocaleLowerCase("en-IN").replace(/[’‘]/g, "'").replace(/\s+/g, " ").trim();
}

export function MenuBrowser({ categories }: { categories: MenuCategory[] }) {
  const [selected, setSelected] = useState("all");
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState<MenuLanguage>("both");
  const searchInput = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const controlId = useId();
  const approved = useMemo(() => categories
    .filter(category => category.verified)
    .map(category => ({
      ...category,
      items: category.items.filter(item => item.verified).map(item => ({
        ...item,
        searchText: searchable([item.name, item.nameHi, item.description, item.descriptionHi, category.name, category.nameHi].filter(Boolean).join(" ")),
      })),
    }))
    .filter(category => category.items.length > 0), [categories]);
  const search = searchable(query);
  const filtered = approved
    .filter(category => selected === "all" || category.id === selected)
    .map(category => ({ ...category, items: category.items.filter(item => item.searchText.includes(search)) }))
    .filter(category => category.items.length > 0);
  const totalCount = approved.reduce((count, category) => count + category.items.length, 0);
  const resultCount = filtered.reduce((count, category) => count + category.items.length, 0);
  const hasFilters = selected !== "all" || Boolean(query.trim());

  function selectCategory(id: string) {
    setSelected(id);
    track("menu_category", { category: id });
    requestAnimationFrame(() => results.current?.scrollIntoView({ block: "start", behavior: "auto" }));
  }
  function resetFilters() {
    setSelected("all");
    setQuery("");
    searchInput.current?.focus();
  }

  if (approved.length === 0) {
    return <section className="kb-menu-browser section-wrap" aria-label="Restaurant menu"><div className="kb-menu-empty"><h2>The menu is being updated.</h2><p>Please ask the restaurant team for the current dishes and prices.</p><a className="button button-green" href="/visit">Plan your visit <ArrowUpRight size={17} aria-hidden="true" /></a></div></section>;
  }

  return <section className="kb-menu-browser section-wrap" aria-label="Restaurant menu" id="browse-menu">
    <div className="kb-menu-preferences">
      <p className="kb-menu-collection"><span className="kb-menu-collection-dot" aria-hidden="true" />{totalCount} dishes to explore</p>
      <div className="kb-menu-language" role="group" aria-label="Menu language">
        <span className="kb-menu-language-label">Language</span>
        <button type="button" onClick={() => setLanguage("both")} aria-pressed={language === "both"}>Both</button>
        <button type="button" onClick={() => setLanguage("en")} aria-pressed={language === "en"}>English</button>
        <button type="button" lang="hi" onClick={() => setLanguage("hi")} aria-pressed={language === "hi"}>हिंदी</button>
      </div>
    </div>
    <div className="kb-menu-controls">
      <div className="kb-menu-control-row">
        <div className="kb-menu-search">
          <Search size={20} strokeWidth={1.7} aria-hidden="true" />
          <label className="sr-only" htmlFor={`${controlId}-search`}>Search menu in English or Hindi</label>
          <input ref={searchInput} id={`${controlId}-search`} type="search" value={query} onChange={event => setQuery(event.target.value)} onBlur={() => { if (query.trim()) track("menu_search", { results: resultCount }); }} placeholder="Find a dish…" autoComplete="off" autoCapitalize="none" spellCheck={false} aria-controls={`${controlId}-results`} />
          {query ? <button type="button" className="kb-menu-search-clear" aria-label="Clear search" onClick={() => { setQuery(""); searchInput.current?.focus(); }}><X size={17} aria-hidden="true" /></button> : null}
        </div>
        <div className="kb-menu-select">
          <SlidersHorizontal size={17} aria-hidden="true" />
          <label className="sr-only" htmlFor={`${controlId}-category`}>Choose a menu category</label>
          <select id={`${controlId}-category`} value={selected} onChange={event => selectCategory(event.target.value)} aria-controls={`${controlId}-results`}>
            <option value="all">All categories</option>
            {approved.map(category => <option key={category.id} value={category.id}>{language === "hi" ? category.nameHi || category.name : category.name}</option>)}
          </select>
          <ChevronDown size={15} aria-hidden="true" />
        </div>
      </div>
      <div className="kb-menu-category-rail" role="group" aria-label="Menu category shortcuts">
        <button type="button" aria-pressed={selected === "all"} onClick={() => selectCategory("all")}>All dishes <span>{totalCount}</span></button>
        {approved.map(category => <button type="button" key={category.id} aria-pressed={selected === category.id} onClick={() => selectCategory(category.id)} lang={language === "hi" ? "hi" : undefined}>{language === "hi" ? category.nameHi || category.name : category.name}<span>{category.items.length}</span></button>)}
      </div>
    </div>
    <div className="kb-menu-results" id={`${controlId}-results`} ref={results}>
      <div className="kb-menu-result-bar">
        <p role="status" aria-live="polite" aria-atomic="true"><strong>{resultCount}</strong> {resultCount === 1 ? "dish" : "dishes"}{hasFilters ? " found" : ` · ${approved.length} categories`}</p>
        {hasFilters ? <button type="button" className="kb-menu-reset" onClick={resetFilters}><X size={14} aria-hidden="true" />Reset filters</button> : <span className="kb-menu-currency">Prices in ₹</span>}
      </div>
      {filtered.length > 0 ? <div className="kb-menu-groups">
        {filtered.map(category => <section className="kb-menu-card" key={category.id} aria-labelledby={`${controlId}-${category.id}`} data-menu-category={category.id}>
          <header className="kb-menu-card-header">
            <div><p className="kb-menu-card-kicker">{category.items.length} {category.items.length === 1 ? "DISH" : "DISHES"}</p><h2 id={`${controlId}-${category.id}`} className={language === "hi" ? "kb-menu-hindi" : undefined} lang={language === "hi" ? "hi" : undefined}>{language === "hi" ? category.nameHi || category.name : category.name}</h2>{language === "both" && category.nameHi ? <p className="kb-menu-card-hindi kb-menu-hindi" lang="hi">{category.nameHi}</p> : null}</div>
            <span className="kb-menu-card-flower" aria-hidden="true">✳</span>
          </header>
          <ul className="kb-menu-dishes">
            {category.items.map(item => {
              const isSpecial = /^Kundan Bagh[’']s Special/.test(item.name);
              return <li className={`kb-menu-dish${isSpecial ? " kb-menu-dish-special" : ""}`} key={item.id} data-menu-item={item.id}>
                {isSpecial ? <span className="kb-menu-special-label"><Sparkles size={13} aria-hidden="true" />House special</span> : null}
                <div className="kb-menu-dish-heading"><h3 className={language === "hi" ? "kb-menu-hindi" : undefined} lang={language === "hi" ? "hi" : undefined}>{language === "hi" ? item.nameHi || item.name : item.name}</h3><span className="kb-menu-price">{priceFormat.format(item.price)}</span></div>
                {language === "both" && item.nameHi ? <p className="kb-menu-dish-hindi kb-menu-hindi" lang="hi">{item.nameHi}</p> : null}
                {language !== "hi" && item.description ? <p className="kb-menu-description">{item.description}</p> : null}
                {language !== "en" && item.descriptionHi ? <p className="kb-menu-description kb-menu-hindi" lang="hi">{item.descriptionHi}</p> : null}
                {language === "hi" && !item.descriptionHi && item.description ? <p className="kb-menu-description">{item.description}</p> : null}
                {item.allergens?.length ? <p className="kb-menu-allergens">Contains: {item.allergens.join(", ")}</p> : null}
              </li>;
            })}
          </ul>
        </section>)}
      </div> : <div className="kb-menu-empty"><div className="kb-menu-empty-icon"><Search size={28} strokeWidth={1.4} aria-hidden="true" /></div><h2>No dishes found.</h2><p>Try a different dish name in English or Hindi, or explore all categories.</p><button type="button" className="button button-green" onClick={resetFilters}>Show the full menu <ArrowUpRight size={17} aria-hidden="true" /></button></div>}
    </div>
    <p className="kb-menu-footer-note">Please let our team know about any food allergies before ordering.</p>
  </section>;
}
