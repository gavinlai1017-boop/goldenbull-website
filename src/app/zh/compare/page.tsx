import Resources, {resourceMeta} from '@/components/Resources';
const options = { page: 'compare', zh: true } as const;
export const metadata = resourceMeta(options);
export default function Page() { return <Resources {...options}/>; }
