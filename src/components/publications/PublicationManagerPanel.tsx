
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, Radio, FileVideo, Settings } from "lucide-react";

interface PublicationSource {
  id: string;
  type: "IN" | "OUT";
  protocol: string;
  address: string;
}

interface PublicationConfig {
  name: string;
  sources: PublicationSource[];
  recording: boolean;
  recordingMode: "overwrite" | "append";
  hlsEnabled: boolean;
  hlsSegments: number;
  hlsDuration: number;
}

const PublicationManagerPanel = () => {
  const [publications, setPublications] = useState<PublicationConfig[]>([]);
  const [currentPublication, setCurrentPublication] = useState<PublicationConfig>({
    name: "",
    sources: [],
    recording: false,
    recordingMode: "overwrite",
    hlsEnabled: false,
    hlsSegments: 4,
    hlsDuration: 0,
  });

  const [isEditing, setIsEditing] = useState(false);

  const addSource = (type: "IN" | "OUT") => {
    const newSource: PublicationSource = {
      id: Date.now().toString(),
      type,
      protocol: type === "IN" ? "srt" : "rtmp",
      address: type === "IN" ? "srt://0.0.0.0:1234" : "rtmp://destino/live/stream",
    };

    setCurrentPublication(prev => ({
      ...prev,
      sources: [...prev.sources, newSource],
    }));
  };

  const removeSource = (id: string) => {
    setCurrentPublication(prev => ({
      ...prev,
      sources: prev.sources.filter(source => source.id !== id),
    }));
  };

  const updateSource = (id: string, field: keyof PublicationSource, value: string) => {
    setCurrentPublication(prev => ({
      ...prev,
      sources: prev.sources.map(source => 
        source.id === id ? { ...source, [field]: value } : source
      ),
    }));
  };

  const savePublication = () => {
    if (!currentPublication.name.trim()) return;

    if (isEditing) {
      setPublications(prev => prev.map(pub => 
        pub.name === currentPublication.name ? currentPublication : pub
      ));
    } else {
      setPublications(prev => [...prev, currentPublication]);
    }

    resetForm();
  };

  const resetForm = () => {
    setCurrentPublication({
      name: "",
      sources: [],
      recording: false,
      recordingMode: "overwrite",
      hlsEnabled: false,
      hlsSegments: 4,
      hlsDuration: 0,
    });
    setIsEditing(false);
  };

  const editPublication = (publication: PublicationConfig) => {
    setCurrentPublication(publication);
    setIsEditing(true);
  };

  const deletePublication = (name: string) => {
    setPublications(prev => prev.filter(pub => pub.name !== name));
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Radio className="h-5 w-5 text-purple-600" />
            <span>{isEditing ? "Editar" : "Criar"} Publicação</span>
        </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="basic" className="space-y-4">
            <TabsList>
              <TabsTrigger value="basic">Básico</TabsTrigger>
              <TabsTrigger value="sources">Fontes</TabsTrigger>
              <TabsTrigger value="recording">Gravação</TabsTrigger>
              <TabsTrigger value="hls">HLS</TabsTrigger>
            </TabsList>

            <TabsContent value="basic" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="pubName">Nome da Publicação</Label>
                <Input
                  id="pubName"
                  value={currentPublication.name}
                  onChange={(e) => setCurrentPublication(prev => ({ ...prev, name: e.target.value }))}
                  placeholder="ex: evento_ao_vivo"
                />
              </div>
            </TabsContent>

            <TabsContent value="sources" className="space-y-4">
              <div className="flex space-x-2 mb-4">
                <Button onClick={() => addSource("IN")} variant="outline">
                  <Plus className="h-4 w-4 mr-2" />
                  Adicionar Entrada
                </Button>
                <Button onClick={() => addSource("OUT")} variant="outline">
                  <Plus className="h-4 w-4 mr-2" />
                  Adicionar Saída
                </Button>
              </div>

              <div className="space-y-3">
                {currentPublication.sources.map((source) => (
                  <div key={source.id} className="flex items-center space-x-2 p-3 border rounded-lg">
                    <Badge variant={source.type === "IN" ? "default" : "secondary"}>
                      {source.type}
                    </Badge>
                    <Input
                      value={source.address}
                      onChange={(e) => updateSource(source.id, "address", e.target.value)}
                      placeholder="ex: srt://0.0.0.0:1234"
                      className="flex-1"
                    />
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => removeSource(source.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="recording" className="space-y-4">
              <div className="flex items-center space-x-2">
                <Switch
                  checked={currentPublication.recording}
                  onCheckedChange={(checked) => 
                    setCurrentPublication(prev => ({ ...prev, recording: checked }))
                  }
                />
                <Label>Gravar Publicação</Label>
              </div>

              {currentPublication.recording && (
                <div className="space-y-3 ml-6">
                  <div className="space-y-2">
                    <Label>Modo de Gravação</Label>
                    <div className="flex space-x-4">
                      <label className="flex items-center space-x-2">
                        <input
                          type="radio"
                          checked={currentPublication.recordingMode === "overwrite"}
                          onChange={() => setCurrentPublication(prev => ({ ...prev, recordingMode: "overwrite" }))}
                        />
                        <span>Sobrescrever</span>
                      </label>
                      <label className="flex items-center space-x-2">
                        <input
                          type="radio"
                          checked={currentPublication.recordingMode === "append"}
                          onChange={() => setCurrentPublication(prev => ({ ...prev, recordingMode: "append" }))}
                        />
                        <span>Anexar</span>
                      </label>
                    </div>
                  </div>
                </div>
              )}
            </TabsContent>

            <TabsContent value="hls" className="space-y-4">
              <div className="flex items-center space-x-2">
                <Switch
                  checked={currentPublication.hlsEnabled}
                  onCheckedChange={(checked) => 
                    setCurrentPublication(prev => ({ ...prev, hlsEnabled: checked }))
                  }
                />
                <Label>Habilitar HLS</Label>
              </div>

              {currentPublication.hlsEnabled && (
                <div className="space-y-3 ml-6">
                  <div className="space-y-2">
                    <Label htmlFor="hlsSegments">Número de Segmentos</Label>
                    <Input
                      id="hlsSegments"
                      type="number"
                      value={currentPublication.hlsSegments}
                      onChange={(e) => setCurrentPublication(prev => ({ 
                        ...prev, 
                        hlsSegments: parseInt(e.target.value) || 4 
                      }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="hlsDuration">Duração do Segmento (segundos)</Label>
                    <Input
                      id="hlsDuration"
                      type="number"
                      value={currentPublication.hlsDuration}
                      onChange={(e) => setCurrentPublication(prev => ({ 
                        ...prev, 
                        hlsDuration: parseInt(e.target.value) || 0 
                      }))}
                    />
                    <p className="text-xs text-gray-500">0 = minimizado para intervalo de key-frame</p>
                  </div>
                </div>
              )}
            </TabsContent>
          </Tabs>

          <div className="flex space-x-2 pt-4">
            <Button onClick={savePublication} disabled={!currentPublication.name.trim()}>
              {isEditing ? "Atualizar" : "Criar"} Publicação
            </Button>
            {isEditing && (
              <Button variant="outline" onClick={resetForm}>
                Cancelar
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Lista de Publicações Configuradas */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Settings className="h-5 w-5 text-gray-600" />
            <span>Publicações Configuradas</span>
            <Badge variant="outline">{publications.length}</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {publications.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <FileVideo className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>Nenhuma publicação configurada</p>
            </div>
          ) : (
            <div className="space-y-3">
              {publications.map((pub) => (
                <div key={pub.name} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">{pub.name}</h3>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline" onClick={() => editPublication(pub)}>
                        Editar
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        onClick={() => deletePublication(pub.name)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 text-sm text-gray-600">
                    <span>{pub.sources.length} fontes</span>
                    {pub.recording && <Badge variant="outline">Gravação</Badge>}
                    {pub.hlsEnabled && <Badge variant="outline">HLS</Badge>}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default PublicationManagerPanel;
