
import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Server, Activity, Users, Clock, Cpu, MemoryStick } from "lucide-react";

interface ServerStatus {
  name: string;
  enabled: boolean;
  port: number;
  connections: number;
  isRunning: boolean;
}

interface SystemResources {
  cpuUsage: number;
  memoryUsage: number;
  memoryTotal: number;
  memoryUsed: number;
}

const DashboardPanel = () => {
  const [serverStatuses, setServerStatuses] = useState<ServerStatus[]>([
    { name: "HTTP", enabled: true, port: 80, connections: 12, isRunning: true },
    { name: "HTTPS", enabled: true, port: 443, connections: 8, isRunning: true },
    { name: "RTMP", enabled: true, port: 1935, connections: 3, isRunning: true },
    { name: "SRT", enabled: true, port: 9710, connections: 5, isRunning: true },
    { name: "RTMFP", enabled: false, port: 1935, connections: 0, isRunning: false },
  ]);

  const [systemResources, setSystemResources] = useState<SystemResources>({
    cpuUsage: 25,
    memoryUsage: 45,
    memoryTotal: 8192,
    memoryUsed: 3686,
  });

  useEffect(() => {
    // Simular atualizações em tempo real dos recursos do sistema
    const interval = setInterval(() => {
      setSystemResources(prev => ({
        ...prev,
        cpuUsage: Math.max(10, Math.min(90, prev.cpuUsage + (Math.random() - 0.5) * 10)),
        memoryUsage: Math.max(20, Math.min(80, prev.memoryUsage + (Math.random() - 0.5) * 5)),
        memoryUsed: Math.floor(prev.memoryTotal * prev.memoryUsage / 100),
      }));

      setServerStatuses(prev => prev.map(server => ({
        ...server,
        connections: Math.max(0, server.connections + Math.floor((Math.random() - 0.5) * 4))
      })));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6">
      {/* Status dos Serviços */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Server className="h-5 w-5 text-blue-600" />
            <span>Status dos Serviços</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {serverStatuses.map((server) => (
              <div
                key={server.name}
                className={`p-4 rounded-lg border-2 ${
                  server.isRunning && server.enabled
                    ? "border-green-200 bg-green-50"
                    : "border-gray-200 bg-gray-50"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold">{server.name}</span>
                  <Badge
                    variant={server.isRunning && server.enabled ? "default" : "secondary"}
                  >
                    {server.isRunning && server.enabled ? "Ativo" : "Inativo"}
                  </Badge>
                </div>
                <p className="text-sm text-gray-600">Porta: {server.port}</p>
                <div className="flex items-center space-x-1 mt-1">
                  <Users className="h-3 w-3 text-gray-500" />
                  <span className="text-xs text-gray-500">{server.connections} conexões</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Uso de Recursos */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Cpu className="h-5 w-5 text-orange-600" />
              <span>Uso de CPU</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Progress value={systemResources.cpuUsage} className="h-3" />
              <div className="flex justify-between text-sm">
                <span>Uso atual</span>
                <span className="font-semibold">{systemResources.cpuUsage.toFixed(1)}%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MemoryStick className="h-5 w-5 text-purple-600" />
              <span>Uso de Memória</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Progress value={systemResources.memoryUsage} className="h-3" />
              <div className="flex justify-between text-sm">
                <span>
                  {systemResources.memoryUsed} MB / {systemResources.memoryTotal} MB
                </span>
                <span className="font-semibold">{systemResources.memoryUsage.toFixed(1)}%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DashboardPanel;
