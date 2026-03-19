import React, { useState } from 'react';
import { ShoppingCart, X, Menu, Phone, MapPin, Info, MessageCircle } from 'lucide-react';

// Basit ürün tipi
interface Product {
  id: number;
  name: string;
  price: number;
}

// Sepet elemanı tipi
interface CartItem extends Product {
  quantity: number;
}

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  
  // Müşteri form state'i
  const [customerInfo, setCustomerInfo] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    address: ''
  });

  // Şimdilik test edilebilmesi için 3 adet isimsiz örnek ürün (İsteğinize göre detaylandırılacak)
  const placeholderProducts: Product[] = [
    { id: 1, name: "Örnek Ürün 1", price: 0 },
    { id: 2, name: "Örnek Ürün 2", price: 0 },
    { id: 3, name: "Örnek Ürün 3", price: 0 },
  ];

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: number) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setCustomerInfo(prev => ({ ...prev, [name]: value }));
  };

  const sendWhatsAppOrder = () => {
    if (cart.length === 0) {
      alert("Sepetiniz boş!");
      return;
    }
    if (!customerInfo.firstName || !customerInfo.lastName || !customerInfo.phone || !customerInfo.address) {
      alert("Lütfen tüm iletişim bilgilerinizi doldurun.");
      return;
    }

    // Kurumsal WhatsApp Mesajı Oluşturma
    let message = `Merhaba Evim Çeyiz, yeni bir sipariş vermek istiyorum.\n\n`;
    message += `📦 *SİPARİŞ DETAYLARI:*\n`;
    cart.forEach(item => {
      message += `- ${item.name} (${item.quantity} Adet)\n`;
    });
    
    message += `\n👤 *MÜŞTERİ BİLGİLERİ:*\n`;
    message += `Ad Soyad: ${customerInfo.firstName} ${customerInfo.lastName}\n`;
    message += `Telefon: ${customerInfo.phone}\n`;
    message += `Adres: ${customerInfo.address}\n\n`;
    message += `İyi çalışmalar dilerim.`;

    const encodedMessage = encodeURIComponent(message);
    const phoneNumber = "905368822422";
    
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* Header / Navbar */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <h1 className="text-3xl font-serif font-bold text-rose-600 tracking-tight">Evim Çeyiz</h1>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8">
              <a href="#anasayfa" className="text-gray-600 hover:text-rose-600 font-medium transition-colors">Anasayfa</a>
              <a href="#urunlerimiz" className="text-gray-600 hover:text-rose-600 font-medium transition-colors">Ürünlerimiz</a>
              <a href="#kampanyalar" className="text-gray-600 hover:text-rose-600 font-medium transition-colors">Kampanyalar</a>
              <a href="#iletisim" className="text-gray-600 hover:text-rose-600 font-medium transition-colors">İletişim</a>
            </nav>

            {/* Cart Icon */}
            <div className="flex items-center">
              <button 
                onClick={() => setIsCartOpen(true)}
                className="relative p-2 text-gray-600 hover:text-rose-600 transition-colors"
              >
                <ShoppingCart className="w-6 h-6" />
                {cart.length > 0 && (
                  <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-rose-600 rounded-full">
                    {cart.reduce((total, item) => total + item.quantity, 0)}
                  </span>
                )}
              </button>
              
              {/* Mobile menu button */}
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden ml-4 p-2 text-gray-600"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <a href="#anasayfa" className="block px-3 py-2 text-gray-600 hover:bg-rose-50 hover:text-rose-600 rounded-md">Anasayfa</a>
              <a href="#urunlerimiz" className="block px-3 py-2 text-gray-600 hover:bg-rose-50 hover:text-rose-600 rounded-md">Ürünlerimiz</a>
              <a href="#kampanyalar" className="block px-3 py-2 text-gray-600 hover:bg-rose-50 hover:text-rose-600 rounded-md">Kampanyalar</a>
              <a href="#iletisim" className="block px-3 py-2 text-gray-600 hover:bg-rose-50 hover:text-rose-600 rounded-md">İletişim</a>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main>
        {/* Anasayfa Section */}
        <section id="anasayfa" className="bg-rose-50 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-4">Evinizin Yeni Gözdesi</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
              En şık züccaciye ve çeyiz ürünleri ile evinize değer katın. Kalite ve zarafet Evim Çeyiz'de.
            </p>
          </div>
        </section>

        {/* Ürünlerimiz Section */}
        <section id="urunlerimiz" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-serif font-bold text-center text-gray-900 mb-12">Ürünlerimiz</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {placeholderProducts.map(product => (
              <div key={product.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                <div className="h-48 bg-gray-200 flex items-center justify-center text-gray-400">
                  [Ürün Görseli]
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-semibold text-gray-900 mb-4">{product.name}</h4>
                  <button 
                    onClick={() => addToCart(product)}
                    className="w-full bg-white border-2 border-rose-600 text-rose-600 hover:bg-rose-600 hover:text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    Sepete Ekle
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Kampanyalar Section */}
        <section id="kampanyalar" className="py-16 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h3 className="text-3xl font-serif font-bold text-gray-900 mb-6">Kampanyalar</h3>
            <p className="text-gray-600">Şu an için aktif kampanyamız bulunmamaktadır. Yakında yeni fırsatlarla karşınızda olacağız!</p>
          </div>
        </section>

        {/* İletişim Section */}
        <section id="iletisim" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-serif font-bold text-center text-gray-900 mb-12">İletişim</h3>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 max-w-2xl mx-auto text-center">
            <div className="flex flex-col items-center gap-4">
              <div className="flex items-center gap-3 text-lg text-gray-700">
                <Phone className="w-6 h-6 text-rose-600" />
                <span>+90 536 882 24 22</span>
              </div>
              <div className="flex items-center gap-3 text-lg text-gray-700">
                <MapPin className="w-6 h-6 text-rose-600" />
                <span>Mağaza adresimiz buraya eklenecek</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 text-center">
        <p>© 2026 Evim Çeyiz. Tüm hakları saklıdır.</p>
      </footer>

      {/* Shopping Cart Sidebar / Modal */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div className="absolute inset-0 bg-black bg-opacity-50 transition-opacity" onClick={() => setIsCartOpen(false)} />
          
          <div className="fixed inset-y-0 right-0 max-w-md w-full flex">
            <div className="w-full h-full bg-white shadow-2xl flex flex-col">
              
              {/* Cart Header */}
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between bg-gray-50">
                <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                  <ShoppingCart className="w-6 h-6 text-rose-600" />
                  Sepetim
                </h2>
                <button onClick={() => setIsCartOpen(false)} className="text-gray-400 hover:text-gray-600">
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Cart Content */}
              <div className="flex-1 overflow-y-auto p-6">
                {cart.length === 0 ? (
                  <div className="text-center text-gray-500 mt-10">
                    <ShoppingCart className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                    <p>Sepetiniz şu an boş.</p>
                  </div>
                ) : (
                  <div className="space-y-8">
                    {/* Products List */}
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4 border-b pb-2">Seçilen Ürünler</h3>
                      <ul className="space-y-4">
                        {cart.map(item => (
                          <li key={item.id} className="flex justify-between items-center bg-gray-50 p-3 rounded-lg">
                            <div>
                              <p className="font-medium text-gray-900">{item.name}</p>
                              <p className="text-sm text-gray-500">Miktar: {item.quantity}</p>
                            </div>
                            <button 
                              onClick={() => removeFromCart(item.id)}
                              className="text-red-500 hover:text-red-700 text-sm font-medium"
                            >
                              Kaldır
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Customer Form */}
                    <div>
                      <h3 className="text-sm font-semibold text-gray-900 uppercase tracking-wider mb-4 border-b pb-2">Teslimat Bilgileri</h3>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Ad</label>
                            <input 
                              type="text" 
                              name="firstName"
                              value={customerInfo.firstName}
                              onChange={handleInputChange}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500"
                              placeholder="Adınız"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Soyad</label>
                            <input 
                              type="text" 
                              name="lastName"
                              value={customerInfo.lastName}
                              onChange={handleInputChange}
                              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500"
                              placeholder="Soyadınız"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Telefon</label>
                          <input 
                            type="tel" 
                            name="phone"
                            value={customerInfo.phone}
                            onChange={handleInputChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500"
                            placeholder="05XX XXX XX XX"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Açık Adres</label>
                          <textarea 
                            name="address"
                            value={customerInfo.address}
                            onChange={handleInputChange}
                            rows={3}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-rose-500 resize-none"
                            placeholder="Mahalle, Sokak, Bina No, Daire, İlçe/İl"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Cart Footer */}
              <div className="p-6 border-t border-gray-100 bg-gray-50">
                <button
                  onClick={sendWhatsAppOrder}
                  disabled={cart.length === 0}
                  className={`w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-white transition-all ${
                    cart.length === 0 
                      ? 'bg-gray-400 cursor-not-allowed' 
                      : 'bg-[#25D366] hover:bg-[#128C7E] shadow-lg hover:shadow-xl'
                  }`}
                >
                  <MessageCircle className="w-6 h-6" />
                  WhatsApp Üzerinden Sipariş Ver
                </button>
                <p className="text-xs text-center text-gray-500 mt-3">
                  Siparişiniz WhatsApp üzerinden mağazamıza iletilecektir.
                </p>
              </div>

            </div>
          </div>
        </div>
      )}
    </div>
  );
}
