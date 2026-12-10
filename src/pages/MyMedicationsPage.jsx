import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LayoutGrid, List, PlusCircle, Filter } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import MedicineCard from '../components/MedicineCard';
import EmptyState from '../components/EmptyState';
import PageTransition from '../components/PageTransition';
import { useApp } from '../context/AppContext';

const STATUS_FILTERS = [
  'All',
  'Verified',
  'Needs Review',
  'Conflicting Information',
  'Incomplete Information',
];

export default function MyMedicationsPage() {
  const { medications, globalSearch } = useApp();
  const navigate = useNavigate();

  const [localSearch, setLocalSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [activeFilter, setActiveFilter] = useState('All');
  const [viewMode, setViewMode] = useState('grid');

  const effectiveSearch = (localSearch || globalSearch).trim().toLowerCase();

  const filteredMeds = useMemo(() => {
    return medications.filter((m) => {
      const matchesSearch =
        !effectiveSearch ||
        m.name.toLowerCase().includes(effectiveSearch) ||
        m.genericName.toLowerCase().includes(effectiveSearch) ||
        m.category.toLowerCase().includes(effectiveSearch);

      const matchesStatus =
        statusFilter === 'All' || m.verificationStatus === statusFilter;

      const matchesActive =
        activeFilter === 'All' ||
        (activeFilter === 'Active' && m.active) ||
        (activeFilter === 'Inactive' && !m.active);

      return matchesSearch && matchesStatus && matchesActive;
    });
  }, [medications, effectiveSearch, statusFilter, activeFilter]);

  return (
    <PageTransition className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#142D4E]">My Medications</h1>
          <p className="text-sm text-[#718096]">
            Inspect all tracked medications, verification statuses, and prescription-verified instructions.
          </p>
        </div>
        <Link
          to="/dashboard/add-medication"
          className="px-4 py-2.5 rounded-xl bg-[#13A89E] hover:bg-[#087F78] text-white text-sm font-semibold inline-flex items-center gap-2 w-fit transition-colors shadow-sm"
        >
          <PlusCircle className="w-4 h-4" />
          Add Medicine
        </Link>
      </div>

      {/* Filters Toolbar */}
      <div className="dw-card p-4 space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <SearchBar
            value={localSearch}
            onChange={setLocalSearch}
            placeholder="Search by medicine name, generic, or category..."
            className="lg:w-80"
          />

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-xl border border-[#E5EDF1] bg-[#F5F8FA] p-1">
              {['All', 'Active', 'Inactive'].map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setActiveFilter(opt)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    activeFilter === opt
                      ? 'bg-white text-[#142D4E] shadow-sm'
                      : 'text-[#718096] hover:text-[#142D4E]'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>

            <div className="inline-flex rounded-xl border border-[#E5EDF1] bg-[#F5F8FA] p-1">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                className={`p-1.5 rounded-lg transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-white text-[#142D4E] shadow-sm'
                    : 'text-[#718096] hover:text-[#142D4E]'
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="List view"
                className={`p-1.5 rounded-lg transition-colors ${
                  viewMode === 'list'
                    ? 'bg-white text-[#142D4E] shadow-sm'
                    : 'text-[#718096] hover:text-[#142D4E]'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#718096] mr-1">
            <Filter className="w-3.5 h-3.5" /> Status:
          </span>
          {STATUS_FILTERS.map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                statusFilter === st
                  ? 'bg-[#142D4E] text-white border-[#142D4E]'
                  : 'bg-white text-[#203F61] border-[#E5EDF1] hover:border-[#13A89E]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {filteredMeds.length === 0 ? (
        <EmptyState
          title="No medications match your current filters"
          description="Try resetting your status filter or add a new medicine entry."
          actionLabel="Clear Filters"
          onAction={() => {
            setLocalSearch('');
            setStatusFilter('All');
            setActiveFilter('All');
          }}
        />
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredMeds.map((med) => (
            <MedicineCard
              key={med.id}
              medicine={med}
              view="grid"
              onSelect={(m) => navigate(`/dashboard/medications/${m.id}`)}
            />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredMeds.map((med) => (
            <MedicineCard
              key={med.id}
              medicine={med}
              view="list"
              onSelect={(m) => navigate(`/dashboard/medications/${m.id}`)}
            />
          ))}
        </div>
      )}
    </PageTransition>
  );
}
