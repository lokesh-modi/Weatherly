import { useState, useEffect, useRef } from 'react';
import { Search } from 'lucide-react';

interface SearchBarProps {
  onSearch: (city: string) => void;
  recentSearches: Array<{ city: string; country: string }>;
}

const popularCities = [
  // Andaman and Nicobar Islands
  'Port Blair', 'Garacharma', 'Bombooflat', 'Rangat',

  // Andhra Pradesh
  'Visakhapatnam', 'Vijayawada', 'Tirupati', 'Guntur', 'Delhi',

  // Arunachal Pradesh
  'Itanagar', 'Tawang', 'Ziro', 'Pasighat',

  // Assam
  'Guwahati', 'Silchar', 'Dibrugarh', 'Jorhat',

  // Bihar
  'Patna', 'Gaya', 'Bhagalpur', 'Muzaffarpur',

  // Chhattisgarh
  'Raipur', 'Bilaspur', 'Durg', 'Korba',

  // Goa
  'Panaji', 'Margao', 'Mapusa', 'Ponda',

  // Gujarat
  'Ahmedabad', 'Surat', 'Vadodara', 'Rajkot',

  // Haryana
  'Gurugram', 'Faridabad', 'Panipat', 'Hisar',

  // Himachal Pradesh
  'Shimla', 'Manali', 'Dharamshala', 'Solan',

  // Jharkhand
  'Ranchi', 'Jamshedpur', 'Dhanbad', 'Hazaribagh',

  // Karnataka
  'Bengaluru', 'Mysuru', 'Mangaluru', 'Hubballi',

  // Kerala
  'Thiruvananthapuram', 'Kochi', 'Kozhikode', 'Thrissur',

  // Madhya Pradesh
  'Bhopal', 'Indore', 'Gwalior', 'Jabalpur',

  // Maharashtra
  'Mumbai', 'Pune', 'Nagpur', 'Nashik',

  // Manipur
  'Imphal', 'Churachandpur', 'Thoubal', 'Kakching',

  // Meghalaya
  'Shillong', 'Tura', 'Jowai', 'Nongpoh',

  // Mizoram
  'Aizawl', 'Lunglei', 'Champhai', 'Serchhip',

  // Nagaland
  'Kohima', 'Dimapur', 'Mokokchung', 'Wokha',

  // Odisha
  'Bhubaneswar', 'Cuttack', 'Rourkela', 'Puri',

  // Punjab
  'Amritsar', 'Ludhiana', 'Jalandhar', 'Patiala',

  // Rajasthan
  'Jaipur', 'Udaipur', 'Jodhpur', 'Kota',

  // Sikkim
  'Gangtok', 'Namchi', 'Geyzing', 'Mangan',

  // Tamil Nadu
  'Chennai', 'Coimbatore', 'Madurai', 'Tiruchirappalli',

  // Telangana
  'Hyderabad', 'Warangal', 'Nizamabad', 'Karimnagar',

  // Tripura
  'Agartala', 'Udaipur', 'Kailashahar', 'Belonia',

  // Uttar Pradesh
  'Lucknow', 'Varanasi', 'Agra', 'Noida',

  // Uttarakhand
  'Dehradun', 'Haridwar', 'Rishikesh', 'Haldwani',

  // West Bengal
  'Kolkata', 'Siliguri', 'Durgapur', 'Asansol'
];


export function SearchBar({ onSearch, recentSearches }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const suggestions = query.length > 0
    ? popularCities.filter(city =>
        city.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
      setQuery('');
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (city: string) => {
    onSearch(city);
    setQuery('');
    setShowSuggestions(false);
  };

  return (
    <div ref={wrapperRef} className="relative w-full max-w-2xl mx-auto">
      <form onSubmit={handleSubmit} className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShowSuggestions(true);
          }}
          onFocus={() => setShowSuggestions(true)}
          placeholder="Search for a city..."
          className="w-full px-6 py-4 pl-14 text-lg rounded-2xl bg-white/90 dark:bg-gray-800/90 dark:text-gray-100 backdrop-blur-sm border border-gray-200 dark:border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:focus:ring-blue-400 shadow-lg transition-all"
        />
        <button
          type="submit"
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-500 transition-colors"
        >
          <Search size={24} />
        </button>
      </form>

      {showSuggestions && (suggestions.length > 0 || recentSearches.length > 0) && (
        <div className="absolute top-full mt-2 w-full bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 overflow-hidden z-50">
          {recentSearches.length > 0 && query.length === 0 && (
            <div className="border-b border-gray-200 dark:border-gray-700">
              <div className="px-4 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                Recent Searches
              </div>
              {recentSearches.map((search, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestionClick(search.city)}
                  className="w-full px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="font-medium text-gray-900 dark:text-white">
                    {search.city}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {search.country}
                  </div>
                </button>
              ))}
            </div>
          )}

          {suggestions.length > 0 && (
            <div>
              <div className="px-4 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                Suggestions
              </div>
              {suggestions.map((city, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestionClick(city)}
                  className="w-full px-4 py-3 text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-gray-900 dark:text-white"
                >
                  {city}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
