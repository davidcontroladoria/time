"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LanguageToggle } from "@/components/LanguageToggle";

export default function SettingsPage() {
  const { t } = useLanguage();

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
        {t.settings.title}
      </h1>

      {/* Aparência */}
      <Card>
        <CardHeader>
          <CardTitle>{t.settings.appearance}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium dark:text-white">{t.settings.theme}</p>
              <p className="text-xs text-slate-500">Claro / Escuro / Sistema</p>
            </div>
            <ThemeToggle />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium dark:text-white">{t.settings.language}</p>
              <p className="text-xs text-slate-500">Português / English</p>
            </div>
            <LanguageToggle />
          </div>
        </CardContent>
      </Card>

      {/* Perfil */}
      <Card>
        <CardHeader>
          <CardTitle>{t.settings.profile}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>{t.settings.name}</Label>
            <Input placeholder="Seu nome" defaultValue="Usuário" />
          </div>
          <div className="space-y-2">
            <Label>{t.settings.email}</Label>
            <Input type="email" placeholder="seu@email.com" defaultValue="usuario@empresa.com" />
          </div>
          <Button>{t.settings.saveSettings}</Button>
        </CardContent>
      </Card>

      {/* Notificações */}
      <Card>
        <CardHeader>
          <CardTitle>{t.settings.notifications}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            { label: t.settings.notifyAssigned, defaultChecked: true },
            { label: t.settings.notifyDueSoon, defaultChecked: true },
            { label: t.settings.notifyOverdue, defaultChecked: true },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between">
              <p className="text-sm dark:text-white">{item.label}</p>
              <button
                role="switch"
                className="relative inline-flex h-6 w-11 items-center rounded-full bg-blue-600 transition-colors"
              >
                <span className="inline-block h-4 w-4 translate-x-6 transform rounded-full bg-white shadow transition-transform" />
              </button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
