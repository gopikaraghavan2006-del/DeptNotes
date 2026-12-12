import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Building2,
  CheckCircle2,
  FileUp,
  Globe2,
  Lock,
  ShieldCheck,
  UploadCloud,
  Users,
  X,
} from 'lucide-react';
import { fetchDepartments } from '../api/departmentsApi';
import { uploadNote } from '../api/notesApi';
import { useToast } from '../context/ToastContext';
import AlertBanner from '../components/ui/AlertBanner';
import Button from '../components/ui/Button';
import Card, { CardContent, CardHeader } from '../components/ui/Card';
import { Input, Select, Textarea } from '../components/ui/Input';

const ALLOWED_EXTS = ['.pdf', '.ppt', '.pptx', '.doc', '.docx'];
const MAX_SIZE_BYTES = 20 * 1024 * 1024;

const VISIBILITY_OPTIONS = [
  {
    value: 'private',
    label: 'Private (Only Me)',
    description: 'Only your account can view or download this document.',
    icon: Lock,
  },
  {
    value: 'department',
    label: 'My Department Only',
    description: 'Shared with approved students and faculty in your department.',
    icon: Building2,
  },
  {
    value: 'selected_departments',
    label: 'Selected Departments',
    description: 'Choose specific partner departments permitted to access this note.',
    icon: Users,
  },
  {
    value: 'all_departments',
    label: 'All Departments',
    description: 'Accessible to every approved user across all college departments.',
    icon: Globe2,
  },
];

