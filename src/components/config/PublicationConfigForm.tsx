
import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { PublicationConfig } from "@/types/monaConfig";

interface PublicationConfigFormProps {
  config: PublicationConfig;
  onChange: (config: PublicationConfig) => void;
}

const PublicationConfigForm: React.FC<PublicationConfigFormProps> = ({ config, onChange }) => {
  const updateConfig = (field: keyof PublicationConfig, value: any) => {
    onChange({
      ...config,
      [field]: value,
    });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="server">Nome do Servidor</Label>
          <Input
            id="server"
            value={config.server}
            onChange={(e) => updateConfig('server', e.target.value)}
            placeholder="mona"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="segments">Segmentos HLS</Label>
          <Input
            id="segments"
            type="number"
            value={config.segments}
            onChange={(e) => updateConfig('segments', parseInt(e.target.value) || 0)}
            placeholder="0"
          />
          <p className="text-sm text-gray-500">0 = desabilitado, 4 = padrão para HLS</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="duration">Duração do Segmento</Label>
          <Input
            id="duration"
            type="number"
            value={config.duration}
            onChange={(e) => updateConfig('duration', parseInt(e.target.value) || 0)}
            placeholder="0"
          />
          <p className="text-sm text-gray-500">0 = minimizado para intervalo de key-frame</p>
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <Switch
          id="append"
          checked={config.append}
          onCheckedChange={(checked) => updateConfig('append', checked)}
        />
        <Label htmlFor="append">Anexar às gravações existentes (em vez de sobrescrever)</Label>
      </div>
    </div>
  );
};

export default PublicationConfigForm;
