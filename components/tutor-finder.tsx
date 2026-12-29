"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FIELDS } from "@/lib/fields";
import {
  EMPTY_FILTERS, filterTutors, filtersFromParams, filtersToQuery,
  PRICE_BANDS, TARGET_GROUPS, type Filters,
} from "@/lib/filters";
import { FIELD_PHOTOS } from "@/lib/photos";
import type { Tutor } from "@/lib/types";
import practiceRoom from "@/public/photos/practice-room.jpg";
import { TutorCard } from "./tutor-bits";

/** Page title over a dimmed photo of the chosen field. */
export function FinderHeader({ field }: { field: string }) {
  const photo = FIELDS.find((f) => f.id === field)?.id;
  return (
    <div className="relative mx-[calc(50%-50vw)] -mt-8 overflow-hidden bg-[#060606] text-white sm:-mt-12">
      <Image
        key={photo ?? "all"} src={photo ? FIELD_PHOTOS[photo] : practiceRoom} alt="" fill preload sizes="100vw"
        className="object-cover opacity-45 transition-opacity duration-300 starting:opacity-0 motion-reduce:transition-none"
      />
      <div className="relative mx-auto max-w-5xl px-5 pt-20 pb-7 sm:pt-32 sm:pb-10">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">튜터 찾기</h1>
        <p className="mt-3">모든 레슨은 온라인으로 진행합니다.</p>
      </div>
    </div>
  );
}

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

  return (
    <>
      <FinderHeader field={filters.field} />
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
              className="min-h-11 rounded-xs bg-soft px-4 text-[15px] font-medium transition-colors hover:bg-line aria-pressed:bg-ink aria-pressed:text-white"
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className="mt-4 grid max-w-xl grid-cols-2 gap-2">
          <Pick label="대상" value={filters.target} onChange={(v) => set("target", v)} options={Object.keys(TARGET_GROUPS).map((t) => [t, t])} />
          <Pick label="시간당 가격" value={filters.price} onChange={(v) => set("price", v)} options={PRICE_BANDS.map((b) => [b.id, b.label])} />
        </div>
      </div>

      <div className="mt-6 flex min-h-11 items-center justify-between">
        <p role="status" className="font-semibold tabular-nums">튜터 {results.length}명</p>
        {active && (
          <button type="button" onClick={() => update(EMPTY_FILTERS)} className="min-h-11 px-2 text-[15px] font-medium text-ink underline underline-offset-4">
            조건 지우기
          </button>
        )}
      </div>

      {results.length > 0 ? (
        <ul className="mt-2 grid gap-x-10 border-t border-ink md:grid-cols-2">
          {results.map((t) => <li key={t.id}><TutorCard tutor={t} /></li>)}
        </ul>
      ) : (
        <div className="panel mt-2">
          <p className="font-semibold">
            {active ? "조건에 맞는 튜터가 없습니다." : "등록된 튜터가 아직 없습니다."}
          </p>
          <p className="mt-1 text-muted">
            {active ? "대상이나 가격 조건을 하나씩 풀어 보세요." : "튜터 등록이 끝나면 이곳에 표시됩니다."}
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
      className={`control ${value ? "border-ink bg-soft font-semibold" : ""}`}
    >
      <option value="">{label} 전체</option>
      {options.map(([v, text]) => <option key={v} value={v}>{text}</option>)}
    </select>
  );
}
