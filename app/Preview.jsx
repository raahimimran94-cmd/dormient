const concepts = {
  Website: {
    name: 'Studio North', section: 'Website overview', metric: 'Site visitors', total: '12,684', change: '+18.4%',
    secondary: ['Enquiries', '86'], list: 'Top pages', rows: [['Home', '6,412'], ['Services', '3,208'], ['Contact', '1,064']]
  },
  'Online store': {
    name: 'Form Goods', section: 'Store overview', metric: 'Total sales', total: '$18,420', change: '+12.6%',
    secondary: ['Orders', '214'], list: 'Recent orders', rows: [['#1048 · Canvas tote', '$48'], ['#1047 · Desk tray', '$72'], ['#1046 · Studio lamp', '$149']]
  },
  'Mobile app': {
    name: 'Fieldnotes', section: 'App overview', metric: 'Active users', total: '2,486', change: '+16.2%',
    secondary: ['Sessions', '8,214'], list: 'Popular screens', rows: [['Journal', '3,820'], ['Explore', '2,540'], ['Saved entries', '1,124']]
  },
  'Custom software': {
    name: 'Relay', section: 'Operations overview', metric: 'Tasks completed', total: '328', change: '+24.1%',
    secondary: ['Open projects', '24'], list: 'Active projects', rows: [['Client onboarding', 'In progress'], ['Inventory sync', 'In review'], ['Weekly reporting', 'On track']]
  },
  Branding: {
    name: 'Atelier Alto', section: 'Brand workspace', metric: 'Asset views', total: '4,620', change: '+14.8%',
    secondary: ['Downloads', '186'], list: 'Brand assets', rows: [['Primary logo', 'SVG'], ['Social templates', 'Figma'], ['Brand guidelines', 'PDF']]
  },
  'Hosting & care': {
    name: 'Signal', section: 'Hosting overview', metric: 'Site uptime', total: '99.98%', change: 'Healthy',
    secondary: ['Checks passed', '1,440'], list: 'Service checks', rows: [['SSL certificate', 'Active'], ['Daily backup', 'Complete'], ['Page monitoring', 'Online']]
  }
};

const activity = [26, 34, 30, 47, 39, 51, 43, 57, 53, 63, 51, 73, 66, 81, 72, 90];

export default function Preview({ service, business, size }) {
  const concept = concepts[service] ?? concepts.Website;
  return (
    <div className="projectMock" key={service}>
      <div className="mockBrowser" aria-hidden="true">
        <span className="mockLights"><i /><i /><i /></span>
        <span className="mockAddress">workspace.dormient.digital</span>
      </div>
      <div className="mockWorkspace">
        <div className="mockSidebar">
          <div className="mockBrand"><span aria-hidden="true">◈</span><strong>{business.trim() || concept.name}</strong></div>
          <span className="mockActive">▦ Overview</span>
          <span>◷ Activity</span>
          <span>▤ Reports</span>
          <span>⚙ Settings</span>
        </div>
        <div className="mockContent">
          <div className="mockHeading"><strong>{concept.section}</strong><span>Last 30 days</span></div>
          <div className="mockMetrics">
            <div><span>{concept.metric}</span><strong>{concept.total}</strong><small>{concept.change}</small></div>
            <div><span>{concept.secondary[0]}</span><strong>{concept.secondary[1]}</strong></div>
          </div>
          <div className="mockChart" aria-hidden="true">
            {activity.map((height, index) => <i key={index} style={{ height: height + '%' }} />)}
          </div>
          <div className="mockAxis" aria-hidden="true"><span>Week 1</span><span>Week 2</span><span>Week 3</span><span>Week 4</span></div>
          <strong className="mockListTitle">{concept.list}</strong>
          <ul className="mockRows">
            {concept.rows.slice(0, size === 'Lean' ? 2 : 3).map(([label, value]) => <li key={label}><span><i aria-hidden="true" />{label}</span><strong>{value}</strong></li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}
