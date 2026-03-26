"use client";

import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, Calendar, User, RefreshCw } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

// Dados de exemplo
const mockTasks = [
  {
    id: "1",
    title: "Relatório Mensal de Vendas",
    description: "Gerar o relatório completo de vendas do mês de março",
    status: "inProgress",
    priority: "high",
    type: "closing",
    dueDate: "2026-03-27",
    responsible: "João Silva",
    responsibleEmail: "joao@empresa.com",
    department: "Comercial",
    companyCode: "EMP001",
    recurring: true,
    recurrenceDay: "D5",
  },
  {
    id: "2",
    title: "Fechamento Financeiro",
    description: "Processar o fechamento contábil mensal",
    status: "pending",
    priority: "critical",
    type: "closing",
    dueDate: "2026-03-26",
    responsible: "Maria Santos",
    responsibleEmail: "maria@empresa.com",
    department: "Financeiro",
    companyCode: "EMP001",
    recurring: true,
    recurrenceDay: "D3",
  },
  {
    id: "3",
    title: "Reunião de Alinhamento",
    description: "Reunião semanal de alinhamento da equipe",
    status: "completed",
    priority: "medium",
    type: "daily",
    dueDate: "2026-03-25",
    responsible: "Pedro Costa",
    responsibleEmail: "pedro@empresa.com",
    department: "TI",
    companyCode: "EMP001",
    recurring: false,
    recurrenceDay: null,
  },
  {
    id: "4",
    title: "Implementação do Novo Sistema",
    description: "Configurar e testar o novo sistema de gestão",
    status: "pending",
    priority: "high",
    type: "project",
    dueDate: "2026-04-15",
    responsible: "Ana Lima",
    responsibleEmail: "ana@empresa.com",
    department: "TI",
    companyCode: "EMP001",
    recurring: false,
    recurrenceDay: null,
  },
];

const statusConfig = {
  pending: { label: "Pendente", variant: "secondary" as const },
  inProgress: { label: "Em Andamento", variant: "default" as const },
  completed: { label: "Concluída", variant: "success" as const },
  overdue: { label: "Atrasada", variant: "destructive" as const },
  cancelled: { label: "Cancelada", variant: "outline" as const },
};

const priorityColors = {
  low: "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300",
  medium: "bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300",
  high: "bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300",
  critical: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300",
};

const priorityLabels = { low: "Baixa", medium: "Média", high: "Alta", critical: "Crítica" };

const typeLabels = {
  closing: "Fechamento",
  daily: "Diária",
  project: "Projeto",
  oneTime: "Única",
};

type FilterStatus = "all" | "pending" | "inProgress" | "completed" | "overdue";

export default function TasksPage() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterStatus>("all");
  const [search, setSearch] = useState("");

  const filters: { key: FilterStatus; label: string }[] = [
    { key: "all", label: t.tasks.filterAll },
    { key: "pending", label: t.tasks.filterPending },
    { key: "inProgress", label: t.tasks.filterInProgress },
    { key: "completed", label: t.tasks.filterCompleted },
    { key: "overdue", label: t.tasks.filterOverdue },
  ];

  const filtered = mockTasks.filter((task) => {
    const matchesStatus = activeFilter === "all" || task.status === activeFilter;
    const matchesSearch =
      search === "" ||
      task.title.toLowerCase().includes(search.toLowerCase()) ||
      task.responsible.toLowerCase().includes(search.toLowerCase()) ||
      task.department.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          {t.tasks.title}
        </h1>
        <Link href="/tasks/new">
          <Button>
            <Plus className="h-4 w-4" />
            {t.tasks.newTask}
          </Button>
        </Link>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
        <Input
          placeholder={`${t.search}...`}
          className="pl-9"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {filters.map((f) => (
          <button
            key={f.key}
            onClick={() => setActiveFilter(f.key)}
            className={cn(
              "shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
              activeFilter === f.key
                ? "bg-blue-600 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700"
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Task List */}
      <div className="space-y-3">
        {filtered.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-slate-500 dark:text-slate-400">
                {t.tasks.noTasksFound}
              </p>
              <p className="text-sm text-slate-400 dark:text-slate-500 mt-1">
                {t.tasks.createFirst}
              </p>
            </CardContent>
          </Card>
        ) : (
          filtered.map((task) => {
            const status = statusConfig[task.status as keyof typeof statusConfig];
            const priorityClass = priorityColors[task.priority as keyof typeof priorityColors];
            const priorityLabel = priorityLabels[task.priority as keyof typeof priorityLabels];
            const typeLabel = typeLabels[task.type as keyof typeof typeLabels];
            return (
              <Link key={task.id} href={`/tasks/${task.id}`}>
                <Card className="hover:shadow-md transition-shadow cursor-pointer">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                            {task.title}
                          </h3>
                          {task.recurring && (
                            <span title="Tarefa recorrente" className="text-blue-500">
                              <RefreshCw className="h-3.5 w-3.5" />
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                          {task.description}
                        </p>
                        <div className="flex items-center gap-3 mt-2 flex-wrap">
                          <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                            <User className="h-3.5 w-3.5" />
                            {task.responsible}
                          </div>
                          <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                            <Calendar className="h-3.5 w-3.5" />
                            {new Date(task.dueDate).toLocaleDateString("pt-BR")}
                          </div>
                          <span className="text-xs text-slate-400">{task.department}</span>
                          <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", priorityClass)}>
                            {priorityLabel}
                          </span>
                          <span className="text-xs text-slate-400 bg-slate-100 dark:bg-slate-800 rounded-full px-2 py-0.5">
                            {typeLabel}
                          </span>
                        </div>
                      </div>
                      <div className="shrink-0">
                        <Badge variant={status.variant}>{status.label}</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })
        )}
      </div>
    </div>
  );
}
