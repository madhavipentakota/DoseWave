import React, { useState, useMemo } from 'react';
import { MapPin, Phone, Clock, Building2, Cross, Navigation, Info } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import PageTransition from '../components/PageTransition';
import { SAMPLE_HEALTHCARE_FACILITIES } from '../data/mockData';

export default function NearbyHealthcarePage() {
  const [search, setSearch] = useState('');
  const [locationEnabled, setLocationEnabled] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return SAMPLE_HEALTHCARE_FACILITIES;
    return SAMPLE_HEALTHCARE_FACILITIES.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.address.toLowerCase().includes(q) ||
        f.type.toLowerCase().includes(q)
    );
  }, [search]);

  const pharmacies = filtered.filter((f) => f.type === 'Pharmacy');
  const hospitals = filtered.filter((f) => f.type === 'Hospital');

  return (
    <PageTransition className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#142D4E]">Nearby Healthcare</h1>
          <p className="text-sm text-[#718096]">
            Find pharmacies and clinics to verify prescriptions or consult a pharmacist.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setLocationEnabled((v) => !v)}
          className={`px-4 py-2.5 rounded-xl text-xs font-semibold inline-flex items-center gap-2 border transition-colors w-fit ${
            locationEnabled
              ? 'bg-[#E7F7F4] border-[#13A89E]/30 text-[#087F78]'
              : 'bg-white border-[#E5EDF1] text-[#142D4E] hover:border-[#13A89E]'
          }`}
        >
          <Navigation className="w-4 h-4" />
          {locationEnabled ? 'Demo Location Active (Sample City)' : 'Enable Location Permission (Demo)'}
        </button>
      </div>

      <div className="rounded-2xl bg-[#E7F7F4] border border-[#13A89E]/25 px-4 py-3 flex items-start gap-2.5 text-xs text-[#087F78]">
        <Info className="w-4 h-4 shrink-0 mt-0.5" />
        <span>
          <strong>Sample Facility Directory:</strong> All pharmacies, hospitals, distances, and phone numbers shown below are clearly labelled placeholder sample data for prototype demonstration.
        </span>
      </div>

      <SearchBar
        value={search}
        onChange={setSearch}
        placeholder="Search sample pharmacies, hospitals, or services..."
        className="max-w-md"
      />

      {/* Map Placeholder */}
      <div className="dw-card p-6 bg-gradient-to-br from-[#F5F8FA] to-[#E7F7F4]/60 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 relative z-10">
          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#13A89E]">
              Interactive Map Placeholder
            </span>
            <h2 className="text-lg font-bold text-[#142D4E]">
              {locationEnabled
                ? 'Showing sample facilities near Demo City Center'
                : 'Enable demo location or browse sample facilities below'}
            </h2>
            <p className="text-xs text-[#718096]">
              Live map tiles & geocoding API will connect in backend integration phase.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#E5EDF1] text-xs font-semibold text-[#142D4E]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#13A89E]" /> Pharmacies ({pharmacies.length})
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-[#E5EDF1] text-xs font-semibold text-[#142D4E]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#142D4E]" /> Hospitals ({hospitals.length})
            </span>
          </div>
        </div>

        <div className="mt-5 h-44 rounded-2xl border border-[#CBD8E1] bg-white/80 flex items-center justify-center relative">
          <div className="grid grid-cols-3 gap-8 opacity-85 text-xs">
            <div className="flex flex-col items-center gap-1">
              <MapPin className="w-6 h-6 text-[#13A89E]" />
              <span className="font-semibold text-[#142D4E]">Sample Pharmacy</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <div className="h-4 w-4 rounded-full bg-[#142D4E] ring-4 ring-[#13A89E]/30" />
              <span className="font-semibold text-[#718096]">Demo User Pin</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <MapPin className="w-6 h-6 text-[#142D4E]" />
              <span className="font-semibold text-[#142D4E]">Sample Hospital</span>
            </div>
          </div>
        </div>
      </div>

      {/* Pharmacies Section */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-[#142D4E] flex items-center gap-2">
          <Cross className="w-4 h-4 text-[#13A89E]" />
          Pharmacies (Sample Data)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pharmacies.map((fac) => (
            <div key={fac.id} className="dw-card p-5 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-[#142D4E]">{fac.name}</h3>
                  <p className="text-xs text-[#718096] mt-0.5">{fac.address}</p>
                </div>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#E7F7F4] text-[#087F78] shrink-0">
                  {fac.distance}
                </span>
              </div>
              <div className="flex flex-wrap gap-4 text-xs text-[#182B3A]">
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#13A89E]" /> {fac.phone}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#13A89E]" /> {fac.hours}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {fac.services.map((s) => (
                  <span
                    key={s}
                    className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#F5F8FA] border border-[#E5EDF1] text-[#203F61]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Hospitals Section */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-[#142D4E] flex items-center gap-2">
          <Building2 className="w-4 h-4 text-[#142D4E]" />
          Hospitals & Outpatient Clinics (Sample Data)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {hospitals.map((fac) => (
            <div key={fac.id} className="dw-card p-5 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-[#142D4E]">{fac.name}</h3>
                  <p className="text-xs text-[#718096] mt-0.5">{fac.address}</p>
                </div>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#142D4E]/8 text-[#142D4E] shrink-0">
                  {fac.distance}
                </span>
              </div>
              <div className="flex flex-wrap gap-4 text-xs text-[#182B3A]">
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-[#13A89E]" /> {fac.phone}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#13A89E]" /> {fac.hours}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {fac.services.map((s) => (
                  <span
                    key={s}
                    className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#F5F8FA] border border-[#E5EDF1] text-[#203F61]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
