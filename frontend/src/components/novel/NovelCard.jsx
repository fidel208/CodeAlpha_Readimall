import React from "react";
import "./NovelCard.css";
import { useCart } from "../../context/CartContext";
import { useToast } from "../../context/ToastContext";

function NovelCard({ novel, onSelect }) {
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const handleAdd = async (e) => {
    e.stopPropagation();
    try {
      await addToCart(novel, 1);
      showToast(`Added "${novel.title}" to cart`, "success");
    } catch (err) {
      showToast(err.message || "Could not add to cart", "error");
    }
  };

  return (
    <article className="novel-card" onClick={() => onSelect && onSelect(novel)}>
      <div className="novel-card-cover">
        <img src={novel.coverImage} alt={novel.title} loading="lazy" />
        <span className="novel-category-badge">{novel.category}</span>
        {novel.discountPercent > 0 && (
          <span className="novel-discount-badge">-{novel.discountPercent}%</span>
        )}
      </div>

      <div className="novel-card-body">
        <div className="novel-rating">
          <i className="fa-solid fa-star"></i>
          <span>{novel.rating.toFixed(1)}</span>
          <span className="novel-reviews">({novel.reviewCount})</span>
        </div>

        <h3 className="novel-title" title={novel.title}>
          {novel.title}
        </h3>
        <p className="novel-author">{novel.author}</p>

        <div className="novel-card-footer">
          <div className="novel-price-group">
            <span className="novel-price">${novel.price.toFixed(2)}</span>
            {novel.originalPrice && (
              <span className="novel-original-price">
                ${novel.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          <button
            type="button"
            className="novel-add-btn"
            onClick={handleAdd}
            disabled={novel.stock < 1}
          >
            <span className="material-symbols-outlined">add_shopping_cart</span>
            <span>{novel.stock < 1 ? "Sold out" : "Add"}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export default NovelCard;
