/* Market Stats Page — Pacific Northwest Naturalism */

import { TrendingUp, TrendingDown, BarChart3, Calendar, Home, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { marketStats, formatPriceFull } from "@/lib/data";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts";
import { motion } from "framer-motion";

export default function MarketStats() {
  const latest = marketStats[marketStats.length - 1];
  const previous = marketStats[marketStats.length - 2];

  const priceChange = ((latest.avgPrice - previous.avgPrice) / previous.avgPrice * 100).toFixed(1);
  const salesChange = ((latest.totalSales - previous.totalSales) / previous.totalSales * 100).toFixed(1);
  const domChange = latest.daysOnMarket - previous.daysOnMarket;

  const stats = [
    {
      label: "Average Price",
      value: formatPriceFull(latest.avgPrice),
      change: `${Number(priceChange) >= 0 ? "+" : ""}${priceChange}%`,
      up: Number(priceChange) >= 0,
      icon: TrendingUp,
    },
    {
      label: "Total Sales",
      value: latest.totalSales.toString(),
      change: `${Number(salesChange) >= 0 ? "+" : ""}${salesChange}%`,
      up: Number(salesChange) >= 0,
      icon: Home,
    },
    {
      label: "New Listings",
      value: latest.newListings.toLocaleString(),
      change: `${latest.month}`,
      up: true,
      icon: BarChart3,
    },
    {
      label: "Days on Market",
      value: latest.daysOnMarket.toString(),
      change: `${domChange >= 0 ? "+" : ""}${domChange} days`,
      up: domChange <= 0,
      icon: Clock,
    },
  ];

  return (
    <div className="min-h-screen bg-fog">
      <Navbar />

      {/* Header */}
      <div className="pt-24 pb-12 bg-white border-b border-border">
        <div className="container">
          <p className="text-forest text-sm font-medium tracking-widest uppercase mb-2">Market Intelligence</p>
          <h1 className="text-3xl md:text-4xl text-deep-forest mb-3" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
            Greater Victoria Market Statistics
          </h1>
          <p className="text-muted-foreground max-w-2xl">
            Real-time market data from the Victoria Real Estate Board. Track price trends, sales volumes, and market conditions across Vancouver Island.
          </p>
        </div>
      </div>

      <div className="container py-12">
        {/* Key Metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="bg-white rounded-2xl p-5 border border-border/50 shadow-sm"
            >
              <div className="flex items-center gap-2 mb-3">
                <stat.icon className="w-5 h-5 text-forest" />
                <span className="text-sm text-muted-foreground">{stat.label}</span>
              </div>
              <div className="text-2xl font-bold text-deep-forest" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
                {stat.value}
              </div>
              <div className={`text-sm mt-1 flex items-center gap-1 ${stat.up ? "text-green-600" : "text-red-500"}`}>
                {stat.up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {stat.change}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Average Price Trend */}
          <div className="bg-white rounded-2xl p-6 border border-border/50 shadow-sm">
            <h3 className="text-lg text-deep-forest mb-6" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
              Average Price Trend
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={marketStats}>
                <defs>
                  <linearGradient id="priceGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2D5F3E" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#2D5F3E" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`} tick={{ fontSize: 12 }} />
                <Tooltip formatter={(value: number) => [`$${value.toLocaleString()}`, "Avg Price"]} />
                <Area type="monotone" dataKey="avgPrice" stroke="#2D5F3E" strokeWidth={2} fill="url(#priceGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Sales Volume */}
          <div className="bg-white rounded-2xl p-6 border border-border/50 shadow-sm">
            <h3 className="text-lg text-deep-forest mb-6" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
              Monthly Sales Volume
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={marketStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="totalSales" fill="#3B6B8A" radius={[6, 6, 0, 0]} name="Sales" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* New Listings */}
          <div className="bg-white rounded-2xl p-6 border border-border/50 shadow-sm">
            <h3 className="text-lg text-deep-forest mb-6" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
              New Listings per Month
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={marketStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="newListings" fill="#D4C5A9" radius={[6, 6, 0, 0]} name="New Listings" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Days on Market */}
          <div className="bg-white rounded-2xl p-6 border border-border/50 shadow-sm">
            <h3 className="text-lg text-deep-forest mb-6" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
              Average Days on Market
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={marketStats}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Line type="monotone" dataKey="daysOnMarket" stroke="#C17F3E" strokeWidth={2} dot={{ fill: "#C17F3E", r: 4 }} name="Days" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Benchmark Table */}
        <div className="mt-12 bg-white rounded-2xl p-6 border border-border/50 shadow-sm">
          <h3 className="text-lg text-deep-forest mb-6" style={{ fontFamily: "'DM Serif Display', Georgia, serif" }}>
            Monthly Market Summary
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Month</th>
                  <th className="text-right py-3 px-4 font-semibold text-muted-foreground">Avg Price</th>
                  <th className="text-right py-3 px-4 font-semibold text-muted-foreground">Median Price</th>
                  <th className="text-right py-3 px-4 font-semibold text-muted-foreground">Benchmark</th>
                  <th className="text-right py-3 px-4 font-semibold text-muted-foreground">Sales</th>
                  <th className="text-right py-3 px-4 font-semibold text-muted-foreground">New Listings</th>
                  <th className="text-right py-3 px-4 font-semibold text-muted-foreground">DOM</th>
                </tr>
              </thead>
              <tbody>
                {marketStats.map((stat, i) => (
                  <tr key={i} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-4 font-medium">{stat.month}</td>
                    <td className="py-3 px-4 text-right">{formatPriceFull(stat.avgPrice)}</td>
                    <td className="py-3 px-4 text-right">{formatPriceFull(stat.medianPrice)}</td>
                    <td className="py-3 px-4 text-right">{formatPriceFull(stat.benchmarkPrice)}</td>
                    <td className="py-3 px-4 text-right">{stat.totalSales}</td>
                    <td className="py-3 px-4 text-right">{stat.newListings.toLocaleString()}</td>
                    <td className="py-3 px-4 text-right">{stat.daysOnMarket}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-muted-foreground/60 mt-4">
            Data sourced from the Victoria Real Estate Board (VREB). Statistics represent the Greater Victoria area including Saanich, Oak Bay, Esquimalt, Langford, Colwood, and surrounding municipalities.
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
}
