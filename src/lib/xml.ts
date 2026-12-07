const NAME = /^[A-Za-z_][\w.-]*$/;

export function jsonToXml(input: string): string {
  const value = JSON.parse(input) as unknown;
  if (Array.isArray(value)) {
    const inner = value.map((item) => valueToXml("item", item, 1)).join("\n");
    return `<?xml version="1.0" encoding="UTF-8"?>\n<root>\n${inner}\n</root>\n`;
  }
  return `<?xml version="1.0" encoding="UTF-8"?>\n${valueToXml("root", value, 0)}\n`;
}

function valueToXml(name: string, value: unknown, depth: number): string {
  const pad = "  ".repeat(depth);
  const tag = xmlName(name);
  if (value === null || value === undefined) return `${pad}<${tag}/>`;
  if (Array.isArray(value)) {
    if (value.length === 0) return `${pad}<${tag}/>`;
    return value.map((item) => valueToXml(name, item, depth)).join("\n");
  }
  if (typeof value === "object") {
    const entries = Object.entries(value as Record<string, unknown>);
    if (entries.length === 0) return `${pad}<${tag}/>`;
    const inner = entries.map(([key, child]) => valueToXml(key, child, depth + 1)).join("\n");
    return `${pad}<${tag}${nameAttr(name)}>\n${inner}\n${pad}</${tag}>`;
  }
  return `${pad}<${tag}${nameAttr(name)}>${escapeXml(String(value))}</${tag}>`;
}

function xmlName(name: string): string {
  return NAME.test(name) ? name : "field";
}

function nameAttr(name: string): string {
  return NAME.test(name) ? "" : ` name="${escapeXml(name)}"`;
}

export function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

type XmlNode = string | { [key: string]: XmlNode | XmlNode[] };

export function xmlToJson(input: string): XmlNode {
  const tokens = tokenizeXml(input);
  let index = 0;

  function parseNodes(): XmlNode[] {
    const nodes: XmlNode[] = [];
    while (index < tokens.length) {
      const token = tokens[index];
      if (token.kind === "close") break;
      if (token.kind === "text") {
        index++;
        if (token.text.trim()) nodes.push(decodeXml(token.text));
        continue;
      }
      index++;
      if (token.selfClosing) {
        nodes.push(elementValue(token.name, token.attrs, null));
        continue;
      }
      const children = parseNodes();
      const close = tokens[index];
      if (!close || close.kind !== "close" || close.name !== token.name) {
        throw new Error(`Missing a closing tag for <${token.name}>.`);
      }
      index++;
      nodes.push(elementValue(token.name, token.attrs, children));
    }
    return nodes;
  }

  const nodes = parseNodes();
  if (index < tokens.length) throw new Error("The XML has an extra closing tag.");
  if (nodes.length === 0) throw new Error("No XML elements were found.");
  if (nodes.length === 1) return nodes[0];
  return { root: nodes };
}

function elementValue(name: string, attrs: Record<string, string>, children: XmlNode[] | null): XmlNode {
  const attrEntries = Object.entries(attrs).map(([key, value]) => [`@${key}`, value] as const);
  if (children === null || children.length === 0) {
    if (attrEntries.length === 0) return { [name]: "" };
    return { [name]: Object.fromEntries(attrEntries) };
  }
  if (children.length === 1 && typeof children[0] === "string" && attrEntries.length === 0) {
    return { [name]: children[0] };
  }
  const grouped: Record<string, XmlNode | XmlNode[]> = Object.fromEntries(attrEntries);
  if (children.length === 1 && typeof children[0] === "string") {
    grouped["#text"] = children[0];
  } else {
    for (const child of children) {
      if (typeof child === "string") {
        append(grouped, "#text", child);
        continue;
      }
      const key = Object.keys(child)[0];
      append(grouped, key, child[key]);
    }
  }
  return { [name]: grouped };
}

function append(target: Record<string, XmlNode | XmlNode[]>, key: string, value: XmlNode | XmlNode[]): void {
  const current = target[key];
  if (current === undefined) {
    target[key] = value;
    return;
  }
  const list = Array.isArray(current) ? current : [current];
  if (Array.isArray(value)) list.push(...value);
  else list.push(value);
  target[key] = list;
}

type Token =
  | { kind: "open"; name: string; attrs: Record<string, string>; selfClosing: boolean }
  | { kind: "close"; name: string }
  | { kind: "text"; text: string };

function tokenizeXml(input: string): Token[] {
  const text = input
    .replace(/<\?xml[\s\S]*?\?>/gi, "")
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, (_, data: string) => escapeXml(data));
  const tokens: Token[] = [];
  const pattern = /<\/?([A-Za-z_][\w:.-]*)([^>]*)>|([^<]+)/g;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text))) {
    if (match[3] !== undefined) {
      tokens.push({ kind: "text", text: match[3] });
      continue;
    }
    const raw = match[0];
    const name = match[1].includes(":") ? match[1].slice(match[1].indexOf(":") + 1) : match[1];
    if (raw.startsWith("</")) {
      tokens.push({ kind: "close", name });
      continue;
    }
    const attrs = parseAttrs(match[2] ?? "");
    tokens.push({ kind: "open", name, attrs, selfClosing: /\/\s*$/.test(match[2] ?? "") || raw.endsWith("/>") });
  }
  return tokens;
}

function parseAttrs(source: string): Record<string, string> {
  const attrs: Record<string, string> = {};
  const pattern = /([A-Za-z_:][\w:.-]*)\s*=\s*"([^"]*)"|([A-Za-z_:][\w:.-]*)\s*=\s*'([^']*)'/g;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(source))) {
    const key = (match[1] || match[3]).replace(/^.*:/, "");
    attrs[key] = decodeXml(match[2] ?? match[4] ?? "");
  }
  return attrs;
}

export function decodeXml(value: string): string {
  return value
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex: string) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec: string) => String.fromCodePoint(Number(dec)))
    .replaceAll("&apos;", "'")
    .replaceAll("&quot;", '"')
    .replaceAll("&gt;", ">")
    .replaceAll("&lt;", "<")
    .replaceAll("&amp;", "&");
}
