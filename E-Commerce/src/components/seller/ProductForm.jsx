import React, { useState } from "react";
import { useLocation } from "react-router-dom";
const ProductForm = ({AddProduct}) => {
   const Location=useLocation();
   const product=Location.state;
  const [formData, setFormData] = useState(
    product || {
      id: "",
      name: "",
      category: "",
      price: "",
      stock: "",
      rating: "",
      description: "",
      images: [""],
    }
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (index, value) => {
    const updatedImages = [...formData.images];
    updatedImages[index] = value;
    setFormData((prev) => ({ ...prev, images: updatedImages }));
  };

  const addImageField = () => {
    setFormData((prev) => ({ ...prev, images: [...prev.images, ""] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
      AddProduct(formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-lg mx-auto bg-white shadow-md rounded-lg p-6 space-y-4"
    >
      <h2 className="text-xl font-bold text-gray-700">
        {product ? "Edit Product" : "Add Product"}
      </h2>

      {/* Name */}
      <input
        type="text"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Product Name"
        className="w-full border rounded px-3 py-2"
        required
      />

      {/* Category */}
      <input
        type="text"
        name="category"
        value={formData.category}
        onChange={handleChange}
        placeholder="Category"
        className="w-full border rounded px-3 py-2"
        required
      />

      {/* Price */}
      <input
        type="number"
        name="price"
        value={formData.price}
        onChange={handleChange}
        placeholder="Price"
        className="w-full border rounded px-3 py-2"
        required
      />

      {/* Stock */}
      <input
        type="number"
        name="stock"
        value={formData.stock}
        onChange={handleChange}
        placeholder="Stock"
        className="w-full border rounded px-3 py-2"
        required
      />

      {/* Rating */}
      <input
        type="number"
        step="0.1"
        name="rating"
        value={formData.rating}
        onChange={handleChange}
        placeholder="Rating"
        className="w-full border rounded px-3 py-2"
      />

      {/* Description */}
      <textarea
        name="description"
        value={formData.description}
        onChange={handleChange}
        placeholder="Description"
        className="w-full border rounded px-3 py-2"
        rows="3"
      />

      {/* Images */}
      <div>
        <label className="block font-medium text-gray-600 mb-2">Images</label>
        {formData.images.map((img, index) => (
          <input
            key={index}
            type="text"
            value={img}
            onChange={(e) => handleImageChange(index, e.target.value)}
            placeholder={`Image URL ${index + 1}`}
            className="w-full border rounded px-3 py-2 mb-2"
          />
        ))}
        <button
          type="button"
          onClick={addImageField}
          className="text-blue-600 hover:underline"
        >
          + Add another image
        </button>
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
      >
        {product ? "Update Product" : "Add Product"}
      </button>
    </form>
  );
};

export default ProductForm;