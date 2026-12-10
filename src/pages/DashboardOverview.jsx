import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Pill,
  ShieldCheck,
  Clock3,
  AlertOctagon,
  PlusCircle,
  GitCompare,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  Activity,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import StatCard from '../components/StatCard';
import ChartCard from '../components/ChartCard';
import VerificationBadge from '../components/VerificationBadge';
import StatusIndicator from '../components/StatusIndicator';
import PageTransition from '../components/PageTransition';
import { useApp } from '../context/AppContext';
import { ADHERENCE_SAMPLE_DATA } from '../data/mockData';

export default function DashboardOverview() {
  const { medications, schedule, alerts, toggleScheduleStatus } = useApp();
  const navigate = useNavigate();

  const totalMeds = medications.length;
  const verifiedMeds = medications.filter((m) => m.verificationStatus === 'Verified').length;
  const pendingVerification = medications.filter(
    (m) => m.verificationStatus !== 'Verified'
  ).length;
  const activeAlerts = alerts.filter((a) => !a.acknowledged).length;

  const verificationPieData = [
    { name: 'Verified', value: verifiedMeds, color: '#239B70' },
    {
      name: 'Conflicting',
      value: medications.filter((m) => m.verificationStatus === 'Conflicting Information').length,
      color: '#D9535D',
    },
    {
      name: 'Needs Review',
      value: medications.filter((m) => m.verificationStatus === 'Needs Review').length,
      color: '#E6A23C',
    },
    {
      name: 'Incomplete',
      value: medications.filter((m) => m.verificationStatus === 'Incomplete Information').length,
      color: '#8067D8',
    },
  ].filter((d) => d.value > 0);

  const todaySchedule = schedule.filter((s) => s.dayOffset === 0);

  return (
    <PageTransition className="space-y-6">
      {/* Header & Quick Actions */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <StatusIndicator tone="teal" label="Medication Reconciliation Workspace" pulse />
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#142D4E] tracking-tight">
            Good morning! Here&apos;s your medication overview.
          </h1>
          <p className="text-sm text-[#718096] mt-1">
            Review verified schedules, resolve prescription discrepancies, and check active safety notices.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            to="/dashboard/add-medication"
            className="px-4 py-2.5 rounded-xl bg-[#13A89E] hover:bg-[#087F78] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors shadow-sm"
          >
            <PlusCircle className="w-4 h-4" />
            Add Medication
          </Link>
          <Link
            to="/dashboard/verification"
            className="px-4 py-2.5 rounded-xl bg-[#142D4E] hover:bg-[#203F61] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors"
          >
            <ShieldCheck className="w-4 h-4 text-[#13A89E]" />
            Truth Center
          </Link>
          <Link
            to="/dashboard/interactions"
            className="px-3.5 py-2.5 rounded-xl bg-white border border-[#E5EDF1] hover:border-[#13A89E] text-[#142D4E] text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
          >
            <GitCompare className="w-4 h-4 text-[#13A89E]" />
            Interactions
          </Link>
          <Link
            to="/dashboard/assistant"
            className="px-3.5 py-2.5 rounded-xl bg-[#8067D8]/10 border border-[#8067D8]/25 hover:bg-[#8067D8]/15 text-[#5E45B8] text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors"
          >
            <Sparkles className="w-4 h-4 text-[#8067D8]" />
            AI Assistant
          </Link>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="Total Medicines"
          value={totalMeds}
          subtitle="Across active & historical logs"
          icon={Pill}
          accent="navy"
          badge="Sample Data"
          onClick={() => navigate('/dashboard/medications')}
        />
        <StatCard
          title="Verified Medicines"
          value={verifiedMeds}
          subtitle="Confirmed across Rx & reference"
          icon={ShieldCheck}
          accent="success"
          onClick={() => navigate('/dashboard/medications')}
        />
        <StatCard
          title="Pending Verification"
          value={pendingVerification}
          subtitle="Discrepancies or incomplete sources"
          icon={Clock3}
          accent="warning"
          onClick={() => navigate('/dashboard/verification')}
        />
        <StatCard
          title="Active Safety Alerts"
          value={activeAlerts}
          subtitle="Allergy & discrepancy notices"
          icon={AlertOctagon}
          accent="danger"
          onClick={() => navigate('/dashboard/alerts')}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7">
          <ChartCard
            title="Medication Adherence Overview"
            subtitle="7-day dose completion trend based on verified schedule entries"
            badge="Sample Data"
            action={
              <Link
                to="/dashboard/schedule"
                className="text-xs font-semibold text-[#13A89E] hover:text-[#087F78] inline-flex items-center gap-1"
              >
                Open Schedule <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            }
          >
            <div className="h-[240px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={ADHERENCE_SAMPLE_DATA} margin={{ top: 10, right: 12, left: -18, bottom: 0 }}>
                  <defs>
                    <linearGradient id="dwAdherenceFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#13A89E" stopOpacity={0.28} />
                      <stop offset="95%" stopColor="#13A89E" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E5EDF1" vertical={false} />
                  <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#718096' }} axisLine={false} tickLine={false} />
                  <YAxis domain={[0, 100]} unit="%" tick={{ fontSize: 12, fill: '#718096' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderColor: '#E5EDF1',
                      borderRadius: '12px',
                      fontSize: '12px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="adherence"
                    name="Adherence (Sample)"
                    stroke="#13A89E"
                    strokeWidth={2.5}
                    fill="url(#dwAdherenceFill)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        </div>

        <div className="lg:col-span-5">
          <ChartCard
            title="Verification Status Overview"
            subtitle="Reconciliation breakdown across all records"
            action={
              <Link
                to="/dashboard/verification"
                className="text-xs font-semibold text-[#13A89E] hover:text-[#087F78] inline-flex items-center gap-1"
              >
                Reconcile <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            }
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-4 h-full">
              <div className="h-[200px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={verificationPieData}
                      dataKey="value"
                      nameKey="name"
                      innerRadius={52}
                      outerRadius={78}
                      paddingAngle={4}
                    >
                      {verificationPieData.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: '#FFFFFF',
                        borderColor: '#E5EDF1',
                        borderRadius: '12px',
                        fontSize: '12px',
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2.5">
                {verificationPieData.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between text-xs px-3 py-2 rounded-xl bg-[#F5F8FA] border border-[#E5EDF1]"
                  >
                    <span className="flex items-center gap-2 font-medium text-[#182B3A]">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                      {item.name}
                    </span>
                    <span className="font-bold text-[#142D4E]">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </ChartCard>
        </div>
      </div>

      {/* Bottom 3-Column Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Today's Medication Schedule */}
        <div className="lg:col-span-5 dw-card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-[#142D4E]">Today&apos;s Medication Schedule</h2>
              <p className="text-xs text-[#718096]">Only verified prescription doses shown</p>
            </div>
            <Link to="/dashboard/schedule" className="text-xs font-semibold text-[#13A89E]">
              Full Calendar
            </Link>
          </div>

          <div className="space-y-2.5">
            {todaySchedule.map((item) => (
              <div
                key={item.id}
                className="rounded-xl bg-[#F5F8FA] border border-[#E5EDF1] p-3.5 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-bold text-[#087F78]">{item.time}</p>
                  <p className="text-sm font-bold text-[#142D4E] truncate">{item.medicineName}</p>
                  <p className="text-[11px] text-[#718096] truncate">{item.prescribedInstructions}</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    toggleScheduleStatus(item.id, item.status === 'Taken' ? 'Pending' : 'Taken')
                  }
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 inline-flex items-center gap-1 transition-colors ${
                    item.status === 'Taken'
                      ? 'bg-[#239B70]/15 text-[#1A7B58]'
                      : 'bg-white border border-[#E5EDF1] text-[#142D4E] hover:border-[#13A89E]'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {item.status}
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Important Safety Notifications */}
        <div className="lg:col-span-4 dw-card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-[#142D4E]">Important Safety Notices</h2>
              <p className="text-xs text-[#718096]">Requires patient or clinician review</p>
            </div>
            <Link to="/dashboard/alerts" className="text-xs font-semibold text-[#13A89E]">
              Alerts Center
            </Link>
          </div>

          <div className="space-y-2.5">
            {alerts.slice(0, 3).map((alert) => (
              <div
                key={alert.id}
                onClick={() => navigate('/dashboard/alerts')}
                className="cursor-pointer rounded-xl border border-[#E5EDF1] p-3.5 hover:bg-[#F5F8FA] transition-colors space-y-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      alert.severity === 'High'
                        ? 'bg-[#D9535D]/12 text-[#B53741]'
                        : 'bg-[#E6A23C]/15 text-[#A66E14]'
                    }`}
                  >
                    {alert.severity} • {alert.category}
                  </span>
                  <span className="text-[11px] text-[#718096]">{alert.date}</span>
                </div>
                <p className="text-xs font-bold text-[#142D4E]">{alert.title}</p>
                <p className="text-[11px] text-[#718096] line-clamp-2">{alert.recommendedNextStep}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Medication Activity */}
        <div className="lg:col-span-3 dw-card p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#142D4E]">Recent Activity</h2>
            <Activity className="w-4 h-4 text-[#13A89E]" />
          </div>
          <div className="space-y-3">
            {medications.slice(0, 4).map((med) => (
              <button
                key={med.id}
                type="button"
                onClick={() => navigate(`/dashboard/medications/${med.id}`)}
                className="w-full text-left flex flex-col gap-1.5 pb-3 border-b border-[#E5EDF1] last:border-none last:pb-0 hover:opacity-85"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#142D4E] truncate">{med.name}</span>
                  <span className="text-[10px] text-[#718096] shrink-0">{med.lastUpdated}</span>
                </div>
                <VerificationBadge status={med.verificationStatus} size="sm" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
