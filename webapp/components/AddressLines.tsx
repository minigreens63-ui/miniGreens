"use client";

import { useEffect, useState } from "react";

// Three separate address inputs. They are joined into the single `street` string that the
// addresses table (shared with the mobile app) already stores, so no schema change is needed.
export function joinAddressLines(line1: string, line2: string, landmark: string): string {
  return [line1, line2, landmark ? `Landmark: ${landmark}` : ""]
    .map((s) => s.trim())
    .filter(Boolean)
    .join(", ");
}

export function AddressLines({
  onChange,
  inputClass,
  labelClass,
  idPrefix = "",
}: {
  onChange: (street: string) => void;
  inputClass: string;
  labelClass: string;
  idPrefix?: string;
}) {
  const [line1, setLine1] = useState("");
  const [line2, setLine2] = useState("");
  const [landmark, setLandmark] = useState("");

  // A fresh "new address" form starts empty, so drop any street left over from a saved address.
  useEffect(() => {
    onChange("");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function emit(a: string, b: string, c: string) {
    onChange(joinAddressLines(a, b, c));
  }

  return (
    <>
      <div className="sm:col-span-2">
        <label className={labelClass} htmlFor={`${idPrefix}address1`}>Flat, house no. and building</label>
        <input
          id={`${idPrefix}address1`}
          required
          autoComplete="address-line1"
          className={inputClass}
          value={line1}
          onChange={(e) => { setLine1(e.target.value); emit(e.target.value, line2, landmark); }}
          placeholder="Flat 4B, Green Park Apartments"
        />
      </div>
      <div className="sm:col-span-2">
        <label className={labelClass} htmlFor={`${idPrefix}address2`}>Street, area and locality</label>
        <input
          id={`${idPrefix}address2`}
          required
          autoComplete="address-line2"
          className={inputClass}
          value={line2}
          onChange={(e) => { setLine2(e.target.value); emit(line1, e.target.value, landmark); }}
          placeholder="12th Main, Indiranagar"
        />
      </div>
      <div className="sm:col-span-2">
        <label className={labelClass} htmlFor={`${idPrefix}landmark`}>Landmark (optional)</label>
        <input
          id={`${idPrefix}landmark`}
          className={inputClass}
          value={landmark}
          onChange={(e) => { setLandmark(e.target.value); emit(line1, line2, e.target.value); }}
          placeholder="Near the metro station"
        />
      </div>
    </>
  );
}
