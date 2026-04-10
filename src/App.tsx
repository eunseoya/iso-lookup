import React, { useState, useMemo } from 'react';
import iso6391 from 'iso-639-1';
import { getData as getCountries } from 'country-list';
import { Search, Globe, MessageSquare, Copy, Check } from 'lucide-react';

type FilterType = 'all' | 'country' | 'language';

interface CodeEntry {
  type: 'country' | 'language';
  code: string;
  name: string;
  nativeName?: string;
}

export default function App() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(code);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  // Memoize the full list of codes
  const allCodes = useMemo<CodeEntry[]>(() => {
    const countries: CodeEntry[] = getCountries().map(c => ({
      type: 'country',
      code: c.code,
      name: c.name,
    }));

    const languages: CodeEntry[] = iso6391.getAllCodes().map(code => ({
      type: 'language',
      code: code.toUpperCase(),
      name: iso6391.getName(code),
      nativeName: iso6391.getNativeName(code),
    }));

    return [...countries, ...languages];
  }, []);

  // Filter and sort results
  const results = useMemo(() => {
    const trimmedQuery = query.trim().toLowerCase();
    
    if (!trimmedQuery) return [];

    let filtered = allCodes;

    if (filter === 'country') {
      filtered = filtered.filter(item => item.type === 'country');
    } else if (filter === 'language') {
      filtered = filtered.filter(item => item.type === 'language');
    }

    return filtered
      .filter(item => 
        item.code.toLowerCase().includes(trimmedQuery) || 
        item.name.toLowerCase().includes(trimmedQuery) ||
        (item.nativeName && item.nativeName.toLowerCase().includes(trimmedQuery))
      )
      .sort((a, b) => {
        // Exact code match gets highest priority
        const aCodeExact = a.code.toLowerCase() === trimmedQuery;
        const bCodeExact = b.code.toLowerCase() === trimmedQuery;
        if (aCodeExact && !bCodeExact) return -1;
        if (!aCodeExact && bCodeExact) return 1;

        // Code starts with query gets next priority
        const aCodeStarts = a.code.toLowerCase().startsWith(trimmedQuery);
        const bCodeStarts = b.code.toLowerCase().startsWith(trimmedQuery);
        if (aCodeStarts && !bCodeStarts) return -1;
        if (!aCodeStarts && bCodeStarts) return 1;

        // Exact name match gets next priority
        const aNameExact = a.name.toLowerCase() === trimmedQuery;
        const bNameExact = b.name.toLowerCase() === trimmedQuery;
        if (aNameExact && !bNameExact) return -1;
        if (!aNameExact && bNameExact) return 1;

        // Name starts with query gets next priority
        const aNameStarts = a.name.toLowerCase().startsWith(trimmedQuery);
        const bNameStarts = b.name.toLowerCase().startsWith(trimmedQuery);
        if (aNameStarts && !bNameStarts) return -1;
        if (!aNameStarts && bNameStarts) return 1;

        // Otherwise sort alphabetically by name
        return a.name.localeCompare(b.name);
      })
      .slice(0, 50); // Limit to 50 results for performance
  }, [query, filter, allCodes]);

  return (
    <div className="min-h-screen bg-[#f5f5f5] text-gray-900 font-sans selection:bg-blue-200">
      <div className="max-w-2xl mx-auto px-4 py-16 sm:py-24">
        
        {/* Header */}
        <div className="text-center mb-10">
           <span className="text-transparent text-xs">
            ISO language codes | ISO country codes | lanuage code | country code | ISO 3166 | ISO 639
          </span>
          <h1 className="text-3xl sm:text-4xl font-light tracking-tight mb-3">
            ISO Locale Code Search
          </h1>
          <p className="text-gray-500 text-sm sm:text-base">
            Find <a href="https://www.iso.org/obp/ui/#search" className="text-blue-500 hover:underline">ISO 3166</a> country codes  and <a href="https://www.loc.gov/standards/iso639-2/php/code_list.php" className="text-blue-500 hover:underline">ISO 639</a> language codes.
          </p>
         
        </div>

        {/* Search Box */}
        <div className="relative mb-6">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-11 pr-4 py-4 bg-white border-0 rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] focus:ring-2 focus:ring-blue-500 focus:outline-none text-lg transition-shadow placeholder:text-gray-400"
            placeholder="Search by code (kr) or name (Korea)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoFocus
          />
        </div>

        {/* Filters */}
        <div className="flex justify-center gap-2 mb-8">
          {(['all', 'country', 'language'] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filter === f
                  ? 'bg-gray-900 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100 shadow-[0_1px_3px_rgba(0,0,0,0.02)]'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {/* Results */}
        {query.trim() && (
          <div className="space-y-3">
            {results.length > 0 ? (
              results.map((item, index) => {
                const uniqueKey = `${item.type}-${item.code}-${index}`;
                return (
                  <div 
                    key={uniqueKey}
                    className="bg-white p-4 sm:p-5 rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] flex items-center justify-between group hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)] transition-shadow"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-full flex  items-center justify-center shrink-0 bg-gray-50 ${
                        item.type === 'country' ? ' text-blue-500' : 'text-emerald-600'
                      }`}>
                        {item.type === 'country' ? <Globe className="w-5 h-5" /> : <MessageSquare className="w-5 h-5" />}
                      </div>
                      <div>
                        <div className="flex items-baseline gap-2">
                          <h3 className="text-lg font-light">{item.name}</h3>
                          {item.nativeName && item.nativeName !== item.name && (
                            <span className="text-sm text-gray-500 hidden sm:inline-block">
                              ({item.nativeName})
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-500 capitalize">
                          {item.type} Code
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 pl-4">
                      <span className="inline-block px-3 py-1 bg-gray-100 rounded-lg font-mono text-lg font-medium tracking-wider text-gray-900">
                        {item.code}
                      </span>
                      <button
                        onClick={() => handleCopy(item.code)}
                        className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
                        title="Copy code"
                        aria-label="Copy code"
                      >
                        {copiedCode === item.code ? (
                          <Check className="w-5 h-5 text-green-500" />
                        ) : (
                          <Copy className="w-5 h-5" />
                        )}
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-12 text-gray-500">
                No codes found matching "{query}"
              </div>
            )}
          </div>
        )}
      </div>
      <footer className="text-center py-6">
        <p className="text-sm text-gray-500">
          Made by <a href="https://eunseoya.com" className="text-blue-500 hover:underline"> @eunseoya.</a>
        </p>
      </footer>
    </div>
  );
}
