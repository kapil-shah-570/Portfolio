"use client";

import { useState, type FormEvent } from "react";
import { previewUrl, type AdminRecord } from "../lib/admin-api";
import { ImageTools } from "./ImageTools";
import type { CollectionDefinition, FieldDefinition } from "../lib/collections";

function initialValue(field: FieldDefinition, value: unknown) {
  if (field.type === "boolean") return Boolean(value ?? field.defaultValue);
  if (field.type === "list") return Array.isArray(value) ? value.join(", ") : "";
  if (field.type === "lines") return Array.isArray(value) ? value.join("\n") : "";
  return value == null ? String(field.defaultValue ?? "") : String(value);
}

function formValue(field: FieldDefinition, value: string | boolean) {
  if (field.type === "boolean") return value;
  if (field.type === "list") return String(value).split(",").map((item) => item.trim()).filter(Boolean);
  // One per line, because image addresses (e.g. Cloudinary links) can contain commas.
  if (field.type === "lines") return String(value).split("\n").map((item) => item.trim()).filter(Boolean);
  if (field.type === "number") return value === "" ? null : Number(value);
  return value;
}

function previewSources(value: string | boolean | undefined) {
  return String(value ?? "").split("\n").map((item) => item.trim())
    .filter((item) => /^(https?:\/\/|\/(?!\/))/i.test(item)).slice(0, 12);
}

function makeSlug(value: string) {
  return value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export function RecordForm({
  collection,
  initialValue: record,
  onSave,
}: {
  collection: CollectionDefinition;
  initialValue?: AdminRecord;
  onSave: (values: Record<string, unknown>) => Promise<void>;
}) {
  const [values, setValues] = useState<Record<string, string | boolean>>(() =>
    Object.fromEntries(collection.fields.map((field) => [field.key, initialValue(field, record?.[field.key])])),
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  // Existing records keep their slug when the title changes, so public URLs don't break.
  const [slugEdited, setSlugEdited] = useState(Boolean(record?.slug));

  function update(field: FieldDefinition, value: string | boolean) {
    if (field.key === "slug") setSlugEdited(true);
    setValues((previous) => ({
      ...previous,
      [field.key]: value,
      ...(field.key === collection.titleField && !slugEdited ? { slug: makeSlug(String(value)) } : {}),
    }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError("");
    const payload = Object.fromEntries(collection.fields.map((field) => [field.key, formValue(field, values[field.key] ?? (field.type === "boolean" ? false : ""))]));
    try {
      await onSave(payload);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Unable to save changes.");
    } finally {
      setBusy(false);
    }
  }

  return <form className="record-form" onSubmit={submit}>
    <div className="form-grid">
      {collection.fields.map((field) => {
        // Fields with upload tools contain buttons, so they use a div with an explicit label.
        const Wrapper = field.upload ? "div" : "label";
        const id = `field-${field.key}`;
        return <Wrapper className={`field ${field.type === "boolean" ? "toggle-field" : ""}`} key={field.key}>
        {field.upload ? <label htmlFor={id}>{field.label}{field.required && <b aria-hidden> *</b>}</label> : <span>{field.label}{field.required && <b aria-hidden> *</b>}</span>}
        {field.type === "select" ? <select required={field.required} value={String(values[field.key] ?? "")} onChange={(event) => update(field, event.target.value)}>
          {field.options?.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
        </select> : field.type === "boolean" ? <input checked={Boolean(values[field.key])} onChange={(event) => update(field, event.target.checked)} type="checkbox" /> :
          field.type === "textarea" || field.type === "list" || field.type === "lines" ?
            <textarea id={id} required={field.required} rows={field.type === "list" ? 2 : field.type === "lines" ? 4 : 5} value={String(values[field.key] ?? "")} onChange={(event) => update(field, event.target.value)} placeholder={field.type === "list" ? "Item one, item two, item three" : field.type === "lines" ? "https://…/image-1.jpg\nhttps://…/image-2.jpg" : ""} /> :
            <input id={id} required={field.required} type={field.type === "number" ? "number" : field.type === "date" ? "text" : field.type === "url" ? "url" : "text"} inputMode={field.type === "number" ? "numeric" : undefined} value={String(values[field.key] ?? "")} onChange={(event) => update(field, event.target.value)} placeholder={field.key === "slug" ? "auto-generated-from-title" : ""} />}
        {field.hint && <small>{field.hint}</small>}
        {field.preview && previewSources(values[field.key]).length > 0 && <span className="image-previews">
          {/* eslint-disable-next-line @next/next/no-img-element -- previews of arbitrary admin-entered addresses */}
          {previewSources(values[field.key]).map((source, index) => <img key={`${source}-${index}`} src={previewUrl(source)} alt="" loading="lazy" />)}
        </span>}
        {field.upload && <ImageTools value={String(values[field.key] ?? "")} multiple={field.type === "lines"} onChange={(next) => update(field, next)} />}
      </Wrapper>;
      })}
    </div>
    {error && <p className="form-error" role="alert">{error}</p>}
    <div className="form-actions"><button className="button secondary" disabled={busy} type="button" onClick={() => window.history.back()}>Cancel</button><button className="button primary" disabled={busy}>{busy ? "Saving…" : "Save changes"}</button></div>
  </form>;
}
