"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { RefreshCw, Calendar } from "lucide-react";

const mockRecurring = [
  {
    id: "1",
    title: "Relatório Mensal de Vendas",
    recurrenceDay: "D5",
    nextDue: "2026-04-07",
    department: "Comercial",
    responsible: "João Silva",
    status: "active",
  },
  {
    id: "2",
    title: "Fechamento Financeiro",
    recurrenceDay: "D3",
    nextDue: "2026-04-04",
    department: "Financeiro",
    responsible: "Maria Santos",
    status: "active",
  },
];

export default function RecurringPage() {
  const { t } = useLanguage();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
        {t.nav.recurring}
      </h1>

      <Card>
        <CardHeader>
          <CardTitle>Tarefas com Recorrência Mensal</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockRecurring.map((task) => (
              <div
                key={task.id}
                className="flex items-start justify-between rounded-lg border border-slate-100 dark:border-slate-800 p-4"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 rounded-lg bg-blue-100 dark:bg-blue-950 p-2">
                    <RefreshCw className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">
                      {task.title}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {task.responsible} · {task.department}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                        <Calendar className="h-3.5 w-3.5" />
                        Próximo: {new Date(task.nextDue).toLocaleDateString("pt-BR")}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <Badge variant="default" className="text-xs">
                    {task.recurrenceDay}
                  </Badge>
                  <span className="text-xs text-green-600 dark:text-green-400 font-medium">
                    Ativo
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Explicação */}
      <Card className="border-blue-200 bg-blue-50 dark:border-blue-900 dark:bg-blue-950">
        <CardContent className="p-4">
          <h3 className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-2">
            Como funciona a recorrência?
          </h3>
          <ul className="text-sm text-blue-700 dark:text-blue-300 space-y-1">
            <li>• <strong>D1</strong> = 1º dia útil do mês</li>
            <li>• <strong>D5</strong> = 5º dia útil do mês</li>
            <li>• Finais de semana e feriados são pulados automaticamente</li>
            <li>• Quando uma tarefa é concluída, a próxima é criada automaticamente</li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
