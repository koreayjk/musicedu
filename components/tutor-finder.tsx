"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FIELDS } from "@/lib/fields";
import {
  EMPTY_FILTERS, filterTutors, filtersFromParams, filtersToQuery,
  MODES, PRICE_BANDS, regionOf, TARGET_GROUPS, type Filters,
} from "@/lib/filters";
import type { Tutor } from "@/lib/types";
import { TutorCard } from "./tutor-bits";

export function TutorFinder({ tutors }: { tutors: Tutor[] }) {
  const query = useSearchParams().toString();
  const [filters, setFilters] = useState(() => filtersFromParams(new URLSearchParams(query)));
  const written = useRef(query);

  // Follow navigation we did not cause, such as the "튜터 찾기" link in the header.
  useEffect(() => {
    if (query === written.current) return;
    written.current = query;
    setFilters(filtersFromParams(new URLSearchParams(query)));
  }, [query]);

  // State leads and the URL follows, so Korean IME composition is never interrupted.
  function update(next: Filters) {
    setFilters(next);
    written.current = filtersToQuery(next);
    window.history.replaceState(null, "", written.current ? `/tutors?${written.current}` : "/tutors");
  }
  const set = (key: keyof Filters, value: string) => update({ ...filters, [key]: value });

  const results = filterTutors(tutors, filters);
  const active = filtersToQuery(filters) !== "";
  const regions = [...new Set(tutors.map((t) => regionOf(t.location)))];

  return (
    <>
      <div role="search" className="mt-6">
        <label htmlFor="q" className="sr-only">튜터 검색</label>
        <input
          id="q" type="search" enterKeyHint="search" autoComplete="off" className="control"
          placeholder="이름, 악기, 과목으로 검색"
          value={filters.q} onChange={(e) => set("q", e.target.value)}
        />
        <div role="group" aria-label="분야" className="mt-4 flex flex-wrap gap-2">
          {[{ id: "", label: "전체" }, ...FIELDS].map((f) => (
            <button
              key={f.id} type="button" aria-pressed={filters.field === f.id}
              onClick={() => set("field", f.id)}
              className="min-h-11 rounded-full border border-[#b6c2bc] bg-white px-4 text-[15px] font-medium transition-colors hover:border-pine aria-pressed:border-pine aria-pressed:bg-pine aria-pressed:text-white"
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-4">
          <Pick label="지역" value={filters.region} onChange={(v) => set("region", v)} options={regions.map((r) => [r, r])} />
          <Pick label="수업 방식" value={filters.mode} onChange={(v) => set("mode", v)} options={MODES.map((m) => [m, `${m} 가능`])} />
          <Pick label="대상" value={filters.target} onChange={(v) => set("target", v)} options={Object.keys(TARGET_GROUPS).map((t) => [t, t])} />
          <Pick label="시간당 가격" value={filters.price} onChange={(v) => set("price", v)} options={PRICE_BANDS.map((b) => [b.id, b.label])} />
        </div>
      </div>

      <div className="mt-6 flex min-h-11 items-center justify-between">
        <p role="status" className="font-semibold">튜터 {results.length}명</p>
        {active && (
          <button type="button" onClick={() => update(EMPTY_FILTERS)} className="min-h-11 px-2 text-[15px] font-medium text-pine underline underline-offset-4">
            조건 지우기
          </button>
        )}
      </div>

      {results.length > 0 ? (
        <ul className="mt-2 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {results.map((t) => <li key={t.id}><TutorCard tutor={t} /></li>)}
        </ul>
      ) : (
        <div className="panel mt-2">
          <p className="font-semibold">
            {active ? "조건에 맞는 튜터가 없습니다." : "등록된 튜터가 아직 없습니다."}
          </p>
          <p className="mt-1 text-muted">
            {active ? "지역이나 가격 조건을 하나씩 풀어 보세요." : "튜터 등록이 끝나면 이곳에 표시됩니다."}
          </p>
        </div>
      )}
    </>
  );
}

function Pick({ label, value, onChange, options }: {
  label: string; value: string; onChange: (v: string) => void; options: [string, string][];
}) {
  return (
    <select
      aria-label={label} value={value} onChange={(e) => onChange(e.target.value)}
      className={`control ${value ? "border-pine bg-pine-soft font-semibold" : ""}`}
    >
      <option value="">{label} 전체</option>
      {options.map(([v, text]) => <option key={v} value={v}>{text}</option>)}
    </select>
  );
}
