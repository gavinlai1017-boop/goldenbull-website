import Resources, {resourceMeta} from '@/components/Resources';
const options = { page: 'research', zh: false } as const;
export const metadata = resourceMeta(options);
export default function Page() { return <Resources {...options}/>; }
