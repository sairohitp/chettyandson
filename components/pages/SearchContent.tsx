import React from 'react';
import ContentSection from '../ContentSection';
import { View } from '../../types';
import { searchableContent } from '../../data/content';

interface SearchResult {
  view: View;
  title: string;
}

interface SearchContentProps {
  query: string;
  setActiveView: (view: View) => void;
}

const SearchContent: React.FC<SearchContentProps> = ({ query, setActiveView }) => {
  const performSearch = (): SearchResult[] => {
    if (!query) return [];
    const lowerCaseQuery = query.toLowerCase();
    const results: SearchResult[] = [];
    const seenViews = new Set<View>();

    searchableContent.forEach(item => {
      if (seenViews.has(item.view)) return;

      const inTitle = item.title.toLowerCase().includes(lowerCaseQuery);
      const inKeywords = item.keywords.some(k => k.toLowerCase().includes(lowerCaseQuery));
      const inContent = item.content.toLowerCase().includes(lowerCaseQuery);

      if (inTitle || inKeywords || inContent) {
        results.push({
          view: item.view,
          title: item.title,
        });
        seenViews.add(item.view);
      }
    });
    return results;
  };

  const searchResults = performSearch();

  return (
    <ContentSection title={`Search Results for "${query}"`}>
      <div className="min-h-[200px]">
        {searchResults.length > 0 ? (
          <ul className="space-y-4">
            {searchResults.map(result => (
              <li key={result.view} className="pb-4 border-b border-gray-200">
                <button
                  onClick={() => setActiveView(result.view)}
                  className="text-blue-900 hover:underline text-xl font-semibold text-left"
                >
                  {result.title}
                </button>
                <p className="text-gray-600 mt-1">
                  A match for your query was found on this page. Click the title to view.
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <div className="text-center text-gray-600 pt-8">
            <i data-feather="search" className="w-12 h-12 mx-auto mb-4"></i>
            <p className="text-lg">No results found for "{query}".</p>
            <p className="text-base mt-2">Please try a different search term.</p>
          </div>
        )}
      </div>
    </ContentSection>
  );
};

export default SearchContent;