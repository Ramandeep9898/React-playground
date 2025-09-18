declare module '@babel/standalone' {
  // Minimal surface needed by this project
  export interface TransformOptions {
    presets?: (string | any[])[];
    plugins?: (string | any[])[];
    filename?: string;
    sourceMaps?: boolean | 'inline' | 'both';
  }

  export interface TransformResult {
    code: string;
    map?: any;
  }

  export function transform(code: string, options?: TransformOptions): TransformResult;

  const _default: {
    transform: typeof transform;
  };

  export default _default;
}


