import React, { useState } from "react";
import "./NovelModal.css";
import { useCart } from "../../context/CartContext";
import { useToast } from "../../context/ToastContext";

function NovelModal({ novel, onClose }) {
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const [quantity, setQuantity] = useState(1);

  if (!novel) return null;

  const handleAdd = async () => {
    try {
      await addToCart(novel, quantity);
      showToast(`Added ${quantity} x "${novel.title}" to cart`, "success");
      onClose();
    } catch (err) {
      showToast(err.message || "Could not add to cart", "error");
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
          <span className="material-symbols-outlined">close</span>
        </button>

        <div className="modal-grid">
          <div className="modal-cover-box">
            <img src={novel.coverImage} alt={novel.title} />
          </div>

          <div className="modal-info">
            <span className="modal-category">{novel.category}</span>
            <h2>{novel.title}</h2>
            <p className="modal-author">by {novel.author}</p>

            <div className="modal-rating">
              <i className="fa-solid fa-star"></i>
              <span>{novel.rating.toFixed(1)}</span>
              <span>({novel.reviewCount} reader reviews)</span>
            </div>

            <div className="modal-price-row">
              <span className="modal-price">${novel.price.toFixed(2)}</span>
              {novel.originalPrice && (
                <span className="modal-original-price">
                  ${novel.originalPrice.toFixed(2)}
                </span>
              )}
              {novel.discountPercent > 0 && (
                <span className="modal-save-badge">Save {novel.discountPercent}%</span>
              )}
            </div>

            <p className="modal-description">{novel.description}</p>

            <div className="modal-meta">
              {novel.pages && (
                <div>
                  <span className="material-symbols-outlined">menu_book</span>
                  <span>{novel.pages} pages</span>
                </div>
              )}
              {novel.publishedYear && (
                <div>
                  <span className="material-symbols-outlined">calendar_today</span>
                  <span>Published {novel.publishedYear}</span>
                </div>
              )}
              {novel.isbn && (
                <div>
                  <span className="material-symbols-outlined">qr_code_2</span>
                  <span>ISBN {novel.isbn}</span>
                </div>
              )}
              <div>
                <span className="material-symbols-outlined">inventory_2</span>
                <span>{novel.stock > 0 ? `${novel.stock} in stock` : "Out of stock"}</span>
              </div>
            </div>

            <div className="modal-actions">
              <div className="qty-picker">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                >
                  <span className="material-symbols-outlined">remove</span>
                </button>
                <span>{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(novel.stock, q + 1))}
                >
                  <span className="material-symbols-outlined">add</span>
                </button>
              </div>

              <button
                type="button"
                className="btn-primary modal-add-btn"
                onClick={handleAdd}
                disabled={novel.stock < 1}
              >
                <span className="material-symbols-outlined">add_shopping_cart</span>
                <span>{novel.stock < 1 ? "Out of stock" : "Add to Cart"}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NovelModal;
