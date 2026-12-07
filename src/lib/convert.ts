import { parse, stringify } from "yaml";
import { jsonToXml, xmlToJson } from "./xml.ts";

export interface ConvertResult {
  ok: boolean;
  text: string;
  error?: string;
}

export function formatJson(input: string, space: number | null): ConvertResult {
  try {
    const value = JSON.parse(input) as unknown;
    return { ok: true, text: space === null ? JSON.stringify(value) : JSON.stringify(value, null, space) };
  } catch (error) {
    return { ok: false, text: "", error: error instanceof Error ? error.message : "That is not valid JSON." };
  }
}

export function jsonToYaml(input: string): ConvertResult {
  try {
    const value = JSON.parse(input) as unknown;
    return { ok: true, text: stringify(value) };
  } catch (error) {
    return { ok: false, text: "", error: error instanceof Error ? error.message : "That is not valid JSON." };
  }
}

export function yamlToJson(input: string): ConvertResult {
  try {
    const value = parse(input) as unknown;
    return { ok: true, text: JSON.stringify(value, null, 2) };
  } catch (error) {
    return { ok: false, text: "", error: error instanceof Error ? error.message : "That is not valid YAML." };
  }
}

export function jsonToXmlText(input: string): ConvertResult {
  try {
    return { ok: true, text: jsonToXml(input) };
  } catch (error) {
    return { ok: false, text: "", error: error instanceof Error ? error.message : "That is not valid JSON." };
  }
}

export function xmlToJsonText(input: string): ConvertResult {
  try {
    return { ok: true, text: JSON.stringify(xmlToJson(input), null, 2) };
  } catch (error) {
    return { ok: false, text: "", error: error instanceof Error ? error.message : "That XML could not be read." };
  }
}
