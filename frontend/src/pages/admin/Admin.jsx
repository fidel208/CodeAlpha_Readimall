import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import "./Admin.css";
import Header from "../../components/header/Header";
import Footer from "../../components/footer/Footer";
import { useAuth } from "../../context/AuthContext";
import { useToast } from "../../context/ToastContext";
import { apiRequest } from "../../api/client";

const CATEGORIES = [
  "Fiction",
  "Sci-Fi & Fantasy",
  "Mystery & Thriller",
  "Romance",
  "Classics",
  "Historical Fiction",
  "Young Adult",
];

const EMPTY_NOVEL = {
  title: "",
  slug: "",
  author: "",
  description: "",
  price: "",
  originalPrice: "",
  category: "Fiction",
  isbn: "",
  pages: "",
  publishedYear: "",
  coverImage: "",
  stock: "25",
  rating: "4.5",
  reviewCount: "0",
  isFeatured: false,
  isDeal: false,
};

function Admin() {
  const { user, loading } = useAuth();
  const { showToast } = useToast();
  const [novels, setNovels] = useState([]);
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [form, setForm] = useState(EMPTY_NOVEL);
  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [search, setSearch] = useState("");

  const loadNovels = async () => {
    setCatalogLoading(true);
    try {
      const data = await apiRequest("/api/novels");
      setNovels(data.novels || []);
    } catch (err) {
      showToast(err.message || "Could not load novels", "error");
    } finally {
      setCatalogLoading(false);
    }
  };

  useEffect(() => {
    if (user?.role === "admin") loadNovels();
  }, [user]);

  if (loading) return null;
  if (!user) return <Navigate to="/admin/login" replace />;
  if (user.role !== "admin") return <Navigate to="/admin/login" replace />;

  const updateField = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const resetForm = () => {
    setEditingId(null);
    setForm(EMPTY_NOVEL);
  };

  const submitNovel = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      const method = editingId ? "PUT" : "POST";
      const path = editingId ? `/api/novels/${editingId}` : "/api/novels";
      await apiRequest(path, {
        method,
        body: JSON.stringify(form),
      });
      showToast(editingId ? "Novel updated" : "Novel added", "success");
      resetForm();
      await loadNovels();
    } catch (err) {
      showToast(err.message || "Could not save novel", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const editNovel = (novel) => {
    setEditingId(novel.id);
    setForm({
      title: novel.title || "",
      slug: novel.slug || "",
      author: novel.author || "",
      description: novel.description || "",
      price: String(novel.price ?? ""),
      originalPrice:
        novel.originalPrice == null ? "" : String(novel.originalPrice),
      category: novel.category || "Fiction",
      isbn: novel.isbn || "",
      pages: novel.pages == null ? "" : String(novel.pages),
      publishedYear:
        novel.publishedYear == null ? "" : String(novel.publishedYear),
      coverImage: novel.coverImage || "",
      stock: String(novel.stock ?? 25),
      rating: String(novel.rating ?? 4.5),
      reviewCount: String(novel.reviewCount ?? 0),
      isFeatured: Boolean(novel.isFeatured),
      isDeal: Boolean(novel.isDeal),
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteNovel = async (novel) => {
    if (!window.confirm(`Delete "${novel.title}"?`)) return;
    try {
      await apiRequest(`/api/novels/${novel.id}`, { method: "DELETE" });
      showToast("Novel deleted", "success");
      await loadNovels();
      if (editingId === novel.id) resetForm();
    } catch (err) {
      showToast(err.message || "Could not delete novel", "error");
    }
  };

  const filteredNovels = novels.filter((novel) => {
    const query = search.trim().toLowerCase();
    return (
      !query ||
      `${novel.title} ${novel.author} ${novel.category}`
        .toLowerCase()
        .includes(query)
    );
  });

  return (
    <>
      <Header />
      <main className="admin-page container">
        <div className="admin-heading">
          <div>
            <span className="admin-eyebrow">Administration</span>
            <h1>Novel Catalog Manager</h1>
            <p>Add, edit, and remove novels from the store.</p>
          </div>
          <div className="admin-count">
            <strong>{novels.length}</strong>
            <span>Novels</span>
          </div>
        </div>

        <section className="admin-form-card">
          <div className="admin-section-head">
            <h2>{editingId ? "Edit Novel" : "Add New Novel"}</h2>
            {editingId && (
              <button
                type="button"
                className="admin-text-btn"
                onClick={resetForm}
              >
                Cancel edit
              </button>
            )}
          </div>

          <form className="novel-form" onSubmit={submitNovel}>
            <label className="span-2">
              <span>Title *</span>
              <input
                name="title"
                value={form.title}
                onChange={updateField}
                required
              />
            </label>
            <label>
              <span>Author *</span>
              <input
                name="author"
                value={form.author}
                onChange={updateField}
                required
              />
            </label>
            <label>
              <span>Slug</span>
              <input
                name="slug"
                value={form.slug}
                onChange={updateField}
                placeholder="auto-generated if empty"
              />
            </label>

            <label className="span-2">
              <span>Description *</span>
              <textarea
                name="description"
                value={form.description}
                onChange={updateField}
                rows="4"
                required
              />
            </label>

            <label>
              <span>Category *</span>
              <select
                name="category"
                value={form.category}
                onChange={updateField}
              >
                {CATEGORIES.map((category) => (
                  <option key={category}>{category}</option>
                ))}
              </select>
            </label>
            <label>
              <span>ISBN</span>
              <input name="isbn" value={form.isbn} onChange={updateField} />
            </label>
            <label>
              <span>Price *</span>
              <input
                name="price"
                type="number"
                min="0"
                step="0.01"
                value={form.price}
                onChange={updateField}
                required
              />
            </label>
            <label>
              <span>Original Price</span>
              <input
                name="originalPrice"
                type="number"
                min="0"
                step="0.01"
                value={form.originalPrice}
                onChange={updateField}
              />
            </label>
            <label>
              <span>Pages</span>
              <input
                name="pages"
                type="number"
                min="1"
                value={form.pages}
                onChange={updateField}
              />
            </label>
            <label>
              <span>Published Year</span>
              <input
                name="publishedYear"
                type="number"
                min="0"
                value={form.publishedYear}
                onChange={updateField}
              />
            </label>
            <label>
              <span>Stock *</span>
              <input
                name="stock"
                type="number"
                min="0"
                value={form.stock}
                onChange={updateField}
                required
              />
            </label>
            <label>
              <span>Rating</span>
              <input
                name="rating"
                type="number"
                min="0"
                max="5"
                step="0.1"
                value={form.rating}
                onChange={updateField}
              />
            </label>
            <label>
              <span>Review Count</span>
              <input
                name="reviewCount"
                type="number"
                min="0"
                value={form.reviewCount}
                onChange={updateField}
              />
            </label>
            <label className="span-2">
              <span>Cover Image URL or Path *</span>
              <input
                name="coverImage"
                value={form.coverImage}
                onChange={updateField}
                placeholder="/covers/novel.svg or https://..."
                required
              />
            </label>

            <div className="admin-checks span-2">
              <label>
                <input
                  name="isFeatured"
                  type="checkbox"
                  checked={form.isFeatured}
                  onChange={updateField}
                />
                <span>Featured novel</span>
              </label>
              <label>
                <input
                  name="isDeal"
                  type="checkbox"
                  checked={form.isDeal}
                  onChange={updateField}
                />
                <span>Include in deals</span>
              </label>
            </div>

            <div className="admin-form-actions span-2">
              <button
                type="submit"
                className="btn-primary"
                disabled={submitting}
              >
                <span className="material-symbols-outlined">
                  {editingId ? "save" : "add"}
                </span>
                {submitting
                  ? "Saving..."
                  : editingId
                    ? "Save Changes"
                    : "Add Novel"}
              </button>
            </div>
          </form>
        </section>

        <section className="admin-list-card">
          <div className="admin-section-head">
            <h2>Catalog</h2>
            <div className="admin-search">
              <span className="material-symbols-outlined">search</span>
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search catalog"
              />
            </div>
          </div>

          {catalogLoading ? (
            <p className="admin-list-message">Loading catalog...</p>
          ) : filteredNovels.length === 0 ? (
            <p className="admin-list-message">No novels found.</p>
          ) : (
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Novel</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredNovels.map((novel) => (
                    <tr key={novel.id}>
                      <td>
                        <div className="admin-novel-cell">
                          <img src={novel.coverImage} alt="" />
                          <div>
                            <strong>{novel.title}</strong>
                            <span>{novel.author}</span>
                          </div>
                        </div>
                      </td>
                      <td>{novel.category}</td>
                      <td>${Number(novel.price).toFixed(2)}</td>
                      <td>{novel.stock}</td>
                      <td>
                        <div className="admin-statuses">
                          {novel.isFeatured && <span>Featured</span>}
                          {novel.isDeal && <span>Deal</span>}
                        </div>
                      </td>
                      <td>
                        <div className="admin-row-actions">
                          <button
                            type="button"
                            onClick={() => editNovel(novel)}
                            aria-label={`Edit ${novel.title}`}
                          >
                            <span className="material-symbols-outlined">
                              edit
                            </span>
                          </button>
                          <button
                            type="button"
                            className="danger"
                            onClick={() => deleteNovel(novel)}
                            aria-label={`Delete ${novel.title}`}
                          >
                            <span className="material-symbols-outlined">
                              delete
                            </span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}

export default Admin;
