
import React, { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FileText, Download, Trash2, Pause, Play } from "lucide-react";

interface LogEntry {
  timestamp: string;
  level: "INFO" | "WARN" | "ERROR" | "DEBUG";
  message: string;
}

const LogViewerPanel = () => {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [isPaused, setIsPaused] = useState(false);
  const [autoScroll, setAutoScroll] = useState(true);
  const logContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      const newLog: LogEntry = {
        timestamp: new Date().toLocaleTimeString(),
        level: ["INFO", "WARN", "ERROR", "DEBUG"][Math.floor(Math.random() * 4)] as LogEntry["level"],
        message: [
          "Cliente conectado via RTMP na porta 1935",
          "Publicação 'evento_ao_vivo' iniciada",
          "Novo subscriber para stream 'teste'",
          "Buffer de rede otimizado para SRT",
          "Gravação de stream salva em /data/recordings/",
          "Erro de conexão temporário - reconectando...",
          "TLS certificado validado com sucesso",
          "Limpeza automática de arquivos de log antigos"
        ][Math.floor(Math.random() * 8)]
      };

      setLogs(prev => {
        const newLogs = [...prev, newLog];
        // Manter apenas os últimos 100 logs
        return newLogs.slice(-100);
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [isPaused]);

  useEffect(() => {
    if (autoScroll && logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs, autoScroll]);

  const handleClearLogs = () => {
    setLogs([]);
  };

  const handleDownloadLogs = () => {
    const logContent = logs.map(log => 
      `[${log.timestamp}] ${log.level}: ${log.message}`
    ).join('\n');
    
    const blob = new Blob([logContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `monaserver-logs-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const getLevelColor = (level: LogEntry["level"]) => {
    switch (level) {
      case "ERROR": return "text-red-600";
      case "WARN": return "text-yellow-600";
      case "INFO": return "text-blue-600";
      case "DEBUG": return "text-gray-600";
      default: return "text-gray-600";
    }
  };

  const getLevelBadge = (level: LogEntry["level"]) => {
    switch (level) {
      case "ERROR": return "destructive";
      case "WARN": return "secondary";
      case "INFO": return "default";
      case "DEBUG": return "outline";
      default: return "outline";
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <FileText className="h-5 w-5 text-green-600" />
            <span>Logs em Tempo Real</span>
            <Badge variant="outline">{logs.length} entradas</Badge>
          </div>
          <div className="flex space-x-2">
            <Button
              size="sm"
              variant="outline"
              onClick={() => setIsPaused(!isPaused)}
            >
              {isPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
              {isPaused ? "Retomar" : "Pausar"}
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={handleDownloadLogs}
            >
              <Download className="h-4 w-4" />
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={handleClearLogs}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div
          ref={logContainerRef}
          className="h-64 overflow-y-auto bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm"
          onScroll={(e) => {
            const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
            const isAtBottom = scrollHeight - scrollTop === clientHeight;
            setAutoScroll(isAtBottom);
          }}
        >
          {logs.length === 0 ? (
            <div className="text-gray-500 text-center py-8">
              Aguardando logs do servidor...
            </div>
          ) : (
            logs.map((log, index) => (
              <div key={index} className="mb-1 flex items-start space-x-2">
                <span className="text-gray-400 shrink-0">[{log.timestamp}]</span>
                <Badge 
                  variant={getLevelBadge(log.level) as any}
                  className="shrink-0 text-xs"
                >
                  {log.level}
                </Badge>
                <span className="break-all">{log.message}</span>
              </div>
            ))
          )}
        </div>
        <div className="mt-2 flex items-center justify-between text-sm text-gray-500">
          <span>Auto-scroll: {autoScroll ? "Ativo" : "Inativo"}</span>
          {isPaused && <span className="text-yellow-600">⏸ Logs pausados</span>}
        </div>
      </CardContent>
    </Card>
  );
};

export default LogViewerPanel;
