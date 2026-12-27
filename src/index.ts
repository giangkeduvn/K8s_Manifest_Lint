export interface ServiceConfig {
  readonly name: string;
  readonly maxRetries: number;
  readonly revision: number;
}

export function createConfig(overrides: Partial<ServiceConfig> = {}): ServiceConfig {
  return {
    name: overrides.name ?? 'K8s_Manifest_Lint',
    maxRetries: overrides.maxRetries ?? 2,
    revision: overrides.revision ?? 44,
  };
}
