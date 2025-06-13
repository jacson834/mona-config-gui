
import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { TLSConfig } from "@/types/monaConfig";

interface TLSConfigFormProps {
  config: TLSConfig;
  onChange: (config: TLSConfig) => void;
}

const TLSConfigForm: React.FC<TLSConfigFormProps> = ({ config, onChange }) => {
  const updateConfig = (field: keyof TLSConfig, value: any) => {
    onChange({
      ...config,
      [field]: value,
    });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="certificat">Certificate File</Label>
          <Input
            id="certificat"
            value={config.certificat}
            onChange={(e) => updateConfig('certificat', e.target.value)}
            placeholder="cert.pem"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="key">Key File</Label>
          <Input
            id="key"
            value={config.key}
            onChange={(e) => updateConfig('key', e.target.value)}
            placeholder="key.pem"
          />
        </div>
      </div>

      <div className="bg-blue-50 p-4 rounded-lg">
        <p className="text-sm text-blue-800">
          <strong>Note:</strong> HTTPS and RTMPS servers will be disabled if TLS certificate and key files are missing.
        </p>
      </div>
    </div>
  );
};

export default TLSConfigForm;
