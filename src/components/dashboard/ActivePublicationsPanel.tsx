
import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Radio, Users, Clock, Play, Square, RotateCcw } from "lucide-react";

interface ActivePublication {
  id: string;
  name: string;
  protocol: string;
  startTime: Date;
  publishers: number;
  subscribers: number;
  status: "active" | "stopping" | "error";
  bitrate: string;
}

const ActivePublicationsPanel = () => {
  const [publications, setPublications] = useState<ActivePublication[]>([
    {
      id: "1",
      name: "evento_ao_vivo",
      protocol: "RTMP",
      startTime: new Date(Date.now() - 3600000), // 1 hora atrás
      publishers: 1,
      subscribers: 45,
      status: "active",
      bitrate: "2.5 Mbps"
    },
    {
      id: "2", 
      name: "stream_teste",
      protocol: "SRT",
      startTime: new Date(Date.now() - 1800000), // 30 min atrás
      publishers: 1,
      subscribers: 12,
      status: "active",
      bitrate: "1.8 Mbps"
    }
  ]);

  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
      
      // Simular mudanças nas publicações
      setPublications(prev => prev.map(pub => ({
        ...pub,
        subscribers: Math.max(0, pub.subscribers + Math.floor((Math.random() - 0.5) * 6)),
        bitrate: `${(parseFloat(pub.bitrate) + (Math.random() - 0.5) * 0.5).toFixed(1)} Mbps`
      })));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatDuration = (startTime: Date): string => {
    const diff = currentTime.getTime() - startTime.getTime();
    const hours = Math.floor(diff / 3600000);
    const minutes = Math.floor((diff % 3600000) / 60000);
    const seconds = Math.floor((diff % 60000) / 1000);
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleStopPublication = (id: string) => {
    setPublications(prev => prev.map(pub => 
      pub.id === id ? { ...pub, status: "stopping" as const } : pub
    ));
    // Simular parada após 2 segundos
    setTimeout(() => {
      setPublications(prev => prev.filter(pub => pub.id !== id));
    }, 2000);
  };

  const handleRestartPublication = (id: string) => {
    setPublications(prev => prev.map(pub => 
      pub.id === id ? { ...pub, status: "active" as const, startTime: new Date() } : pub
    ));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Radio className="h-5 w-5 text-green-600" />
          <span>Publicações Ativas</span>
          <Badge variant="outline">{publications.length} streams</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {publications.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Radio className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>Nenhuma publicação ativa no momento</p>
          </div>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>Protocolo</TableHead>
                <TableHead>Tempo no Ar</TableHead>
                <TableHead>Publishers</TableHead>
                <TableHead>Subscribers</TableHead>
                <TableHead>Bitrate</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Ações</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {publications.map((pub) => (
                <TableRow key={pub.id}>
                  <TableCell className="font-medium">{pub.name}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{pub.protocol}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-3 w-3 text-gray-500" />
                      <span className="font-mono text-sm">{formatDuration(pub.startTime)}</span>
                    </div>
                  </TableCell>
                  <TableCell>{pub.publishers}</TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-1">
                      <Users className="h-3 w-3 text-gray-500" />
                      <span>{pub.subscribers}</span>
                    </div>
                  </TableCell>
                  <TableCell className="font-mono text-sm">{pub.bitrate}</TableCell>
                  <TableCell>
                    <Badge 
                      variant={
                        pub.status === "active" ? "default" : 
                        pub.status === "stopping" ? "secondary" : "destructive"
                      }
                    >
                      {pub.status === "active" ? "Ativo" : 
                       pub.status === "stopping" ? "Parando..." : "Erro"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex space-x-1">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleStopPublication(pub.id)}
                        disabled={pub.status === "stopping"}
                      >
                        <Square className="h-3 w-3" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleRestartPublication(pub.id)}
                        disabled={pub.status === "stopping"}
                      >
                        <RotateCcw className="h-3 w-3" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </CardContent>
    </Card>
  );
};

export default ActivePublicationsPanel;
