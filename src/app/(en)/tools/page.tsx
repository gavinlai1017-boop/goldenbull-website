import Resources, {resourceMeta} from '@/components/Resources';
const options = { page: 'tools', zh: false } as const;
export const metadata = resourceMeta(options);
export default function Page() { return <Resources {...options}/>; }
