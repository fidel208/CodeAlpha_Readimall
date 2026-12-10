import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import "./Shop.css";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import NovelCard from "../../components/novel/NovelCard";
import NovelModal from "../../components/novel/NovelModal";
import { apiRequest } from "../../api/client";

const CATEGORIES = [
  "All",
  "Fiction",
  "Sci-Fi & Fantasy",
  "Mystery & Thriller",
  "Romance",
  "Classics",
  "Historical Fiction",
  "Young Adult",
];

function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";
  const initialSearch = searchParams.get("search") || "";
  const initialSort = searchParams.get("sort") || "default";

  const [category, setCategory] = useState(initialCategory);
  const [search, setSearch] = useState(initialSearch);
  const [sort, setSort] = useState(initialSort);
  const [novels, setNovels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedNovel, setSelectedNovel] = useState(null);

  useEffect(() => {
    setCategory(searchParams.get("category") || "All");
    setSearch(searchParams.get("search") || "");
    setSort(searchParams.get("sort") || "default");
  }, [searchParams]);

  useEffect(() => {
    let active = true;
    async function fetchNovels() {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (category && category !== "All") params.set("category", category);
        if (search.trim()) params.set("search", search.trim());
        if (sort && sort !== "default") params.set("sort", sort);

        const data = await apiRequest(`/api/novels?${params.toString()}`);
        if (active) setNovels(data.novels || []);
      } catch {
        if (active) setNovels([]);
      } finally {
        if (active) setLoading(false);
      }
    }
    fetchNovels();
    return () => {
      active = false;
    };
  }, [category, search, sort]);

  const updateParams = (nextCategory, nextSearch, nextSort) => {
    const params = new URLSearchParams();
    if (nextCategory && nextCategory !== "All") params.set("category", nextCategory);
    if (nextSearch && nextSearch.trim()) params.set("search", nextSearch.trim());
    if (nextSort && nextSort !== "default") params.set("sort", nextSort);
    setSearchParams(params);
  };

  return (
    <>
      <Header />
      <main className="shop-page container">
        <div className="shop-header">
          <div>
            <h1>Novel Catalog</h1>
            <p>Explore our complete collection of fiction, classics, and bestsellers.</p>
          </div>
          <div className="shop-controls">
            <div className="shop-search-box">
              <span className="material-symbols-outlined">search</span>
              <input
                type="search"
                value={search}
                onChange={(e) => {
                  const val = e.target.value;
                  setSearch(val);
                  updateParams(category, val, sort);
                }}
                placeholder="Filter by title or author..."
              />
            </div>
            <select
              value={sort}
              onChange={(e) => {
                const val = e.target.value;
                setSort(val);
                updateParams(category, search, val);
              }}
              aria-label="Sort novels"
            >
              <option value="default">Sort: Featured</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="newest">Newest Releases</option>
            </select>
          </div>
        </div>

        <div className="category-pills">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`cat-pill ${category === cat ? "active" : ""}`}
              onClick={() => {
                setCategory(cat);
                updateParams(cat, search, sort);
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="shop-results-bar">
          <span>
            Showing <strong>{novels.length}</strong>{" "}
            {novels.length === 1 ? "novel" : "novels"}
          </span>
          {(category !== "All" || search) && (
            <button
              type="button"
              className="clear-filters-btn"
              onClick={() => {
                setCategory("All");
                setSearch("");
                setSort("default");
                setSearchParams({});
              }}
            >
              <span className="material-symbols-outlined">filter_alt_off</span>
              <span>Clear filters</span>
            </button>
          )}
        </div>

        {loading ? (
          <div className="loading-grid">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <div key={n} className="skeleton-card" />
            ))}
          </div>
        ) : novels.length === 0 ? (
          <div className="empty-state">
            <span className="material-symbols-outlined">menu_book</span>
            <h3>No novels matched your search</h3>
            <p>Try adjusting your search keywords or selecting another genre.</p>
          </div>
        ) : (
          <div className="novel-grid">
            {novels.map((novel) => (
              <NovelCard
                key={novel.id}
                novel={novel}
                onSelect={setSelectedNovel}
              />
            ))}
          </div>
        )}
      </main>

      <NovelModal
        novel={selectedNovel}
        onClose={() => setSelectedNovel(null)}
      />
      <Footer />
    </>
  );
}

export default Shop;
