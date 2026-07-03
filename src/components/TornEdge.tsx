interface TornEdgeProps {
  /** Цвет секции, ПОД которую «рвётся» край */
  fill: string;
  flip?: boolean;
}

export function TornEdge({ fill, flip = false }: TornEdgeProps) {
  return (
    <svg
      className="block h-7 w-full"
      viewBox="0 0 1200 28"
      preserveAspectRatio="none"
      aria-hidden="true"
      style={flip ? { transform: 'scaleY(-1)' } : undefined}
    >
      <path
        d="M0 28 L0 12 L38 6 L74 14 L118 4 L166 12 L214 7 L260 15 L310 5 L358 13
           L410 6 L458 14 L508 4 L560 12 L610 7 L658 15 L710 5 L758 12 L810 6
           L858 14 L908 4 L958 12 L1010 7 L1058 14 L1108 5 L1154 12 L1200 8 L1200 28 Z"
        fill={fill}
      />
    </svg>
  );
}
