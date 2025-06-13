
import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LogsConfig } from "@/types/monaConfig";

interface LogsConfigFormProps {
  config: LogsConfig;
  onChange: (config: LogsConfig) => void;
}

const LogsConfigForm: React.FC<LogsConfigFormProps> = ({ config, onChange }) => {
  const updateConfig = (field: keyof LogsConfig, value: any) => {
    onChange({
      ...config,
      [field]: value,
    });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-2">
          <Label htmlFor="directory">Log Directory</Label>
          <Input
            id="directory"
            value={config.directory}
            onChange={(e) => updateConfig('directory', e.target.value)}
            placeholder="MonaServer.log"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="maxSize">Max Size (bytes)</Label>
          <Input
            id="maxSize"
            type="number"
            value={config.maxSize}
            onChange={(e) => updateConfig('maxSize', parseInt(e.target.value) || 0)}
            placeholder="1000000"
          />
          <p className="text-sm text-gray-500">0 = unlimited size</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="rotation">Rotation Files</Label>
          <Input
            id="rotation"
            type="number"
            value={config.rotation}
            onChange={(e) => updateConfig('rotation', parseInt(e.target.value) || 1)}
            placeholder="10"
          />
          <p className="text-sm text-gray-500">Number of log files to preserve</p>
        </div>
      </div>
    </div>
  );
};

export default LogsConfigForm;
