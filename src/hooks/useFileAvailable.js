import { useEffect, useState } from "react";

const cache = new Map();

/**
 * Checks whether a file in /public really exists (e.g. /resume.pdf).
 * The content type is checked too, because many servers answer a missing
 * file with the website's index.html instead of a 404 error.
 */
function checkFile(path, expectedType) {
  if (!path) return Promise.resolve(false);
  // Files hosted elsewhere (e.g. Google Drive) can't be checked, so trust them.
  if (/^https?:\/\//.test(path)) return Promise.resolve(true);

  if (!cache.has(path)) {
    const request = fetch(path, { method: "HEAD", cache: "no-cache" })
      .then((response) => {
        const type = response.headers.get("content-type") ?? "";
        return response.ok && type.includes(expectedType);
      })
      .catch(() => false);
    cache.set(path, request);
  }
  return cache.get(path);
}

/** Returns "checking", "available", or "missing". */
export default function useFileAvailable(path, expectedType) {
  const [status, setStatus] = useState("checking");

  useEffect(() => {
    let active = true;
    checkFile(path, expectedType).then((ok) => {
      if (active) setStatus(ok ? "available" : "missing");
    });
    return () => {
      active = false;
    };
  }, [path, expectedType]);

  return status;
}
