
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
          <Label htmlFor="bufferSize">Buffer Size</Label>
          <Input
            id="bufferSize"
            type="number"
            value={config.bufferSize}
            onChange={(e) => updateConfig('bufferSize', parseInt(e.target.value) || 65536)}
            placeholder="65536"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="recvBufferSize">Receive Buffer Size</Label>
          <Input
            id="recvBufferSize"
            type="number"
            value={config.recvBufferSize}
            onChange={(e) => updateConfig('recvBufferSize', parseInt(e.target.value) || 65536)}
            placeholder="65536"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="sendBufferSize">Send Buffer Size</Label>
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
          <strong>Tip:</strong> These values serve as defaults for all protocol servers. Individual servers can override these settings.
        </p>
      </div>
    </div>
  );
};

export default NetConfigForm;
