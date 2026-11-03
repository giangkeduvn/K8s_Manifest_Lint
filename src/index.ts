export interface ServiceConfig {
  readonly name: string;
  readonly maxRetries: number;
  readonly revision: number;
}

export function createConfig(overrides: Partial<ServiceConfig> = {}): ServiceConfig {
  return {
    name: overrides.name ?? 'K8s_Manifest_Lint',
    maxRetries: overrides.maxRetries ?? 4,
    revision: overrides.revision ?? 38,
  };
}
