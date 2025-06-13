
import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NetConfig } from "@/types/monaConfig";

interface NetConfigFormProps {
  config: NetConfig;
  onChange: (config: NetConfig) => void;
}

const NetConfigForm: React.FC<NetConfigFormProps> = ({ config, onChange }) => {
  const updateConfig = (field: keyof NetConfig, value: any) => {
    onChange({
      ...config,
      [field]: value,
    });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-2">
          <Label htmlFor="bufferSize">Tamanho do Buffer</Label>
          <Input
            id="bufferSize"
            type="number"
            value={config.bufferSize}
            onChange={(e) => updateConfig('bufferSize', parseInt(e.target.value) || 65536)}
            placeholder="65536"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="recvBufferSize">Tamanho do Buffer de Recepção</Label>
          <Input
            id="recvBufferSize"
            type="number"
            value={config.recvBufferSize}
            onChange={(e) => updateConfig('recvBufferSize', parseInt(e.target.value) || 65536)}
            placeholder="65536"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="sendBufferSize">Tamanho do Buffer de Envio</Label>
          <Input
            id="sendBufferSize"
            type="number"
            value={config.sendBufferSize}
            onChange={(e) => updateConfig('sendBufferSize', parseInt(e.target.value) || 65536)}
            placeholder="65536"
          />
        </div>
      </div>

      <div className="bg-yellow-50 p-4 rounded-lg">
        <p className="text-sm text-yellow-800">
          <strong>Dica:</strong> Estes valores servem como padrões para todos os servidores de protocolo. Servidores individuais podem sobrescrever essas configurações.
        </p>
      </div>
    </div>
  );
};

export default NetConfigForm;
