import React, { useState, useEffect } from 'react';
import { usecart } from '../Context/Cart';

const Cart = () => {
    const cart = usecart();
    const [isOpen, setIsOpen] = useState(false);
    const [isCheckingOut, setIsCheckingOut] = useState(false);
    
    const total = cart.items.reduce((a, b) => a + (b.price * (b.quantity || 1)), 0);
    const itemCount = cart.items.length;
    
    // Calculate tax and grand total
    const tax = total * 0.1; // 10% tax
    const grandTotal = total + tax;
    
    const handleRemoveItem = (index) => {
        const newItems = [...cart.items];
        newItems.splice(index, 1);
        cart.setitems(newItems);
    };
    
    const handleUpdateQuantity = (index, newQuantity) => {
        if (newQuantity < 1) return;
        const newItems = [...cart.items];
        newItems[index].quantity = newQuantity;
        cart.setitems(newItems);
    };
    
    const handleCheckout = () => {
        setIsCheckingOut(true);
        // Simulate checkout process
        setTimeout(() => {
            alert(`Order placed successfully! Total: RS ${grandTotal.toFixed(2)}`);
            cart.setitems([]);
            setIsCheckingOut(false);
            setIsOpen(false);
        }, 1500);
    };
    
    const handleClearCart = () => {
        if (window.confirm('Are you sure you want to clear your cart?')) {
            cart.setitems([]);
        }
    };
    
    return (
        <>
            {/* Cart Toggle Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-amber-500 to-orange-500 text-white p-4 rounded-full shadow-2xl hover:shadow-xl transition-all duration-300 transform hover:scale-110 group"
            >
                <div className="relative">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-1.5 6M18 13l1.5 6M9 21h6M12 18v3" />
                    </svg>
                    {itemCount > 0 && (
                        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                            {itemCount}
                        </span>
                    )}
                </div>
            </button>
            
            {/* Cart Sidebar */}
            <div className={`
                fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-50 
                transform transition-all duration-500 ease-in-out
                ${isOpen ? 'translate-x-0' : 'translate-x-full'}
            `}>
                {/* Header */}
                <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white p-6">
                    <div className="flex justify-between items-center">
                        <div>
                            <h2 className="text-2xl font-bold">Your Cart</h2>
                            <p className="text-amber-100 text-sm mt-1">{itemCount} item(s)</p>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="text-white hover:text-gray-200 transition-colors"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                </div>
                
                {/* Cart Items */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4" style={{ maxHeight: 'calc(100vh - 280px)' }}>
                    {cart && cart.items.length > 0 ? (
                        cart.items.map((item, index) => (
                            <div key={index} className="bg-gray-50 rounded-xl p-4 hover:shadow-md transition-shadow">
                                <div className="flex justify-between items-start mb-2">
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-gray-800">{item.name}</h3>
                                        <p className="text-amber-600 font-bold mt-1">RS {item.price}</p>
                                    </div>
                                    <button
                                        onClick={() => handleRemoveItem(index)}
                                        className="text-red-400 hover:text-red-600 transition-colors"
                                    >
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </button>
                                </div>
                                
                                {/* Quantity Controls */}
                                <div className="flex items-center gap-3 mt-3">
                                    <button
                                        onClick={() => handleUpdateQuantity(index, (item.quantity || 1) - 1)}
                                        className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold transition-colors"
                                    >
                                        -
                                    </button>
                                    <span className="font-semibold text-gray-700 min-w-[30px] text-center">
                                        {item.quantity || 1}
                                    </span>
                                    <button
                                        onClick={() => handleUpdateQuantity(index, (item.quantity || 1) + 1)}
                                        className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold transition-colors"
                                    >
                                        +
                                    </button>
                                    <span className="ml-auto font-bold text-gray-800">
                                        RS {((item.quantity || 1) * item.price).toFixed(2)}
                                    </span>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-12">
                            <div className="text-6xl mb-4">🛒</div>
                            <p className="text-gray-500 text-lg">Your cart is empty</p>
                            <p className="text-gray-400 text-sm mt-2">Add some items to get started!</p>
                        </div>
                    )}
                </div>
                
                {/* Footer with Total */}
                {cart && cart.items.length > 0 && (
                    <div className="border-t border-gray-200 p-6 bg-white">
                        {/* Subtotal */}
                        <div className="space-y-2 mb-4">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal:</span>
                                <span>RS {total.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Tax (10%):</span>
                                <span>RS {tax.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-2xl font-bold text-gray-800 pt-2 border-t border-gray-200">
                                <span>Total:</span>
                                <span className="text-amber-600">RS {grandTotal.toFixed(2)}</span>
                            </div>
                        </div>
                        
                        {/* Action Buttons */}
                        <div className="space-y-3">
                            <button
                                onClick={handleCheckout}
                                disabled={isCheckingOut}
                                className={`
                                    w-full py-3 rounded-xl font-semibold text-white
                                    transition-all duration-300 transform
                                    ${isCheckingOut 
                                        ? 'bg-gray-400 cursor-not-allowed' 
                                        : 'bg-gradient-to-r from-green-500 to-green-600 hover:scale-105 hover:shadow-lg'
                                    }
                                `}
                            >
                                {isCheckingOut ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                                        </svg>
                                        Processing...
                                    </span>
                                ) : (
                                    'Proceed to Checkout'
                                )}
                            </button>
                            
                            <button
                                onClick={handleClearCart}
                                className="w-full py-2 rounded-xl font-semibold text-red-600 hover:text-red-700 border-2 border-red-300 hover:border-red-400 transition-all duration-300"
                            >
                                Clear Cart
                            </button>
                        </div>
                    </div>
                )}
            </div>
            
            {/* Backdrop */}
            {isOpen && (
                <div 
                    className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300"
                    onClick={() => setIsOpen(false)}
                ></div>
            )}
        </>
    );
};

export default Cart;