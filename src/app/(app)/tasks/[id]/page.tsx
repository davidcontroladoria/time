"use client";

import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  ArrowLeft,
  User,
  Calendar,
  Building,
  Tag,
  Clock,
  RefreshCw,
  CheckCircle,
  Send,
} from "lucide-react";
import Link from "next/link";

// Dados de exemplo de uma tarefa
const mockTask = {
  id: "1",
  title: "Relatório Mensal de Vendas",
  description:
    "Gerar o relatório completo de vendas do mês de março. Incluir breakdown por produto, região e vendedor. Comparar com mesmo período do ano anterior.",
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
  comments: [
    {
      id: "c1",
      author: "Maria Santos",
      text: "Lembrar de incluir os dados do time de São Paulo.",
      createdAt: "2026-03-20T10:30:00",
    },
    {
      id: "c2",
      author: "João Silva",
      text: "Entendido! Já estou coletando os dados.",
      createdAt: "2026-03-20T11:00:00",
    },
  ],
};

const statusConfig = {
  pending: { label: "Pendente", variant: "secondary" as const },
  inProgress: { label: "Em Andamento", variant: "default" as const },
  completed: { label: "Concluída", variant: "success" as const },
  overdue: { label: "Atrasada", variant: "destructive" as const },
};

const priorityColors = {
  low: "text-green-600",
  medium: "text-yellow-600",
  high: "text-orange-600",
  critical: "text-red-600",
};

const priorityLabels = { low: "Baixa", medium: "Média", high: "Alta", critical: "Crítica" };

export default function TaskDetailPage() {
  const { t } = useLanguage();
  const [comment, setComment] = useState("");
  const [showTimeDialog, setShowTimeDialog] = useState(false);
  const [hours, setHours] = useState("0");
  const [minutes, setMinutes] = useState("0");

  const status = statusConfig[mockTask.status as keyof typeof statusConfig];
  const priorityColor = priorityColors[mockTask.priority as keyof typeof priorityColors];
  const priorityLabel = priorityLabels[mockTask.priority as keyof typeof priorityLabels];

  const handleComplete = () => {
    setShowTimeDialog(true);
  };

  const handleSaveTime = () => {
    setShowTimeDialog(false);
    // Aqui vai lógica de salvar
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-start gap-3">
        <Link href="/tasks">
          <Button variant="ghost" size="icon" className="mt-1">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              {mockTask.title}
            </h1>
            {mockTask.recurring && (
              <span className="flex items-center gap-1 text-xs text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950 px-2 py-0.5 rounded-full">
                <RefreshCw className="h-3 w-3" />
                Recorrente ({mockTask.recurrenceDay})
              </span>
            )}
          </div>
          <div className="flex items-center gap-2 mt-2">
            <Badge variant={status.variant}>{status.label}</Badge>
            <span className={`text-sm font-medium ${priorityColor}`}>
              Prioridade: {priorityLabel}
            </span>
          </div>
        </div>
        <div className="flex gap-2">
          <Link href={`/tasks/${mockTask.id}/edit`}>
            <Button variant="outline" size="sm">{t.edit}</Button>
          </Link>
          {mockTask.status !== "completed" && (
            <Button size="sm" onClick={handleComplete}>
              <CheckCircle className="h-4 w-4" />
              {t.tasks.markComplete}
            </Button>
          )}
        </div>
      </div>

      {/* Descrição */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Descrição</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
            {mockTask.description}
          </p>
        </CardContent>
      </Card>

      {/* Detalhes */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Detalhes</CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-slate-400" />
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Responsável</dt>
                <dd className="text-sm font-medium dark:text-white">{mockTask.responsible}</dd>
                <dd className="text-xs text-slate-500">{mockTask.responsibleEmail}</dd>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-slate-400" />
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Vencimento</dt>
                <dd className="text-sm font-medium dark:text-white">
                  {new Date(mockTask.dueDate).toLocaleDateString("pt-BR")}
                </dd>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Building className="h-4 w-4 text-slate-400" />
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Departamento</dt>
                <dd className="text-sm font-medium dark:text-white">{mockTask.department}</dd>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Tag className="h-4 w-4 text-slate-400" />
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Empresa / Tipo</dt>
                <dd className="text-sm font-medium dark:text-white">{mockTask.companyCode} · Fechamento</dd>
              </div>
            </div>
          </dl>
        </CardContent>
      </Card>

      {/* Comentários */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">{t.tasks.comments}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {mockTask.comments.map((c) => (
            <div key={c.id} className="flex gap-3">
              <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-semibold shrink-0">
                {c.author.charAt(0)}
              </div>
              <div className="flex-1 bg-slate-50 dark:bg-slate-800 rounded-lg p-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium dark:text-white">{c.author}</span>
                  <span className="text-xs text-slate-400">
                    {new Date(c.createdAt).toLocaleDateString("pt-BR", {
                      day: "2-digit",
                      month: "2-digit",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">{c.text}</p>
              </div>
            </div>
          ))}

          {/* Add comment */}
          <div className="flex gap-3 pt-2">
            <div className="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-semibold shrink-0">
              U
            </div>
            <div className="flex-1 flex gap-2">
              <Textarea
                placeholder={t.tasks.addComment}
                rows={2}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="flex-1 resize-none"
              />
              <Button
                size="icon"
                disabled={!comment.trim()}
                onClick={() => setComment("")}
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Time Dialog */}
      {showTimeDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-sm rounded-xl bg-white dark:bg-slate-900 p-6 shadow-xl">
            <h2 className="text-lg font-semibold dark:text-white mb-1">
              {t.tasks.timeSpent}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
              {t.tasks.timeSpentQuestion}
            </p>
            <div className="flex gap-4 mb-6">
              <div className="flex-1 space-y-1">
                <label className="text-sm text-slate-600 dark:text-slate-400">
                  {t.tasks.hours}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min="0"
                    max="23"
                    value={hours}
                    onChange={(e) => setHours(e.target.value)}
                    className="w-20 h-10 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white px-3 text-center text-lg font-semibold"
                  />
                  <Clock className="h-4 w-4 text-slate-400" />
                </div>
              </div>
              <div className="flex-1 space-y-1">
                <label className="text-sm text-slate-600 dark:text-slate-400">
                  {t.tasks.minutes}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    min="0"
                    max="59"
                    value={minutes}
                    onChange={(e) => setMinutes(e.target.value)}
                    className="w-20 h-10 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 dark:text-white px-3 text-center text-lg font-semibold"
                  />
                  <Clock className="h-4 w-4 text-slate-400" />
                </div>
              </div>
            </div>
            <div className="flex gap-3 justify-end">
              <Button variant="outline" onClick={() => setShowTimeDialog(false)}>
                {t.cancel}
              </Button>
              <Button onClick={handleSaveTime}>
                <CheckCircle className="h-4 w-4" />
                Concluir Tarefa
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
