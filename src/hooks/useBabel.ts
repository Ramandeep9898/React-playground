import { useEffect, useRef, useState } from "react";

type Transform = (code: string) => string;

export const useBabel = () => {
  const babelRef = useRef<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    let mounted = true;
    import("@babel/standalone")
      .then((mod) => {
        if (!mounted) return;
        babelRef.current = mod;
        setIsLoading(false);
      })
      .catch((err) => {
        if (!mounted) return;
        setError(err instanceof Error ? err.message : String(err));
        setIsLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const transform: Transform = (code: string) => {
    if (!babelRef.current) {
      throw new Error("Babel not loaded yet. Please wait…");
    }
    const result = babelRef.current.transform(code, {
      presets: ["react"],
    });
    return result.code as string;
  };

  return { transform, isLoading, error } as const;
};

export default useBabel;


