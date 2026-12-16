
import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import {
  Activity, ArrowDownToLine, ArrowRight, ArrowUpRight, Bell,
  BrainCircuit, ChartNoAxesCombined, Check, ChevronDown,
  ChevronLeft, ChevronRight, Database, FileBarChart,
  FileSpreadsheet, LayoutDashboard, Menu, Plus, Search,
  Settings, ShieldCheck, SlidersHorizontal, Sparkles,
  Upload, X, CircleHelp, AlertTriangle, Undo2
} from 'lucide-react';
import { Brand } from './brand';

const navigation = [
  { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
  { id: 'upload', name: 'Upload Dataset', icon: Upload },
  { id: 'explorer', name: 'Dataset Explorer', icon: Database },
  { id: 'quality', name: 'Quality Assessment', icon: ShieldCheck },
  { id: 'cleaning', name: 'Cleaning Studio', icon: SlidersHorizontal },
  { id: 'visualization', name: 'Visualization', icon: ChartNoAxesCombined },
  { id: 'ml', name: 'ML Evaluation', icon: BrainCircuit },
  { id: 'assistant', name: 'AI Assistant', icon: Sparkles },
  { id: 'reports', name: 'Reports', icon: FileBarChart },
  { id: 'settings', name: 'Settings', icon: Settings },
];

export const workspaceSections = navigation.map(n => n.id);

function EmptyState({ message }: { message: string }) {
  return (
    <div className="empty-state">
      <Database size={25} />
      <p>{message}</p>
    </div>
  );
}

function EmptyChart({ message }: { message: string }) {
  return (
    <div className="chart-empty">
      <EmptyState message={message} />
    </div>
  );
}

export function Workspace({ section }: { section: string }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [popup, setPopup] = useState<'search' | 'notifications' | 'profile' | null>(null);
  const [query, setQuery] = useState('');

  const title = navigation.find(n => n.id === section)?.name ?? 'Dashboard';

  return (
    <div className={`workspace ${collapsed ? 'sidebar-collapsed' : ''}`}>
      <aside className={`sidebar ${mobile ? 'sidebar-mobile-open' : ''}`}>
        <div className="sidebar-brand">
          <Brand compact={collapsed} />
          <button className="icon-button sidebar-close" aria-label="Close sidebar" onClick={() => setMobile(false)}>
            <X size={18} />
          </button>
        </div>

        <div className="sidebar-label eyebrow">THE INTELLIGENCE LAB</div>

        <nav aria-label="Workspace navigation">
          {navigation.map(({ id, name, icon: Icon }, i) => (
            <Link
              key={id}
              to="/workspace/$section"
              params={{ section: id }}
              title={collapsed ? name : undefined}
              className={`${section === id ? 'nav-active' : ''} ${i === 8 ? 'nav-divider' : ''}`}
              onClick={() => setMobile(false)}
            >
              <Icon size={18} strokeWidth={1.7} />
              <span>{name}</span>
              {id === 'assistant' && <small>AI</small>}
            </Link>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="lab-status">
            <span className="status-dot" />
            <span>DataDoctor<small>Explore. Experiment. Discover.</small></span>
          </div>
          <button
            className="text-button collapse-button"
            onClick={() => setCollapsed(!collapsed)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
            <span>Collapse sidebar</span>
          </button>
        </div>
      </aside>

      <div className="workspace-main">
        <header className="workspace-topbar">
          <div>
            <button className="icon-button mobile-menu" aria-label="Open sidebar" onClick={() => setMobile(true)}>
              <Menu size={19} />
            </button>
            <span className="topbar-breadcrumb">
              Workspace <ChevronRight size={13} /> <strong>{title}</strong>
            </span>
          </div>

          <div className="topbar-actions">
            <button
              className="search-trigger"
              onClick={() => {
                setPopup('search');
                setQuery('');
              }}
            >
              <Search size={15} />
              <span>Search the workspace</span>
              <kbd>⌘ K</kbd>
            </button>

            <button
              className="icon-button notification-trigger"
              aria-label="View notifications"
              onClick={() => setPopup(popup === 'notifications' ? null : 'notifications')}
            >
              <Bell size={18} />
            </button>

            <span className="topbar-divider" />

            <button
              className="profile-trigger"
              aria-label="Workspace profile"
              onClick={() => setPopup(popup === 'profile' ? null : 'profile')}
            >
              <Settings size={17} />
              <ChevronDown size={13} />
            </button>
          </div>
        </header>

        <main className="workspace-content">
          <div className="page-heading">
            <div>
              <span className="eyebrow text-primary">YOUR DATA. A CLEARER PICTURE.</span>
              <h1>{section === 'dashboard' ? 'The intelligence overview.' : title}</h1>
              <p>
                {section === 'dashboard'
                  ? 'Your data insights will appear here.'
                  : 'Explore your data and its insights.'}
              </p>
            </div>

            {section !== 'upload' && (
              <Link
                to="/workspace/$section"
                params={{ section: 'upload' }}
                className="button-primary button-small"
              >
                <Plus size={16} /> Upload dataset
              </Link>
            )}
          </div>

          {section === 'dashboard' ? <Dashboard /> :
            section === 'upload' ? <UploadPanel /> :
            section === 'explorer' ? <Explorer /> :
            section === 'quality' ? <Quality /> :
            section === 'cleaning' ? <Cleaning /> :
            section === 'visualization' ? <Visualization /> :
            section === 'ml' ? <MLPanel /> :
            section === 'assistant' ? <Assistant /> :
            section === 'reports' ? <Reports /> :
            <SettingsPanel />}

          <footer className="workspace-footer">
            <span>DATADOCTOR / INTELLIGENCE IS A PROCESS.</span>
            <span><span className="status-dot" /> READY</span>
          </footer>
        </main>
      </div>

      {popup && (
        <div className="popup-backdrop" onClick={() => setPopup(null)}>
          <section
            className="workspace-popup"
            role="dialog"
            aria-modal="true"
            aria-label={popup === 'search' ? 'Search workspace' : popup === 'notifications' ? 'Notifications' : 'Settings'}
            onClick={e => e.stopPropagation()}
          >
            <button className="popup-close icon-button" aria-label="Close dialog" onClick={() => setPopup(null)}>
              <X size={18} />
            </button>

            {popup === 'search' ? (
              <>
                <h2>Where would you like to go?</h2>
                <label className="search-input">
                  <Search size={17} />
                  <input
                    autoFocus
                    aria-label="Find a workspace page"
                    placeholder="Search pages…"
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                  />
                </label>
                <div className="search-results">
                  {navigation
                    .filter(n => n.name.toLowerCase().includes(query.toLowerCase()))
                    .map(({ id, name, icon: Icon }) => (
                      <Link key={id} to="/workspace/$section" params={{ section: id }} onClick={() => setPopup(null)}>
                        <Icon size={17} /> {name} <ArrowRight size={15} />
                      </Link>
                    ))}
                  {!navigation.some(n => n.name.toLowerCase().includes(query.toLowerCase())) && (
                    <p>No pages found.</p>
                  )}
                </div>
              </>
            ) : popup === 'notifications' ? (
              <>
                <span className="eyebrow text-primary">NOTIFICATIONS</span>
                <h2>No notifications yet.</h2>
                <EmptyState message="Your activity notifications will appear here." />
              </>
            ) : (
              <>
                <span className="profile-avatar"><Settings size={20} /></span>
                <h2>Workspace settings</h2>
                <p>Manage your workspace preferences.</p>
                <Link className="text-button" to="/workspace/$section" params={{ section: 'settings' }} onClick={() => setPopup(null)}>
                  Open settings <ArrowRight size={15} />
                </Link>
              </>
            )}
          </section>
        </div>
      )}
    </div>
  );
}

function Dashboard() {
  return (
    <>
      <div className="metric-grid">
        {[
          { name: 'Datasets analyzed', icon: Database },
          { name: 'Average quality score', icon: ShieldCheck },
          { name: 'Issues detected', icon: AlertTriangle },
          { name: 'Cleaned datasets', icon: Check },
        ].map(({ name, icon: Icon }) => (
          <div className="metric-card" key={name}>
            <div><span>{name}</span><Icon size={17} /></div>
            <strong>—</strong>
            <p><span><CircleHelp size={12} /></span>Waiting for dataset</p>
          </div>
        ))}
      </div>

      <div className="dashboard-charts">
        <section className="panel">
          <div className="panel-heading">
            <div><h2>Data quality, getting better.</h2><p>Quality trends will appear after analysis.</p></div>
          </div>
          <EmptyChart message="No quality trend available yet." />
        </section>

        <section className="panel">
          <div className="panel-heading">
            <div><h2>The six pillars.</h2><p>Dataset quality assessment.</p></div>
            <ShieldCheck size={18} className="text-primary" />
          </div>
          <EmptyChart message="Upload a dataset to view its quality assessment." />
        </section>
      </div>

      <section className="panel recent-panel">
        <div className="panel-heading">
          <div><h2>Your recent datasets.</h2><p>Your uploaded datasets will appear here.</p></div>
          <Link className="text-button" to="/workspace/$section" params={{ section: 'explorer' }}>
            View all datasets <ArrowRight size={15} />
          </Link>
        </div>
        <EmptyState message="No datasets available. Upload a dataset to get started." />
      </section>

      <div className="dashboard-bottom">
        <section className="panel">
          <div className="panel-heading"><h2>Inside the laboratory.</h2><Activity size={18} /></div>
          <EmptyState message="Your recent activity will appear here." />
        </section>

        <section className="workspace-prompt">
          <span className="eyebrow">THE NEXT DISCOVERY IS YOURS.</span>
          <h2>Better data.<br />Better decisions.</h2>
          <p>See what’s hiding in your next dataset.</p>
          <Link className="text-button" to="/workspace/$section" params={{ section: 'upload' }}>
            Bring your data <ArrowUpRight size={17} />
          </Link>
          <Database className="prompt-watermark" size={135} strokeWidth={0.7} />
        </section>
      </div>
    </>
  );
}

function UploadPanel() {
  return (
    <>
      <section className="panel upload-panel">
        <span className="upload-symbol"><Upload size={34} strokeWidth={1.2} /></span>
        <h2>Your next discovery starts with data.</h2>
        <p>Select a dataset to begin exploring and analyzing your data.</p>
        <div className="format-tags"><span>CSV</span><span>XLSX</span><span>JSON</span></div>
        <button className="button-primary" disabled>
          <Upload size={17} /> Upload functionality pending
        </button>
        <small>Dataset upload integration will be connected to the analysis service.</small>
      </section>

      <section className="panel">
        <div className="panel-heading"><h2>Dataset history</h2></div>
        <EmptyState message="No upload history yet." />
      </section>
    </>
  );
}

function Explorer() {
  return (
    <>
      <div className="dataset-toolbar">
        <label>Dataset
          <select aria-label="Select dataset" disabled>
            <option>No dataset selected</option>
          </select>
        </label>
        <span className="badge">No dataset loaded</span>
      </div>

      <div className="metric-grid three-metrics">
        {['Total rows', 'Columns', 'Quality score'].map(label => (
          <div className="metric-card" key={label}>
            <div>{label}</div><strong>—</strong><p>Awaiting dataset</p>
          </div>
        ))}
      </div>

      <section className="panel">
        <div className="panel-heading">
          <div><h2>Dataset preview</h2><p>Your actual dataset records will appear here.</p></div>
        </div>
        <EmptyState message="No dataset loaded. Upload a dataset to preview records." />
      </section>

      <section className="panel">
        <div className="panel-heading"><h2>Column intelligence</h2></div>
        <EmptyState message="Column information will appear after dataset analysis." />
      </section>
    </>
  );
}

function Quality() {
  return (
    <>
      <div className="quality-overview">
        <section className="panel score-panel">
          <span className="eyebrow">DATA QUALITY SCORE</span>
          <strong>—<span>/100</span></strong>
          <span className="badge">Awaiting assessment</span>
          <p>Your dataset quality score will be calculated after analysis.</p>
        </section>

        <section className="panel">
          <div className="panel-heading"><h2>Six perspectives. One clear picture.</h2></div>
          <EmptyState message="Quality assessment will appear here." />
        </section>
      </div>

      <section className="panel">
        <div className="panel-heading">
          <div><h2>The six-pillar scorecard</h2><p>Quality assessment results.</p></div>
        </div>
        <EmptyState message="Upload a dataset to calculate the six quality dimensions." />
      </section>

      <div className="info-note">
        <CircleHelp size={19} />
        <p>Quality assessment will use configured validation rules and dataset-specific measurements.</p>
      </div>
    </>
  );
}

function Cleaning() {
  const [chosen, setChosen] = useState<string[]>([]);
  const [plan, setPlan] = useState(false);

  const choices = [
    'Missing-value treatment',
    'Exact duplicate review',
    'Outlier review',
    'Data type correction',
    'Format standardization',
    'Feature selection review',
  ];

  const descriptions = [
    'Review imputation or leave missing values intact.',
    'Review duplicates before deciding what to keep.',
    'Flag unusual values; never remove them automatically.',
    'Review proposed column types before conversion.',
    'Normalize only the formats you approve.',
    'Keep potentially meaningful features until reviewed.',
  ];

  return (
    <>
      <div className="info-note">
        <ShieldCheck size={19} />
        <p>Your original dataset stays untouched. Cleaning operations will be available after a dataset is loaded.</p>
      </div>

      <section className="panel">
        <div className="panel-heading">
          <div><h2>Refine with intention.</h2><p>Choose the operations you’d like to review.</p></div>
        </div>

        <div className="cleaning-options">
          {choices.map((c, i) => (
            <label key={c}>
              <input
                type="checkbox"
                checked={chosen.includes(c)}
                onChange={() => {
                  setPlan(false);
                  setChosen(chosen.includes(c) ? chosen.filter(x => x !== c) : [...chosen, c]);
                }}
              />
              <span><strong>{c}</strong><p>{descriptions[i]}</p></span>
              <SlidersHorizontal size={17} />
            </label>
          ))}
        </div>

        <div className="panel-actions">
          <button className="text-button" onClick={() => { setChosen([]); setPlan(false); }}>
            <Undo2 size={15} /> Reset selections
          </button>
          <button className="button-primary button-small" disabled={!chosen.length} onClick={() => setPlan(true)}>
            Preview cleaning plan <ArrowRight size={16} />
          </button>
        </div>
      </section>

      {plan && (
        <section className="panel cleaning-plan" role="status">
          <span className="eyebrow text-primary">REVIEW BEFORE ACTION</span>
          <h2>Your proposed plan</h2>
          <ul>{chosen.map(c => <li key={c}><Check size={15} />{c}</li>)}</ul>
          <p>Cleaning preview requires a loaded dataset and the connected analysis service.</p>
          <button className="text-button" onClick={() => setPlan(false)}>Dismiss preview <X size={15} /></button>
        </section>
      )}
    </>
  );
}

function Visualization() {
  return (
    <>
      <div className="info-note">
        <ChartNoAxesCombined size={19} />
        <p>Visualizations are generated from the actual uploaded dataset.</p>
      </div>

      <div className="dashboard-charts">
        <section className="panel">
          <div className="panel-heading">
            <div><h2>Missing-value distribution</h2><p>Missing entries by column.</p></div>
          </div>
          <EmptyChart message="No missing-value information available." />
        </section>

        <section className="panel">
          <div className="panel-heading">
            <div><h2>Quality progression</h2><p>Dataset quality history.</p></div>
          </div>
          <EmptyChart message="No quality history available." />
        </section>
      </div>

      <section className="panel">
        <div className="panel-heading">
          <div><h2>Feature correlation</h2><p>Correlation matrix.</p></div>
        </div>
        <EmptyState message="Correlation analysis will appear after dataset processing." />
      </section>
    </>
  );
}

function MLPanel() {
  const [shown, setShown] = useState(false);

  return (
    <>
      <div className="info-note">
        <BrainCircuit size={19} />
        <p>ML evaluation is optional. Model training requires a dataset and a held-out test set.</p>
      </div>

      <section className="panel">
        <div className="panel-heading"><h2>Design your experiment.</h2></div>

        <div className="config-grid">
          <label>Target column
            <select disabled><option>Select target column</option></select>
          </label>
          <label>Task type
            <select><option>Classification</option><option>Regression</option></select>
          </label>
          <label>Algorithm
            <select>
              <option>Random Forest</option>
              <option>Logistic Regression</option>
              <option>Decision Tree</option>
            </select>
          </label>
          <label>Test split
            <select><option>20% held-out</option><option>30% held-out</option></select>
          </label>
        </div>

        <div className="panel-actions">
          <span className="subtle">No dataset loaded.</span>
          <button className="button-primary button-small" disabled onClick={() => setShown(true)}>
            Run evaluation <ArrowRight size={16} />
          </button>
        </div>
      </section>

      {shown && (
        <section className="panel">
          <div className="panel-heading"><h2>Model evaluation results</h2></div>
          <EmptyState message="No evaluation results available." />
        </section>
      )}
    </>
  );
}

function Assistant() {
  const prompts = [
    'Explain the six pillars',
    'How should I handle outliers?',
    'What does the quality score mean?',
  ];

  return (
    <section className="panel assistant-panel">
      <div className="panel-heading">
        <div>
          <h2><Sparkles size={19} /> Your data, in plain language.</h2>
          <p>Ask questions about your dataset.</p>
        </div>
      </div>

      <div className="assistant-welcome">
        <span className="assistant-symbol"><Sparkles size={30} /></span>
        <h3>A clearer conversation with your data.</h3>
        <p>AI-powered explanations will be available after connecting the AI service.</p>
      </div>

      <div className="assistant-prompts">
        {prompts.map(p => (
          <button key={p} disabled>{p}<ArrowUpRight size={15} /></button>
        ))}
      </div>

      <div className="assistant-input">
        <input placeholder="AI Assistant will be available soon" aria-label="Assistant unavailable" disabled />
        <button className="icon-button" disabled aria-label="Send unavailable"><ArrowRight size={18} /></button>
      </div>
    </section>
  );
}

function Reports() {
  const reports = [
    ['Dataset quality report', 'Six pillars, overall quality and issue summary.'],
    ['Cleaning history', 'Proposed treatments, approvals and comparison.'],
    ['ML evaluation report', 'Held-out metrics and experimental configuration.'],
  ];

  return (
    <section className="panel">
      <div className="panel-heading">
        <div><h2>Intelligence worth sharing.</h2><p>Generate reports from your actual analysis results.</p></div>
      </div>

      <div className="report-list">
        {reports.map(([title, desc]) => (
          <div key={title}>
            <span className="file-icon"><FileBarChart size={23} /></span>
            <div><h3>{title}</h3><p>{desc}</p></div>
            <span className="badge">Awaiting analysis</span>
          </div>
        ))}
      </div>

      <EmptyState message="No reports generated yet." />
    </section>
  );
}

function SettingsPanel() {
  const [hints, setHints] = useState(true);

  return (
    <>
      <section className="panel">
        <div className="panel-heading">
          <div><h2>Your laboratory, your way.</h2><p>Manage your workspace preferences.</p></div>
        </div>

        <div className="settings-row">
          <div><h3>Guided explanations</h3><p>Show additional help while exploring your data.</p></div>
          <button
            role="switch"
            aria-checked={hints}
            aria-label="Guided explanations"
            className={`toggle ${hints ? 'toggle-on' : ''}`}
            onClick={() => setHints(!hints)}
          >
            <span />
          </button>
        </div>

        {hints && (
          <div className="info-note">
            <CircleHelp size={18} />
            <p>Guided explanations will help you understand your dataset and analysis results.</p>
          </div>
        )}

        <div className="settings-row">
          <div><h3>Original data preservation</h3><p>Original datasets must remain untouched during cleaning.</p></div>
          <span className="badge">Always protected</span>
        </div>

        <div className="settings-row">
          <div><h3>Automatic model training</h3><p>Training requires an explicit user action.</p></div>
          <span className="badge">Never automatic</span>
        </div>
      </section>

      <section className="panel">
        <div className="panel-heading"><h2>About this release</h2></div>
        <p className="table-note">
          DataDoctor · Dataset intelligence, quality assessment, cleaning and machine learning.
        </p>
        <Link to="/" className="text-button about-link">
          Return to the experience <ArrowUpRight size={16} />
        </Link>
      </section>
    </>
  );
}
