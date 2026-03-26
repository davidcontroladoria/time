"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CheckSquare,
  Clock,
  AlertCircle,
  TrendingUp,
  Plus,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

// Dados de exemplo para mostrar o layout
const mockTasks = [
  {
    id: "1",
    title: "Relatório Mensal de Vendas",
    status: "inProgress",
    priority: "high",
    dueDate: "2026-03-27",
    responsible: "João Silva",
  },
  {
    id: "2",
    title: "Fechamento Financeiro",
    status: "pending",
    priority: "critical",
    dueDate: "2026-03-26",
    responsible: "Maria Santos",
  },
  {
    id: "3",
    title: "Reunião de Equipe",
    status: "completed",
    priority: "medium",
    dueDate: "2026-03-25",
    responsible: "Pedro Costa",
  },
];

const statusConfig = {
  pending: { label: "Pendente", variant: "secondary" as const },
  inProgress: { label: "Em Andamento", variant: "default" as const },
  completed: { label: "Concluída", variant: "success" as const },
  overdue: { label: "Atrasada", variant: "destructive" as const },
};

const priorityConfig = {
  low: { label: "Baixa", color: "text-green-600 dark:text-green-400" },
  medium: { label: "Média", color: "text-yellow-600 dark:text-yellow-400" },
  high: { label: "Alta", color: "text-orange-600 dark:text-orange-400" },
  critical: { label: "Crítica", color: "text-red-600 dark:text-red-400" },
};

export default function DashboardPage() {
  const { t } = useLanguage();

  const stats = [
    {
      title: t.dashboard.pending,
      value: "12",
      icon: AlertCircle,
      color: "text-yellow-500",
      bg: "bg-yellow-50 dark:bg-yellow-950",
    },
    {
      title: t.dashboard.inProgress,
      value: "5",
      icon: TrendingUp,
      color: "text-blue-500",
      bg: "bg-blue-50 dark:bg-blue-950",
    },
    {
      title: t.dashboard.completed,
      value: "28",
      icon: CheckSquare,
      color: "text-green-500",
      bg: "bg-green-50 dark:bg-green-950",
    },
    {
      title: t.dashboard.overdue,
      value: "3",
      icon: AlertCircle,
      color: "text-red-500",
      bg: "bg-red-50 dark:bg-red-950",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            {t.dashboard.title}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-1">
            {t.dashboard.welcome} <span className="font-medium text-slate-700 dark:text-slate-300">Usuário</span>
          </p>
        </div>
        <Link href="/tasks/new">
          <Button>
            <Plus className="h-4 w-4" />
            {t.tasks.newTask}
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {stat.title}
                    </p>
                    <p className="text-3xl font-bold text-slate-900 dark:text-white mt-1">
                      {stat.value}
                    </p>
                  </div>
                  <div className={`rounded-xl p-3 ${stat.bg}`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Time today */}
      <Card className="border-blue-200 bg-blue-50 dark:border-blue-900 dark:bg-blue-950">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <Clock className="h-8 w-8 text-blue-600 dark:text-blue-400" />
            <div>
              <p className="text-sm font-medium text-blue-700 dark:text-blue-300">
                {t.dashboard.totalTime}
              </p>
              <p className="text-2xl font-bold text-blue-900 dark:text-blue-100">
                4h 30min
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Tasks */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle>{t.dashboard.recentTasks}</CardTitle>
            <Link href="/tasks">
              <Button variant="ghost" size="sm" className="gap-1">
                Ver todas
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockTasks.map((task) => {
              const status = statusConfig[task.status as keyof typeof statusConfig];
              const priority = priorityConfig[task.priority as keyof typeof priorityConfig];
              return (
                <Link key={task.id} href={`/tasks/${task.id}`}>
                  <div className="flex items-center justify-between rounded-lg border border-slate-100 p-3 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800 transition-colors cursor-pointer">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-900 dark:text-white truncate">
                        {task.title}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className={`text-xs font-medium ${priority.color}`}>
                          {priority.label}
                        </span>
                        <span className="text-xs text-slate-400">•</span>
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          {task.responsible}
                        </span>
                        <span className="text-xs text-slate-400">•</span>
                        <span className="text-xs text-slate-500 dark:text-slate-400">
                          Vence: {new Date(task.dueDate).toLocaleDateString("pt-BR")}
                        </span>
                      </div>
                    </div>
                    <Badge variant={status.variant} className="ml-3 shrink-0">
                      {status.label}
                    </Badge>
                  </div>
                </Link>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
