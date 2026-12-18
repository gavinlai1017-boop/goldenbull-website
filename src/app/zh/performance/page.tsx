import ReferencePage, {referenceMeta} from '@/components/ReferencePage';
const props = {page: 'performance', lang: 'zh-Hant'} as const;
export const metadata = referenceMeta(props);
export default function Page() { return <ReferencePage {...props} />; }
