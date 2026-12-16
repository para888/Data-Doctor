import { Activity } from 'lucide-react';
import { Link } from '@tanstack/react-router';
export function Brand({ compact = false }: { compact?: boolean }) {
  return <Link to="/" className="brand" aria-label="DataDoctor home"><span className="brand-mark"><Activity size={24}/></span>{!compact && <span>Data<span className="text-primary">Doctor</span><sup>®</sup></span>}</Link>;
}
