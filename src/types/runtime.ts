export type TransformFn = (code: string) => string;

export type RunnerStatus = "idle" | "running" | "error";

export type RunnerError = {
  message: string;
};


