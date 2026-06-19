import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, MapPin } from 'lucide-react';
import { ROUTES } from '@/constants';
import { Button } from '@/components/ui';
import { useAppStore, useAuthStore } from '@/stores';

export function LocationSelection() {
  const navigate = useNavigate();
  const addToast = useAppStore((s) => s.addToast);
  const setLocation = useAppStore((s) => s.setLocation);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  const [zone, setZone] = useState('');
  const [area, setArea] = useState('');
  const [errors, setErrors] = useState({ zone: '', area: '' });

  const zones = ['California', 'New York', 'Texas', 'Florida'];
  const areas = {
    California: ['San Francisco', 'Los Angeles', 'San Diego', 'San Jose'],
    'New York': ['Manhattan', 'Brooklyn', 'Queens', 'Bronx'],
    Texas: ['Houston', 'Austin', 'Dallas', 'San Antonio'],
    Florida: ['Miami', 'Orlando', 'Tampa', 'Jacksonville'],
  };

  const handleZoneChange = (val: string) => {
    setZone(val);
    setArea('');
    setErrors((e) => ({ ...e, zone: '' }));
  };

  const handleAreaChange = (val: string) => {
    setArea(val);
    setErrors((e) => ({ ...e, area: '' }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let hasError = false;
    const newErrors = { zone: '', area: '' };

    if (!zone) {
      newErrors.zone = 'Please select your state/zone';
      hasError = true;
    }
    if (!area) {
      newErrors.area = 'Please select your area';
      hasError = true;
    }

    if (hasError) {
      setErrors(newErrors);
      return;
    }

    setLocation(area, zone === 'California' ? 'CA' : zone === 'New York' ? 'NY' : zone === 'Texas' ? 'TX' : 'FL');

    addToast({
      type: 'success',
      message: `Location set to ${area}, ${zone}`,
    });

    if (isAuthenticated) {
      navigate(ROUTES.HOME);
    } else {
      navigate(ROUTES.LOGIN);
    }
  };

  return (
    <div className="min-h-screen bg-white px-6 py-6 flex flex-col justify-between">
      {/* Top Navigation */}
      <div className="max-w-md w-full mx-auto">
        <button
          onClick={() => navigate(-1)}
          className="mb-8 p-2 -ml-2 text-text-primary hover:bg-gray-100 rounded-full transition-colors"
        >
          <ChevronLeft size={24} />
        </button>

        {/* Visual Illustration */}
        <div className="flex flex-col items-center text-center mt-2 mb-10">
          <div className="w-40 h-40 bg-primary/5 rounded-full flex items-center justify-center mb-6 animate-pulse">
            <MapPin size={72} className="text-primary" />
          </div>
          <h2 className="text-2xl font-bold text-text-primary mb-3">
            Select Your Location
          </h2>
          <p className="text-sm text-text-secondary max-w-xs leading-relaxed">
            Switch on your location services or select your location manually to view available groceries in your area.
          </p>
        </div>

        {/* Selection Fields Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Zone Dropdown */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-text-secondary">
              Your Zone
            </label>
            <div className="relative">
              <select
                value={zone}
                onChange={(e) => handleZoneChange(e.target.value)}
                className={`w-full px-4 py-3.5 bg-background-secondary rounded-xl text-base text-text-primary font-medium focus:outline-none border-b-2 transition-colors cursor-pointer appearance-none ${
                  errors.zone ? 'border-error' : 'border-transparent focus:border-primary'
                }`}
              >
                <option value="" disabled>
                  Select Zone/State
                </option>
                {zones.map((z) => (
                  <option key={z} value={z}>
                    {z}
                  </option>
                ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-text-secondary">
                ▼
              </div>
            </div>
            {errors.zone && <span className="text-sm text-error">{errors.zone}</span>}
          </div>

          {/* Area Dropdown */}
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-text-secondary">
              Your Area
            </label>
            <div className="relative">
              <select
                value={area}
                onChange={(e) => handleAreaChange(e.target.value)}
                disabled={!zone}
                className={`w-full px-4 py-3.5 bg-background-secondary rounded-xl text-base text-text-primary font-medium focus:outline-none border-b-2 transition-colors cursor-pointer appearance-none disabled:opacity-50 disabled:cursor-not-allowed ${
                  errors.area ? 'border-error' : 'border-transparent focus:border-primary'
                }`}
              >
                <option value="" disabled>
                  Select Area
                </option>
                {zone &&
                  areas[zone as keyof typeof areas].map((a) => (
                    <option key={a} value={a}>
                      {a}
                    </option>
                  ))}
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-text-secondary">
                ▼
              </div>
            </div>
            {errors.area && <span className="text-sm text-error">{errors.area}</span>}
          </div>
        </form>
      </div>

      {/* Action Submit Button */}
      <div className="max-w-md w-full mx-auto mt-8">
        <Button fullWidth size="lg" onClick={handleSubmit}>
          Submit
        </Button>
      </div>
    </div>
  );
}
