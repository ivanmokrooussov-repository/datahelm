import { search } from "@jmespath-community/jmespath";

export interface QueryResult {
  ok: boolean;
  text: string;
  error?: string;
}

export function runJmesPath(jsonText: string, expression: string): QueryResult {
  if (!expression.trim()) return { ok: false, text: "", error: "Enter a JMESPath expression." };
  let data: unknown;
  try {
    data = JSON.parse(jsonText) as unknown;
  } catch (error) {
    return { ok: false, text: "", error: error instanceof Error ? error.message : "That is not valid JSON." };
  }
  try {
    const result = search(data, expression);
    return { ok: true, text: JSON.stringify(result, null, 2) };
  } catch (error) {
    return { ok: false, text: "", error: error instanceof Error ? error.message : "That expression could not run." };
  }
}
