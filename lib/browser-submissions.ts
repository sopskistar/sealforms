"use client";

import type { Submission } from "./submissions";

const storageKey = "sealforms:submissions";

export function getBrowserSubmissions(): Submission[] {
  if (typeof window === "undefined") return [];

  try {
    return JSON.parse(window.localStorage.getItem(storageKey) ?? "[]") as Submission[];
  } catch {
    return [];
  }
}

export function saveBrowserSubmission(submission: Submission) {
  if (typeof window === "undefined") return;

  const submissions = getBrowserSubmissions();
  submissions.push(submission);
  window.localStorage.setItem(storageKey, JSON.stringify(submissions));
}

export function replaceBrowserSubmissions(submissions: Submission[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(storageKey, JSON.stringify(submissions));
}
