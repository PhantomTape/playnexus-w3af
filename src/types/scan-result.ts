export interface W3afResult {
  id: string;
  target: string;
  startTime: Date;
  endTime?: Date;
  duration?: number;
  vulnerabilities: W3afVulnerability[];
  plugins: PluginResult[];
  status: 'running' | 'completed' | 'stopped' | 'error';
  progress: number;
  error?: string;
}

export interface W3afVulnerability {
  id: string;
  name: string;
  severity: 'critical' | 'high' | 'medium' | 'low' | 'informational';
  description: string;
  url: string;
  parameter?: string;
  method?: string;
  solution?: string;
  references?: string[];
  timestamp: Date;
}

export interface PluginResult {
  name: string;
  status: string;
  findings: number;
  results: any;
}

export interface W3afOptions {
  target: string;
  profile?: string;
  plugins?: string[];
  auth?: {
    username: string;
    password: string;
  };
  proxy?: string;
  verbose?: boolean;
}

