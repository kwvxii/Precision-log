'use client';

import React, { useState, useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';

interface SearchSuggestion {
  id: string;
  title: string;
  category: string;
  type: 'service' | 'resource';
}

interface SearchBarProps {
  suggestions: SearchSuggestion[];
  onSearch: (query: string) => void;
}

const SearchBar = ({ suggestions, onSearch }: SearchBarProps) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [filteredSuggestions, setFilteredSuggestions] = useState<SearchSuggestion[]>([]);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (query.length > 0) {
      const filtered = suggestions.filter(
        (suggestion) =>
          suggestion.title.toLowerCase().includes(query.toLowerCase()) ||
          suggestion.category.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredSuggestions(filtered);
      setIsOpen(true);
    } else {
      setFilteredSuggestions([]);
      setIsOpen(false);
    }
  }, [query, suggestions]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearch = (searchQuery: string) => {
    onSearch(searchQuery);
    setQuery('');
    setIsOpen(false);
  };

  const handleSuggestionClick = (suggestion: SearchSuggestion) => {
    setQuery(suggestion.title);
    handleSearch(suggestion.title);
  };

  return (
    <div ref={searchRef} className="relative w-full max-w-2xl">
      <div className="relative">
        <Icon
          name="MagnifyingGlassIcon"
          size={20}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
        />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              handleSearch(query);
            }
          }}
          placeholder="Search services, resources, or capabilities..."
          className="w-full pl-12 pr-4 py-3 bg-card border border-input rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-all duration-200"
        />
      </div>

      {isOpen && filteredSuggestions.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-lg shadow-elevated max-h-80 overflow-y-auto z-50 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="p-2">
            {filteredSuggestions.map((suggestion) => (
              <button
                key={suggestion.id}
                onClick={() => handleSuggestionClick(suggestion)}
                className="w-full flex items-center justify-between px-4 py-3 rounded-md hover:bg-muted transition-colors duration-200 text-left group"
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    suggestion.type === 'service' ? 'bg-secondary/10' : 'bg-accent/10'
                  }`}>
                    <Icon
                      name={suggestion.type === 'service' ? 'CubeIcon' : 'DocumentTextIcon'}
                      size={16}
                      className={suggestion.type === 'service' ? 'text-secondary' : 'text-accent'}
                    />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-primary group-hover:text-secondary transition-colors duration-200">
                      {suggestion.title}
                    </p>
                    <p className="text-xs text-muted-foreground">{suggestion.category}</p>
                  </div>
                </div>
                <Icon name="ArrowRightIcon" size={16} className="text-muted-foreground group-hover:text-secondary transition-colors duration-200" />
              </button>
            ))}
          </div>
        </div>
      )}

      {isOpen && query.length > 0 && filteredSuggestions.length === 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-card border border-border rounded-lg shadow-elevated p-6 text-center z-50 animate-in fade-in slide-in-from-top-2 duration-200">
          <Icon name="MagnifyingGlassIcon" size={32} className="text-muted-foreground mx-auto mb-2" />
          <p className="text-sm text-muted-foreground">No results found for "{query}"</p>
        </div>
      )}
    </div>
  );
};

export default SearchBar;