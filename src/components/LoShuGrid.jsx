import React from "react";

const POSITIONS = [4, 9, 2, 3, 5, 7, 8, 1, 6];

export default function LoShuGrid({ grid, stagger = false, label = "Lo Shu grid" }) {
  const flat = grid ? grid.flat() : Array(9).fill("");
  const description = POSITIONS.map((position, index) => {
    const value = flat[index];
    return value ? `${position} shows ${value}` : `${position} empty`;
  }).join(", ");

  return (
    <div className="lo-shu-grid" role="img" aria-label={`${label}. ${description}.`}>
      {POSITIONS.map((position, index) => {
        const value = flat[index] || "";
        const isActive = value !== "";
        const lengthClass = isActive ? `lo-shu-cell--len-${Math.min(value.length, 5)}` : "";

        return (
          <div
            className={`lo-shu-cell ${isActive ? "is-active" : ""} ${lengthClass}`.trim()}
            key={position}
          >
            {isActive ? (
              <span
                className="lo-shu-value cell-updated"
                key={`${position}-${value}`}
                style={stagger ? { animationDelay: `${index * 28}ms` } : undefined}
              >
                {value}
              </span>
            ) : (
              <span className="lo-shu-position" aria-hidden="true">
                {position}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
