import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function Reveal({ children, className = '', as: Tag = 'div' }) {
  const { ref, visible } = useScrollReveal();

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'in' : ''} ${className}`.trim()}
    >
      {children}
    </Tag>
  );
}
