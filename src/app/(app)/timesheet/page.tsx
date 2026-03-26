"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, TrendingUp } from "lucide-react";

const mockTimeRecords = [
  { id: "1", task: "Relatório Mensal de Vendas", date: "2026-03-25", hours: 2, minutes: 30 },
  { id: "2", task: "Fechamento Financeiro", date: "2026-03-24", hours: 4, minutes: 0 },
  { id: "3", task: "Reunião de Alinhamento", date: "2026-03-23", hours: 1, minutes: 15 },
  { id: "4", task: "Implementação do Novo Sistema", date: "2026-03-22", hours: 3, minutes: 45 },
];

export default function TimesheetPage() {
  const { t } = useLanguage();

  const totalMinutes = mockTimeRecords.reduce(
    (acc, r) => acc + r.hours * 60 + r.minutes,
    0
  );
  const totalHours = Math.floor(totalMinutes / 60);
  const remainingMinutes = totalMinutes % 60;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
        {t.timesheet.title}
      </h1>

      {/* Total */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Card className="border-blue-200 bg-blue-50 dark:border-blue-900 dark:bg-blue-950">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <Clock className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              <div>
                <p className="text-sm text-blue-700 dark:text-blue-300">{t.timesheet.totalHours}</p>
                <p className="text-3xl font-bold text-blue-900 dark:text-blue-100">
                  {totalHours}h {remainingMinutes}min
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <TrendingUp className="h-8 w-8 text-green-500" />
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Registros</p>
                <p className="text-3xl font-bold text-slate-900 dark:text-white">
                  {mockTimeRecords.length}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Records */}
      <Card>
        <CardHeader>
          <CardTitle>{t.timesheet.byTask}</CardTitle>
        </CardHeader>
        <CardContent>
          {mockTimeRecords.length === 0 ? (
            <p className="text-center text-slate-500 py-8">{t.timesheet.noRecords}</p>
          ) : (
            <div className="space-y-3">
              {mockTimeRecords.map((record) => (
                <div
                  key={record.id}
                  className="flex items-center justify-between rounded-lg border border-slate-100 dark:border-slate-800 p-3"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">
                      {record.task}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {new Date(record.date).toLocaleDateString("pt-BR")}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 text-sm font-semibold text-slate-900 dark:text-white">
                    <Clock className="h-4 w-4 text-slate-400" />
                    {record.hours}h {record.minutes}min
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
