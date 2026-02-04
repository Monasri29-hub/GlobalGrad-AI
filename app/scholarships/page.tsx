'use client';

import React, { useState, useMemo } from 'react';
import { ScholarshipCard } from '@/components/ScholarshipCard';
import { Button } from '@/components/ui/Button';
import { getAllScholarships, getUniqueCountries, getUniqueRegions, getUniqueFields } from '@/lib/data/scholarships';
import { Scholarship, ScholarshipFilters, SortOption } from '@/types/scholarship';
import { Search, Filter, X, SlidersHorizontal } from 'lucide-react';

export default function ScholarshipsPage() {
    const allScholarships = getAllScholarships();
    const [filters, setFilters] = useState<ScholarshipFilters>({});
    const [sortBy, setSortBy] = useState<SortOption>('deadline');
    const [showFilters, setShowFilters] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    const countries = getUniqueCountries();
    const regions = getUniqueRegions();
    const fields = getUniqueFields();

    // Filter and sort scholarships
    const filteredScholarships = useMemo(() => {
        let result = [...allScholarships];

        // Text search
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            result = result.filter(s =>
                s.name.toLowerCase().includes(query) ||
                s.university.toLowerCase().includes(query) ||
                s.country.toLowerCase().includes(query) ||
                s.field.some(f => f.toLowerCase().includes(query)) ||
                s.description.toLowerCase().includes(query)
            );
        }

        // Country filter
        if (filters.countries && filters.countries.length > 0) {
            result = result.filter(s => filters.countries!.includes(s.country));
        }

        // Region filter
        if (filters.regions && filters.regions.length > 0) {
            result = result.filter(s => filters.regions!.includes(s.region));
        }

        // Field filter
        if (filters.fields && filters.fields.length > 0) {
            result = result.filter(s =>
                s.field.some(f => filters.fields!.includes(f)) || s.field.includes('All Fields')
            );
        }

        // Coverage filters
        if (filters.hasStipend) {
            result = result.filter(s => s.coverage.stipend);
        }
        if (filters.hasHousing) {
            result = result.filter(s => s.coverage.housing);
        }

        // Sort
        result.sort((a, b) => {
            switch (sortBy) {
                case 'deadline':
                    return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
                case 'name':
                    return a.name.localeCompare(b.name);
                case 'country':
                    return a.country.localeCompare(b.country);
                default:
                    return 0;
            }
        });

        return result;
    }, [allScholarships, filters, searchQuery, sortBy]);

    const toggleFilter = (filterType: keyof ScholarshipFilters, value: string) => {
        setFilters(prev => {
            const currentValues = (prev[filterType] as string[]) || [];
            const newValues = currentValues.includes(value)
                ? currentValues.filter(v => v !== value)
                : [...currentValues, value];

            return {
                ...prev,
                [filterType]: newValues.length > 0 ? newValues : undefined
            };
        });
    };

    const clearFilters = () => {
        setFilters({});
        setSearchQuery('');
    };

    const activeFilterCount = Object.values(filters).filter(v => v !== undefined).length;

    return (
        <div className="min-h-screen bg-slate-900">
            {/* Header */}
            <div className="bg-gradient-ocean text-white py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-5xl font-display font-bold mb-4">
                        Explore Scholarships
                    </h1>
                    <p className="text-xl text-blue-100 max-w-2xl">
                        Browse {allScholarships.length} prestigious 100% full-tuition scholarships from around the world
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Search and Controls */}
                <div className="bg-slate-800 rounded-xl shadow-md p-6 mb-6">
                    <div className="flex flex-col lg:flex-row gap-4">
                        {/* Search Bar */}
                        <div className="flex-1 relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 z-10" />
                            <input
                                type="text"
                                placeholder="Search by name, university, country, or field..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full pl-12 pr-4 py-3 bg-slate-900 border border-slate-700 text-white placeholder-slate-500 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 shadow-md focus:shadow-lg transition-smooth outline-none"
                            />
                        </div>

                        {/* Filter Toggle */}
                        <Button
                            variant={showFilters ? 'primary' : 'outline'}
                            onClick={() => setShowFilters(!showFilters)}
                            className="gap-2"
                        >
                            <SlidersHorizontal className="w-4 h-4" />
                            Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
                        </Button>

                        {/* Sort */}
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value as SortOption)}
                            className="px-4 py-3 bg-slate-900 border border-slate-700 text-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
                        >
                            <option value="deadline">Sort by Deadline</option>
                            <option value="name">Sort by Name</option>
                            <option value="country">Sort by Country</option>
                        </select>
                    </div>

                    {/* Active Filters */}
                    {activeFilterCount > 0 && (
                        <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-slate-700">
                            <span className="text-sm font-medium text-slate-400">Active filters:</span>
                            {Object.entries(filters).map(([key, values]) => {
                                if (!values) return null;
                                const valueArray = Array.isArray(values) ? values : [values];
                                return valueArray.map((value: any) => (
                                    <span
                                        key={`${key}-${value}`}
                                        className="inline-flex items-center gap-1 px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium"
                                    >
                                        {value.toString()}
                                        <button
                                            onClick={() => toggleFilter(key as keyof ScholarshipFilters, value)}
                                            className="hover:text-primary-900"
                                        >
                                            <X className="w-3 h-3" />
                                        </button>
                                    </span>
                                ));
                            })}
                            <Button variant="ghost" size="sm" onClick={clearFilters}>
                                Clear all
                            </Button>
                        </div>
                    )}
                </div>

                <div className="flex gap-6">
                    {/* Filters Sidebar */}
                    {showFilters && (
                        <aside className="w-80 flex-shrink-0">
                            <div className="bg-slate-800 rounded-xl shadow-md p-6 sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto space-y-6">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-lg font-bold text-white">Filters</h2>
                                    {activeFilterCount > 0 && (
                                        <Button variant="ghost" size="sm" onClick={clearFilters}>
                                            Clear all
                                        </Button>
                                    )}
                                </div>

                                {/* Region Filter */}
                                <div>
                                    <h3 className="font-semibold text-white mb-3">Region</h3>
                                    <div className="space-y-2">
                                        {regions.map(region => (
                                            <label key={region} className="flex items-center gap-2 cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    checked={filters.regions?.includes(region) || false}
                                                    onChange={() => toggleFilter('regions', region)}
                                                    className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                                                />
                                                <span className="text-sm text-slate-300">{region}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                {/* Country Filter */}
                                <div>
                                    <h3 className="font-semibold text-white mb-3">Country</h3>
                                    <div className="space-y-2 max-h-48 overflow-y-auto">
                                        {countries.map(country => (
                                            <label key={country} className="flex items-center gap-2 cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    checked={filters.countries?.includes(country) || false}
                                                    onChange={() => toggleFilter('countries', country)}
                                                    className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                                                />
                                                <span className="text-sm text-slate-300">{country}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                {/* Field Filter */}
                                <div>
                                    <h3 className="font-semibold text-white mb-3">Field of Study</h3>
                                    <div className="space-y-2 max-h-48 overflow-y-auto">
                                        {fields.map(field => (
                                            <label key={field} className="flex items-center gap-2 cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    checked={filters.fields?.includes(field) || false}
                                                    onChange={() => toggleFilter('fields', field)}
                                                    className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                                                />
                                                <span className="text-sm text-slate-300">{field}</span>
                                            </label>
                                        ))}
                                    </div>
                                </div>

                                {/* Coverage Filters */}
                                <div>
                                    <h3 className="font-semibold text-white mb-3">Coverage</h3>
                                    <div className="space-y-2">
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={filters.hasStipend || false}
                                                onChange={() => setFilters(prev => ({ ...prev, hasStipend: !prev.hasStipend }))}
                                                className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                                            />
                                            <span className="text-sm text-slate-300">Includes Stipend</span>
                                        </label>
                                        <label className="flex items-center gap-2 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={filters.hasHousing || false}
                                                onChange={() => setFilters(prev => ({ ...prev, hasHousing: !prev.hasHousing }))}
                                                className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                                            />
                                            <span className="text-sm text-slate-300">Includes Housing</span>
                                        </label>
                                    </div>
                                </div>
                            </div>
                        </aside>
                    )}

                    {/* Results */}
                    <div className="flex-1">
                        <div className="mb-4 text-slate-400">
                            Showing <span className="font-semibold text-white">{filteredScholarships.length}</span> scholarships
                        </div>

                        {filteredScholarships.length === 0 ? (
                            <div className="bg-slate-800 rounded-xl shadow-md p-12 text-center">
                                <Filter className="w-16 h-16 text-slate-600 mx-auto mb-4" />
                                <h3 className="text-xl font-bold text-white mb-2">No scholarships found</h3>
                                <p className="text-slate-400 mb-4">
                                    Try adjusting your filters or search query
                                </p>
                                <Button variant="primary" onClick={clearFilters}>
                                    Clear all filters
                                </Button>
                            </div>
                        ) : (
                            <div className="grid gap-6">
                                {filteredScholarships.map(scholarship => (
                                    <ScholarshipCard
                                        key={scholarship.id}
                                        scholarship={scholarship}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
