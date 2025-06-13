
export interface GeneralConfig {
  description: string;
  cores: number;
  poolBuffers: boolean;
  wwwDir: string;
  dataDir: string;
}

export interface LogsConfig {
  directory: string;
  maxSize: number;
  rotation: number;
}

export interface TLSConfig {
  certificat: string;
  key: string;
}

export interface NetConfig {
  bufferSize: number;
  recvBufferSize: number;
  sendBufferSize: number;
}

export interface PublicationConfig {
  server: string;
  segments: number;
  duration: number;
  append: boolean;
}

export interface ServerConfig {
  enabled: boolean;
  port: number;
  host: string;
  publicPort: number;
  publicHost: string;
  bufferSize?: number;
  recvBufferSize?: number;
  sendBufferSize?: number;
  timeout?: number;
  index?: boolean | string;
  rendezVous?: boolean;
  crossOriginIsolated?: boolean;
}

export interface SRTConfig extends ServerConfig {
  pktdrop: boolean;
  encryption: number;
  passphrase: string;
  latency: number;
  peerlatency: number;
  mss: number;
  overheadbw: number;
  maxbw: number;
}

export interface RTMFPConfig extends ServerConfig {
  keepalivePeer: number;
  addresses: string;
}

export interface MonaServerConfig {
  general: GeneralConfig;
  logs: LogsConfig;
  tls: TLSConfig;
  net: NetConfig;
  publication: PublicationConfig;
  servers: {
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
}
