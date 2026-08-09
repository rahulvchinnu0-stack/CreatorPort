'use client';

import { useState, useEffect } from 'react';
import { useCreatorStore } from '@/hooks/use-store';
import { store } from '@/lib/store';
import { ProductItem, ProductType } from '@/types';
import {
  Plus,
  Trash2,
  Edit,
  ShoppingBag,
  Star,
  Eye,
  ShoppingCart,
  Check,
  X,
  FileText,
} from 'lucide-react';

const PRODUCT_TYPES: ProductType[] = [
  'Ebook',
  'PDF',
  'Template',
  'Course',
  'Design',
  'Software',
  'Resource',
  'ZIP',
  'Other',
];

export default function ProductsManagerPage() {
  const { activeProfile, isLoaded } = useCreatorStore();
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  // Form states
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState<number>(299);
  const [productType, setProductType] = useState<ProductType>('Ebook');
  const [category, setCategory] = useState('Marketing');
  const [imageUrl, setImageUrl] = useState('');
  const [fileUrl, setFileUrl] = useState('');
  const [featured, setFeatured] = useState(false);
  const [active, setActive] = useState(true);

  useEffect(() => {
    if (activeProfile) {
      setProducts(store.getProducts(activeProfile.id));
    }
  }, [activeProfile]);

  if (!isLoaded || !activeProfile) {
    return <div className="p-8 text-center text-slate-500">Loading products...</div>;
  }

  const handleOpenAdd = () => {
    setEditingId(null);
    setName('');
    setDescription('');
    setPrice(299);
    setProductType('Ebook');
    setCategory('Marketing');
    setImageUrl('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80');
    setFileUrl('https://example.com/download.pdf');
    setFeatured(false);
    setActive(true);
    setShowModal(true);
  };

  const handleOpenEdit = (p: ProductItem) => {
    setEditingId(p.id);
    setName(p.name);
    setDescription(p.description);
    setPrice(p.price);
    setProductType(p.productType);
    setCategory(p.category || 'General');
    setImageUrl(p.imageUrl);
    setFileUrl(p.fileUrl || '');
    setFeatured(p.featured);
    setActive(p.active);
    setShowModal(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const newProd: ProductItem = {
      id: editingId || `prod-${Date.now()}`,
      profileId: activeProfile.id,
      name: name.trim(),
      description: description.trim(),
      price: Number(price),
      currency: 'INR',
      productType,
      category,
      imageUrl: imageUrl || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
      fileUrl: fileUrl || 'https://example.com/file.zip',
      featured,
      active,
      viewsCount: editingId ? (products.find((x) => x.id === editingId)?.viewsCount || 0) : 0,
      buyClicksCount: editingId ? (products.find((x) => x.id === editingId)?.buyClicksCount || 0) : 0,
      ordersCount: editingId ? (products.find((x) => x.id === editingId)?.ordersCount || 0) : 0,
      createdAt: editingId ? (products.find((x) => x.id === editingId)?.createdAt || new Date().toISOString()) : new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    store.saveProduct(newProd);
    setProducts(store.getProducts(activeProfile.id));
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    store.deleteProduct(id);
    setProducts(store.getProducts(activeProfile.id));
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-200">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div>
          <h1 className="font-outfit font-extrabold text-2xl sm:text-3xl text-slate-900">
            Digital Products
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Add ebooks, Canva templates, software kits, and courses to sell via WhatsApp.
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="px-5 py-2.5 rounded-xl font-bold text-sm bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/20 transition-all flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Product</span>
        </button>
      </div>

      {/* Product Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((p) => (
          <div
            key={p.id}
            className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-2xs hover:border-blue-300 transition-all flex flex-col justify-between group"
          >
            <div>
              <div className="relative h-44 w-full bg-slate-100">
                <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3 bg-slate-900/80 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-lg">
                  {p.productType}
                </div>
                {p.featured && (
                  <div className="absolute top-3 right-3 bg-amber-500 text-white text-[11px] font-bold px-2.5 py-1 rounded-lg flex items-center gap-1 shadow-sm">
                    <Star className="w-3 h-3 fill-white" /> Featured
                  </div>
                )}
              </div>

              <div className="p-5 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-900 text-base group-hover:text-blue-600 transition-colors line-clamp-1">
                    {p.name}
                  </h3>
                  <span className="font-extrabold text-teal-700 text-base">₹{p.price}</span>
                </div>

                <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                  {p.description}
                </p>

                <div className="pt-2 flex items-center gap-4 text-xs font-medium text-slate-500 border-t border-slate-100">
                  <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5 text-blue-500" /> {p.viewsCount} views</span>
                  <span className="flex items-center gap-1"><ShoppingCart className="w-3.5 h-3.5 text-emerald-500" /> {p.ordersCount} orders</span>
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={() => handleOpenEdit(p)}
                className="px-3 py-1.5 rounded-lg bg-white border border-slate-200 font-semibold text-xs text-slate-700 hover:bg-slate-100 transition-colors flex items-center gap-1 cursor-pointer"
              >
                <Edit className="w-3.5 h-3.5" /> Edit
              </button>

              <button
                onClick={() => handleDelete(p.id)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {products.length === 0 && (
        <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 space-y-3">
          <ShoppingBag className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="font-bold text-slate-800 text-base">Showcase your first product</h3>
          <p className="text-slate-500 text-xs">Start selling ebooks, Figma kits, or templates over WhatsApp.</p>
          <button
            onClick={handleOpenAdd}
            className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold text-xs shadow-md shadow-blue-600/20"
          >
            + Add Product Now
          </button>
        </div>
      )}

      {/* Add/Edit Product Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl p-6 w-full max-w-lg shadow-2xl space-y-4 border border-slate-100 max-h-[90vh] overflow-y-auto">
            <h3 className="font-outfit font-bold text-xl text-slate-900">
              {editingId ? 'Edit Digital Product' : 'Add New Digital Product'}
            </h3>

            <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Product Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Creator Starter Kit"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-semibold"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Description</label>
                <textarea
                  rows={3}
                  placeholder="Detailed description of what the customer receives..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Price (₹) *</label>
                  <input
                    type="number"
                    required
                    min={0}
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm font-bold text-teal-700"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Product Type</label>
                  <select
                    value={productType}
                    onChange={(e) => setProductType(e.target.value as any)}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs font-semibold bg-white"
                  >
                    {PRODUCT_TYPES.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Cover Image URL</label>
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Download File URL (Shared on WhatsApp after payment)</label>
                <input
                  type="text"
                  placeholder="https://example.com/file.zip"
                  value={fileUrl}
                  onChange={(e) => setFileUrl(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-xs"
                />
              </div>

              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 font-semibold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={featured}
                    onChange={(e) => setFeatured(e.target.checked)}
                    className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                  />
                  <span>Feature on Profile Top</span>
                </label>

                <label className="flex items-center gap-2 font-semibold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={active}
                    onChange={(e) => setActive(e.target.checked)}
                    className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                  />
                  <span>Active for Sale</span>
                </label>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl font-semibold text-slate-600 hover:bg-slate-100 text-xs"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl font-bold text-xs bg-blue-600 hover:bg-blue-700 text-white shadow-md shadow-blue-600/20"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
