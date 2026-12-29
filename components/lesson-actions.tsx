"use client";

import { useState } from "react";

const MESSAGES = {
  join: "시연용 화면입니다. 실제 서비스에서는 여기서 줌 수업방이 열립니다.",
  move: "시연용 화면입니다. 실제 서비스에서는 가능한 시간을 골라 변경을 요청합니다.",
};

export function LessonActions() {
  const [pressed, setPressed] = useState<keyof typeof MESSAGES>();
  return (
    <>
      <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
        <button type="button" onClick={() => setPressed("join")} className="btn btn-primary sm:px-12">수업 입장</button>
        <button type="button" onClick={() => setPressed("move")} className="btn border border-line bg-white hover:bg-soft">시간 변경</button>
      </div>
      <p role="status" className={pressed ? "mt-3 rounded-xs bg-sample-soft p-4 text-sm font-medium text-sample" : ""}>
        {pressed && MESSAGES[pressed]}
      </p>
    </>
  );
}
