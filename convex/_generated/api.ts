/**
 * Minimal AES-generated Convex API stub.
 * Replaced by real Convex codegen in deployed environments that run `npx convex dev` or `npx convex codegen`.
 */
export const api = new Proxy({}, {
  get(_target, feature: string | symbol) {
    return new Proxy({}, {
      get(_nestedTarget, fn: string | symbol) {
        return `${String(feature)}:${String(fn)}`;
      },
    });
  },
}) as any;
