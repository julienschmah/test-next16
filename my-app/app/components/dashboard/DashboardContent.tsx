"use client";
import React from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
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
} from "recharts";

const myPropertiesData = [
  { name: "Publicados", value: 321 },
  { name: "Cadastrados", value: 2 },
  { name: "Desatualizados", value: 182 },
];

const myClientsData = [
  { name: "Publicados", value: 10 },
  { name: "Desatualizados", value: 320 },
];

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

export default function Dashboard() {
  return (
    <div className="w-full bg-gray-50 min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">Bem-vindo ao seu painel de controle</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Meus Imóveis</h3>
            <div className="text-center mb-4">
              <p className="text-4xl font-bold text-blue-500">395</p>
              <p className="text-sm text-gray-600 mt-1">ATIVOS</p>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Publicados no site</span>
                <span className="font-semibold text-gray-900">321</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Cadastrados no mês</span>
                <span className="font-semibold text-orange-500">2</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Desatualizados</span>
                <span className="font-semibold text-orange-500">182</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Meus Clientes</h3>
            <div className="text-center mb-4">
              <p className="text-4xl font-bold text-blue-500">1023</p>
              <p className="text-sm text-gray-600 mt-1">ATIVOS</p>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Cadastrados no mês</span>
                <span className="font-semibold text-gray-900">10</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Desatualizados</span>
                <span className="font-semibold text-orange-500">320</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Como meus clientes chegam a mim (últimas 3 meses)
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
        </div>
      </div>
    </div>
  );
}
