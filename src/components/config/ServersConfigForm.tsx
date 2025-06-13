
import React from "react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { ServerConfig, SRTConfig, RTMFPConfig } from "@/types/monaConfig";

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
  onChange: (config: any) => void;
}

const ServersConfigForm: React.FC<ServersConfigFormProps> = ({ config, onChange }) => {
  const updateServerConfig = (serverName: string, field: string, value: any) => {
    onChange({
      ...config,
      [serverName]: {
        ...config[serverName as keyof typeof config],
        [field]: value,
      },
    });
  };

  const renderBasicServerConfig = (serverName: string, serverConfig: ServerConfig) => (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Switch
            checked={serverConfig.enabled}
            onCheckedChange={(checked) => updateServerConfig(serverName, 'enabled', checked)}
          />
          <Label>Enable {serverName} Server</Label>
        </div>
        <Badge variant={serverConfig.enabled ? "default" : "secondary"}>
          {serverConfig.enabled ? "Enabled" : "Disabled"}
        </Badge>
      </div>

      {serverConfig.enabled && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="space-y-2">
            <Label>Port</Label>
            <Input
              type="number"
              value={serverConfig.port}
              onChange={(e) => updateServerConfig(serverName, 'port', parseInt(e.target.value) || 80)}
            />
          </div>
          <div className="space-y-2">
            <Label>Host</Label>
            <Input
              value={serverConfig.host}
              onChange={(e) => updateServerConfig(serverName, 'host', e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label>Public Port</Label>
            <Input
              type="number"
              value={serverConfig.publicPort}
              onChange={(e) => updateServerConfig(serverName, 'publicPort', parseInt(e.target.value) || 80)}
            />
          </div>
          <div className="space-y-2">
            <Label>Public Host</Label>
            <Input
              value={serverConfig.publicHost}
              onChange={(e) => updateServerConfig(serverName, 'publicHost', e.target.value)}
            />
          </div>
        </div>
      )}
    </div>
  );

  const renderHTTPServerConfig = (serverName: string, serverConfig: ServerConfig) => (
    <div className="space-y-4">
      {renderBasicServerConfig(serverName, serverConfig)}
      
      {serverConfig.enabled && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Timeout (seconds)</Label>
              <Input
                type="number"
                value={serverConfig.timeout || 10}
                onChange={(e) => updateServerConfig(serverName, 'timeout', parseInt(e.target.value) || 10)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Switch
                checked={!!serverConfig.index}
                onCheckedChange={(checked) => updateServerConfig(serverName, 'index', checked)}
              />
              <Label>Enable directory index</Label>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Switch
                checked={!!serverConfig.rendezVous}
                onCheckedChange={(checked) => updateServerConfig(serverName, 'rendezVous', checked)}
              />
              <Label>Enable RendezVous service</Label>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Switch
                checked={!!serverConfig.crossOriginIsolated}
                onCheckedChange={(checked) => updateServerConfig(serverName, 'crossOriginIsolated', checked)}
              />
              <Label>Cross-Origin Isolated</Label>
            </div>
          </div>
        </>
      )}
    </div>
  );

  const renderSRTServerConfig = (serverConfig: SRTConfig) => (
    <div className="space-y-4">
      {renderBasicServerConfig('SRT', serverConfig)}
      
      {serverConfig.enabled && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <Switch
                checked={serverConfig.pktdrop}
                onCheckedChange={(checked) => updateServerConfig('SRT', 'pktdrop', checked)}
              />
              <Label>Packet Drop</Label>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Encryption Level</Label>
            <Input
              type="number"
              value={serverConfig.encryption}
              onChange={(e) => updateServerConfig('SRT', 'encryption', parseInt(e.target.value) || 0)}
            />
          </div>

          <div className="space-y-2">
            <Label>Passphrase</Label>
            <Input
              type="password"
              value={serverConfig.passphrase}
              onChange={(e) => updateServerConfig('SRT', 'passphrase', e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>Latency (ms)</Label>
            <Input
              type="number"
              value={serverConfig.latency}
              onChange={(e) => updateServerConfig('SRT', 'latency', parseInt(e.target.value) || 120)}
            />
          </div>

          <div className="space-y-2">
            <Label>Peer Latency (ms)</Label>
            <Input
              type="number"
              value={serverConfig.peerlatency}
              onChange={(e) => updateServerConfig('SRT', 'peerlatency', parseInt(e.target.value) || 0)}
            />
          </div>

          <div className="space-y-2">
            <Label>MSS</Label>
            <Input
              type="number"
              value={serverConfig.mss}
              onChange={(e) => updateServerConfig('SRT', 'mss', parseInt(e.target.value) || 1500)}
            />
          </div>
        </div>
      )}
    </div>
  );

  const renderRTMFPServerConfig = (serverConfig: RTMFPConfig) => (
    <div className="space-y-4">
      {renderBasicServerConfig('RTMFP', serverConfig)}
      
      {serverConfig.enabled && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Keepalive Peer (seconds)</Label>
            <Input
              type="number"
              value={serverConfig.keepalivePeer}
              onChange={(e) => updateServerConfig('RTMFP', 'keepalivePeer', parseInt(e.target.value) || 10)}
            />
          </div>

          <div className="space-y-2">
            <Label>Other RTMFP Addresses</Label>
            <Input
              value={serverConfig.addresses}
              onChange={(e) => updateServerConfig('RTMFP', 'addresses', e.target.value)}
              placeholder="Addresses separated by semicolon"
            />
          </div>
        </div>
      )}
    </div>
  );

  return (
    <Accordion type="multiple" className="w-full">
      <AccordionItem value="http">
        <AccordionTrigger className="text-lg font-semibold">
          HTTP Server
          <Badge variant={config.HTTP.enabled ? "default" : "secondary"} className="ml-2">
            {config.HTTP.enabled ? "Enabled" : "Disabled"}
          </Badge>
        </AccordionTrigger>
        <AccordionContent>
          {renderHTTPServerConfig('HTTP', config.HTTP)}
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="https">
        <AccordionTrigger className="text-lg font-semibold">
          HTTPS Server
          <Badge variant={config.HTTPS.enabled ? "default" : "secondary"} className="ml-2">
            {config.HTTPS.enabled ? "Enabled" : "Disabled"}
          </Badge>
        </AccordionTrigger>
        <AccordionContent>
          {renderHTTPServerConfig('HTTPS', config.HTTPS)}
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="ws">
        <AccordionTrigger className="text-lg font-semibold">
          WebSocket Server
          <Badge variant={config.WS.enabled ? "default" : "secondary"} className="ml-2">
            {config.WS.enabled ? "Enabled" : "Disabled"}
          </Badge>
        </AccordionTrigger>
        <AccordionContent>
          {renderBasicServerConfig('WS', config.WS)}
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="wss">
        <AccordionTrigger className="text-lg font-semibold">
          WebSocket SSL Server
          <Badge variant={config.WSS.enabled ? "default" : "secondary"} className="ml-2">
            {config.WSS.enabled ? "Enabled" : "Disabled"}
          </Badge>
        </AccordionTrigger>
        <AccordionContent>
          {renderBasicServerConfig('WSS', config.WSS)}
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="stun">
        <AccordionTrigger className="text-lg font-semibold">
          STUN Server
          <Badge variant={config.STUN.enabled ? "default" : "secondary"} className="ml-2">
            {config.STUN.enabled ? "Enabled" : "Disabled"}
          </Badge>
        </AccordionTrigger>
        <AccordionContent>
          {renderBasicServerConfig('STUN', config.STUN)}
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="srt">
        <AccordionTrigger className="text-lg font-semibold">
          SRT Server
          <Badge variant={config.SRT.enabled ? "default" : "secondary"} className="ml-2">
            {config.SRT.enabled ? "Enabled" : "Disabled"}
          </Badge>
        </AccordionTrigger>
        <AccordionContent>
          {renderSRTServerConfig(config.SRT)}
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="rtmp">
        <AccordionTrigger className="text-lg font-semibold">
          RTMP Server
          <Badge variant={config.RTMP.enabled ? "default" : "secondary"} className="ml-2">
            {config.RTMP.enabled ? "Enabled" : "Disabled"}
          </Badge>
        </AccordionTrigger>
        <AccordionContent>
          {renderBasicServerConfig('RTMP', config.RTMP)}
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="rtmps">
        <AccordionTrigger className="text-lg font-semibold">
          RTMPS Server
          <Badge variant={config.RTMPS.enabled ? "default" : "secondary"} className="ml-2">
            {config.RTMPS.enabled ? "Enabled" : "Disabled"}
          </Badge>
        </AccordionTrigger>
        <AccordionContent>
          {renderBasicServerConfig('RTMPS', config.RTMPS)}
        </AccordionContent>
      </AccordionItem>

      <AccordionItem value="rtmfp">
        <AccordionTrigger className="text-lg font-semibold">
          RTMFP Server
          <Badge variant={config.RTMFP.enabled ? "default" : "secondary"} className="ml-2">
            {config.RTMFP.enabled ? "Enabled" : "Disabled"}
          </Badge>
        </AccordionTrigger>
        <AccordionContent>
          {renderRTMFPServerConfig(config.RTMFP)}
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
};

export default ServersConfigForm;
