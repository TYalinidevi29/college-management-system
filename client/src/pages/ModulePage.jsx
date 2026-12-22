import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { crudApi } from "../services/api";
import { MODULES, can } from "../services/moduleConfig";

// Oru page-ae 4 modules-kum use aagum (config padi form + table varum)
export default function ModulePage({ moduleKey }) {
  const { user } = useAuth();
  const config = MODULES[moduleKey];
  const api = useMemo(() => crudApi(config.endpoint), [config.endpoint]);

  const emptyForm = useMemo(() => Object.fromEntries(config.fields.map((f) => [f.name, ""])), [config]);

  const [items, setItems] = useState([]);
  const [refData, setRefData] = useState({}); // dropdown options (e.g. departments)
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [viewItem, setViewItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const canCreate = can(user.role, moduleKey, "create");
  const canUpdate = can(user.role, moduleKey, "update");
  const canDelete = can(user.role, moduleKey, "delete");

  const loadItems = async () => {
    setLoading(true);
    setError("");
    try {
      setItems(await api.list());
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Module maarum bodhu reset
  useEffect(() => {
    setForm(emptyForm);
    setEditingId(null);
    setViewItem(null);
    setSuccess("");
    loadItems();

    config.fields.forEach((f) => {
      if (f.ref) {
        crudApi(MODULES[f.ref.module].endpoint)
          .list()
          .then((data) => setRefData((r) => ({ ...r, [f.name]: data })))
          .catch(() => {});
      }
    });
    // eslint-disable-next-line
  }, [moduleKey]);

  const refLabel = (field, id) => {
    const list = refData[field.name] || [];
    const found = list.find((x) => x._id === id);
    return found ? found[field.ref.labelField] : id;
  };

  const display = (field, value) => {
    if (value === undefined || value === null || value === "") return "-";
    if (field.type === "date") return String(value).slice(0, 10);
    if (field.ref) return refLabel(field, typeof value === "object" ? value._id : value);
    return String(value);
  };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    for (const f of config.fields) {
      if (f.required && !String(form[f.name]).trim()) return `${f.label} is required`;
    }
    return "";
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    const msg = validate();
    if (msg) return setError(msg);

    // Empty values anupa vendaam
    const body = {};
    config.fields.forEach((f) => {
      if (form[f.name] !== "") body[f.name] = f.type === "number" ? Number(form[f.name]) : form[f.name];
    });

    setSaving(true);
    try {
      if (editingId) {
        await api.update(editingId, body);
        setSuccess(`${config.singular} updated successfully`);
      } else {
        await api.create(body);
        setSuccess(`${config.singular} added successfully`);
      }
      setForm(emptyForm);
      setEditingId(null);
      await loadItems();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const startEdit = (item) => {
    const values = {};
    config.fields.forEach((f) => {
      let v = item[f.name];
      if (v && typeof v === "object" && v._id) v = v._id;
      if (f.type === "date" && v) v = String(v).slice(0, 10);
      values[f.name] = v ?? "";
    });
    setForm(values);
    setEditingId(item._id);
    setViewItem(null);
    setError("");
    setSuccess("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelEdit = () => {
    setForm(emptyForm);
    setEditingId(null);
    setError("");
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Delete this ${config.singular.toLowerCase()}?`)) return;
    setError("");
    setSuccess("");
    try {
      await api.remove(item._id);
      setSuccess(`${config.singular} deleted`);
      await loadItems();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleView = async (item) => {
    setError("");
    try {
      setViewItem(await api.get(item._id)); // View by ID
    } catch (err) {
      setError(err.message);
    }
  };

  const renderInput = (f) => {
    if (f.type === "select") {
      const options = f.ref
        ? (refData[f.name] || []).map((o) => ({ value: o._id, label: o[f.ref.labelField] }))
        : (f.options || []).map((o) => ({ value: o, label: o }));
      return (
        <select name={f.name} value={form[f.name]} onChange={handleChange}>
          <option value="">Select {f.label}</option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      );
    }
    if (f.type === "textarea") {
      return <textarea name={f.name} value={form[f.name]} onChange={handleChange} rows={2} />;
    }
    return <input name={f.name} type={f.type} value={form[f.name]} onChange={handleChange} />;
  };

  const showForm = editingId ? canUpdate : canCreate;

  return (
    <div>
      <h1>{config.title}</h1>

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      {showForm && (
        <form className="card form-grid" onSubmit={handleSubmit}>
          <h2 className="full">{editingId ? `Edit ${config.singular}` : `Add ${config.singular}`}</h2>
          {config.fields.map((f) => (
            <label key={f.name}>
              {f.label}
              {f.required && " *"}
              {renderInput(f)}
            </label>
          ))}
          <div className="full actions">
            <button className="btn btn-primary" disabled={saving}>
              {saving ? "Saving..." : editingId ? "Update" : "Add"}
            </button>
            {editingId && (
              <button type="button" className="btn btn-outline" onClick={cancelEdit}>
                Cancel
              </button>
            )}
          </div>
        </form>
      )}

      {viewItem && (
        <div className="card">
          <h2>{config.singular} Details</h2>
          <dl className="details">
            {config.fields.map((f) => (
              <div key={f.name}>
                <dt>{f.label}</dt>
                <dd>{display(f, viewItem[f.name])}</dd>
              </div>
            ))}
          </dl>
          <button className="btn btn-outline" onClick={() => setViewItem(null)}>
            Close
          </button>
        </div>
      )}

      <div className="card">
        <h2>All {config.title}</h2>
        {loading ? (
          <p className="muted">Loading...</p>
        ) : items.length === 0 ? (
          <p className="muted">No records yet.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  {config.fields.map((f) => (
                    <th key={f.name}>{f.label}</th>
                  ))}
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item._id}>
                    {config.fields.map((f) => (
                      <td key={f.name}>{display(f, item[f.name])}</td>
                    ))}
                    <td className="row-actions">
                      <button className="btn btn-small btn-outline" onClick={() => handleView(item)}>
                        View
                      </button>
                      {canUpdate && (
                        <button className="btn btn-small btn-outline" onClick={() => startEdit(item)}>
                          Edit
                        </button>
                      )}
                      {canDelete && (
                        <button className="btn btn-small btn-danger" onClick={() => handleDelete(item)}>
                          Delete
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
