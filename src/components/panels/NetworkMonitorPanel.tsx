
import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Activity, Download, Upload, Users, Clock } from "lucide-react";

interface NetworkStats {
  bytesIn: number;
  bytesOut: number;
  packetsIn: number;
  packetsOut: number;
  connections: number;
  uptime: string;
  bandwidth: {
    in: string;
    out: string;
  };
}

const NetworkMonitorPanel = () => {
  const [stats, setStats] = useState<NetworkStats>({
    bytesIn: 0,
    bytesOut: 0,
    packetsIn: 0,
    packetsOut: 0,
    connections: 0,
    uptime: "00:00:00",
    bandwidth: {
      in: "0 KB/s",
      out: "0 KB/s"
    }
  });

  const [isMonitoring, setIsMonitoring] = useState(true);

  useEffect(() => {
    if (!isMonitoring) return;

    const interval = setInterval(() => {
      setStats(prev => {
        const newBytesIn = prev.bytesIn + Math.floor(Math.random() * 10000);
        const newBytesOut = prev.bytesOut + Math.floor(Math.random() * 5000);
        
        return {
          ...prev,
          bytesIn: newBytesIn,
          bytesOut: newBytesOut,
          packetsIn: prev.packetsIn + Math.floor(Math.random() * 100),
          packetsOut: prev.packetsOut + Math.floor(Math.random() * 50),
          connections: Math.floor(Math.random() * 10) + 1,
          bandwidth: {
            in: `${(Math.random() * 500 + 100).toFixed(1)} KB/s`,
            out: `${(Math.random() * 200 + 50).toFixed(1)} KB/s`
          }
        };
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isMonitoring]);

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Activity className="h-5 w-5 text-green-600" />
            <span>Monitoramento de Rede em Tempo Real</span>
          </div>
          <Badge variant={isMonitoring ? "default" : "secondary"}>
            {isMonitoring ? "Ativo" : "Pausado"}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {/* Bytes Recebidos */}
          <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
            <Download className="h-6 w-6 text-blue-600" />
            <div>
              <p className="text-xs text-gray-600">Recebidos</p>
              <p className="font-semibold text-sm text-blue-800">{formatBytes(stats.bytesIn)}</p>
              <p className="text-xs text-gray-500">{stats.bandwidth.in}</p>
            </div>
          </div>

          {/* Bytes Enviados */}
          <div className="flex items-center space-x-3 p-3 bg-green-50 rounded-lg">
            <Upload className="h-6 w-6 text-green-600" />
            <div>
              <p className="text-xs text-gray-600">Enviados</p>
              <p className="font-semibold text-sm text-green-800">{formatBytes(stats.bytesOut)}</p>
              <p className="text-xs text-gray-500">{stats.bandwidth.out}</p>
            </div>
          </div>

          {/* Pacotes Recebidos */}
          <div className="flex items-center space-x-3 p-3 bg-purple-50 rounded-lg">
            <Download className="h-6 w-6 text-purple-600" />
            <div>
              <p className="text-xs text-gray-600">Pacotes In</p>
              <p className="font-semibold text-sm text-purple-800">{stats.packetsIn.toLocaleString()}</p>
            </div>
          </div>

          {/* Pacotes Enviados */}
          <div className="flex items-center space-x-3 p-3 bg-orange-50 rounded-lg">
            <Upload className="h-6 w-6 text-orange-600" />
            <div>
              <p className="text-xs text-gray-600">Pacotes Out</p>
              <p className="font-semibold text-sm text-orange-800">{stats.packetsOut.toLocaleString()}</p>
            </div>
          </div>

          {/* Conexões */}
          <div className="flex items-center space-x-3 p-3 bg-red-50 rounded-lg">
            <Users className="h-6 w-6 text-red-600" />
            <div>
              <p className="text-xs text-gray-600">Conexões</p>
              <p className="font-semibold text-sm text-red-800">{stats.connections}</p>
              <p className="text-xs text-gray-500">Ativas</p>
            </div>
          </div>

          {/* Tempo de Atividade */}
          <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
            <Clock className="h-6 w-6 text-gray-600" />
            <div>
              <p className="text-xs text-gray-600">Uptime</p>
              <p className="font-semibold text-sm text-gray-800">{stats.uptime}</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default NetworkMonitorPanel;
