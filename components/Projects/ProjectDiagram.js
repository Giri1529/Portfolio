import styles from "./Projects.module.scss";

// Line-art architecture sketches. Labels come only from the public project
// descriptions; no metrics, hostnames or client details.

const Node = ({ x, y, w = 130, h = 46, label, sub, accent = false }) => (
  <g>
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx="10"
      className={accent ? styles.nodeAccent : styles.node}
    />
    <text
      x={x + w / 2}
      y={sub ? y + h / 2 - 3 : y + h / 2 + 4}
      textAnchor="middle"
      className={styles.nodeLabel}
    >
      {label}
    </text>
    {sub && (
      <text
        x={x + w / 2}
        y={y + h / 2 + 12}
        textAnchor="middle"
        className={styles.nodeSub}
      >
        {sub}
      </text>
    )}
  </g>
);

const Link = ({ d }) => <path d={d} className={styles.flow} />;

const Atrium = () => (
  <>
    <Link d="M160 63 C 200 63, 200 103, 230 103" />
    <Link d="M160 143 C 200 143, 200 113, 230 113" />
    <Link d="M360 100 C 400 100, 400 63, 430 63" />
    <Link d="M360 108 C 400 108, 400 163, 430 163" />
    <Link d="M295 130 L 295 190" />
    <Node x={30} y={40} w={130} label="Tenants" />
    <Node x={30} y={120} w={130} label="OIDC + TOTP" />
    <Node x={230} y={80} label="FastAPI" sub="tenant-aware API" accent />
    <Node x={430} y={40} label="PostgreSQL" sub="row-level security" />
    <Node x={430} y={140} label="Job queue" sub="claim / lease / retry" />
    <Node x={230} y={190} label="Live progress" sub="server-sent events" />
  </>
);

const QLoRA = () => (
  <>
    <Link d="M160 63 L 230 63" />
    <Link d="M360 63 L 430 63" />
    <Link d="M495 86 L 495 140" />
    <Node x={30} y={40} label="7B code model" />
    <Node x={230} y={40} label="QLoRA adapters" sub="parameter-efficient" accent />
    <Node x={430} y={40} label="Azure ML" sub="training runs" />
    <Node x={430} y={140} label="MLflow" sub="experiment tracking" />
    {/* abstract run curves, no values */}
    <g className={styles.curves}>
      <path d="M40 200 C 90 190, 120 170, 170 165 S 250 150, 300 148" />
      <path d="M40 215 C 90 210, 130 195, 180 188 S 250 172, 300 168" />
      <path d="M40 230 C 100 226, 140 212, 190 205 S 260 195, 300 190" />
    </g>
    <text x="40" y="255" className={styles.nodeSub}>
      compared runs
    </text>
  </>
);

const Agent = () => {
  const stages = Array.from({ length: 13 }, (_, i) => 30 + i * 45);
  return (
    <>
      <Link d="M30 120 L 570 120" />
      {stages.map((cx, i) => (
        <circle
          key={cx}
          cx={cx}
          cy="120"
          r={i === 3 ? 9 : 6}
          className={i === 3 ? styles.dotAccent : styles.dot}
        />
      ))}
      <Link d="M165 111 L 165 80" />
      <Node x={95} y={34} w={140} label="Auto-approval" sub="risk-tier routing" accent />
      <Node x={150} y={170} w={300} h={50} label="Engine gateway" sub="Claude Agent SDK stages" />
      <Link d="M300 134 L 300 170" />
      <text x="30" y="150" className={styles.nodeSub}>
        13-stage pipeline
      </text>
    </>
  );
};

const DIAGRAMS = { atrium: Atrium, qlora: QLoRA, agent: Agent };

const ProjectDiagram = ({ kind }) => {
  const Diagram = DIAGRAMS[kind];
  if (!Diagram) return null;
  return (
    <svg
      viewBox="0 0 600 270"
      className={styles.diagram}
      preserveAspectRatio="xMidYMin meet"
      aria-hidden="true"
    >
      <Diagram />
    </svg>
  );
};

export default ProjectDiagram;
