"use client";

import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  const toggle = () => {
    setLanguage(language === "pt" ? "en" : "pt");
  };

  return (
    <Button variant="ghost" size="sm" onClick={toggle} className="font-medium">
      {language === "pt" ? "EN" : "PT"}
    </Button>
  );
}
