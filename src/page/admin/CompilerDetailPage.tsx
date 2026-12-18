import { ReactNode } from 'react';
import CompilerDetailOverview from '../../components/Compiler/CompilerDetailView';
import { useParams } from 'react-router-dom';

export function CompilerDetailPage(): ReactNode {
  const { compilerId } = useParams<{ compilerId: string }>();
  return <CompilerDetailOverview compilerId={compilerId} />;
}
