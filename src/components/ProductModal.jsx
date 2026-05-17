const ProductModal = ({ product, onClose }) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-50">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-8 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-2xl">
          ×
        </button>

        <img
          src={product.image}
          alt={product.title}
          className="w-full h-80 object-cover rounded-xl"
        />

        <h2 className="text-3xl font-bold mt-5">{product.title}</h2>

        <p className="text-blue-600 text-2xl font-bold mt-2">{product.price}</p>

        <p className="mt-4 text-gray-600">{product.description}</p>
      </div>
    </div>
  );
};

export default ProductModal;
