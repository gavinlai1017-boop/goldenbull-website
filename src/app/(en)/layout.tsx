import SiteShell from '@/components/SiteShell';
export {metadata} from '@/components/SiteShell';
export default function Layout({children}: {children: React.ReactNode}) {
  return <SiteShell lang="en">{children}</SiteShell>;
}
