import React, { useContext, useState } from 'react';
import { CartContext } from '../Context/Cart';

const ItemCard = (props) => {
  const cart = useContext(CartContext);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    cart.setitems([...cart.items, { 
      name: props.name, 
      price: props.price 
    }]);
    setAdded(true);
    setTimeout(() => setAdded(false), 1000);
  };

  return (
    <div className="w-full rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 p-4 shadow-md hover:shadow-xl transition-all">
      <div className="flex flex-col items-center justify-center gap-2 text-center">
        <div className="text-5xl">{props.emoji || '🛍️'}</div>
        <h3 className="text-xl font-bold text-white">{props.name}</h3>
        <p className="text-2xl font-bold text-white">RS {props.price}</p>
        <button
          onClick={handleAdd}
          className={`mt-2 px-4 py-2 rounded-full font-bold transition-all ${
            added 
              ? 'bg-green-500 text-white' 
              : 'bg-white text-amber-600 hover:bg-amber-50'
          }`}
        >
          {added ? '✓ Added' : '+ Add to Cart'}
        </button>
      </div>
    </div>
  );
};

export default ItemCard;