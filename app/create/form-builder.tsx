"use client";

import { useMemo, useState } from "react";

type FieldType =
  | "textarea"
  | "dropdown"
  | "checkboxes"
  | "rating"
  | "screenshot"
  | "video"
  | "url";

type Field = {
  id: number;
  label: string;
  type: FieldType;
  required: boolean;
};

const fieldOptions: FieldType[] = [
  "textarea",
  "dropdown",
  "checkboxes",
  "rating",
  "screenshot",
  "video",
  "url",
];

export function FormBuilder() {
  const [fields, setFields] = useState<Field[]>([
    { id: 1, label: "What should we improve next?", type: "textarea", required: true },
    { id: 2, label: "Category", type: "dropdown", required: false },
    { id: 3, label: "Satisfaction", type: "rating", required: false },
  ]);

  const nextId = useMemo(() => Math.max(0, ...fields.map((field) => field.id)) + 1, [fields]);

  return (
    <div className="mt-6 space-y-3">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-700">Fields</span>
        <button
          type="button"
          onClick={() =>
            setFields((current) => [
              ...current,
              { id: nextId, label: "New field", type: "textarea", required: false },
            ])
          }
          className="text-sm font-medium text-teal-700 hover:text-teal-800"
        >
          + Add field
        </button>
      </div>

      {fields.map((field) => (
        <div key={field.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
          <div className="grid gap-3 sm:grid-cols-[1fr_150px_auto_auto] sm:items-center">
            <input
              value={field.label}
              onChange={(event) =>
                setFields((current) =>
                  current.map((item) =>
                    item.id === field.id ? { ...item, label: event.target.value } : item,
                  ),
                )
              }
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
            />
            <select
              value={field.type}
              onChange={(event) =>
                setFields((current) =>
                  current.map((item) =>
                    item.id === field.id
                      ? { ...item, type: event.target.value as FieldType }
                      : item,
                  ),
                )
              }
              className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
            >
              {fieldOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <label className="flex items-center gap-2 text-sm text-slate-600">
              <input
                type="checkbox"
                checked={field.required}
                onChange={(event) =>
                  setFields((current) =>
                    current.map((item) =>
                      item.id === field.id ? { ...item, required: event.target.checked } : item,
                    ),
                  )
                }
              />
              Required
            </label>
            <button
              type="button"
              onClick={() => setFields((current) => current.filter((item) => item.id !== field.id))}
              className="text-left text-sm font-medium text-rose-600 hover:text-rose-700"
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
