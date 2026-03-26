"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowLeft, Save } from "lucide-react";
import Link from "next/link";

export default function NewTaskPage() {
  const { t } = useLanguage();
  const router = useRouter();
  const [recurring, setRecurring] = useState(false);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    type: "",
    responsibleName: "",
    responsibleEmail: "",
    companyCode: "",
    department: "",
    priority: "",
    status: "pending",
    dueDate: "",
    recurrenceType: "monthly",
    recurrenceDay: "",
  });

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    // Aqui vai a lógica de salvar no Supabase (próxima fase)
    await new Promise((r) => setTimeout(r, 1000));
    setSaving(false);
    router.push("/tasks");
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/tasks">
          <Button variant="ghost" size="icon">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          {t.tasks.newTask}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Informações básicas */}
        <Card>
          <CardHeader>
            <CardTitle>Informações Básicas</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">{t.tasks.taskTitle} *</Label>
              <Input
                id="title"
                placeholder={t.tasks.taskTitlePlaceholder}
                value={form.title}
                onChange={(e) => handleChange("title", e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">{t.tasks.description}</Label>
              <Textarea
                id="description"
                placeholder={t.tasks.descriptionPlaceholder}
                rows={4}
                value={form.description}
                onChange={(e) => handleChange("description", e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>{t.tasks.type} *</Label>
                <Select
                  value={form.type}
                  onValueChange={(v) => handleChange("type", v)}
                  required
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="closing">{t.tasks.types.closing}</SelectItem>
                    <SelectItem value="daily">{t.tasks.types.daily}</SelectItem>
                    <SelectItem value="project">{t.tasks.types.project}</SelectItem>
                    <SelectItem value="oneTime">{t.tasks.types.oneTime}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>{t.tasks.priority} *</Label>
                <Select
                  value={form.priority}
                  onValueChange={(v) => handleChange("priority", v)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">{t.tasks.priorities.low}</SelectItem>
                    <SelectItem value="medium">{t.tasks.priorities.medium}</SelectItem>
                    <SelectItem value="high">{t.tasks.priorities.high}</SelectItem>
                    <SelectItem value="critical">{t.tasks.priorities.critical}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>{t.tasks.status}</Label>
                <Select
                  value={form.status}
                  onValueChange={(v) => handleChange("status", v)}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pending">{t.tasks.statuses.pending}</SelectItem>
                    <SelectItem value="inProgress">{t.tasks.statuses.inProgress}</SelectItem>
                    <SelectItem value="completed">{t.tasks.statuses.completed}</SelectItem>
                    <SelectItem value="cancelled">{t.tasks.statuses.cancelled}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="dueDate">{t.tasks.dueDate} *</Label>
                <Input
                  id="dueDate"
                  type="date"
                  value={form.dueDate}
                  onChange={(e) => handleChange("dueDate", e.target.value)}
                  required
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Responsável */}
        <Card>
          <CardHeader>
            <CardTitle>{t.tasks.responsible}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="responsibleName">{t.tasks.responsibleName} *</Label>
                <Input
                  id="responsibleName"
                  placeholder="Nome completo"
                  value={form.responsibleName}
                  onChange={(e) => handleChange("responsibleName", e.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="responsibleEmail">{t.tasks.responsibleEmail} *</Label>
                <Input
                  id="responsibleEmail"
                  type="email"
                  placeholder="email@empresa.com"
                  value={form.responsibleEmail}
                  onChange={(e) => handleChange("responsibleEmail", e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="companyCode">{t.tasks.companyCode}</Label>
                <Input
                  id="companyCode"
                  placeholder="EX: EMP001"
                  value={form.companyCode}
                  onChange={(e) => handleChange("companyCode", e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="department">{t.tasks.department}</Label>
                <Input
                  id="department"
                  placeholder="Ex: Financeiro"
                  value={form.department}
                  onChange={(e) => handleChange("department", e.target.value)}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recorrência */}
        <Card>
          <CardHeader>
            <CardTitle>{t.tasks.recurring}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <button
                type="button"
                role="switch"
                aria-checked={recurring}
                onClick={() => setRecurring(!recurring)}
                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                  recurring
                    ? "bg-blue-600"
                    : "bg-slate-200 dark:bg-slate-700"
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
                    recurring ? "translate-x-6" : "translate-x-1"
                  }`}
                />
              </button>
              <Label className="cursor-pointer" onClick={() => setRecurring(!recurring)}>
                Esta tarefa se repete mensalmente
              </Label>
            </div>

            {recurring && (
              <div className="space-y-2 p-4 bg-blue-50 dark:bg-blue-950 rounded-lg">
                <Label htmlFor="recurrenceDay">{t.tasks.recurrenceDay}</Label>
                <Input
                  id="recurrenceDay"
                  placeholder="Ex: D5"
                  value={form.recurrenceDay}
                  onChange={(e) => handleChange("recurrenceDay", e.target.value.toUpperCase())}
                  className="max-w-xs"
                />
                <p className="text-xs text-blue-600 dark:text-blue-400">
                  {t.tasks.recurrenceHelp}
                </p>
                <ul className="text-xs text-slate-500 dark:text-slate-400 space-y-1 mt-2">
                  <li>• D1 = 1º dia útil do mês</li>
                  <li>• D5 = 5º dia útil do mês</li>
                  <li>• D10 = 10º dia útil do mês</li>
                  <li>• (Finais de semana e feriados são pulados automaticamente)</li>
                </ul>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Botões */}
        <div className="flex gap-3 justify-end">
          <Link href="/tasks">
            <Button type="button" variant="outline">
              {t.cancel}
            </Button>
          </Link>
          <Button type="submit" disabled={saving}>
            {saving ? (
              <>Salvando...</>
            ) : (
              <>
                <Save className="h-4 w-4" />
                {t.save}
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
