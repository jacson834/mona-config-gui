
import React, { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Server, Settings, FileText, Shield, Globe, Radio, Monitor, Activity } from "lucide-react";
import GeneralConfigForm from "./config/GeneralConfigForm";
import LogsConfigForm from "./config/LogsConfigForm";
import TLSConfigForm from "./config/TLSConfigForm";
import NetConfigForm from "./config/NetConfigForm";
import PublicationConfigForm from "./config/PublicationConfigForm";
import ServersConfigForm from "./config/ServersConfigForm";
import SignalPreviewPanel from "./panels/SignalPreviewPanel";
import NetworkMonitorPanel from "./panels/NetworkMonitorPanel";
import DashboardPanel from "./dashboard/DashboardPanel";
import ActivePublicationsPanel from "./dashboard/ActivePublicationsPanel";
import LogViewerPanel from "./dashboard/LogViewerPanel";
import PublicationManagerPanel from "./publications/PublicationManagerPanel";
import { MonaServerConfig } from "@/types/monaConfig";

const MonaServerGUI = () => {
  const [config, setConfig] = useState<MonaServerConfig>({
    general: {
      description: "MonaServer",
      cores: 0,
      poolBuffers: true,
      wwwDir: "www",
      dataDir: "data",
    },
    logs: {
      directory: "MonaServer.log",
      maxSize: 1000000,
      rotation: 10,
    },
    tls: {
      certificat: "cert.pem",
      key: "key.pem",
    },
    net: {
      bufferSize: 65536,
      recvBufferSize: 65536,
      sendBufferSize: 65536,
    },
    publication: {
      server: "mona",
      segments: 0,
      duration: 0,
      append: false,
    },
    servers: {
      HTTP: {
        enabled: true,
        port: 80,
        host: "0.0.0.0",
        publicPort: 80,
        publicHost: "127.0.0.1",
        timeout: 10,
        index: true,
        rendezVous: false,
        crossOriginIsolated: false,
      },
      HTTPS: {
        enabled: true,
        port: 443,
        host: "0.0.0.0",
        publicPort: 443,
        publicHost: "127.0.0.1",
        timeout: 10,
        index: true,
        rendezVous: false,
        crossOriginIsolated: false,
      },
      WS: {
        enabled: true,
        port: 80,
        host: "0.0.0.0",
        publicPort: 80,
        publicHost: "127.0.0.1",
        timeout: 80,
      },
      WSS: {
        enabled: true,
        port: 443,
        host: "0.0.0.0",
        publicPort: 443,
        publicHost: "127.0.0.1",
        timeout: 80,
      },
      STUN: {
        enabled: false,
        port: 3478,
        host: "0.0.0.0",
        publicPort: 3478,
        publicHost: "127.0.0.1",
      },
      SRT: {
        enabled: true,
        port: 9710,
        host: "0.0.0.0",
        publicPort: 9710,
        publicHost: "127.0.0.1",
        pktdrop: true,
        encryption: 0,
        passphrase: "",
        latency: 120,
        peerlatency: 0,
        mss: 1500,
        overheadbw: 25,
        maxbw: -1,
      },
      RTMP: {
        enabled: true,
        port: 1935,
        host: "0.0.0.0",
        publicPort: 1935,
        publicHost: "127.0.0.1",
        timeout: 60,
      },
      RTMPS: {
        enabled: true,
        port: 8443,
        host: "0.0.0.0",
        publicPort: 8443,
        publicHost: "127.0.0.1",
        timeout: 60,
      },
      RTMFP: {
        enabled: true,
        port: 1935,
        host: "0.0.0.0",
        publicPort: 1935,
        publicHost: "127.0.0.1",
        keepalivePeer: 10,
        addresses: "",
      },
    },
  });

  const [serverStatus] = useState("parado");
  const [serverIP, setServerIP] = useState("192.168.1.100");

  useEffect(() => {
    // Simular detecção do IP da máquina
    const detectIP = async () => {
      try {
        // Em um ambiente real, isso seria detectado automaticamente
        setServerIP("192.168.1.100");
      } catch (error) {
        console.log("Erro ao detectar IP:", error);
      }
    };
    detectIP();
  }, []);

  const updateConfig = (section: keyof MonaServerConfig, newConfig: any) => {
    setConfig(prev => ({
      ...prev,
      [section]: newConfig,
    }));
  };

  const generateConfigFile = () => {
    console.log("Configuração gerada:", config);
    // Aqui seria implementada a lógica para gerar o arquivo .ini
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto p-6">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Server className="h-8 w-8 text-blue-600" />
                <h1 className="text-3xl font-bold text-gray-900">Configuração do Mona Server</h1>
              </div>
              <Badge variant={serverStatus === "executando" ? "default" : "secondary"} className="text-sm">
                {serverStatus === "executando" ? "Executando" : "Parado"}
              </Badge>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline" onClick={generateConfigFile}>
                <FileText className="h-4 w-4 mr-2" />
                Exportar Config
              </Button>
              <Button>
                <Server className="h-4 w-4 mr-2" />
                Iniciar Servidor
              </Button>
            </div>
          </div>
          <p className="text-gray-600 mt-2">
            Configure seu Mona Server com esta interface intuitiva
          </p>
        </div>

        {/* Signal Preview Panel */}
        <div className="mb-6">
          <SignalPreviewPanel />
        </div>

        {/* Configuration Tabs */}
        <Tabs defaultValue="general" className="space-y-6">
          <TabsList className="grid w-full grid-cols-6 lg:grid-cols-6">
            <TabsTrigger value="general" className="flex items-center space-x-2">
              <Settings className="h-4 w-4" />
              <span className="hidden sm:inline">Geral</span>
            </TabsTrigger>
            <TabsTrigger value="logs" className="flex items-center space-x-2">
              <FileText className="h-4 w-4" />
              <span className="hidden sm:inline">Logs</span>
            </TabsTrigger>
            <TabsTrigger value="tls" className="flex items-center space-x-2">
              <Shield className="h-4 w-4" />
              <span className="hidden sm:inline">TLS</span>
            </TabsTrigger>
            <TabsTrigger value="network" className="flex items-center space-x-2">
              <Globe className="h-4 w-4" />
              <span className="hidden sm:inline">Rede</span>
            </TabsTrigger>
            <TabsTrigger value="publication" className="flex items-center space-x-2">
              <Radio className="h-4 w-4" />
              <span className="hidden sm:inline">Publicação</span>
            </TabsTrigger>
            <TabsTrigger value="servers" className="flex items-center space-x-2">
              <Server className="h-4 w-4" />
              <span className="hidden sm:inline">Servidores</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="general">
            <Card>
              <CardHeader>
                <CardTitle>Configurações Gerais</CardTitle>
                <CardDescription>
                  Configurações básicas do servidor e alocação de recursos
                </CardDescription>
              </CardHeader>
              <CardContent>
                <GeneralConfigForm 
                  config={config.general} 
                  onChange={(newConfig) => updateConfig('general', newConfig)} 
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="logs">
            <Card>
              <CardHeader>
                <CardTitle>Configuração de Logs</CardTitle>
                <CardDescription>
                  Configure as definições de arquivos de log e políticas de rotação
                </CardDescription>
              </CardHeader>
              <CardContent>
                <LogsConfigForm 
                  config={config.logs} 
                  onChange={(newConfig) => updateConfig('logs', newConfig)} 
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="tls">
            <Card>
              <CardHeader>
                <CardTitle>Configuração TLS</CardTitle>
                <CardDescription>
                  Caminhos dos arquivos de certificado e chave SSL/TLS
                </CardDescription>
              </CardHeader>
              <CardContent>
                <TLSConfigForm 
                  config={config.tls} 
                  onChange={(newConfig) => updateConfig('tls', newConfig)} 
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="network">
            <Card>
              <CardHeader>
                <CardTitle>Configuração de Rede</CardTitle>
                <CardDescription>
                  Tamanhos de buffer de socket e parâmetros de rede
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <NetConfigForm 
                    config={config.net} 
                    onChange={(newConfig) => updateConfig('net', newConfig)} 
                  />
                  <NetworkMonitorPanel />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="publication">
            <Card>
              <CardHeader>
                <CardTitle>Configuração de Publicação</CardTitle>
                <CardDescription>
                  Configurações de stream de mídia e publicação
                </CardDescription>
              </CardHeader>
              <CardContent>
                <PublicationConfigForm 
                  config={config.publication} 
                  onChange={(newConfig) => updateConfig('publication', newConfig)} 
                />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="servers">
            <Card>
              <CardHeader>
                <CardTitle>Protocolos de Servidor</CardTitle>
                <CardDescription>
                  Configure servidores de protocolo individuais (HTTP, RTMP, SRT, etc.)
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ServersConfigForm 
                  config={config.servers} 
                  serverIP={serverIP}
                  onChange={(newConfig) => updateConfig('servers', newConfig)} 
                />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default MonaServerGUI;
