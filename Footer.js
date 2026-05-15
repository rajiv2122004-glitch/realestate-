import Link from 'next/link';
import { MapPin, BedDouble, Bath, Square, Heart, Phone, Eye, ShieldCheck } from 'lucide-react';
import { useState } from 'react';

export default function PropertyCard({ property, view = 'grid' }) {
  const [liked, setLiked] = useState(false);
  const [showPhone, setShowPhone] = useState(false);

  if (view === 'list') {
    return (
      <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden flex">
        <div className="relative w-64 shrink-0">
          <img
            src={property.image}
            alt={property.title}
            className="w-full h-full object-cover"
            style={{ minHeight: '180px', maxHeight: '220px' }}
          />
          {property.badge && (
            <span className={`tag-chip absolute top-3 left-3 text-white ${property.badgeColor}`}>
              {property.badge}
            </span>
          )}
          <button
            onClick={() => setLiked(!liked)}
            className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md"
          >
            <Heart size={14} fill={liked ? '#E84C1F' : 'none'} color={liked ? '#E84C1F' : '#666'} />
          </button>
        </div>
        <div className="p-4 flex-1 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: '#E84C1F' }}>{property.type}</span>
                {property.purpose === 'rent' && <span className="ml-2 text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full">For Rent</span>}
                <h3 className="font-semibold text-gray-800 mt-0.5 text-base leading-snug">{property.title}</h3>
              </div>
              <div className="text-right shrink-0 ml-4">
                <p className="text-xl font-bold" style={{ color: '#E84C1F' }}>{property.priceDisplay}</p>
                {property.emi && <p className="text-xs text-gray-500">EMI: {property.emi}</p>}
              </div>
            </div>
            <div className="flex items-center gap-1 mt-1 text-gray-500 text-sm">
              <MapPin size={13} />
              <span>{property.location}</span>
            </div>
            <div className="flex items-center gap-4 mt-3 text-sm text-gray-600">
              {property.bedrooms && <span className="flex items-center gap-1"><BedDouble size={14} />{property.bedrooms} BHK</span>}
              {property.bathrooms && <span className="flex items-center gap-1"><Bath size={14} />{property.bathrooms} Bath</span>}
              <span className="flex items-center gap-1"><Square size={14} />{property.area} sqft</span>
              {property.floor && <span className="text-gray-400">Floor: {property.floor}</span>}
            </div>
            <div className="flex flex-wrap gap-1 mt-2">
              {property.amenities.slice(0, 4).map(a => (
                <span key={a} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{a}</span>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
            <div className="flex items-center gap-1 text-xs text-gray-500">
              {property.verified && <ShieldCheck size={13} className="text-green-500" />}
              <span>{property.postedBy} · {property.postedOn}</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setShowPhone(!showPhone)}
                className="flex items-center gap-1 px-3 py-1.5 text-xs rounded-full border font-semibold"
                style={{ borderColor: '#E84C1F', color: '#E84C1F' }}
              >
                <Phone size={12} /> {showPhone ? '98765 43210' : 'View No.'}
              </button>
              <Link href={`/property/${property.id}`} className="px-3 py-1.5 text-xs rounded-full text-white font-semibold" style={{ background: '#E84C1F' }}>
                View Details
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-sm card-hover overflow-hidden">
      <div className="relative">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-48 object-cover"
        />
        {property.badge && (
          <span className={`tag-chip absolute top-3 left-3 text-white text-xs ${property.badgeColor}`}>
            {property.badge}
          </span>
        )}
        <button
          onClick={() => setLiked(!liked)}
          className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md"
        >
          <Heart size={14} fill={liked ? '#E84C1F' : 'none'} color={liked ? '#E84C1F' : '#666'} />
        </button>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent px-3 py-2">
          <p className="text-white font-bold text-lg">{property.priceDisplay}</p>
          {property.emi && <p className="text-gray-300 text-xs">EMI: {property.emi}</p>}
        </div>
      </div>

      <div className="p-3">
        <div className="flex items-start justify-between mb-1">
          <span className="text-xs font-semibold uppercase tracking-wide" style={{ color: '#E84C1F' }}>{property.type}</span>
          {property.verified && (
            <span className="flex items-center gap-0.5 text-xs text-green-600">
              <ShieldCheck size={12} /> Verified
            </span>
          )}
        </div>
        <h3 className="font-semibold text-gray-800 text-sm leading-snug mb-1 line-clamp-2">{property.title}</h3>
        <div className="flex items-center gap-1 text-gray-500 text-xs mb-2">
          <MapPin size={11} />
          <span className="truncate">{property.location}</span>
        </div>

        <div className="flex items-center gap-3 text-xs text-gray-600 mb-3">
          {property.bedrooms && <span className="flex items-center gap-1"><BedDouble size={12} />{property.bedrooms} BHK</span>}
          {property.bathrooms && <span className="flex items-center gap-1"><Bath size={12} />{property.bathrooms}</span>}
          <span className="flex items-center gap-1"><Square size={12} />{property.area} sq.ft</span>
        </div>

        <div className="flex gap-2 pt-2 border-t border-gray-100">
          <button
            onClick={() => setShowPhone(!showPhone)}
            className="flex-1 flex items-center justify-center gap-1 py-1.5 text-xs rounded-lg border font-medium"
            style={{ borderColor: '#E84C1F', color: '#E84C1F' }}
          >
            <Phone size={12} /> {showPhone ? '98765 43210' : 'Contact'}
          </button>
          <Link
            href={`/property/${property.id}`}
            className="flex-1 flex items-center justify-center gap-1 py-1.5 text-xs rounded-lg text-white font-medium"
            style={{ background: '#E84C1F' }}
          >
            <Eye size={12} /> Details
          </Link>
        </div>
      </div>
      <div className="px-3 pb-2 flex items-center justify-between text-xs text-gray-400 border-t border-gray-50 pt-1.5">
        <span>{property.postedBy}</span>
        <span>{property.postedOn}</span>
      </div>
    </div>
  );
}
