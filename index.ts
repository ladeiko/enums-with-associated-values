// Generic type for enum with associated value
export type EnumValue<T, V> = { type: T; value: V };

// Helper function to create enum value
export function createEnumValue<T, V>(type: T, value: V): EnumValue<T, V> {
  return { type, value };
}
