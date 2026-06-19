'use client';

export default function Featured() {
  return (
    <section id="new" className="py-16 md:py-24 bg-benjy-gray">
      <div className="container-custom">
        <div className="mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            NEW ARRIVALS
          </h2>
        </div>

        {/* Featured Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {/* Feature Card 1 */}
          <div className="relative overflow-hidden rounded-lg h-80 bg-gradient-to-br from-benjy-black to-gray-900 flex items-center justify-center group cursor-pointer">
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative z-10 text-center text-white p-6">
              <h3 className="text-2xl md:text-3xl font-bold mb-3">
                SUMMER COLLECTION
              </h3>
              <p className="mb-6 text-gray-300">
                Light, breathable, and stylish
              </p>
              <button className="px-6 py-2 bg-benjy-accent rounded-full font-bold hover:opacity-90 transition-opacity">
                EXPLORE
              </button>
            </div>
          </div>

          {/* Feature Card 2 */}
          <div className="relative overflow-hidden rounded-lg h-80 bg-gradient-to-br from-benjy-accent to-orange-600 flex items-center justify-center group cursor-pointer">
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative z-10 text-center text-white p-6">
              <h3 className="text-2xl md:text-3xl font-bold mb-3">
                SALE UP TO 50%
              </h3>
              <p className="mb-6 text-white/90">
                Limited time offer on selected items
              </p>
              <button className="px-6 py-2 bg-white text-benjy-accent rounded-full font-bold hover:opacity-90 transition-opacity">
                SHOP SALE
              </button>
            </div>
          </div>

          {/* Feature Card 3 */}
          <div className="relative overflow-hidden rounded-lg h-80 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center group cursor-pointer">
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative z-10 text-center text-white p-6">
              <h3 className="text-2xl md:text-3xl font-bold mb-3">
                EXCLUSIVE ACCESS
              </h3>
              <p className="mb-6 text-gray-300">
                Join our VIP membership program
              </p>
              <button className="px-6 py-2 border-2 border-white text-white rounded-full font-bold hover:bg-white hover:text-benjy-black transition-all">
                JOIN NOW
              </button>
            </div>
          </div>
        </div>

        {/* Info Section */}
        <div className="bg-white rounded-lg p-8 md:p-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">📦</div>
              <h4 className="text-xl font-bold mb-2">Free Shipping</h4>
              <p className="text-gray-600">On orders over $100</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">↩️</div>
              <h4 className="text-xl font-bold mb-2">Easy Returns</h4>
              <p className="text-gray-600">30-day return policy</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🔒</div>
              <h4 className="text-xl font-bold mb-2">Secure Payment</h4>
              <p className="text-gray-600">100% secure checkout</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
