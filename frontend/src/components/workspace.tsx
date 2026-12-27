import { useEffect, useState } from 'react';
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
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [dragging, setDragging] = useState(false);

  const API = "http://localhost:8000/api";

  const selectFile = (selected: File | undefined) => {
    if (!selected) return;

    const allowed = [".csv", ".xlsx", ".xls", ".json"];
    const extension = selected.name
      .substring(selected.name.lastIndexOf("."))
      .toLowerCase();

    if (!allowed.includes(extension)) {
      setMessage("Unsupported file format.");
      return;
    }

    if (selected.size > 25 * 1024 * 1024) {
      setMessage("Maximum upload size is 25 MB.");
      return;
    }

    setFile(selected);
    setMessage("");
  };

  const uploadFile = async () => {
    if (!file) return;

    setUploading(true);
    setMessage("");

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await fetch(`${API}/datasets/upload`, {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.detail || "Upload failed");
      }

      localStorage.setItem(
        "active_dataset_id",
        result.dataset_id
      );

      localStorage.setItem(
        "active_dataset_name",
        result.filename
      );

      setMessage("Upload successful. Opening Dataset Explorer...");

      window.location.href = "/workspace/explorer";

    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Unable to upload dataset."
      );
    } finally {
      setUploading(false);
    }
  };

  return (
    <section className="panel upload-panel">

      <span className="upload-symbol">
        <Upload size={34} strokeWidth={1.2} />
      </span>

      <span className="eyebrow">
        DATADOCTOR / DATA INGESTION SYSTEM
      </span>

      <h2>Your next discovery starts with data.</h2>

      <p>
        Select a dataset from your computer to begin
        exploring and analyzing your data.
      </p>

      <div
        className={`upload-dropzone ${dragging ? "drag-active" : ""}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          selectFile(e.dataTransfer.files[0]);
        }}
      >

        <Upload size={32} />

        <h3>
          {file ? file.name : "Drag and drop your dataset here"}
        </h3>

        <p>
          {file
            ? `${(file.size / 1024 / 1024).toFixed(2)} MB`
            : "or browse files from your computer"}
        </p>

        <label className="button-primary upload-browse">
          Browse Files

          <input
            type="file"
            accept=".csv,.xlsx,.xls,.json"
            hidden
            onChange={(e) => selectFile(e.target.files?.[0])}
          />
        </label>

      </div>

      <div className="format-tags">
        <span>CSV</span>
        <span>XLSX</span>
        <span>XLS</span>
        <span>JSON</span>
      </div>

      <div className="upload-actions">

        <button
          className="button-primary"
          disabled={!file || uploading}
          onClick={uploadFile}
        >
          {uploading ? "Uploading..." : "Upload Dataset"}

          <ArrowRight size={17} />
        </button>

        {file && (
          <button
            className="text-button"
            onClick={() => {
              setFile(null);
              setMessage("");
            }}
          >
            Remove file
          </button>
        )}

      </div>

      {message && (
        <p className="upload-message" role="status">
          {message}
        </p>
      )}

      <small>
        Maximum file size: 25 MB · Original file preserved
      </small>

    </section>
  );
}
function Explorer() {

  const API = "http://localhost:8000/api";

  const [datasetId, setDatasetId] = useState(
    localStorage.getItem("active_dataset_id") || ""
  );

  const [data, setData] = useState<any>(null);

  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const pageSize = 50;

  useEffect(() => {

    if (!datasetId) {
      setData(null);
      return;
    }

    const controller = new AbortController();

    async function fetchDataset() {

      setLoading(true);
      setError("");

      try {

        const response = await fetch(
          `${API}/datasets/${datasetId}/rows?page=${page}&page_size=${pageSize}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Unable to retrieve dataset");
        }

        const result = await response.json();

        setData(result);

      } catch (err: any) {

        if (err.name !== "AbortError") {
          setError(err.message);
        }

      } finally {

        if (!controller.signal.aborted) {
          setLoading(false);
        }

      }
    }

    fetchDataset();

    return () => controller.abort();

  }, [datasetId, page]);

  if (!datasetId) {

    return (
      <section className="panel dataset-empty">

        <Database size={40} />

        <h2>No dataset loaded</h2>

        <p>
          Upload a dataset to begin exploring its records.
        </p>

        <Link
          to="/workspace/$section"
          params={{ section: "upload" }}
          className="button-primary"
        >
          Upload Dataset
          <ArrowRight size={16} />
        </Link>

      </section>
    );

  }

  if (error) {

    return (
      <section className="panel">

        <h2>Dataset retrieval failed</h2>

        <p>{error}</p>

        <button
          className="button-primary"
          onClick={() => setPage(page)}
        >
          Retry
        </button>

      </section>
    );

  }

  if (loading && !data) {
    return <section className="panel">Loading dataset...</section>;
  }

  if (!data) return null;

  return (

    <div className="explorer-interface">

      {/* HEADER */}

      <section className="explorer-heading">

        <div>

          <span className="eyebrow">
            DATADOCTOR / INTELLIGENCE SYSTEM
          </span>

          <h2>Dataset Explorer</h2>

          <p>
            Complete dataset inspection and intelligence.
          </p>

        </div>

        <span className="badge">
          ORIGINAL DATA PRESERVED
        </span>

      </section>


      {/* METRICS */}

      <div className="metric-grid three-metrics">

        <div className="metric-card">
          <div>Total Records</div>
          <strong>{data.total_rows.toLocaleString()}</strong>
          <p>Complete dataset</p>
        </div>

        <div className="metric-card">
          <div>Total Columns</div>
          <strong>{data.total_columns}</strong>
          <p>Available attributes</p>
        </div>

        <div className="metric-card">
          <div>Current Page</div>
          <strong>{data.page}/{data.total_pages}</strong>
          <p>{data.returned_rows} records displayed</p>
        </div>

      </div>


      {/* DATA TABLE */}

      <section className="panel">

        <div className="panel-heading">

          <div>

            <h2>Complete Dataset Records</h2>

            <p>
              {data.filename} · Actual uploaded records
            </p>

          </div>

          <span className="badge">
            LIVE DATA
          </span>

        </div>

        <div className="explorer-table-scroll">

          <table className="explorer-table">

            <thead>

              <tr>

                <th>ROW</th>

                {data.columns.map((column: any) => (

                  <th key={column.name}>
                    {column.name}
                  </th>

                ))}

              </tr>

            </thead>

            <tbody>

              {data.records.map((record: any, index: number) => (

                <tr key={`${page}-${index}`}>

                  <td>
                    {(page - 1) * pageSize + index + 1}
                  </td>

                  {data.columns.map((column: any) => (

                    <td key={column.name}>

                      {record[column.name] === null
                        ? <span className="null-value">NULL</span>
                        : String(record[column.name])}

                    </td>

                  ))}

                </tr>

              ))}

            </tbody>

          </table>

        </div>


        {/* PAGINATION */}

        <div className="explorer-pagination">

          <span>
            Showing {
              data.total_rows === 0
                ? 0
                : (page - 1) * pageSize + 1
            } – {
              Math.min(page * pageSize, data.total_rows)
            } of {data.total_rows.toLocaleString()} records
          </span>

          <div>

            <button
              disabled={page <= 1 || loading}
              onClick={() => setPage(p => p - 1)}
            >
              <ChevronLeft size={17} />
            </button>

            <span>{page} / {data.total_pages}</span>

            <button
              disabled={page >= data.total_pages || loading}
              onClick={() => setPage(p => p + 1)}
            >
              <ChevronRight size={17} />
            </button>

          </div>

        </div>

      </section>


      {/* COLUMN INTELLIGENCE */}

      <section className="panel">

        <div className="panel-heading">

          <div>

            <h2>Column Intelligence</h2>

            <p>
              Structure and completeness of every column.
            </p>

          </div>

        </div>

        <div className="column-summary">

          {data.columns.map((column: any) => (

            <div key={column.name}>

              <Database size={17} />

              <strong>{column.name}</strong>

              <span>{column.data_type}</span>

              <p>
                {column.null_count.toLocaleString()} missing values
                <br />
                {column.unique_count.toLocaleString()} unique values
              </p>

            </div>

          ))}

        </div>

      </section>

    </div>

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
