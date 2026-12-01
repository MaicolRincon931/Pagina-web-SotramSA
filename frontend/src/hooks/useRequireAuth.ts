import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export function useRequireAuth() {
  const navigate = useNavigate();
  useEffect(() => {
    const check = async () => {
      const res = await fetch("/auth/check", { credentials: "include" });
      if (!res.ok) {
        navigate("/login");
      }
    };
    check();
    // eslint-disable-next-line
  }, []);
}
