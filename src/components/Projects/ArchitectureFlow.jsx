function NodeIcon({ type = 'default' }) {
  const paths = {
    entry: 'M7 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm0 1c-2.67 0-8 1.34-8 4v1h16v-1c0-2.66-5.33-4-8-4Z',
    service:
      'M3 4h10v8H3V4Zm11 2h2v4h-2V6ZM2 6H0v4h2V6Zm3 10h4v2H5v-2Z',
    ai: 'M8 1.5l1.2 3.5H13l-2.8 2 1.1 3.5L8 9.8 5.7 10.5l1.1-3.5-2.8-2h3.8L8 1.5Z',
    storage:
      'M1 4.5A2.5 2.5 0 0 1 3.5 2h9A2.5 2.5 0 0 1 15 4.5v1A2.5 2.5 0 0 1 12.5 8h-9A2.5 2.5 0 0 1 1 5.5v-1Zm0 4A2.5 2.5 0 0 1 3.5 6.5h9a2.5 2.5 0 0 1 2.5 2.5v1A2.5 2.5 0 0 1 12.5 12.5h-9A2.5 2.5 0 0 1 1 10v-1Z',
    output:
      'M2 2h12v9H9l-2 2v-2H2V2Zm2 2v5h8V4H4Z',
    default:
      'M2 3h12v2H2V3Zm0 4h8v2H2V7Zm0 4h10v2H2v-2Z',
  };

  return (
    <svg
      className="arch-node-icon"
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d={paths[type] ?? paths.default} />
    </svg>
  );
}

function FlowNode({ label, icon = 'default' }) {
  return (
    <div className="arch-node">
      <NodeIcon type={icon} />
      <span className="arch-node-label">{label}</span>
    </div>
  );
}

export default function ArchitectureFlow({ flow }) {
  return (
    <div className="arch-flow">
      {flow.map((step, index) => (
        <div
          key={`${step.nodes.map((node) => node.label).join('-')}-${index}`}
          className="arch-flow-step"
        >
          {index > 0 && (
            <div className="arch-flow-connector" aria-hidden="true">
              <span className="arch-flow-line" />
            </div>
          )}
          <div
            className={`arch-flow-row${step.nodes.length > 1 ? ' arch-flow-row--split' : ''}`}
          >
            {step.nodes.map((node) => (
              <FlowNode
                key={node.label}
                label={node.label}
                icon={node.icon}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
