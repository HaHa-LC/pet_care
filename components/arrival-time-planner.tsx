"use client";

import { useMemo, useState } from "react";

type ArrivalTimePlannerProps = {
  variant?: "light" | "dark";
  title?: string;
  description?: string;
};

const CONTACT_PHONE = "400-888-2026";
const CONTACT_WECHAT = "PAWSPA2026";

function toInputValue(date: Date) {
  const next = new Date(date);
  next.setMinutes(0, 0, 0);
  next.setHours(next.getHours() + 2);

  const year = next.getFullYear();
  const month = String(next.getMonth() + 1).padStart(2, "0");
  const day = String(next.getDate()).padStart(2, "0");
  const hours = String(next.getHours()).padStart(2, "0");
  const minutes = String(next.getMinutes()).padStart(2, "0");

  return `${year}-${month}-${day}T${hours}:${minutes}`;
}

function formatArrivalTime(value: string) {
  if (!value) {
    return "暂未选择";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "暂未选择";
  }

  return new Intl.DateTimeFormat("zh-CN", {
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);
}

export function ArrivalTimePlanner({
  variant = "light",
  title = "先定一个到店时间，预约会更顺手",
  description = "选好时间后可直接复制预约信息，发给门店或电话沟通都更省事。",
}: ArrivalTimePlannerProps) {
  const [arrivalTime, setArrivalTime] = useState(() => toInputValue(new Date()));
  const [copyLabel, setCopyLabel] = useState("复制预约信息");

  const bookingMessage = useMemo(() => {
    return `你好，我想预约宠物洗护，期望到店时间是 ${formatArrivalTime(arrivalTime)}。请帮我安排合适时段，谢谢。`;
  }, [arrivalTime]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(bookingMessage);
      setCopyLabel("已复制");
      window.setTimeout(() => setCopyLabel("复制预约信息"), 1800);
    } catch {
      setCopyLabel("复制失败，请手动复制");
      window.setTimeout(() => setCopyLabel("复制预约信息"), 2200);
    }
  };

  return (
    <div className={`booking-widget booking-widget-${variant}`} aria-label="预约到店时间">
      <div className="booking-widget-head">
        <span className="booking-kicker">预约时间</span>
        <strong>{title}</strong>
        <p>{description}</p>
      </div>

      <div className="booking-widget-grid">
        <div className="booking-field">
          <label className="booking-label" htmlFor="arrival-time">
            期望到店时间
          </label>
          <input
            id="arrival-time"
            className="booking-input"
            type="datetime-local"
            value={arrivalTime}
            min={toInputValue(new Date())}
            onChange={(event) => setArrivalTime(event.target.value)}
          />
        </div>

        <div className="booking-preview">
          <span className="booking-preview-label">预约信息预览</span>
          <p>{bookingMessage}</p>
        </div>
      </div>

      <div className="booking-actions">
        <button type="button" className="button button-primary" onClick={handleCopy}>
          {copyLabel}
        </button>
        <div className="booking-contact">
          <span>电话：{CONTACT_PHONE}</span>
          <span>微信：{CONTACT_WECHAT}</span>
        </div>
      </div>
    </div>
  );
}
