import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Plus, MapPin, Trash2, Edit2, X } from 'lucide-react';
import { useAuthStore, useAppStore } from '@/stores';
import { ROUTES } from '@/constants';
import { Button } from '@/components/ui';
import { generateId } from '@/utils';
import type { Address } from '@/types';

export function DeliveryAddressesPage() {
  const navigate = useNavigate();
  const { user, addAddress, updateAddress, deleteAddress, setDefaultAddress } = useAuthStore();
  const addToast = useAppStore((s) => s.addToast);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);

  // Form State
  const [label, setLabel] = useState('');
  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [isDefault, setIsDefault] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const openAddModal = () => {
    setEditingAddress(null);
    setLabel('');
    setStreet('');
    setCity('');
    setState('');
    setZipCode('');
    setIsDefault(user?.addresses.length === 0); // Force default if it's the first address
    setErrors({});
    setIsModalOpen(true);
  };

  const openEditModal = (addr: Address) => {
    setEditingAddress(addr);
    setLabel(addr.label);
    setStreet(addr.street);
    setCity(addr.city);
    setState(addr.state);
    setZipCode(addr.zipCode);
    setIsDefault(addr.isDefault);
    setErrors({});
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingAddress(null);
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!label.trim()) newErrors.label = 'Label is required (e.g. Home, Work)';
    if (!street.trim()) newErrors.street = 'Street address is required';
    if (!city.trim()) newErrors.city = 'City is required';
    if (!state.trim()) newErrors.state = 'State is required';
    if (!zipCode.trim()) {
      newErrors.zipCode = 'ZIP code is required';
    } else if (!/^\d{5}(-\d{4})?$/.test(zipCode)) {
      newErrors.zipCode = 'Must be a valid ZIP code (e.g. 12345)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const addressData = {
      label: label.trim(),
      street: street.trim(),
      city: city.trim(),
      state: state.trim(),
      zipCode: zipCode.trim(),
      isDefault: isDefault || user?.addresses.length === 0,
    };

    if (editingAddress) {
      updateAddress(editingAddress.id, addressData);
      if (addressData.isDefault && editingAddress.id !== user?.defaultAddressId) {
        setDefaultAddress(editingAddress.id);
      }
      addToast({ type: 'success', message: 'Address updated successfully' });
    } else {
      const newId = `addr-${generateId()}`;
      const newAddress: Address = {
        id: newId,
        ...addressData,
      };
      addAddress(newAddress);
      if (addressData.isDefault) {
        setDefaultAddress(newId);
      }
      addToast({ type: 'success', message: 'Address added successfully' });
    }

    handleCloseModal();
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this address?')) {
      deleteAddress(id);
      addToast({ type: 'success', message: 'Address deleted successfully' });
    }
  };

  const handleSetDefault = (id: string) => {
    setDefaultAddress(id);
    addToast({ type: 'success', message: 'Default address updated' });
  };

  if (!user) return null;

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* Top Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(ROUTES.ACCOUNT)}
            className="p-2 -ml-2 rounded-xl hover:bg-gray-100 transition-colors"
            aria-label="Back to Account"
          >
            <ChevronLeft size={24} className="text-text-primary" />
          </button>
          <h1 className="text-xl font-bold text-text-primary">Delivery Addresses</h1>
        </div>
        <button
          onClick={openAddModal}
          className="flex items-center gap-1 bg-primary text-white px-3 py-1.5 rounded-xl hover:bg-primary-dark transition-all text-sm font-semibold cursor-pointer shadow-sm shadow-primary/20"
        >
          <Plus size={16} />
          <span>Add New</span>
        </button>
      </div>

      {/* Addresses List */}
      {user.addresses.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center bg-white rounded-2xl border border-border/60 p-8">
          <span className="text-5xl mb-4">📍</span>
          <h2 className="text-lg font-bold text-text-primary mb-2">No addresses saved</h2>
          <p className="text-sm text-text-secondary max-w-xs mb-6">
            Please add a delivery address to make checkout faster and easier!
          </p>
          <Button onClick={openAddModal}>Add New Address</Button>
        </div>
      ) : (
        <div className="space-y-4 animate-fade-in">
          {user.addresses.map((addr) => (
            <div
              key={addr.id}
              onClick={() => handleSetDefault(addr.id)}
              className={`bg-white rounded-2xl border-2 p-5 transition-all cursor-pointer relative flex flex-col justify-between gap-4 ${
                addr.isDefault
                  ? 'border-primary shadow-sm bg-primary/5'
                  : 'border-border/60 hover:border-primary/20 hover:shadow-sm'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      addr.isDefault ? 'bg-primary/20 text-primary' : 'bg-gray-100 text-text-secondary'
                    }`}
                  >
                    <MapPin size={20} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="text-sm font-bold text-text-primary">{addr.label}</span>
                      {addr.isDefault && (
                        <span className="text-[10px] font-bold bg-primary text-white px-2 py-0.5 rounded-full">
                          Default
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-text-secondary leading-relaxed">
                      {addr.street}, {addr.city}, {addr.state} {addr.zipCode}
                    </p>
                  </div>
                </div>

                {/* Edit & Delete Action Buttons */}
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      openEditModal(addr);
                    }}
                    className="p-2 text-text-secondary hover:text-primary hover:bg-gray-100 rounded-lg transition-colors cursor-pointer"
                    aria-label="Edit Address"
                  >
                    <Edit2 size={16} />
                  </button>
                  <button
                    onClick={(e) => handleDelete(addr.id, e)}
                    className="p-2 text-text-secondary hover:text-error hover:bg-error/5 rounded-lg transition-colors cursor-pointer"
                    aria-label="Delete Address"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              {!addr.isDefault && (
                <div className="text-[11px] text-primary font-bold flex items-center gap-1 hover:underline">
                  Set as Default Address
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Modal Dialog (Add/Edit Form) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4">
          <div className="bg-white w-full max-w-md rounded-2xl overflow-hidden shadow-2xl border animate-slide-up">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b">
              <h2 className="text-lg font-bold text-text-primary">
                {editingAddress ? 'Edit Address' : 'Add New Address'}
              </h2>
              <button
                onClick={handleCloseModal}
                className="p-1.5 hover:bg-gray-100 rounded-full text-text-secondary transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Label Field */}
              <div>
                <label className="block text-xs font-bold text-text-secondary mb-1">
                  Address Label (e.g. Home, Office, Work)
                </label>
                <input
                  type="text"
                  value={label}
                  onChange={(e) => setLabel(e.target.value)}
                  placeholder="e.g. Home"
                  className={`w-full px-4 py-2.5 rounded-xl border bg-background-secondary focus:bg-white transition-all outline-none focus:ring-2 focus:ring-primary/20 ${
                    errors.label ? 'border-error' : 'border-border/60 focus:border-primary'
                  }`}
                />
                {errors.label && <span className="text-[10px] text-error mt-0.5 block">{errors.label}</span>}
              </div>

              {/* Street Address Field */}
              <div>
                <label className="block text-xs font-bold text-text-secondary mb-1">
                  Street Address
                </label>
                <input
                  type="text"
                  value={street}
                  onChange={(e) => setStreet(e.target.value)}
                  placeholder="e.g. 123 Maple Street"
                  className={`w-full px-4 py-2.5 rounded-xl border bg-background-secondary focus:bg-white transition-all outline-none focus:ring-2 focus:ring-primary/20 ${
                    errors.street ? 'border-error' : 'border-border/60 focus:border-primary'
                  }`}
                />
                {errors.street && <span className="text-[10px] text-error mt-0.5 block">{errors.street}</span>}
              </div>

              {/* City, State, ZIP row */}
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2">
                  <label className="block text-xs font-bold text-text-secondary mb-1">City</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. San Francisco"
                    className={`w-full px-4 py-2.5 rounded-xl border bg-background-secondary focus:bg-white transition-all outline-none focus:ring-2 focus:ring-primary/20 ${
                      errors.city ? 'border-error' : 'border-border/60 focus:border-primary'
                    }`}
                  />
                  {errors.city && <span className="text-[10px] text-error mt-0.5 block">{errors.city}</span>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-text-secondary mb-1">State</label>
                  <input
                    type="text"
                    value={state}
                    onChange={(e) => setState(e.target.value)}
                    placeholder="e.g. CA"
                    className={`w-full px-4 py-2.5 rounded-xl border bg-background-secondary focus:bg-white transition-all outline-none focus:ring-2 focus:ring-primary/20 ${
                      errors.state ? 'border-error' : 'border-border/60 focus:border-primary'
                    }`}
                  />
                  {errors.state && <span className="text-[10px] text-error mt-0.5 block">{errors.state}</span>}
                </div>

                <div>
                  <label className="block text-xs font-bold text-text-secondary mb-1">ZIP Code</label>
                  <input
                    type="text"
                    value={zipCode}
                    onChange={(e) => setZipCode(e.target.value)}
                    placeholder="e.g. 94105"
                    className={`w-full px-4 py-2.5 rounded-xl border bg-background-secondary focus:bg-white transition-all outline-none focus:ring-2 focus:ring-primary/20 ${
                      errors.zipCode ? 'border-error' : 'border-border/60 focus:border-primary'
                    }`}
                  />
                  {errors.zipCode && <span className="text-[10px] text-error mt-0.5 block">{errors.zipCode}</span>}
                </div>
              </div>

              {/* Set as default checkbox */}
              {(!editingAddress || !editingAddress.isDefault) && (
                <div className="flex items-center gap-2 pt-2">
                  <input
                    type="checkbox"
                    id="default"
                    checked={isDefault}
                    onChange={(e) => setIsDefault(e.target.checked)}
                    className="w-4 h-4 rounded text-primary border-border/80 focus:ring-primary/20"
                  />
                  <label htmlFor="default" className="text-xs font-bold text-text-secondary select-none cursor-pointer">
                    Set as default delivery address
                  </label>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4 border-t">
                <Button
                  type="button"
                  variant="outline"
                  fullWidth
                  onClick={handleCloseModal}
                >
                  Cancel
                </Button>
                <Button type="submit" fullWidth>
                  Save Address
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
