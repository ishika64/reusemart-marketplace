import { useContext } from "react";
import { ProductContext } from "../../context/ProductContext";
import { FaShoppingCart } from "react-icons/fa";

const CartDrawer = () => {
  const { cart } = useContext(ProductContext);

  return (
    <div className="fixed top-24 right-6 bg-white shadow-2xl rounded-2xl p-5 w-80 z-50">
      <div className="flex items-center gap-2 mb-4">
        <FaShoppingCart className="text-blue-600" />
        <h2 className="text-2xl font-bold">Cart</h2>
      </div>

      {cart.length === 0 ? (
        <p>No items added.</p>
      ) : (
        cart.map((item) => (
          <div key={item.id} className="border-b py-3 flex justify-between">
            <p>{item.title}</p>
            <p>{item.price}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default CartDrawer;
