import Color from "color";

export const typedObjectKeys = <T extends Record<PropertyKey, unknown>>(
  obj: T,
): Array<keyof T> => Object.keys(obj);

export const typedObjectFromEntries = <K extends PropertyKey, V>(
  arr: Array<[K, V]>,
): Record<K, V> => Object.fromEntries(arr) as Record<K, V>;

export const typedObjectEntries = <K extends PropertyKey, V>(
  o: Record<K, V> | Partial<Record<K, V>>,
): [K, V][] => Object.entries(o) as [K, V][];

export const objectFromKeys = <K extends PropertyKey, V>(
  keys: readonly K[],
  iterate: (k: K, index: number) => V,
): Record<K, V> =>
  typedObjectFromEntries(keys.map((k, index) => [k, iterate(k, index)]));

export const toDarkMode = (color: string) => Color(color).lighten(0.5).hex();
