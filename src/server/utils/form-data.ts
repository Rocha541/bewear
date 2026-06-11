export function checkboxValue(formData: FormData, key: string) {
  return formData.get(key) === "on";
}

export function formString(formData: FormData, key: string) {
  const value = formData.get(key);

  return typeof value === "string" ? value : "";
}

export function redirectTarget(formData: FormData, fallback: string) {
  const value = formData.get("redirectTo");

  return typeof value === "string" && value.startsWith("/") ? value : fallback;
}

