type ConvexHandlerDefinition = {
  args?: Record<string, unknown>;
  handler: (...args: any[]) => any;
  [key: string]: unknown;
};

export function query<T extends ConvexHandlerDefinition>(definition: T): T {
  return definition;
}

export function mutation<T extends ConvexHandlerDefinition>(definition: T): T {
  return definition;
}
