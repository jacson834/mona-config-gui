
import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { GeneralConfig } from "@/types/monaConfig";

interface GeneralConfigFormProps {
  config: GeneralConfig;
  onChange: (config: GeneralConfig) => void;
}

const GeneralConfigForm: React.FC<GeneralConfigFormProps> = ({ config, onChange }) => {
  const updateConfig = (field: keyof GeneralConfig, value: any) => {
    onChange({
      ...config,
      [field]: value,
    });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="description">Description</Label>
          <Input
            id="description"
            value={config.description}
            onChange={(e) => updateConfig('description', e.target.value)}
            placeholder="Server description"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="cores">CPU Cores</Label>
          <Input
            id="cores"
            type="number"
            value={config.cores}
            onChange={(e) => updateConfig('cores', parseInt(e.target.value) || 0)}
            placeholder="0 for auto-detection"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="wwwDir">WWW Directory</Label>
          <Input
            id="wwwDir"
            value={config.wwwDir}
            onChange={(e) => updateConfig('wwwDir', e.target.value)}
            placeholder="www"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="dataDir">Data Directory</Label>
          <Input
            id="dataDir"
            value={config.dataDir}
            onChange={(e) => updateConfig('dataDir', e.target.value)}
            placeholder="data"
          />
        </div>
      </div>

      <div className="flex items-center space-x-2">
        <Switch
          id="poolBuffers"
          checked={config.poolBuffers}
          onCheckedChange={(checked) => updateConfig('poolBuffers', checked)}
        />
        <Label htmlFor="poolBuffers">Pool Buffers (reuse buffers instead of deleting them)</Label>
      </div>
    </div>
  );
};

export default GeneralConfigForm;
