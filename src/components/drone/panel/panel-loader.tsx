"use client";
import React, { useState } from "react";
import { MultiStepLoader as Loader } from "@/components/ui/multi-step-loader";
import { IconSquareRoundedX } from "@tabler/icons-react";

const loadingStates = [
  {
    text: "Identificando serviço"
  },
  {
    text: "Preparando protocolos para conexão",
  },
  {
    text: "Estabelecendo conexão com o drone",
  },
  {
    text: "Obtendo informações atualizadas",
  },
  {
    text: "Obtendo localização em tempo real",
  },
  {
    text: "Conectando nas câmeras",
  },
  {
    text: "Tudo pronto!",
  }
];

export function PanelLoader() {
  const [loading, setLoading] = useState(true);
  return (
    <div className="flex items-center justify-center">
      {/* Core Loader Modal */}
      <Loader loadingStates={loadingStates} loading={loading} duration={2000} />
    </div>
  );
}
