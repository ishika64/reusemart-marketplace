import { useContext } from "react";
import { ProductContext } from "../context/ProductContext";

const ConfirmModal = () => {
  const { showDeleteModal, setShowDeleteModal, confirmDelete } =
    useContext(ProductContext);

  if (!showDeleteModal) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-6">
      <div className="bg-white rounded-[2rem] p-10 max-w-md w-full shadow-2xl">
        <h2 className="text-3xl font-black mb-5">Delete Product?</h2>

        <p className="text-slate-600 leading-relaxed">
          Are you sure you want to delete this product?
        </p>

        <div className="grid grid-cols-2 gap-4 mt-8">
          <button
            onClick={() => setShowDeleteModal(false)}
            className="bg-slate-200 py-3 rounded-2xl font-bold"
          >
            Cancel
          </button>

          <button
            onClick={confirmDelete}
            className="bg-red-500 text-white py-3 rounded-2xl font-bold"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
