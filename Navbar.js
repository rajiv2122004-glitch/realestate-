import { useState } from 'react';
import { useRouter } from 'next/router';
import { Search, MapPin, ChevronDown } from 'lucide-react';
import { cities, propertyTypes } from '../data/properties';

export default function SearchBar({ variant = 'hero' }) {
  const router = useRouter();
  const [purpose, setPurpose] = useState('Buy');
  const [location, setLocation] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [budget, setBudget] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const purposes = ['Buy', 'Rent', 'New Projects', 'Commercial'];
  const budgetRanges = ['Under ₹30L', '₹30L-60L', '₹60L-1Cr', '₹1Cr-2Cr', '₹2Cr-5Cr', 'Above ₹5Cr'];

  const filteredCities = cities.filter(c =>
    location ? c.toLowerCase().includes(location.toLowerCase()) : true
  ).slice(0, 6);

  const handleSearch = () => {
    const params = new URLSearchParams({
      purpose: purpose.toLowerCase(),
      q: location,
      type: propertyType,
      budget,
    });
    router.push(`/search?${params.toString()}`);
  };

  if (variant === 'compact') {
    return (
      <div className="bg-white rounded-xl shadow-md p-3 flex gap-2 flex-wrap">
        <select
          value={purpose}
          onChange={e => setPurpose(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 bg-white"
        >
          {purposes.map(p => <option key={p}>{p}</option>)}
        </select>
        <div className="flex-1 relative min-w-40">
          <MapPin size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search city, locality..."
            value={location}
            onChange={e => { setLocation(e.target.value); setShowSuggestions(true); }}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
            className="w-full pl-8 pr-3 py-2 text-sm border border-gray-200 rounded-lg focus:border-orange-400 outline-none"
          />
        </div>
        <button
          onClick={handleSearch}
          className="px-5 py-2 text-sm text-white rounded-lg font-semibold btn-brand"
        >
          Search
        </button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Purpose tabs */}
      <div className="flex gap-1 mb-3">
        {purposes.map(p => (
          <button
            key={p}
            onClick={() => setPurpose(p)}
            className={`px-5 py-2 text-sm font-semibold rounded-t-lg transition-colors ${
              purpose === p
                ? 'bg-white text-orange-600 border-t-2 border-orange-500'
                : 'bg-white/20 text-white hover:bg-white/30'
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      {/* Search box */}
      <div className="bg-white rounded-b-2xl rounded-tr-2xl shadow-2xl overflow-hidden">
        <div className="flex flex-col md:flex-row">
          {/* Location */}
          <div className="flex-1 relative border-b md:border-b-0 md:border-r border-gray-200">
            <div className="flex items-center px-4 py-4 gap-3">
              <MapPin size={18} className="text-gray-400 shrink-0" />
              <div className="flex-1">
                <label className="text-xs text-gray-400 font-medium block mb-0.5">Location</label>
                <input
                  type="text"
                  placeholder="City, locality, society, landmark..."
                  value={location}
                  onChange={e => { setLocation(e.target.value); setShowSuggestions(true); }}
                  onFocus={() => setShowSuggestions(true)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
                  className="w-full text-sm text-gray-800 placeholder-gray-400 outline-none"
                />
              </div>
            </div>
            {showSuggestions && location && (
              <div className="absolute top-full left-0 right-0 bg-white shadow-lg border-t border-gray-100 z-50 rounded-b-xl overflow-hidden">
                {filteredCities.map(city => (
                  <button
                    key={city}
                    onMouseDown={() => { setLocation(city); setShowSuggestions(false); }}
                    className="w-full flex items-center gap-2 px-4 py-2.5 text-sm text-gray-700 hover:bg-orange-50 text-left"
                  >
                    <MapPin size={13} className="text-gray-400" />
                    {city}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Type */}
          <div className="border-b md:border-b-0 md:border-r border-gray-200 w-full md:w-44">
            <div className="flex items-center px-4 py-4 gap-2">
              <div className="flex-1">
                <label className="text-xs text-gray-400 font-medium block mb-0.5">Property Type</label>
                <select
                  value={propertyType}
                  onChange={e => setPropertyType(e.target.value)}
                  className="w-full text-sm text-gray-800 outline-none bg-transparent"
                >
                  <option value="">All Types</option>
                  {propertyTypes.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* Budget */}
          <div className="border-b md:border-b-0 md:border-r border-gray-200 w-full md:w-44">
            <div className="px-4 py-4">
              <label className="text-xs text-gray-400 font-medium block mb-0.5">Budget</label>
              <select
                value={budget}
                onChange={e => setBudget(e.target.value)}
                className="w-full text-sm text-gray-800 outline-none bg-transparent"
              >
                <option value="">Any Budget</option>
                {budgetRanges.map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
          </div>

          {/* Search button */}
          <button
            onClick={handleSearch}
            className="btn-brand flex items-center justify-center gap-2 px-8 py-4 text-white font-semibold text-base"
          >
            <Search size={18} />
            <span>Search</span>
          </button>
        </div>
      </div>
    </div>
  );
}
