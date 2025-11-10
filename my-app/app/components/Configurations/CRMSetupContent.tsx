"use client";
import { useState } from "react";
import Button from "@/app/components/ui/button/Button";
import Checkbox from "@/app/components/form/input/Checkbox";
import { DashboardPreview } from "./DashboardPreview";

interface Dashboard {
  id: string;
  name: string;
  description: string;
  image: string;
}

const availableDashboards: Dashboard[] = [
  {
    id: "sales-overview",
    name: "Visão Geral de Vendas",
    description: "Visualize seu desempenho de vendas",
    image: "📊",
  },
  {
    id: "referral-tracking",
    name: "Rastreamento de Referências",
    description: "Rastreie referências e conversões",
    image: "🎯",
  },
  {
    id: "customer-analytics",
    name: "Análise de Clientes",
    description: "Analise o comportamento do cliente",
    image: "👥",
  },
  {
    id: "revenue-forecast",
    name: "Previsão de Receita",
    description: "Preveja receita futura",
    image: "📈",
  },
  {
    id: "team-performance",
    name: "Desempenho do Time",
    description: "Monitore métricas do time",
    image: "⚡",
  },
  {
    id: "inventory-status",
    name: "Status do Inventário",
    description: "Rastreie níveis de inventário",
    image: "📦",
  },
];

export default function CRMSetupContent() {
  const [selectedDashboards, setSelectedDashboards] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);

  const maxDashboards = 6;
  const canSelectMore = selectedDashboards.length < maxDashboards;

  const toggleDashboard = (dashboardId: string) => {
    setSelectedDashboards((prev) => {
      if (prev.includes(dashboardId)) {
        return prev.filter((id) => id !== dashboardId);
      } else if (canSelectMore) {
        return [...prev, dashboardId];
      }
      return prev;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedDashboards.length > 0) {
      // Salvar no localStorage
      localStorage.setItem("selectedDashboards", JSON.stringify(selectedDashboards));
      setSubmitted(true);
      console.log("Dashboards selecionados:", selectedDashboards);
    }
  };

  if (submitted) {
    return (
      <div className="w-full min-h-screen bg-white">
        <div className="max-w-6xl mx-auto px-4 py-16">
          <div className="mb-10">
            <h1 className="text-4xl font-bold text-gray-900 mb-3">
              Configurações completas!
            </h1>
            <p className="text-gray-500 text-base leading-relaxed">
              Seu CRM foi configurado com sucesso. Você pode alterar essas configurações a qualquer momento nas preferências.
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
            <p className="text-sm text-gray-700 mb-3">
              <span className="font-semibold text-gray-900">{selectedDashboards.length}</span> dashboard(s) selecionado(s):
            </p>
            <div className="flex flex-wrap gap-2">
              {selectedDashboards.map((id) => {
                const dashboard = availableDashboards.find((d) => d.id === id);
                return (
                  <span
                    key={id}
                    className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-medium"
                  >
                    {dashboard?.name}
                  </span>
                );
              })}
            </div>
          </div>

          <Button
            className="w-full py-3 font-semibold tracking-wide !text-gray-900"
            size="md"
            variant="primary"
            onClick={() => {
              window.location.href = "/dashboard";
            }}
          >
            Ir para o Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            Configurações Gerais do CRM
          </h1>
          <p className="text-gray-500 text-base leading-relaxed">
            Selecione os gráficos para aparecer no seu dashboard (máximo {maxDashboards})
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {availableDashboards.map((dashboard) => (
              <div
                key={dashboard.id}
                className={`relative border-2 rounded-lg p-5 cursor-pointer transition-all ${
                  selectedDashboards.includes(dashboard.id)
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 bg-white hover:border-gray-300"
                } ${!canSelectMore && !selectedDashboards.includes(dashboard.id) ? "opacity-50 cursor-not-allowed" : ""}`}
                onClick={() => toggleDashboard(dashboard.id)}
              >
                <div className="absolute top-3 right-3">
                  <Checkbox
                    checked={selectedDashboards.includes(dashboard.id)}
                    onChange={() => {}}
                  />
                </div>

                <div className="pr-10">
                  <div className="text-3xl mb-2">{dashboard.image}</div>
                  <h3 className="font-semibold text-gray-900 mb-1">
                    {dashboard.name}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {dashboard.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between py-4 px-4 bg-gray-50 rounded-lg">
            <span className="text-sm font-medium text-gray-700">
              {selectedDashboards.length} de {maxDashboards} selecionados
            </span>
            <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 transition-all duration-300"
                style={{
                  width: `${(selectedDashboards.length / maxDashboards) * 100}%`,
                }}
              ></div>
            </div>
          </div>

          <Button
            className="w-full py-3 font-semibold tracking-wide rounded-lg shadow-md hover:shadow-lg transition-shadow !text-gray-900 disabled:opacity-50"
            size="md"
            variant="primary"
            onClick={() => handleSubmit({ preventDefault: () => {} } as React.FormEvent)}
            disabled={selectedDashboards.length === 0}
          >
            Continuar
          </Button>

          {selectedDashboards.length === 0 && (
            <p className="text-xs text-center text-red-500 font-medium">
              Selecione pelo menos um dashboard para continuar
            </p>
          )}
        </form>

        <DashboardPreview selectedDashboards={selectedDashboards} />
      </div>
    </div>
  );
}
