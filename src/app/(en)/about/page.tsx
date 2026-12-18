import ReferencePage, {referenceMeta} from '@/components/ReferencePage';
const props = {page: 'about', lang: 'en'} as const;
export const metadata = referenceMeta(props);
export default function Page() { return <ReferencePage {...props} />; }
