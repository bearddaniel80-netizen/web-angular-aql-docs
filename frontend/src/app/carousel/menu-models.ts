export interface MenuModelItem {
  id: string;
  label: string;
  endpoint: string;
}

export type SubmenuItem = string | { id?: string; name: string };

export type MenuMode =
  | "default" | "github" | "html" | "markdown" | "pdf" | "cache"
  | "failfast" | "failfastquery" | "profile" | "retry";

export const DOC_MENU: MenuModelItem[] = [
  { id: "examples", label: "Examples", endpoint: "/api/examples/list" },
  { id: "scripts", label: "Scripts", endpoint: "/api/scripts/list" },
  { id: "sources", label: "Sources", endpoint: "/api/sources/list" },
];

export const TEST_MENU: MenuModelItem[] = [
  { id: "manifest", label: "Manifest", endpoint: "/api/manifest/list" },
  { id: "suite", label: "Suite", endpoint: "/api/suite/list" },
  { id: "tag", label: "Tag", endpoint: "/api/tag/list" },
];

/** Used by the shared carousel when no menu is passed in. */
export const DEFAULT_MENU = DOC_MENU;
