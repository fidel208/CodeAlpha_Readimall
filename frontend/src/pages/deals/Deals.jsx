import React, { useEffect, useState } from "react";
import "./Deals.css";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import NovelCard from "../../components/novel/NovelCard";
import NovelModal from "../../components/novel/NovelModal";
import { apiRequest } from "../../api/client";

function Deals() {
  const [novels, setNovels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedNovel, setSelectedNovel] = useState(null);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const data = await apiRequest("/api/novels?deal=true");
        if (active) setNovels(data.novels || []);
      } catch {
        if (active) setNovels([]);
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  return (
    <>
      <Header />
      <main className="deals-page container">
        <div className="deals-hero">
          <span className="deals-badge">
            <span className="material-symbols-outlined">local_offer</span>
            Special Reader Offers
          </span>
          <h1>Novel Deals &amp; Markdowns</h1>
          <p>
            Limited-time discounts on reader favorites, classics, and modern
            bestsellers.
          </p>
        </div>

        {loading ? (
          <div className="loading-grid">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="skeleton-card" />
            ))}
          </div>
        ) : novels.length === 0 ? (
          <div className="empty-state">
            <span className="material-symbols-outlined">sell</span>
            <h3>No active deals right now</h3>
            <p>Check back soon or browse our full novel catalog.</p>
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

export default Deals;
