
import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Monitor, Radio, Volume2, Video, Wifi } from "lucide-react";

interface SignalInfo {
  protocol: string;
  resolution: string;
  audioCodec: string;
  videoCodec: string;
  bitrate: string;
  isActive: boolean;
  source: string;
}

const SignalPreviewPanel = () => {
  const [signalInfo, setSignalInfo] = useState<SignalInfo>({
    protocol: "RTMP",
    resolution: "1920x1080@30fps",
    audioCodec: "AAC 48kHz",
    videoCodec: "H.264",
    bitrate: "2.5 Mbps",
    isActive: true,
    source: "OBS Studio"
  });

  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    // Simular conexão de sinal
    const interval = setInterval(() => {
      setIsConnected(prev => !prev);
      if (Math.random() > 0.7) {
        setSignalInfo(prev => ({
          ...prev,
          bitrate: `${(Math.random() * 3 + 1).toFixed(1)} Mbps`,
          isActive: Math.random() > 0.2
        }));
      }
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Monitor className="h-5 w-5 text-blue-600" />
          <span>Visualização do Sinal de Entrada</span>
          <Badge 
            variant={signalInfo.isActive ? "default" : "secondary"}
            className={`ml-2 ${isConnected ? 'animate-pulse' : ''}`}
          >
            {signalInfo.isActive ? "Ativo" : "Inativo"}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Protocol Info */}
          <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg">
            <Radio className="h-8 w-8 text-blue-600" />
            <div>
              <p className="text-sm text-gray-600">Protocolo</p>
              <p className="font-semibold text-blue-800">{signalInfo.protocol}</p>
              <p className="text-xs text-gray-500">{signalInfo.source}</p>
            </div>
          </div>

          {/* Video Info */}
          <div className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg">
            <Video className="h-8 w-8 text-green-600" />
            <div>
              <p className="text-sm text-gray-600">Vídeo</p>
              <p className="font-semibold text-green-800">{signalInfo.resolution}</p>
              <p className="text-xs text-gray-500">{signalInfo.videoCodec}</p>
            </div>
          </div>

          {/* Audio Info */}
          <div className="flex items-center space-x-3 p-4 bg-purple-50 rounded-lg">
            <Volume2 className="h-8 w-8 text-purple-600" />
            <div>
              <p className="text-sm text-gray-600">Áudio</p>
              <p className="font-semibold text-purple-800">{signalInfo.audioCodec}</p>
              <p className="text-xs text-gray-500">Stereo</p>
            </div>
          </div>

          {/* Bitrate Info */}
          <div className="flex items-center space-x-3 p-4 bg-orange-50 rounded-lg">
            <Wifi className="h-8 w-8 text-orange-600" />
            <div>
              <p className="text-sm text-gray-600">Taxa de Bits</p>
              <p className="font-semibold text-orange-800">{signalInfo.bitrate}</p>
              <p className="text-xs text-gray-500">Taxa atual</p>
            </div>
          </div>
        </div>

        {!signalInfo.isActive && (
          <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-yellow-800 text-sm">
              <strong>Atenção:</strong> Nenhum sinal de entrada detectado. Verifique se o streaming está ativo.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default SignalPreviewPanel;
