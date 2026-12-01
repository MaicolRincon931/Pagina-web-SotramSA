import { useRequireAuth } from "../../hooks/useRequireAuth";
import { useQuery } from "@tanstack/react-query";
import { getPqrs } from "../../api/PQRSApi";

import { useState } from "react";
import PQRSAdminTable from "../../components/pqrs/PqrsAdminTable";
import type { PqrsResponse } from "../../types";

export default function PQRSAdmin() {
    useRequireAuth();
    const [page, setPage] = useState(1);
    const { data, isLoading, isError, error } = useQuery<PqrsResponse>({
        queryKey: ["pqrs", page],
        queryFn: () => getPqrs(page)
    });
    if (isLoading) return <p className="text-center">Cargando...</p>;
    if (isError) return <p className="text-center text-red-500">Error: {error.message}</p>;
    if (!data) return <p className="text-center">Sin datos para mostrar.</p>;
    return (
        <PQRSAdminTable
            data={data.pqrs}
            page={page}
            setPage={setPage}
            totalPages={data.totalPages}
        />
    );
}
