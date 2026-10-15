import { createContext, useContext, useState, type ReactNode } from "react";

export type MockRole = "mitra" | "dosen";

type MockSession = {
  role: MockRole;
  selectRole: (role: MockRole) => void;
  signOut: () => void;
};

const MockSessionContext = createContext<MockSession | null>(null);

export function MockSessionProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<MockRole>("mitra");

  return (
    <MockSessionContext.Provider
      value={{ role, selectRole: setRole, signOut: () => setRole("mitra") }}
    >
      {children}
    </MockSessionContext.Provider>
  );
}

export function useMockSession() {
  const session = useContext(MockSessionContext);
  if (!session) throw new Error("useMockSession must be used inside MockSessionProvider");
  return session;
}

export function useMockRole() {
  return useMockSession().role;
}
