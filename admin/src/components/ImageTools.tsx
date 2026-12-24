"use client";

import { useRef, useState, type DragEvent } from "react";
import { listSiteImages, previewUrl, uploadImage } from "../lib/admin-api";

const MAX_SIDE = 2400;
const SHRINK_ABOVE = 1.5 * 1024 * 1024;
const ACCEPT = "image/jpeg,image/png,image/webp,image/gif,image/avif";

/** Large photos are scaled down and re-encoded in the browser, so uploads stay small and fast. */
async function prepare(file: File): Promise<{ blob: Blob; name: string }> {
  if (file.type === "image/gif") return { blob: file, name: file.name }; // keep animation
  const bitmap = await createImageBitmap(file).catch(() => null);
  if (!bitmap) return { blob: file, name: file.name };
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  if (scale === 1 && file.size <= SHRINK_ABOVE) { bitmap.close(); return { blob: file, name: file.name }; }
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/webp", 0.86));
  if (!blob || blob.size >= file.size) return { blob: file, name: file.name };
  return { blob, name: file.name.replace(/\.[^.]+$/, "") + ".webp" };
}

/**
 * Upload / pick controls under an image field. Single fields get their value replaced;
 * multi-line fields (galleries) get each new image added on its own line.
 */
export function ImageTools({ value, multiple, onChange }: { value: string; multiple: boolean; onChange: (value: string) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [library, setLibrary] = useState<string[] | null>(null);
  const [libraryOpen, setLibraryOpen] = useState(false);

  const add = (url: string, current: string) => (multiple ? [current.trim(), url].filter(Boolean).join("\n") : url);

  async function upload(files: FileList | File[]) {
    const picked = [...files].filter((file) => file.type.startsWith("image/") && file.type !== "image/svg+xml");
    const images = multiple ? picked : picked.slice(0, 1);
    if (!images.length) { setError("Choose a JPG, PNG, WebP, GIF or AVIF image."); return; }
    setBusy(true);
    setError("");
    let next = value;
    try {
      for (const [index, file] of images.entries()) {
        setStatus(images.length > 1 ? `Uploading ${index + 1} of ${images.length}…` : "Uploading…");
        const { blob, name } = await prepare(file);
        if (blob.size > 4 * 1024 * 1024) throw new Error(`“${file.name}” is still larger than 4 MB after shrinking. Try a smaller image.`);
        const { url } = await uploadImage(blob, name);
        next = add(url, next);
        onChange(next);
      }
      setStatus("Uploaded. Save changes to keep it.");
    } catch (caught) {
      setStatus("");
      setError(caught instanceof Error ? caught.message : "Upload failed.");
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  async function toggleLibrary() {
    setLibraryOpen((open) => !open);
    if (library) return;
    try {
      setLibrary(await listSiteImages());
    } catch (caught) {
      setLibrary([]);
      setError(caught instanceof Error ? `${caught.message} Is the website running?` : "Could not load the website's images.");
    }
  }

  function onDrop(event: DragEvent<HTMLDivElement>) {
    event.preventDefault();
    setDragging(false);
    if (!busy && event.dataTransfer.files.length) void upload(event.dataTransfer.files);
  }

  return (
    <div className="image-tools">
      <div
        className={`image-drop${dragging ? " is-dragging" : ""}${busy ? " is-busy" : ""}`}
        onDragOver={(event) => { event.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
      >
        <button type="button" className="button secondary" disabled={busy} onClick={() => inputRef.current?.click()}>
          {busy ? "Uploading…" : multiple ? "⇪ Upload images" : "⇪ Upload from computer"}
        </button>
        <button type="button" className="button secondary" disabled={busy} onClick={toggleLibrary} aria-expanded={libraryOpen}>
          ▦ Choose from website images
        </button>
        <small>or drop {multiple ? "images" : "an image"} here · JPG, PNG, WebP, GIF, AVIF · large photos are shrunk automatically</small>
        <input ref={inputRef} type="file" accept={ACCEPT} multiple={multiple} hidden onChange={(event) => event.target.files && void upload(event.target.files)} />
      </div>
      {status && <p className="image-status" role="status">{status}</p>}
      {error && <p className="form-error" role="alert">{error}</p>}
      {libraryOpen && (
        <div className="image-library">
          {library === null ? <p className="image-status">Loading…</p> : library.length === 0 ? <p className="image-status">No images found in the website&apos;s public folder.</p> : library.map((path) => (
            <button key={path} type="button" className={value.split("\n").map((item) => item.trim()).includes(path) ? "is-chosen" : undefined} onClick={() => { onChange(add(path, value)); if (!multiple) setLibraryOpen(false); }} title={path}>
              {/* eslint-disable-next-line @next/next/no-img-element -- thumbnails served by the website */}
              <img src={previewUrl(path)} alt="" loading="lazy" />
              <span>{path}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
