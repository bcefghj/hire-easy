import { Suspense, lazy } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { ModeProvider, useMode } from './shell/ModeContext'
import { ToastProvider } from './ui/Toast'
import { ModeToggle } from './shell/ModeToggle'
import { DesktopShell } from './shell/DesktopShell'
import { PhoneShell } from './shell/PhoneShell'
import { PageTransition } from './shell/PageTransition'
import { CandidatePanelProvider } from './shell/CandidatePanel'
import { ChatPanel } from './screens/ChatPanel'
import { Skeleton } from './ui/kit'

const Dashboard = lazy(() => import('./screens/Dashboard'))
const Jobs = lazy(() => import('./screens/Jobs'))
const JobDetail = lazy(() => import('./screens/JobDetail'))
const TalentPool = lazy(() => import('./screens/TalentPool'))
const Browser = lazy(() => import('./screens/Browser'))
const Interview = lazy(() => import('./screens/Interview'))
const Calendar = lazy(() => import('./screens/Calendar'))
const Report = lazy(() => import('./screens/Report'))
const Knowledge = lazy(() => import('./screens/Knowledge'))
const Brain = lazy(() => import('./screens/Brain'))
const Poster = lazy(() => import('./screens/Poster'))
const DataHub = lazy(() => import('./screens/DataHub'))
const Settings = lazy(() => import('./screens/Settings'))
const More = lazy(() => import('./screens/More'))

function Fallback(): JSX.Element {
  return (
    <div className="space-y-3 p-4">
      <Skeleton className="h-24 w-full" />
      <Skeleton className="h-40 w-full" />
      <Skeleton className="h-40 w-full" />
    </div>
  )
}

function ChatRoute(): JSX.Element {
  const { mode } = useMode()
  if (mode === 'desktop') return <Navigate to="/dashboard" replace />
  return <ChatPanel variant="full" />
}
function MoreRoute(): JSX.Element {
  const { mode } = useMode()
  if (mode === 'desktop') return <Navigate to="/dashboard" replace />
  return <More />
}

function AppRoutes(): JSX.Element {
  return (
    <Suspense fallback={<Fallback />}>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/:id" element={<JobDetail />} />
        <Route path="/pool" element={<TalentPool />} />
        <Route path="/browser" element={<Browser />} />
        <Route path="/interview" element={<Interview />} />
        <Route path="/calendar" element={<Calendar />} />
        <Route path="/report" element={<Report />} />
        <Route path="/knowledge" element={<Knowledge />} />
        <Route path="/brain" element={<Brain />} />
        <Route path="/poster" element={<Poster />} />
        <Route path="/datahub" element={<DataHub />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/chat" element={<ChatRoute />} />
        <Route path="/more" element={<MoreRoute />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Suspense>
  )
}

function Shell(): JSX.Element {
  const { mode } = useMode()
  const loc = useLocation()
  const isChatFull = mode === 'phone' && loc.pathname.startsWith('/chat')

  const content = (
    <div className="relative h-full">
      <CandidatePanelProvider>
        {isChatFull ? <AppRoutes /> : <PageTransition>{<AppRoutes />}</PageTransition>}
      </CandidatePanelProvider>
    </div>
  )

  return mode === 'desktop' ? <DesktopShell>{content}</DesktopShell> : <PhoneShell>{content}</PhoneShell>
}

export default function App(): JSX.Element {
  return (
    <ModeProvider>
      <ToastProvider>
        <ModeToggle />
        <Shell />
      </ToastProvider>
    </ModeProvider>
  )
}
