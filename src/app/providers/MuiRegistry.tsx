import createCache from "@emotion/cache";
import { useServerInsertedHTML } from "next/navigation";
import { ReactNode } from "react";

export default function MuiRegistry({ children }: { children: ReactNode }) {
  const cache = createCache({
    key: "mui",
    prepend: true,
  });

  cache.compat = true;

  const inserted: string[] = [];
  const prevInsert = cache.insert;

  cache.insert = (...args: any[]) => {
    const serialized = args[1];
    if (!cache.inserted[serialized.name]) {
      inserted.push(serialized.name);
    }
    return prevInsert(...args);
  };

  useServerInsertedHTML(() => (
    <style
      data-emotion={`mui ${inserted.join(" ")}`}
      dangerouslySetInnerHTML={{
        __html: inserted.map((name) => cache.inserted[name]).join(" "),
      }}
    />
  ));

  return children;
}
