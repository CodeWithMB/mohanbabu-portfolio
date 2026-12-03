import { BriefcaseBusiness, ChartNoAxesColumn, FileSearch, LayoutDashboard, Search, UsersRound } from 'lucide-react'

export function RecruitmentDashboardMockup() {
  return (
    <div className="recruitment-mockup" role="img" aria-label="Illustrative recruitment dashboard with job openings, candidate list, and resume analysis panel">
      <aside className="recruitment-sidebar">
        <span className="recruitment-brand"><span>H</span>Hiring workspace</span>
        <span className="recruitment-nav active"><LayoutDashboard size={15} /> Overview</span>
        <span className="recruitment-nav"><BriefcaseBusiness size={15} /> Job Openings</span>
        <span className="recruitment-nav"><UsersRound size={15} /> Candidates</span>
        <span className="recruitment-nav"><FileSearch size={15} /> Applications</span>
        <span className="recruitment-nav"><ChartNoAxesColumn size={15} /> Analytics</span>
        <div className="recruitment-profile"><span className="profile-initials">HR</span><span><b>Recruiter</b><small>Workspace</small></span></div>
      </aside>
      <div className="recruitment-main">
        <div className="recruitment-topbar"><span>Workspace <i>/</i> Overview</span><span className="recruitment-search"><Search size={12} /> Search candidates and roles</span></div>
        <div className="recruitment-page-heading"><div><span className="mockup-overline">HIRING WORKSPACE</span><h4>Recruitment overview</h4></div><span className="recruitment-view-label">Illustrative interface</span></div>
        <div className="recruitment-content-grid">
          <div className="recruitment-listing-column">
            <section className="mockup-section"><div className="recruitment-section-heading"><b>Job openings</b><span>View all <i>↗</i></span></div><div className="job-opening"><span className="job-mark mark-lime">FE</span><span><b>Frontend Engineer</b><small>Engineering · Active</small></span><i>↗</i></div><div className="job-opening"><span className="job-mark mark-blue">BE</span><span><b>Backend Engineer</b><small>Engineering · Active</small></span><i>↗</i></div></section>
            <section className="mockup-section candidate-section"><div className="recruitment-section-heading"><b>Recent candidates</b><span>Filter <i>⌄</i></span></div><div className="candidate-row"><span className="candidate-avatar avatar-one">CP</span><span><b>Candidate profile</b><small>TypeScript · React</small></span><em>Review</em></div><div className="candidate-row"><span className="candidate-avatar avatar-two">CP</span><span><b>Candidate profile</b><small>Node.js · PostgreSQL</small></span><em className="status-shortlist">Shortlisted</em></div></section>
          </div>
          <aside className="resume-analysis"><div className="analysis-heading"><span className="analysis-icon"><FileSearch size={14} /></span><span><b>Resume analysis</b><small>Candidate profile</small></span><span className="analysis-menu">···</span></div><div className="analysis-divider" /><span className="mockup-overline">ROLE MATCHING</span><h5>Backend Engineer</h5><p>Relevant experience and skills identified from the uploaded resume.</p><span className="mockup-overline skill-match-label">SKILLS FOUND</span><div className="analysis-skills"><i>Node.js</i><i>REST APIs</i><i>PostgreSQL</i></div><div className="analysis-footer"><span>Review candidate fit</span><span>↗</span></div></aside>
        </div>
        <span className="mockup-caption">Illustrative interface · Recruitment Management System</span>
      </div>
    </div>
  )
}