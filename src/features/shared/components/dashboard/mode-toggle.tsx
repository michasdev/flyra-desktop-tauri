"use client";

import { Button } from "@shared/components/ui/button";
import { LucideMoon, LucideSun } from "lucide-react";
import { useControllableState } from '@radix-ui/react-use-controllable-state';
import { useCallback, useEffect, useState } from 'react';
import { useTheme } from '@shared/providers/theme.provider';
import { cn } from "@shared/lib/utils";

export type ThemeSwitcherProps = {
  value?: 'light' | 'dark' | 'system';
  onChange?: (theme: 'light' | 'dark' | 'system') => void;
  defaultValue?: 'light' | 'dark' | 'system';
  className?: string;
};

export const ModeToggle = ({
  className,
}: {className?: string}) => {
  const { setTheme, theme } = useTheme()
  return (
    <ModeToggleCore className={className} defaultValue={theme} onChange={setTheme} value={theme} />
  );
}

export const ModeToggleCore = ({
  value,
  onChange,
  defaultValue = 'system',
  className,
}: ThemeSwitcherProps) => {
  const [theme, setTheme] = useControllableState({
    defaultProp: defaultValue,
    prop: value,
    onChange,
  });
  const [mounted, setMounted] = useState(false);

  const handleThemeClick = useCallback(
    (themeKey: 'light' | 'dark' | 'system') => {
      setTheme(themeKey);
    },
    [setTheme]
  );

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <Button
      variant="ghost"
      type="button"
      size="icon"
      className={cn(className, 'px-2')}
      onClick={() => handleThemeClick(theme === "dark" ? "light" : "dark")}
    >
      <LucideSun className="h-[1.2rem] w-[1.2rem] text-foreground dark:hidden" />
      <LucideMoon className="hidden h-[1.2rem] w-[1.2rem] text-foreground dark:block" />
    </Button>
  );
};