export default function UploadNotePage() {
  const navigate = useNavigate();
  const toast = useToast();
  const fileInputRef = useRef(null);

  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState({
    title: '',
    subject: '',
    semester: '1',
    tags: '',
    description: '',
    visibility: 'department',
    allowedDepartments: [],
  });
  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchDepartments()
      .then(setDepartments)
      .catch(() => setError('Failed to load departments.'));
  }, []);

  const acceptFile = (chosen) => {
    setError('');
    if (!chosen) {
      setFile(null);
      return;
    }
    const lower = chosen.name.toLowerCase();
    const hasAllowedExt = ALLOWED_EXTS.some((ext) => lower.endsWith(ext));
    if (!hasAllowedExt) {
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      const msg = 'Invalid file type. Allowed types only: .pdf, .ppt, .pptx, .doc, .docx (no images).';
      setError(msg);
      toast.error(msg, 'File rejected');
      return;
    }
    if (chosen.size > MAX_SIZE_BYTES) {
      setFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      const msg = 'File exceeds the 20 MB maximum size limit.';
      setError(msg);
      toast.error(msg, 'File too large');
      return;
    }
    setFile(chosen);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const dropped = e.dataTransfer?.files?.[0];
    if (dropped) acceptFile(dropped);
  };

  const toggleDept = (deptId) => {
    setForm((prev) => {
      const exists = prev.allowedDepartments.includes(deptId);
      return {
        ...prev,
        allowedDepartments: exists
          ? prev.allowedDepartments.filter((id) => id !== deptId)
          : [...prev.allowedDepartments, deptId],
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!file) {
      setError('Please select or drop a PDF, PowerPoint, or Word document to upload.');
      return;
    }
    if (form.visibility === 'selected_departments' && form.allowedDepartments.length === 0) {
      setError('Please select at least one department for Selected Departments visibility.');
      return;
    }

    const fd = new FormData();
    fd.append('title', form.title);
    fd.append('subject', form.subject);
    fd.append('semester', form.semester);
    fd.append('tags', form.tags);
    fd.append('description', form.description);
    fd.append('visibility', form.visibility);
    if (form.visibility === 'selected_departments') {
      fd.append('allowedDepartments', JSON.stringify(form.allowedDepartments));
    }
    fd.append('file', file);

    setSubmitting(true);
    setProgress(0);
    try {
      const created = await uploadNote(fd, (evt) => {
        if (evt.total) {
          setProgress(Math.round((evt.loaded * 100) / evt.total));
        }
      });
      toast.success('Note validated and uploaded securely!');
      navigate(`/notes/${created.id}`);
    } catch (err) {
      const apiErr = err.response?.data;
      const msg = apiErr?.details?.[0]?.message || apiErr?.error || 'Upload failed.';
      setError(msg);
      toast.error(msg, 'Upload rejected');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-primary sm:text-3xl">
          Upload Study Note
        </h1>
        <p className="mt-1 text-sm text-secondary">
          Files are checked by real magic-byte signatures and stored in a private server vault.
        </p>
      </div>

      <Card>
        <CardHeader
          accent
          title="Document Details & Access Policy"
          subtitle="Allowed formats: .pdf, .ppt, .pptx, .doc, .docx · Max 20 MB"
        />
        <CardContent>
          <div className="mb-5 flex items-start gap-3 rounded-xl border border-[#22D3EE]/30 bg-[#22D3EE]/10 p-4 text-xs text-primary">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0891B2] dark:text-[#22D3EE]" />
            <div>
              <p className="font-semibold">Strict Academic Document Policy</p>
              <p className="mt-0.5 text-secondary">
                Allowed ONLY: <span className="font-mono font-semibold text-primary">.pdf, .ppt, .pptx, .doc, .docx</span> · Max{' '}
                <span className="font-semibold text-primary">20 MB</span>. Photos and image files (including renamed images) are automatically rejected.
              </p>
            </div>
          </div>

          <div className="mb-5">
            <AlertBanner type="error" message={error} />
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Glowing Drag & Drop Zone */}
            <div>
              <span className="mb-1.5 block text-sm font-medium text-primary">Document File</span>
              <div
                role="button"
                tabIndex={0}
                onClick={() => fileInputRef.current?.click()}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
                className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition-all duration-200 ${
                  dragging
                    ? 'border-[#22D3EE] bg-[#6366F1]/15 shadow-[0_0_28px_-4px_rgba(34,211,238,0.55)]'
                    : 'border-[#6366F1]/40 bg-page/60 hover:border-[#8B5CF6] hover:bg-raised/60'
                }`}
              >
                <input
                  ref={fileInputRef}
                  id="note-file"
                  type="file"
                  accept=".pdf,.ppt,.pptx,.doc,.docx"
                  onChange={(e) => acceptFile(e.target.files?.[0] || null)}
                  className="sr-only"
                />
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl brand-gradient text-white shadow-glow">
                  <UploadCloud className="h-7 w-7" />
                </div>
                <p className="mt-4 font-display text-sm font-semibold text-primary">
                  Drag &amp; drop your document here, or{' '}
                  <span className="text-[#4F46E5] underline dark:text-[#22D3EE]">browse files</span>
                </p>
                <p className="mt-1.5 text-xs text-secondary">
                  Allowed: <span className="font-mono font-semibold text-primary">.pdf, .ppt, .pptx, .doc, .docx</span> · Max{' '}
                  <span className="font-semibold text-primary">20 MB</span> · No images
                </p>
              </div>

              {file && (
                <div className="mt-3 flex items-center justify-between rounded-xl border border-[#22C55E]/40 bg-[#22C55E]/10 px-4 py-2.5 text-sm">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#22C55E]" />
                    <span className="truncate font-medium text-primary">{file.name}</span>
                    <span className="shrink-0 text-xs text-secondary">
                      ({(file.size / 1024).toFixed(1)} KB)
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setFile(null);
                      if (fileInputRef.current) fileInputRef.current.value = '';
                    }}
                    aria-label="Remove selected file"
                    className="rounded-lg p-1 text-secondary hover:bg-surface hover:text-primary"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>

            <Input
              id="note-title"
              label="Note Title"
              type="text"
              required
              minLength={3}
              maxLength={150}
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Unit 3: Operating Systems — Deadlocks & Memory"
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <Input
                id="note-subject"
                label="Subject"
                type="text"
                required
                minLength={2}
                maxLength={100}
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="Operating Systems"
              />

              <Select
                id="note-semester"
                label="Semester"
                value={form.semester}
                onChange={(e) => setForm({ ...form, semester: e.target.value })}
              >
                {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                  <option key={s} value={s}>
                    Semester {s}
                  </option>
                ))}
              </Select>
            </div>

            <Input
              id="note-tags"
              label="Tags (comma-separated)"
              type="text"
              value={form.tags}
              onChange={(e) => setForm({ ...form, tags: e.target.value })}
              placeholder="deadlocks, paging, exam-prep"
            />

            <Textarea
              id="note-desc"
              label="Description"
              rows={3}
              maxLength={2000}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Topics covered, textbook references, or lecture dates..."
            />

            {/* Visibility Selector */}
            <fieldset>
              <legend className="mb-2 block text-sm font-medium text-primary">
                Visibility &amp; Access Control
              </legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {VISIBILITY_OPTIONS.map((opt) => {
                  const Icon = opt.icon;
                  const active = form.visibility === opt.value;
                  return (
                    <label
                      key={opt.value}
                      className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3.5 transition duration-150 ${
                        active
                          ? 'border-[#6366F1] bg-[#6366F1]/10 ring-1 ring-[#6366F1]'
                          : 'border-subtle bg-page/40 hover:bg-raised/60'
                      }`}
                    >
                      <input
                        type="radio"
                        name="visibility"
                        value={opt.value}
                        checked={active}
                        onChange={(e) => setForm({ ...form, visibility: e.target.value })}
                        className="mt-1 accent-[#6366F1]"
                      />
                      <div>
                        <p className="flex items-center gap-1.5 text-sm font-semibold text-primary">
                          <Icon className="h-3.5 w-3.5 text-[#4F46E5] dark:text-[#22D3EE]" />
                          {opt.label}
                        </p>
                        <p className="mt-0.5 text-xs text-secondary">{opt.description}</p>
                      </div>
                    </label>
                  );
                })}
              </div>
            </fieldset>

            {form.visibility === 'selected_departments' && (
              <fieldset className="rounded-xl border border-subtle bg-page/40 p-4">
                <legend className="px-1 text-xs font-semibold text-primary">
                  Choose Allowed Departments
                </legend>
                <div className="mt-1 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {departments.map((d) => (
                    <label
                      key={d._id}
                      className="flex cursor-pointer items-center gap-2 text-sm text-primary"
                    >
                      <input
                        type="checkbox"
                        checked={form.allowedDepartments.includes(d._id)}
                        onChange={() => toggleDept(d._id)}
                        className="rounded accent-[#6366F1]"
                      />
                      <span>{d.code}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            )}

            {submitting && (
              <div className="space-y-1.5" aria-live="polite">
                <div className="flex items-center justify-between text-xs font-medium text-secondary">
                  <span>{progress < 100 ? 'Uploading document...' : 'Verifying magic bytes...'}</span>
                  <span className="font-mono text-primary">{progress}%</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-raised">
                  <div
                    className="h-full rounded-full brand-gradient transition-all duration-200"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )}

            <Button type="submit" loading={submitting} size="lg" className="w-full">
              <FileUp className="h-4 w-4" />
              {submitting ? 'Validating & Uploading...' : 'Upload Note'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
