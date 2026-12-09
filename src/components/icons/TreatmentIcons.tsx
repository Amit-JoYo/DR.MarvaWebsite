import type { ComponentType } from "react";

export interface IconProps {
  className?: string;
  strokeWidth?: number | string;
  "aria-hidden"?: boolean | "true" | "false";
}

export type IconComponent = ComponentType<IconProps>;

/** Builds a 24x24 single-line drawing with the same stroke conventions as lucide-react. */
function lineDrawing(paths: string[]): IconComponent {
  function Icon({ className, strokeWidth = 1.25, ...rest }: IconProps) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        {...rest}
      >
        {paths.map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
    );
  }
  return Icon;
}

// Thin-line anatomical sketches of the treated area, one per clinical treatment.
export const PlasmaIcon = lineDrawing([
  "M12 3.5c-3.2 4.2-5.6 7-5.6 10.2a5.6 5.6 0 0 0 11.2 0c0-3.2-2.4-6-5.6-10.2z",
  "M9.4 14.2a2.7 2.7 0 0 0 2.1 2.5",
]);

export const LipsIcon = lineDrawing([
  "M3 12c2.6-1.9 5-2.9 6.6-2.5 1 .3 1.5 1 2.4 1s1.4-.7 2.4-1c1.6-.4 4 .6 6.6 2.5",
  "M3 12c2.4 1.1 5.4 1.5 9 1.5s6.6-.4 9-1.5",
  "M3 12c2.7 4.7 5.8 6 9 6s6.3-1.3 9-6",
]);

export const JawlineIcon = lineDrawing([
  "M4 6c0 5.6 2.5 10.2 6.6 12.7.8.5 2 .5 2.8 0C17.5 16.2 20 11.6 20 6",
]);

export const SkinRadianceIcon = lineDrawing([
  "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17z",
  "M7.2 10.2a5 5 0 0 1 3.2-3.4",
  "M16.8 13.8a5 5 0 0 1-3.2 3.4",
]);

export const ExpressionLinesIcon = lineDrawing([
  "M5.5 5.5c4-1.3 9-1.3 13 0",
  "M5 9.2c4.3-1.4 9.7-1.4 14 0",
  "M4 17c2.3-2.4 5-3.1 7-1.6",
  "M13 15.4c2-1.5 4.7-.8 7 1.6",
]);

export const CheekboneIcon = lineDrawing([
  "M4 9.5c3.4.3 6.2 2.2 8.2 5.6",
  "M12.2 15.1c2.6.5 5.2.1 7.8-1.3",
  "M9.5 6.2c2.4-.8 5-.5 7.3.9",
]);

export const NeckIcon = lineDrawing([
  "M9 3.5v6.2c0 2.3-1.8 3.9-4.8 5",
  "M15 3.5v6.2c0 2.3 1.8 3.9 4.8 5",
  "M4.2 14.7c2.2 3.2 4.7 4.8 7.8 4.8s5.6-1.6 7.8-4.8",
]);

export const PeelIcon = lineDrawing([
  "M4 8c2.7-1.9 5.3-1.9 8 0s5.3 1.9 8 0",
  "M4 12.5c2.7-1.9 5.3-1.9 8 0s5.3 1.9 8 0",
  "M4 17c2.7-1.9 5.3-1.9 8 0s5.3 1.9 8 0",
]);

export const PigmentationIcon = lineDrawing([
  "M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17z",
  "M9 9.5h.01",
  "M14.5 8.5h.01",
  "M12 13h.01",
  "M16 13.5h.01",
  "M8.5 15h.01",
  "M13.5 16.5h.01",
]);

export const SweatIcon = lineDrawing([
  "M8 4.5c-1.6 2.3-2.8 3.8-2.8 5.4a2.8 2.8 0 0 0 5.6 0C10.8 8.3 9.6 6.8 8 4.5z",
  "M16 11.5c-1.3 1.8-2.2 3-2.2 4.2a2.2 2.2 0 0 0 4.4 0c0-1.2-.9-2.4-2.2-4.2z",
]);
