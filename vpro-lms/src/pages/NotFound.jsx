import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import EmptyState from '../components/common/EmptyState';

export default function NotFound() {
  return <EmptyState icon={Compass} title="Page not found" message="The page you are looking for doesn't exist or has moved." action={<Link to="/" className="btn-primary">Back to dashboard</Link>} />;
}
