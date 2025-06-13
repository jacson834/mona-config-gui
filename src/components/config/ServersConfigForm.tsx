
import React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Copy, ExternalLink, Server, Shield, Globe, Radio } from "lucide-react";
import { ServerConfig, SRTConfig, RTMFPConfig } from "@/types/monaConfig";
import { useToast } from "@/hooks/use-toast";

interface ServersConfigFormProps {
  config: {
    HTTP: ServerConfig;
    HTTPS: ServerConfig;
    WS: ServerConfig;
    WSS: ServerConfig;
    STUN: ServerConfig;
    SRT: SRTConfig;
    RTMP: ServerConfig;
    RTMPS: ServerConfig;
    RTMFP: RTMFPConfig;
  };
  serverIP: string;
  onChange: (config: any) => void;
}

const ServersConfigForm: React.FC<ServersConfigFormProps> = ({ config, serverIP, onChange }) => {
  const { toast } = useToast();

  const updateServerConfig = (serverName: string, field: string, value: any) => {
    onChange({
      ...config,
      [serverName]: {
        ...config[serverName as keyof typeof config],
        [field]: value,
      },
    });
  };

  const copyOBSLink = (protocol: string, port: number) => {
    const url = `${protocol.toLowerCase()}://${serverIP}:${port}/live`;
    navigator.clipboard.writeText(url);
    toast({
      title: "Link copiado!",
      description: `URL do ${protocol} copiada para a área de transferência`,
    });
  };

  const isOBSCompatible = (protocol: string) => {
    return ['RTMP', 'RTMPS', 'SRT'].includes(protocol);
  };

  const getProtocolIcon = (protocol: string) => {
    switch (protocol) {
      case 'HTTP':
      case 'HTTPS':
        return Globe;
      case 'WS':
      case 'WSS':
        return Radio;
      case 'RTMP':
      case 'RTMPS':
      case 'SRT':
      case 'RTMFP':
        return Server;
      case 'STUN':
        return Shield;
      default:
        return Server;
    }
  };

  const renderProtocolCard = (protocolName: string, serverConfig: any) => {
    const Icon = getProtocolIcon(protocolName);
    const isOBS = isOBSCompatible(protocolName);

    return (
      <Card key={protocolName} className={`${serverConfig.enabled ? 'border-green-200 bg-green-50' : 'border-gray-200'}`}>
        <CardHeader className="pb-3">
          <CardTitle className="flex items-center justify-between text-lg">
            <div className="flex items-center space-x-2">
              <Icon className="h-5 w-5 text-blue-600" />
              <span>{protocolName}</span>
            </div>
            <div className="flex items-center space-x-2">
              {isOBS && serverConfig.enabled && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => copyOBSLink(protocolName, serverConfig.port)}
                  className="text-xs"
                >
                  <Copy className="h-3 w-3 mr-1" />
                  OBS
                </Button>
              )}
              <Badge variant={serverConfig.enabled ? "default" : "secondary"}>
                {serverConfig.enabled ? "Ativo" : "Inativo"}
              </Badge>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center space-x-2">
            <Switch
              checked={serverConfig.enabled}
              onCheckedChange={(checked) => updateServerConfig(protocolName, 'enabled', checked)}
            />
            <Label>Habilitar servidor {protocolName}</Label>
          </div>

          {serverConfig.enabled && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <Label className="text-xs">Porta</Label>
                  <Input
                    type="number"
                    value={serverConfig.port}
                    onChange={(e) => updateServerConfig(protocolName, 'port', parseInt(e.target.value) || 80)}
                    className="text-sm"
                  />
                </div>
                <div className="space-y-1">
                  <Label className="text-xs">Host</Label>
                  <Input
                    value={serverConfig.host}
                    onChange={(e) => updateServerConfig(protocolName, 'host', e.target.value)}
                    className="text-sm"
                  />
                </div>
              </div>

              {isOBS && (
                <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-blue-800">URL para OBS Studio:</p>
                      <p className="text-xs text-blue-600 font-mono">
                        {protocolName.toLowerCase()}://{serverIP}:{serverConfig.port}/live
                      </p>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => copyOBSLink(protocolName, serverConfig.port)}
                    >
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              )}

              {/* Configurações específicas para SRT */}
              {protocolName === 'SRT' && (
                <div className="space-y-3 pt-2 border-t">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <Label className="text-xs">Latência (ms)</Label>
                      <Input
                        type="number"
                        value={serverConfig.latency}
                        onChange={(e) => updateServerConfig('SRT', 'latency', parseInt(e.target.value) || 120)}
                        className="text-sm"
                      />
                    </div>
                    <div className="space-y-1">
                      <Label className="text-xs">MSS</Label>
                      <Input
                        type="number"
                        value={serverConfig.mss}
                        onChange={(e) => updateServerConfig('SRT', 'mss', parseInt(e.target.value) || 1500)}
                        className="text-sm"
                      />
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={serverConfig.pktdrop}
                      onCheckedChange={(checked) => updateServerConfig('SRT', 'pktdrop', checked)}
                    />
                    <Label className="text-xs">Packet Drop</Label>
                  </div>
                </div>
              )}

              {/* Configurações específicas para RTMFP */}
              {protocolName === 'RTMFP' && (
                <div className="space-y-3 pt-2 border-t">
                  <div className="space-y-1">
                    <Label className="text-xs">Keepalive Peer (segundos)</Label>
                    <Input
                      type="number"
                      value={serverConfig.keepalivePeer}
                      onChange={(e) => updateServerConfig('RTMFP', 'keepalivePeer', parseInt(e.target.value) || 10)}
                      className="text-sm"
                    />
                  </div>
                </div>
              )}

              {/* Configurações específicas para HTTP/HTTPS */}
              {(protocolName === 'HTTP' || protocolName === 'HTTPS') && (
                <div className="space-y-3 pt-2 border-t">
                  <div className="space-y-1">
                    <Label className="text-xs">Timeout (segundos)</Label>
                    <Input
                      type="number"
                      value={serverConfig.timeout || 10}
                      onChange={(e) => updateServerConfig(protocolName, 'timeout', parseInt(e.target.value) || 10)}
                      className="text-sm"
                    />
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={!!serverConfig.index}
                      onCheckedChange={(checked) => updateServerConfig(protocolName, 'index', checked)}
                    />
                    <Label className="text-xs">Habilitar índice de diretório</Label>
                  </div>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 p-4 rounded-lg">
        <p className="text-sm text-blue-800">
          <strong>IP do Servidor:</strong> {serverIP} - Protocolos compatíveis com OBS Studio têm botão de cópia rápida.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Object.entries(config).map(([protocolName, serverConfig]) =>
          renderProtocolCard(protocolName, serverConfig)
        )}
      </div>
    </div>
  );
};

export default ServersConfigForm;
