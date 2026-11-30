import React, { useState, useCallback, useEffect } from 'react';
import { Loader2, Sparkles, Star, Building2, MapPin, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link, useSearchParams } from 'react-router-dom';
import { LiteApiSearchBar } from '../components/LiteApiSearchBar';
import { HotelCard } from '../components/HotelCard';
import { SkeletonCard } from '../components/SkeletonCard';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { HotelApiService } from '../services/api/hotel.service';
import { AiRoomSearch } from '../components/AiRoomSearch';
import { HotelSiloSchema } from '../components/seo/HotelSiloSchema';
import { HotelTrustStrip } from '../components/hotels/HotelTrustStrip';
import { HotelMobileStickyBar } from '../components/hotels/HotelMobileStickyBar';
import { PRIORITY_CITY_LIST, PRIORITY_STATE_LIST, HOTEL_NAP } from '../data/hotelSiloData';
import { CONTACT } from '@/config/contact';

const CURRENCY = 'INR';

// Detect user nationality from browser locale
function detectNationality(): string {
  try {
    const locale = navigator.language || navigator.languages?.[0] || 'en-IN';
    const parts = locale.split('-');
    if (parts.length >= 2) {
      const country = parts[parts.length - 1].toUpperCase();
      if (country.length === 2) return country;
    }
  } catch {}
  return 'IN';
}

// Get or create session ID for price consistency
function getSessionId(): string {
  const key = 'hotel_search_session_id';
  let id = sessionStorage.getItem(key);
  if (!id) {
    id = crypto.randomUUID();
    sessionStorage.setItem(key, id);
  }
  return id;
}

