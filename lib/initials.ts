const LONG_SURNAMES = ["남궁", "황보", "제갈", "선우", "독고", "사공", "서문"];

/** Avatar text: the given name for Korean names, otherwise Latin initials. */
export function initials(name: string) {
  const n = name.trim();
  if (!/^[가-힣]{2,}$/.test(n))
    return n.split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  const surname = n.length > 2 && LONG_SURNAMES.some((s) => n.startsWith(s)) ? 2 : 1;
  return n.slice(surname).slice(-2);
}
