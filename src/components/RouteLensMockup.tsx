import { Braces, Bug, ChevronRight, Code2, FileCode2, LockKeyhole, Search, ShieldCheck } from 'lucide-react'

const endpoints = [
  ['GET', '/api/incidents'],
  ['POST', '/api/incidents'],
  ['GET', '/api/users/:id'],
  ['DELETE', '/api/users/:id'],
  ['POST', '/api/auth/login'],
]

export function RouteLensMockup() {
  return (
    <div className="route-mockup" role="img" aria-label="Illustrative RouteLens interface showing endpoint explorer, route list, and security inspector">
      <div className="mockup-titlebar"><span className="mockup-window-controls"><i /><i /><i /></span><span className="mockup-title"><Code2 size={13} /> RouteLens <span>/</span> API Explorer</span><span className="mockup-project-tag">EXPRESS · TYPESCRIPT</span></div>
      <div className="route-workspace">
        <aside className="route-sidebar">
          <span className="mockup-overline">WORKSPACE</span>
          <span className="route-sidebar-item selected"><Braces size={15} /> API Explorer</span>
          <span className="route-sidebar-item"><Search size={15} /> Endpoints</span>
          <span className="route-sidebar-item"><ShieldCheck size={15} /> Security</span>
          <span className="route-sidebar-item"><FileCode2 size={15} /> Controllers</span>
          <div className="sidebar-project"><span className="mockup-overline">PROJECT</span><span><ChevronRight size={12} /> express-api</span><span className="sidebar-file">src/routes</span></div>
        </aside>
        <div className="route-endpoints">
          <div className="mockup-panel-heading"><span>ENDPOINTS</span><span className="endpoint-total">Express</span></div>
          <div className="endpoint-search"><Search size={12} /><span>Filter endpoints</span><kbd>/</kbd></div>
          {endpoints.map(([method, path], index) => <div className={`endpoint-row${index === 0 ? ' selected' : ''}`} key={`${method}-${path}`}><b className={`method method-${method.toLowerCase()}`}>{method}</b><span>{path}</span></div>)}
        </div>
        <div className="route-inspector">
          <div className="inspector-top"><span className="method method-get">GET</span><strong>/api/incidents</strong></div>
          <div className="inspector-section"><span className="mockup-overline">CONTROLLER</span><span className="inspector-file"><FileCode2 size={13} /> incident.controller.ts <ArrowUpRightSmall /></span></div>
          <div className="inspector-section"><span className="mockup-overline">SECURITY</span><span className="security-line"><LockKeyhole size={13} /> Authentication <b>JWT</b></span><span className="security-line"><ShieldCheck size={13} /> Authorization <b>RBAC</b></span></div>
          <div className="inspector-section middleware-section"><span className="mockup-overline">MIDDLEWARE CHAIN</span><div className="middleware-chain"><span>authenticate</span><i>→</i><span>authorize</span><i>→</i><span>controller</span></div></div>
          <div className="mockup-caption"><Bug size={11} /> Illustrative interface · RouteLens</div>
        </div>
      </div>
    </div>
  )
}

function ArrowUpRightSmall() {
  return <span className="code-link-icon" aria-hidden="true">↗</span>
}