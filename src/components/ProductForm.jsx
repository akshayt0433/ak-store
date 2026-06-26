import { useState } from "react";

const emptyForm = {
  NAME: "",
  PRICE: "",
  DESCRIPTION: "",
  CATEGORY: "",
  SIZES: "",
  stock: "",
  is_featured: false,
  is_active: true,
};

function ProductForm({ initialValues, onSubmit, submitLabel, loading }) {
  const [form, setForm] = useState({ ...emptyForm, ...initialValues });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(initialValues?.image_url || "");

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleImageChange(event) {
    const file = event.target.files[0];

    if (!file) {
      return;
    }

    setImage(file);
    setPreview(URL.createObjectURL(file));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit({ form, image });
  }

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      {preview && (
        <img src={preview} alt="" className="product-form-preview" />
      )}

      <input
        className="admin-input"
        type="text"
        placeholder="Product Name"
        value={form.NAME}
        onChange={(event) => updateField("NAME", event.target.value)}
        required
      />

      <input
        className="admin-input"
        type="number"
        placeholder="Price"
        value={form.PRICE}
        onChange={(event) => updateField("PRICE", event.target.value)}
        required
      />

      <textarea
        className="admin-textarea"
        placeholder="Description"
        value={form.DESCRIPTION}
        onChange={(event) => updateField("DESCRIPTION", event.target.value)}
        rows={4}
      />

      <input
        className="admin-input"
        type="text"
        placeholder="Category (e.g. Sneakers, Formal)"
        value={form.CATEGORY}
        onChange={(event) => updateField("CATEGORY", event.target.value)}
      />

      <input
        className="admin-input"
        type="text"
        placeholder="Sizes (comma separated, e.g. 7,8,9,10)"
        value={form.SIZES}
        onChange={(event) => updateField("SIZES", event.target.value)}
      />

      <input
        className="admin-input"
        type="number"
        placeholder="Stock"
        value={form.stock}
        onChange={(event) => updateField("stock", event.target.value)}
        min="0"
      />

      <label className="admin-checkbox">
        <input
          type="checkbox"
          checked={form.is_featured}
          onChange={(event) =>
            updateField("is_featured", event.target.checked)
          }
        />
        Featured product
      </label>

      <label className="admin-checkbox">
        <input
          type="checkbox"
          checked={form.is_active}
          onChange={(event) =>
            updateField("is_active", event.target.checked)
          }
        />
        Active (visible in store)
      </label>

      <input
        className="admin-file"
        type="file"
        accept="image/*"
        onChange={handleImageChange}
      />

      <button type="submit" className="upload-btn" disabled={loading}>
        {loading ? "Saving..." : submitLabel}
      </button>
    </form>
  );
}

export default ProductForm;
