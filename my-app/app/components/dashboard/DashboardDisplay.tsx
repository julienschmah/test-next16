"use client";
import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  FunnelChart,
  Funnel,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";

const clientsSourceData = [
  { name: "Imóvel", value: 25 },
  { name: "Referência", value: 20 },
  { name: "Indicação", value: 15 },
  { name: "Outros", value: 10 },
];

const COLORS = ["#3B82F6", "#FF9E64", "#10B981", "#6B7280"];

const propertiesVsAdvertisingData = [
  { month: "Jan", ativo: 40, inativo: 24 },
  { month: "Fev", ativo: 30, inativo: 13 },
  { month: "Mar", ativo: 20, inativo: 9 },
  { month: "Abr", ativo: 27, inativo: 39 },
  { month: "Mai", ativo: 20, inativo: 48 },
];

const funnelData = [
  { name: "Interações", value: 25 },
  { name: "Visitas", value: 26 },
  { name: "Propostas", value: 18 },
  { name: "Em negociações", value: 12 },
  { name: "Negócios fechados", value: 6 },
];

const FUNNEL_COLORS = ["#3B82F6", "#A78BFA", "#F472B6", "#FBBF24", "#10B981"];

const revenueData = [
  { month: "Jan", receita: 4000 },
  { month: "Fev", receita: 4500 },
  { month: "Mar", receita: 3800 },
  { month: "Abr", receita: 5200 },
  { month: "Mai", receita: 5800 },
];

const teamPerformanceData = [
  { name: "João", vendas: 85, metas: 100 },
  { name: "Maria", vendas: 92, metas: 100 },
  { name: "Pedro", vendas: 78, metas: 100 },
  { name: "Ana", vendas: 88, metas: 100 },
];

const inventoryData = [
  { produto: "Produto A", quantidade: 240 },
  { produto: "Produto B", quantidade: 180 },
  { produto: "Produto C", quantidade: 320 },
  { produto: "Produto D", quantidade: 150 },
];

export default function DashboardPage() {
  const [selectedDashboards, setSelectedDashboards] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Recuperar do localStorage
    const saved = localStorage.getItem("selectedDashboards");
    if (saved) {
      setSelectedDashboards(JSON.parse(saved));
    }
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <div className="w-full bg-gray-50 min-h-screen p-6 flex items-center justify-center">
        <p className="text-gray-600">Carregando dashboard...</p>
      </div>
    );
  }

  if (selectedDashboards.length === 0) {
    return (
      <div className="w-full bg-gray-50 min-h-screen p-6 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600 mb-4">Nenhum dashboard configurado</p>
          <a
            href="/crm-setup"
            className="text-blue-500 hover:text-blue-600 underline"
          >
            Ir para configurações
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-gray-50 min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">Seu painel de controle personalizado</p>
        </div>

        {/* Dashboards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Sales Overview - Pie Chart */}
          {selectedDashboards.includes("sales-overview") && (
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Como meus clientes chegam a mim
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={clientsSourceData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, value }) => `${name}: ${value}`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {clientsSourceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Referral Tracking - Bar Chart */}
          {selectedDashboards.includes("referral-tracking") && (
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Meus Imóveis x Divulgação
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={propertiesVsAdvertisingData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="ativo" fill="#3B82F6" />
                  <Bar dataKey="inativo" fill="#FF9E64" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Customer Analytics - Funnel Chart */}
          {selectedDashboards.includes("customer-analytics") && (
            <div className="bg-white rounded-lg shadow p-6 lg:col-span-2">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Funil de vendas (mês)
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <FunnelChart>
                  <Tooltip />
                  <Funnel
                    data={funnelData}
                    dataKey="value"
                    stroke="#8884d8"
                    fill="#8884d8"
                  >
                    {funnelData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={FUNNEL_COLORS[index]} />
                    ))}
                  </Funnel>
                </FunnelChart>
              </ResponsiveContainer>
              <div className="mt-4 space-y-2">
                {funnelData.map((item, index) => (
                  <div key={index} className="flex justify-between text-sm">
                    <span className="text-gray-600">{item.name}</span>
                    <span className="font-semibold text-gray-900">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Revenue Forecast */}
          {selectedDashboards.includes("revenue-forecast") && (
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Previsão de Receita
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={revenueData}>
                  <defs>
                    <linearGradient id="colorReceita" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8} />
                      <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="receita" stroke="#3B82F6" fillOpacity={1} fill="url(#colorReceita)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Team Performance */}
          {selectedDashboards.includes("team-performance") && (
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Desempenho do Time
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={teamPerformanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="vendas" fill="#10B981" />
                  <Bar dataKey="metas" fill="#D1D5DB" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          {/* Inventory Status */}
          {selectedDashboards.includes("inventory-status") && (
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Status do Inventário
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={inventoryData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="produto" type="category" width={80} />
                  <Tooltip />
                  <Bar dataKey="quantidade" fill="#FF9E64" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
