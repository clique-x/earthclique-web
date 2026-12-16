type ClassValue = string | number | null | false | undefined | ClassValue[];

export function cn(...inputs: ClassValue[]): string {
  const out: string[] = [];
  for (const input of inputs) {
    if (!input) continue;
    if (Array.isArray(input)) {
      const joined = cn(...input);
      if (joined) out.push(joined);
    } else {
      out.push(String(input));
    }
  }
  return out.join(" ");
}
