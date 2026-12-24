import { X, Trash2 } from "lucide-react";

export default function CartDrawer({ isOpen, onClose, cart, onRemove }) {
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/40 z-[90] transition-opacity ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      />

      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-[420px] bg-white z-[95] shadow-2xl transition-transform duration-300 flex flex-col ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200">
          <h2 className="font-serif text-2xl">Votre Panier</h2>
          <button onClick={onClose} aria-label="Fermer" className="hover:opacity-70 transition-opacity">
            <X size={22} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4">
          {cart.length === 0 ? (
            <p className="font-sans text-sm text-gray-500 text-center mt-10">
              Votre panier est vide.
            </p>
          ) : (
            <div className="flex flex-col gap-5">
              {cart.map((item, index) => (
                <div key={index} className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-sm bg-beige flex-shrink-0"
                  />
                  <div className="flex-1">
                    <h3 className="font-serif text-base">{item.name}</h3>
                    <p className="font-sans text-sm text-gray-500">{item.price} €</p>
                  </div>
                  <button
                    onClick={() => onRemove(index)}
                    aria-label="Retirer"
                    className="text-gray-400 hover:text-ink transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-gray-200 px-6 py-5">
            <div className="flex items-center justify-between mb-4 font-sans">
              <span className="text-sm text-gray-500">Sous-total</span>
              <span className="text-base font-medium">{total} €</span>
            </div>
            <button className="w-full bg-ink text-white font-sans uppercase text-sm font-medium py-3 hover:opacity-90 transition-opacity">
              Passer Commande
            </button>
          </div>
        )}
      </div>
    </>
  );
}