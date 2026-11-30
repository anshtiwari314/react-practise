import React, { useState, useRef, useLayoutEffect,useEffect } from "react";

function SmartTooltip({ targetRect, children }) {
  const tooltipRef = useRef(null);
  const [tooltipHeight, setTooltipHeight] = useState(0);

  // Measure the tooltip's actual height BEFORE the browser paints it
  useEffect(() => {
    const { height } = tooltipRef.current.getBoundingClientRect();
    setTooltipHeight(height);
  }, []);

  // Decide whether to render above or below the button based on available space
  const topPosition =
    targetRect.top - tooltipHeight < 0
      ? targetRect.bottom + 8 // Not enough space above -> place below
      : targetRect.top - tooltipHeight - 8; // Enough space -> place above

  return (
    <div
      ref={tooltipRef}
      style={{
        position: "fixed",
        left: targetRect.left,
        top: topPosition,
        background: "#111",
        color: "#fff",
        padding: "6px 10px",
        borderRadius: "4px",
      }}
    >
      {children}
    </div>
  );
}

export default function LayoutEffectDemo() {
  const [rect, setRect] = useState(null);
  const buttonRef = useRef(null);

  const toggleTooltip = () => {
    if (rect) {
      setRect(null);
    } else {
      let dimensions=buttonRef.current.getBoundingClientRect()
      console.log("dim ",dimensions)
      setRect(dimensions);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <button ref={buttonRef} onClick={toggleTooltip}>
        Toggle Smart Tooltip
      </button>
      {rect && (
        <SmartTooltip targetRect={rect}>
          Positioned with zero flicker!
        </SmartTooltip>
      )}
    </div>
  );
}
