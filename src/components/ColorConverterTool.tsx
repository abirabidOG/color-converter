"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import {
  Check,
  Copy,
  Sparkles,
  ShieldCheck,
  AlertCircle,
  Code2,
  RotateCcw,
} from "lucide-react";
import {
  SAMPLE_HEX,
  buildAllValuesText,
  buildCssVariablesBlock,
  buildFormatRows,
  convertFromRgb,
  parseColorInput,
} from "@/lib/colorConversion";
import { trackColorConverted, trackCopyColor } from "@/lib/analytics";

export default function ColorConverterTool() {
  const [rawInput, setRawInput] = useState<string>("");
  const [activeRgb, setActiveRgb] = useState<{ r: number; g: number; b: number } | null>(
    null
  );
  const [inputSource, setInputSource] = useState<
    "hex" | "rgb" | "hsl" | "picker" | "sample"
  >("hex");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [copiedRowId, setCopiedRowId] = useState<string | null>(null);
  const [copiedCssVars, setCopiedCssVars] = useState(false);
  const [copiedAllValues, setCopiedAllValues] = useState(false);

  const debounceTrackRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (debounceTrackRef.current) clearTimeout(debounceTrackRef.current);
    };
  }, []);

  const converted = useMemo(() => {
    if (!activeRgb) return null;
    return convertFromRgb(activeRgb.r, activeRgb.g, activeRgb.b, inputSource);
  }, [activeRgb, inputSource]);

  const rows = useMemo(() => {
    if (!converted) return [];
    return buildFormatRows(converted);
  }, [converted]);

  const scheduleTrackConvert = (
    hex: string,
    src: "hex" | "rgb" | "hsl" | "picker" | "sample",
    immediate = false
  ) => {
    if (debounceTrackRef.current) clearTimeout(debounceTrackRef.current);
    if (immediate) {
      trackColorConverted({ hex, inputFormat: src });
    } else {
      debounceTrackRef.current = setTimeout(() => {
        trackColorConverted({ hex, inputFormat: src });
      }, 400);
    }
  };

  const handleTextChange = (val: string) => {
    setRawInput(val);
    const trimmed = val.trim();
    if (!trimmed) {
      setErrorMsg(null);
      return;
    }

    const parsed = parseColorInput(trimmed);
    if (!parsed) {
      setErrorMsg("That does not look like a colour. Try a HEX like #5846F6.");
      return;
    }

    setErrorMsg(null);
    setActiveRgb({ r: parsed.r, g: parsed.g, b: parsed.b });
    setInputSource(parsed.inputFormat);
    const conv = convertFromRgb(parsed.r, parsed.g, parsed.b, parsed.inputFormat);
    scheduleTrackConvert(conv.hex, parsed.inputFormat, true);
  };

  const handlePickerChange = (pickerHex: string) => {
    const parsed = parseColorInput(pickerHex);
    if (!parsed) return;
    const formatted = `#${pickerHex.replace("#", "").toUpperCase()}`;
    setRawInput(formatted);
    setErrorMsg(null);
    setActiveRgb({ r: parsed.r, g: parsed.g, b: parsed.b });
    setInputSource("picker");
    scheduleTrackConvert(formatted, "picker", false);
  };

  const handleTrySample = () => {
    const parsed = parseColorInput(SAMPLE_HEX);
    if (!parsed) return;
    setRawInput(SAMPLE_HEX);
    setErrorMsg(null);
    setActiveRgb({ r: parsed.r, g: parsed.g, b: parsed.b });
    setInputSource("sample");
    scheduleTrackConvert(SAMPLE_HEX, "sample", true);
  };

  const handleReset = () => {
    setRawInput("");
    setActiveRgb(null);
    setErrorMsg(null);
  };

  const copyString = async (text: string, formatLabel: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }

    if (converted) {
      trackCopyColor({ format: formatLabel, hex: converted.hex });
    }
  };

  const handleCopyRow = async (id: string, value: string, label: string) => {
    await copyString(value, label);
    setCopiedRowId(id);
    setTimeout(() => setCopiedRowId(null), 2000);
  };

  const handleCopyCssVars = async () => {
    if (rows.length === 0) return;
    await copyString(buildCssVariablesBlock(rows), "css_variables");
    setCopiedCssVars(true);
    setTimeout(() => setCopiedCssVars(false), 2000);
  };

  const handleCopyAllValues = async () => {
    if (rows.length === 0) return;
    await copyString(buildAllValuesText(rows), "all_values");
    setCopiedAllValues(true);
    setTimeout(() => setCopiedAllValues(false), 2000);
  };

  return (
    <section
      aria-label="Color Converter Workspace"
      className="w-full max-w-5xl mx-auto px-4 sm:px-6 space-y-6"
    >
      <div className="rounded-2xl border border-[#E5E1D6] bg-white p-5 sm:p-7 shadow-xs space-y-6">
        {/* Top Input Row */}
        <div className="rounded-2xl border border-[#E5E1D6] bg-[#F4F2EC]/60 p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor="color-input-field"
              className="text-xs font-bold uppercase tracking-wider text-[#4F4E55]"
            >
              Enter or pick a colour (HEX, RGB, or HSL)
            </label>
            {converted && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 rounded-full border border-[#E5E1D6] bg-white px-3 py-1 text-[11px] font-bold text-[#4F4E55] hover:text-[#0B0B0D] transition-colors"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>Clear</span>
              </button>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="flex items-center gap-3 flex-1 min-w-0">
              <input
                id="color-picker-input"
                type="color"
                value={converted ? converted.hex : SAMPLE_HEX}
                onChange={(e) => handlePickerChange(e.target.value)}
                aria-label="Pick a colour from colour picker"
                className="h-12 w-16 shrink-0 cursor-pointer rounded-xl border border-[#E5E1D6] bg-white p-1"
              />
              <input
                id="color-input-field"
                type="text"
                value={rawInput}
                onChange={(e) => handleTextChange(e.target.value)}
                placeholder="Try #5846F6, 5846F6, rgb(88, 70, 246) or hsl(248, 90%, 62%)"
                aria-label="Type or paste a colour code such as HEX, RGB, or HSL"
                aria-invalid={!!errorMsg}
                className={`w-full min-w-0 rounded-xl border bg-white px-4 py-3 font-mono text-sm font-bold text-[#0B0B0D] placeholder:font-sans placeholder:font-normal placeholder:text-[#4F4E55]/70 focus:outline-none focus:ring-2 ${
                  errorMsg
                    ? "border-red-400 focus:ring-red-200"
                    : "border-[#E5E1D6] focus:border-[#1F8C7F] focus:ring-[#1F8C7F]/20"
                }`}
              />
            </div>

            {!converted && (
              <button
                type="button"
                onClick={handleTrySample}
                className="shrink-0 inline-flex items-center justify-center gap-2 rounded-full bg-[#1F8C7F] hover:bg-[#176E64] text-white px-5 py-3 text-sm font-bold shadow-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F8C7F]"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Try a sample colour</span>
              </button>
            )}
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs sm:text-sm font-medium text-red-700"
            >
              <AlertCircle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" aria-hidden="true" />
              <span>{errorMsg}</span>
            </div>
          )}
        </div>

        {/* Empty State */}
        {!converted ? (
          <div className="rounded-2xl border border-dashed border-[#E5E1D6] bg-[#F4F2EC]/45 p-8 sm:p-12 text-center space-y-4">
            <p className="text-base sm:text-lg font-bold text-[#0B0B0D]">
              Paste a HEX, RGB, or HSL colour above — or test a sample colour
            </p>
            <p className="text-xs sm:text-sm text-[#4F4E55] max-w-md mx-auto leading-relaxed">
              Instantly view a full-size colour swatch alongside rounded HEX, RGB, HSL, HSV, CMYK, and OKLCH outputs ready to copy.
            </p>
            <div>
              <button
                type="button"
                onClick={handleTrySample}
                className="inline-flex items-center gap-2 rounded-full bg-[#1F8C7F] hover:bg-[#176E64] text-white px-6 py-3.5 text-sm font-extrabold shadow-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F8C7F]"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Try a sample colour</span>
              </button>
            </div>
          </div>
        ) : (
          /* ACTIVE RESULT: BIG SWATCH + 6-ROW TABLE + BULK COPY BUTTONS */
          <div className="space-y-6">
            {/* Big Live Colour Swatch */}
            <div
              data-testid="live-color-swatch"
              className="rounded-2xl border border-[#E5E1D6] min-h-[150px] sm:min-h-[180px] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 transition-colors duration-150"
              style={{
                backgroundColor: converted.hex,
                color: converted.isLightColor ? "#0B0B0D" : "#FFFFFF",
              }}
            >
              <div className="space-y-1">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider opacity-80">
                  Live Colour Swatch
                </span>
                <p className="text-3xl sm:text-4xl font-black font-mono tracking-tight">
                  {converted.hex}
                </p>
              </div>
              <p className="text-xs sm:text-sm font-mono font-medium opacity-85">
                {converted.rgb}
              </p>
            </div>

            {/* Converted Formats Table */}
            <div className="rounded-2xl border border-[#E5E1D6] bg-white overflow-hidden">
              <div className="divide-y divide-[#E5E1D6]">
                {rows.map((row) => {
                  const isCopied = copiedRowId === row.id;
                  return (
                    <div
                      key={row.id}
                      data-testid={`format-row-${row.id}`}
                      className="p-4 sm:px-6 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-[#F4F2EC]/40 transition-colors"
                    >
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 sm:gap-4">
                          <span className="w-16 shrink-0 font-mono text-xs font-extrabold uppercase tracking-wider text-[#1F8C7F]">
                            {row.label}
                          </span>
                          <span
                            data-testid={`format-value-${row.id}`}
                            className="font-mono text-sm sm:text-base font-bold text-[#0B0B0D] break-all"
                          >
                            {row.value}
                          </span>
                        </div>
                        {row.note && (
                          <p className="text-[11px] text-[#4F4E55] sm:pl-20">
                            {row.note}
                          </p>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopyRow(row.id, row.value, row.label)}
                        aria-label={`Copy ${row.label} value`}
                        className="shrink-0 inline-flex items-center justify-center gap-1.5 rounded-full border border-[#E5E1D6] bg-white hover:border-[#1F8C7F] hover:text-[#1F8C7F] px-4 py-2 text-xs font-bold text-[#0B0B0D] transition-colors self-end sm:self-auto"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#1F8C7F]" aria-hidden="true" />
                            <span className="text-[#1F8C7F]">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Copy All Action Bar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 rounded-2xl border border-[#E5E1D6] bg-[#F4F2EC] p-4 sm:p-5">
              <div className="flex items-center gap-2 text-xs font-bold text-[#4F4E55]">
                <Code2 className="h-4 w-4 text-[#1F8C7F]" aria-hidden="true" />
                <span>Export all formats together</span>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyCssVars}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1F8C7F] hover:bg-[#176E64] text-white px-5 py-2.5 text-xs sm:text-sm font-bold shadow-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F8C7F]"
                >
                  {copiedCssVars ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Copied CSS Variables</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy All as CSS Variables</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleCopyAllValues}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#E5E1D6] bg-white hover:border-[#1F8C7F] hover:text-[#1F8C7F] text-[#0B0B0D] px-5 py-2.5 text-xs sm:text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F8C7F]"
                >
                  {copiedAllValues ? (
                    <>
                      <Check className="h-4 w-4 text-[#1F8C7F]" aria-hidden="true" />
                      <span className="text-[#1F8C7F]">Copied All Values</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy All Values</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Privacy Badge under tool */}
      <div className="flex justify-center pt-1">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E1D6] bg-[#F4F2EC] px-4 py-2 text-xs font-semibold text-[#4F4E55] text-center">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#1F8C7F]" aria-hidden="true" />
          <span>
            100% private. Nothing is uploaded, the conversion runs in your browser.
          </span>
        </div>
      </div>
    </section>
  );
}