export const HotelsHub: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [hotels, setHotels] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [ratesLoading, setRatesLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [searchMode, setSearchMode] = useState<'standard' | 'ai'>('standard');

  const [lastSearchParams, setLastSearchParams] = useState<Record<string, any>>({});
  
  // Track rates by hotel ID as they stream in
  const [ratesMap, setRatesMap] = useState<Map<string, any>>(new Map());

  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(false);

  // Filtering and Sorting State
  const [sortOrder, setSortOrder] = useState<'recommended' | 'price_asc' | 'price_desc'>('recommended');
  const [minPrice, setMinPrice] = useState<number | ''>('');
  const [maxPrice, setMaxPrice] = useState<number | ''>('');
  const [minStars, setMinStars] = useState<number>(0);
  const [minScore, setMinScore] = useState<number>(0);
  const [boardFilter, setBoardFilter] = useState<string>('ALL');

  const handleSearch = useCallback(async (params: Record<string, any>, isLoadMore = false, currentOffset = 0) => {
    setIsLoading(true);
    setRatesLoading(true);
    setError(null);
    setHasSearched(true);
    
    if (!isLoadMore) {
      setHotels([]);
      setRatesMap(new Map());
      setLastSearchParams(params);
      setOffset(0);
      setHasMore(false);
      
      // Reset filters on new search
      setSortOrder('recommended');
      setMinPrice('');
      setMaxPrice('');
      setMinStars(0);
      setMinScore(0);
      setBoardFilter('ALL');
    }
    
    try {
      const searchParamsPayload: Record<string, any> = {
        ...params,
        currency: CURRENCY,
        guestInfo: params.guestInfo || String(params.adults || 2),
        guestNationality: params.guestNationality || detectNationality(),
        sessionId: params.sessionId || getSessionId(),
        offset: currentOffset,
      };

      // Pass occupancies (multi-room + children) if provided
      if (params.occupancies) {
        searchParamsPayload.occupancies = typeof params.occupancies === 'string'
          ? params.occupancies
          : JSON.stringify(params.occupancies);
      }
      if (params.childrenAges?.length) {
        searchParamsPayload.childrenAges = JSON.stringify(params.childrenAges);
      }
      if (params.rooms) {
        searchParamsPayload.rooms = String(params.rooms);
      }

      const searchParams = searchParamsPayload;
      
      await HotelApiService.searchStream(searchParams, (chunk) => {
        if (chunk.done) {
          setIsLoading(false);
          setRatesLoading(false);
          return;
        }

        if (chunk.meta) {
          setHasMore(Boolean(chunk.meta.hasMore));
        }

        if (chunk.rates) {
          setRatesMap(prev => {
            const next = new Map(prev);
            chunk.rates.forEach((rate: any) => next.set(rate.hotelId, rate));
            return next;
          });
          setRatesLoading(false);
        }

        if (chunk.hotels) {
          const newHotels = chunk.hotels.map((h: any) => ({
            ...h,
            image: h.main_photo || h.thumbnail || null
          }));
          setHotels(prev => {
            // Deduplicate by ID
            const existingIds = new Set(prev.map(p => p.id || p.hotelId));
            const uniqueNew = newHotels.filter(h => !existingIds.has(h.id || h.hotelId));
            return [...prev, ...uniqueNew];
          });
        }
      });
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to fetch hotels. Please try again.');
      setIsLoading(false);
      setRatesLoading(false);
    }
  }, []);

  // Auto-trigger search if URL has ?city= or ?placeId= (from SearchExperience navigation)
  useEffect(() => {
    const cityFromUrl = searchParams.get('city');
    const placeIdFromUrl = searchParams.get('placeId');
    const hotelIdFromUrl = searchParams.get('hotelId');
    const countryFromUrl = searchParams.get('country');

    if (cityFromUrl || placeIdFromUrl || hotelIdFromUrl) {
      const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
      const dayAfter = new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0];
      handleSearch({
        cityName: cityFromUrl || '',
        placeId: placeIdFromUrl || undefined,
        hotelId: hotelIdFromUrl || undefined,
        countryCode: countryFromUrl || undefined,
        chkIn: tomorrow,
        chkOut: dayAfter,
        checkin: tomorrow,
        checkout: dayAfter,
        guestInfo: '2',
        adults: 2,
        guestNationality: detectNationality(),
        sessionId: getSessionId(),
      });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLoadMore = () => {
    if (!lastSearchParams) return;
    const newOffset = offset + 200;
    setOffset(newOffset);
    handleSearch(lastSearchParams, true, newOffset);
  };


  const FAMOUS_HOTEL_BRANDS = [
    { name: 'Mayfair Hotels', category: 'Heritage & Spa Resorts' },
    { name: 'Lemon Tree Hotels', category: 'Midscale & Business Stay' },
    { name: 'Hyatt Regency', category: 'Global Luxury & Resorts' },
    { name: 'Taj Hotels & Palaces', category: 'Ultra Luxury & Heritage' },
    { name: 'The Oberoi Group', category: 'Luxury Palaces & Villas' },
    { name: 'Marriott Bonvoy', category: 'Premium International' },
    { name: 'ITC Hotels', category: 'Responsible Luxury' },
    { name: 'Radisson Blu', category: 'Upper Upscale Stay' },
    { name: 'The Leela Palaces', category: 'Royal Palaces & Spas' },
    { name: 'Ginger Hotels', category: 'Smart Economy Stay' },
    { name: 'Hilton Hotels', category: 'Global Hospitality' },
    { name: 'Novotel & Accor', category: 'Contemporary Modern' },
  ];

  // Apply filtering and sorting
  const processedHotels = React.useMemo(() => {
    // 1. Filter by rates presence
    let result = hotels.filter(hotel => ratesMap.has(hotel.id || hotel.hotelId));

    // 2. Filter by stars
    if (minStars > 0) {
      result = result.filter(hotel => (hotel.stars || 0) >= minStars);
    }

    // 2b. Filter by guest score
    if (minScore > 0) {
      result = result.filter(hotel => (hotel.reviewScore ?? hotel.rating ?? 0) >= minScore);
    }

    // 2c. Filter by board basis (RO, BB, HB, FB, AI)
    if (boardFilter !== 'ALL') {
      result = result.filter(hotel => {
        const rate = ratesMap.get(hotel.id || hotel.hotelId);
        // v3 shape: roomTypes[n].boardType (top-level on each roomType)
        // also check nested rates[n].boardType for older shape
        const allBoardTypes: string[] = (rate?.roomTypes || []).flatMap((rt: any) => {
          const types: string[] = [];
          if (rt.boardType) types.push(rt.boardType);
          if (rt.boardName) types.push(rt.boardName);
          (rt.rates || []).forEach((r: any) => {
            if (r.boardType) types.push(r.boardType);
            if (r.boardName) types.push(r.boardName);
          });
          return types;
        });
        return allBoardTypes.some(bt => bt === boardFilter);
      });
    }

    // 3. Filter by price range
    if (minPrice !== '' || maxPrice !== '') {
      result = result.filter(hotel => {
        const rate = ratesMap.get(hotel.id || hotel.hotelId);
        const price = rate?.finalRate ?? rate?.initialRate ?? 999999;
        if (minPrice !== '' && price < Number(minPrice)) return false;
        if (maxPrice !== '' && price > Number(maxPrice)) return false;
        return true;
      });
    }

    // 4. Sort
    if (sortOrder === 'price_asc' || sortOrder === 'price_desc') {
      result.sort((a, b) => {
        const rateA = ratesMap.get(a.id || a.hotelId);
        const priceA = rateA?.finalRate ?? rateA?.initialRate ?? 999999;
        const rateB = ratesMap.get(b.id || b.hotelId);
        const priceB = rateB?.finalRate ?? rateB?.initialRate ?? 999999;
        
        return sortOrder === 'price_asc' ? priceA - priceB : priceB - priceA;
      });
    }

    return result;
  }, [hotels, ratesMap, sortOrder, minPrice, maxPrice, minStars, minScore, boardFilter]);

  const HUB_FAQS = [
    {
      question: 'Why book hotels through Rudraksh Safar instead of big OTAs?',
      answer:
        `You get the same live hotel inventory with Indian-traveller advantages OTAs do not offer: direct WhatsApp support on ${CONTACT.phoneDisplay}, GST-compliant corporate invoices, UPI/EMI payment in INR, and seamless hotel + cab + sightseeing bundles.`,
    },
    {
      question: 'Can I get a GST invoice for my hotel booking?',
      answer:
        `Yes. ${HOTEL_NAP.legalName} (GSTIN ${HOTEL_NAP.gstin}) provides valid GST invoices for corporate and business stays across India. Share your company GSTIN during booking or on WhatsApp.`,
    },
    {
      question: 'Which cities have dedicated local support from Rudraksh Safar?',
      answer:
        'We operate our head office in Bhilai-3 (Durg, Chhattisgarh) serving Bhilai, Raipur, Durg, and Bilaspur, plus dedicated support offices in Haridwar (Uttarakhand), Kashmir, and Pattaya (Thailand).',
    },
    {
      question: 'Are couple-friendly and pure-vegetarian stays available?',
      answer:
        'Yes. You can filter by meal plan (Breakfast Included, Half Board, All Inclusive) and reach our team on WhatsApp before booking to verify local ID rules, pure-veg kitchens, or early check-in.',
    },
  ];

  const hasFilterOrSearchQuery = searchParams.toString().length > 0;

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-16 md:pb-0">
      <HotelSiloSchema
        title="Hotel Booking Online: Compare Live INR Prices & Book | Rudraksh Safar"
        description="Search and book verified hotels across India & worldwide with live INR rates, UPI/EMI payment, GST invoices, and 24/7 WhatsApp support from Rudraksh Safar."
        canonicalPath="/hotels"
        noindex={hasFilterOrSearchQuery}
        includeTravelAgency={true}
        breadcrumbs={[
          { name: 'Home', url: '/' },
          { name: 'Hotels', url: '/hotels' },
        ]}
        faqs={HUB_FAQS}
        itemList={{
          name: 'Priority Hotel Booking Cities',
          items: PRIORITY_CITY_LIST.map((c) => ({
            name: `Hotels in ${c.cityName}`,
            url: `/hotels/${c.slug}`,
          })),
        }}
      />
      <Navbar />
      <section className="relative z-30 min-h-[460px] flex flex-col items-center justify-center pt-20 pb-12">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=2000&q=80" 
            alt="Luxury Hotel" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 flex flex-col items-center">

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center mb-10"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-md tracking-tight">
              Find Your Perfect Stay
            </h1>
            <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto font-medium drop-shadow-sm">
              Search through millions of premium hotels worldwide with real-time pricing and verified reviews.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="w-full max-w-5xl"
          >
            <div className="flex justify-center mb-6 gap-3">
              <button 
                onClick={() => setSearchMode('standard')}
                className={`px-6 py-2 rounded-full font-bold text-sm transition-all ${searchMode === 'standard' ? 'bg-white text-blue-600 shadow-md' : 'bg-black/20 text-white hover:bg-black/40 border border-white/20'}`}
              >
                Standard Search
              </button>
              <button 
                onClick={() => setSearchMode('ai')}
                className={`flex items-center gap-2 px-6 py-2 rounded-full font-bold text-sm transition-all ${searchMode === 'ai' ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/30' : 'bg-black/20 text-white hover:bg-black/40 border border-white/20'}`}
              >
                <Sparkles className="w-4 h-4" /> AI Magic Search
              </button>
            </div>

            {searchMode === 'standard' ? (
              <div className="w-full shadow-2xl rounded-2xl">
                <LiteApiSearchBar 
                  onSearch={(searchData) => {
                  const formatDate = (d: Date) => d.toISOString().split('T')[0];
                  let chkIn = searchData.checkin || searchData.checkIn || searchData.chkIn;
                  let chkOut = searchData.checkout || searchData.checkOut || searchData.chkOut;
                  
                  if (!chkIn) chkIn = formatDate(new Date(Date.now() + 86400000));
                  if (!chkOut) chkOut = formatDate(new Date(Date.now() + 86400000 * 2));

                  // Pass ALL searchData fields through — the new bar includes
                  // sessionId, guestNationality, occupancies, childrenAges, rooms
                  handleSearch({
                    ...searchData,
                    chkIn,
                    chkOut,
                    checkin: chkIn,
                    checkout: chkOut,
                  });
                }} 
              />
              </div>
            ) : (
              <div className="w-full">
                <AiRoomSearch />
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Famous Hotel Brands Light Theme Auto-Moving Carousel */}
      <section className="bg-white py-4 border-y border-gray-200/90 shadow-sm relative overflow-hidden">
        <style>{`
          @keyframes brandScroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-brand-scroll {
            display: flex;
            width: max-content;
            animation: brandScroll 32s linear infinite;
          }
          .animate-brand-scroll:hover {
            animation-play-state: paused;
          }
        `}</style>

        <div className="max-w-7xl mx-auto px-4 mb-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2 text-gray-800">
            <Building2 className="w-4 h-4 text-blue-600" />
            <h2 className="text-xs font-extrabold uppercase tracking-widest text-gray-800">Top Hotel Brands Across Categories</h2>
          </div>
        </div>

        <div className="overflow-hidden w-full relative">
          <div className="animate-brand-scroll flex items-center gap-3.5 px-4">
            {[...FAMOUS_HOTEL_BRANDS, ...FAMOUS_HOTEL_BRANDS].map((brand, idx) => (
              <div
                key={idx}
                onClick={() => {
                  handleSearch({
                    cityName: brand.name,
                    countryCode: 'IN',
                    chkIn: new Date(Date.now() + 86400000 * 7).toISOString().split('T')[0],
                    chkOut: new Date(Date.now() + 86400000 * 10).toISOString().split('T')[0],
                    guestInfo: '2'
                  });
                }}
                className="group flex flex-col justify-center bg-gray-50 hover:bg-white border border-gray-200 hover:border-blue-500/50 rounded-xl px-5 py-2.5 shrink-0 transition-all duration-300 cursor-pointer shadow-xs hover:shadow-md hover:-translate-y-0.5"
              >
                <span className="font-extrabold text-gray-900 text-sm group-hover:text-blue-600 transition-colors whitespace-nowrap">
                  {brand.name}
                </span>
                <span className="text-[10.5px] text-gray-500 font-medium whitespace-nowrap mt-0.5">
                  {brand.category}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Results Rendering - Only show for standard search */}
      {searchMode === 'standard' && (
        <section className="max-w-7xl mx-auto px-4 py-10">
          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8">
              <p className="text-red-700 font-medium">{error}</p>
            </div>
          )}

        {/* "No results" — only show after both hotels AND rates have finished loading */}
        {hasSearched && !isLoading && !ratesLoading && ratesMap.size === 0 && !error && (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-50 rounded-full mb-5">
              <Building2 className="w-10 h-10 text-blue-400" />
            </div>
            <h3 className="text-2xl font-bold text-gray-700 mb-2">No Available Hotels Found</h3>
            <p className="text-gray-500 mt-2 max-w-md mx-auto">
              No hotels with room availability were found for your selected dates. Try different dates or a nearby destination.
            </p>
          </div>
        )}

        {hasSearched && (isLoading || ratesLoading || ratesMap.size > 0) && (
          <>
            <div className="mb-6 flex flex-col xl:flex-row xl:items-end justify-between gap-4">
              <div>
                <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-1">
                  Available Hotels
                </h2>
                <p className="text-gray-500 text-base">
                  {isLoading || ratesLoading
                    ? `Searching for available rooms…`
                    : `${processedHotels.length} hotels with confirmed availability`}
                </p>
              </div>
              
              {/* Filter & Sort Controls */}
              {ratesMap.size > 0 && (
                <div className="flex flex-wrap items-center gap-3 bg-white p-3 rounded-xl border border-gray-200 shadow-sm">
                  {/* Sort */}
                  <div className="flex flex-col">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Sort By</label>
                    <select 
                      value={sortOrder}
                      onChange={(e) => setSortOrder(e.target.value as any)}
                      className="bg-gray-50 border border-gray-200 text-gray-800 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2 outline-none font-medium cursor-pointer"
                    >
                      <option value="recommended">Recommended</option>
                      <option value="price_asc">Price: Low to High</option>
                      <option value="price_desc">Price: High to Low</option>
                    </select>
                  </div>
                  
                  <div className="w-px h-10 bg-gray-200 mx-1 hidden sm:block"></div>
                  
                  {/* Price Range */}
                  <div className="flex items-center gap-2">
                    <div className="flex flex-col">
                      <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Min Price</label>
                      <input 
                        type="number" 
                        placeholder="₹ Min" 
                        value={minPrice}
                        onChange={(e) => setMinPrice(e.target.value ? Number(e.target.value) : '')}
                        className="w-20 bg-gray-50 border border-gray-200 text-gray-800 text-sm rounded-lg p-2 outline-none font-medium"
                      />
                    </div>
                    <span className="text-gray-400 mt-4">-</span>
                    <div className="flex flex-col">
                      <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Max Price</label>
                      <input 
                        type="number" 
                        placeholder="₹ Max" 
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(e.target.value ? Number(e.target.value) : '')}
                        className="w-20 bg-gray-50 border border-gray-200 text-gray-800 text-sm rounded-lg p-2 outline-none font-medium"
                      />
                    </div>
                  </div>

                  <div className="w-px h-10 bg-gray-200 mx-1 hidden md:block"></div>
                  
                  {/* Star Rating */}
                  <div className="flex flex-col hidden md:flex">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Stars</label>
                    <div className="flex bg-gray-50 rounded-lg p-1 border border-gray-200 gap-1">
                      {[0, 3, 4, 5].map(star => (
                        <button
                          key={star}
                          onClick={() => setMinStars(star)}
                          className={`px-3 py-1 text-xs font-bold rounded-md transition-colors ${minStars === star ? 'bg-blue-100 text-blue-700' : 'text-gray-500 hover:bg-gray-100'}`}
                        >
                          {star === 0 ? 'Any' : `${star}+`}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Meal Plan / Board Basis */}
                  <div className="flex flex-col">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Meal Plan</label>
                    <select
                      value={boardFilter}
                      onChange={(e) => setBoardFilter(e.target.value)}
                      className="bg-gray-50 border border-gray-200 text-gray-800 text-sm rounded-lg p-2 outline-none font-medium cursor-pointer"
                    >
                      <option value="ALL">All Plans</option>
                      <option value="BB">Breakfast Included</option>
                      <option value="HB">Half Board</option>
                      <option value="AI">All Inclusive</option>
                      <option value="RO">Room Only</option>
                    </select>
                  </div>

                  {/* Guest Score */}
                  <div className="flex flex-col hidden lg:flex">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Guest Score</label>
                    <div className="flex bg-gray-50 rounded-lg p-1 border border-gray-200 gap-1">
                      {[0, 7, 8, 9].map(score => (
                        <button
                          key={score}
                          onClick={() => setMinScore(score)}
                          className={`px-2.5 py-1 text-xs font-bold rounded-md transition-colors ${minScore === score ? 'bg-blue-100 text-blue-700' : 'text-gray-500 hover:bg-gray-100'}`}
                        >
                          {score === 0 ? 'Any' : `${score}+`}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  {/* Clear Filters */}
                  {(sortOrder !== 'recommended' || minPrice !== '' || maxPrice !== '' || minStars > 0 || minScore > 0 || boardFilter !== 'ALL') && (
                    <button 
                      onClick={() => { setSortOrder('recommended'); setMinPrice(''); setMaxPrice(''); setMinStars(0); setMinScore(0); setBoardFilter('ALL'); }}
                      className="ml-auto sm:ml-2 text-xs font-bold text-red-500 hover:text-red-700 px-3 py-2 rounded-lg hover:bg-red-50 transition-colors"
                    >
                      Clear All
                    </button>
                  )}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {/* Only render processed (filtered & sorted) hotels */}
              {processedHotels.map((hotel) => {
                  const rate = ratesMap.get(hotel.id || hotel.hotelId);

                  let price: number | null = null;
                  let currency = 'INR';
                  let initialPrice: number | null = null;

                  if (rate) {
                    if (rate.finalRate != null) {
                      price = rate.finalRate;
                      currency = rate.currency || 'INR';
                      initialPrice = rate.initialRate ?? null;
                    } else if (rate.roomTypes?.length > 0) {
                      // v3: roomTypes[n].offerRetailRate.amount is the cheapest per-room price
                      const cheapest = [...rate.roomTypes].sort((a: any, b: any) => {
                        const pa = a.offerRetailRate?.amount ?? a.rates?.[0]?.retailRate?.total?.[0]?.amount ?? 999999;
                        const pb = b.offerRetailRate?.amount ?? b.rates?.[0]?.retailRate?.total?.[0]?.amount ?? 999999;
                        return pa - pb;
                      })[0];
                      price = cheapest?.offerRetailRate?.amount ??
                              cheapest?.rates?.[0]?.retailRate?.total?.[0]?.amount ??
                              null;
                      currency = cheapest?.offerRetailRate?.currency ??
                                 cheapest?.rates?.[0]?.retailRate?.total?.[0]?.currency ??
                                 'INR';
                      initialPrice = cheapest?.offerInitialPrice?.amount ??
                                     cheapest?.rates?.[0]?.retailRate?.initialPrice ??
                                     null;
                    }
                  }

                  return (
                    <HotelCard
                      key={hotel.id || hotel.hotelId}
                      id={hotel.id || hotel.hotelId}
                      name={hotel.name || ''}
                      address={hotel.address || ''}
                      stars={hotel.stars ?? null}
                      rating={hotel.reviewScore ?? hotel.rating ?? undefined}
                      image={hotel.main_photo || hotel.thumbnail || hotel.image || ''}
                      city={hotel.city || ''}
                      country={hotel.country || ''}
                      price={price}
                      currency={currency}
                      initialPrice={initialPrice}
                      roomName={rate?.roomName || ''}
                      promotions={rate?.promotions || []}
                      perks={rate?.perks || []}
                      checkin={lastSearchParams.chkIn || lastSearchParams.checkin}
                      checkout={lastSearchParams.chkOut || lastSearchParams.checkout}
                      adults={lastSearchParams.adults || lastSearchParams.guestInfo || 2}
                    />
                  );
                })}

              {/* Skeleton cards while loading */}
              {(isLoading || ratesLoading) && (
                [...Array(8)].map((_, i) => <SkeletonCard key={`skeleton-${i}`} />)
              )}
            </div>

            {/* Load More Button */}
            {hasSearched && !isLoading && !ratesLoading && hasMore && (
              <div className="mt-12 flex justify-center">
                <button
                  onClick={handleLoadMore}
                  className="px-8 py-3 bg-white border-2 border-blue-600 text-blue-600 font-bold rounded-xl shadow-sm hover:bg-blue-50 transition-all active:scale-95 flex items-center gap-2"
                >
                  Load More Available Hotels
                </button>
              </div>
            )}
          </>
        )}

        </section>
      )}

      {/* Trust Strip */}
      <HotelTrustStrip />

      {/* Browse by State & Priority City Silo (Internal Linking & Prerendered SEO Content) */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-2">
            Browse Hotels by State &amp; Priority City
          </h2>
          <p className="text-sm md:text-base text-gray-600 max-w-3xl">
            Explore our curated city hotel guides with neighbourhood breakdowns, indicative INR tariffs, GST billing, and optional transfer &amp; sightseeing bundles.
          </p>
        </div>

        {/* State Pills */}
        <div className="flex flex-wrap gap-3 mb-8">
          {PRIORITY_STATE_LIST.map((state) => (
            <Link
              key={state.slug}
              to={`/hotels/${state.slug}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-bold text-gray-800 hover:border-blue-500 hover:text-blue-600 shadow-xs transition-colors"
            >
              <MapPin className="w-4 h-4 text-blue-600" />
              <span>Hotels in {state.stateName}</span>
            </Link>
          ))}
        </div>

        {/* City Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {PRIORITY_CITY_LIST.map((city) => (
            <Link
              key={city.slug}
              to={`/hotels/${city.slug}`}
              className="group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                <div className="h-36 overflow-hidden bg-gray-100">
                  <img
                    src={city.heroImage}
                    alt={`Hotels in ${city.cityName}`}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
                    {city.stateName}
                  </span>
                  <h3 className="text-lg font-extrabold text-gray-900 group-hover:text-blue-600 transition-colors mt-0.5">
                    Hotels in {city.cityName}
                  </h3>
                  <p className="text-xs font-semibold text-emerald-700 mt-1">
                    {city.typicalPriceRange}
                  </p>
                  <p className="text-xs text-gray-600 line-clamp-2 mt-2">
                    {city.oneSentenceAnswer}
                  </p>
                </div>
              </div>
              <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between text-xs font-bold text-blue-600">
                <span>View Rates &amp; Guide</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Hub FAQs */}
      <section className="max-w-7xl mx-auto px-4 pb-14">
        <h2 className="text-2xl font-bold text-gray-900 mb-5">
          Hotel Booking FAQs — {HOTEL_NAP.brandName}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {HUB_FAQS.map((faq, idx) => (
            <div key={idx} className="bg-white rounded-xl border border-gray-200 p-5">
              <h3 className="text-base font-bold text-gray-900 mb-2">{faq.question}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
      <HotelMobileStickyBar />
    </div>
  );
};
