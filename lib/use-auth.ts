"use client";

import { useCallback, useEffect, useState } from "react";
import { getCurrentUser, logOut as logOutStorage } from "./auth";

export function useAuth() {
  const [user, setUser] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    setUser(getCurrentUser());
    setChecked(true);
  }, []);

  const refresh = useCallback(() => {
    setUser(getCurrentUser());
  }, []);

  const logOut = useCallback(() => {
    logOutStorage();
    setUser(null);
  }, []);

  return { user, checked, refresh, logOut };
}
