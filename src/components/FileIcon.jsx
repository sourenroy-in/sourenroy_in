/*
 * What: Maps file-type names to Lucide icons and colour classes.
 * Why it exists: One mapping guarantees a file icon looks identical in the tree, tabs, search and palette.
 */

import {
  Atom,
  Braces,
  FileKey,
  FileText,
  Folder,
  FolderOpen,
} from "lucide-react";

const ICONS = {
  js: { Icon: Braces, className: "file-icon-js" },
  react: { Icon: Atom, className: "file-icon-react" },
  json: { Icon: Braces, className: "file-icon-json" },
  md: { Icon: FileText, className: "file-icon-md" },
  env: { Icon: FileKey, className: "file-icon-env" },
};

export default function FileIcon({ icon = "js", open = false, size = 15 }) {
  if (icon === "folder") {
    const FolderIcon = open ? FolderOpen : Folder;
    return (
      <FolderIcon
        size={size}
        className="file-icon-folder"
        strokeWidth={1.7}
        aria-hidden="true"
      />
    );
  }

  const entry = ICONS[icon] || ICONS.js;
  const { Icon } = entry;
  return (
    <Icon
      size={size}
      className={`file-icon ${entry.className}`}
      strokeWidth={1.8}
      aria-hidden="true"
    />
  );
}
