import StatCard from '@/components/StatCard';
import Table from '@/components/Table';
import { Users, DollarSign, MousePointer2 } from 'lucide-react';
import { transactions } from '@/data/mockData';

export default function Home() {
  const stats = [
    {
      title: "Total Revenue",
      value: "$45,231.89",
      trend: "+12.5%",
      trendType: "up",
      icon: <DollarSign size={20} />
    },
    {
      title: "Active Users",
      value: "2,405",
      trend: "+18%",
      trendType: "up",
      icon: <Users size={20} />
    },
    {
      title: "Conversion Rate",
      value: "4.2%",
      trend: "-2.1%",
      trendType: "down",
      icon: <MousePointer2 size={20} />
    }
  ];

  

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
        <p className="text-slate-500">Welcome back! Here is what's happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <StatCard key={index} {...stat} />
        ))}
      </div>

      {/* Table Section */}
      <section>
        <Table data={transactions} />
      </section>

    </div>
  );
}