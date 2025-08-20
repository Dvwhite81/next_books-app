'use client';

import ReduxProvider from '@/lib/redux/ReduxProvider';

export default function MainProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return <ReduxProvider>{children}</ReduxProvider>;
}
