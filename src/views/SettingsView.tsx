import { useTheme, type AccentTheme } from '../context/ThemeContext';
import { useToast } from '../context/ToastContext';
import { Card, CardHeader, Button, Badge } from '../components/ui';
import { PageHeader } from '../components/dashboard/EmptyState';
import { user } from '../data/mock';
import { Check, Moon, Sun, Palette, Bell, Shield, Globe, CreditCard } from 'lucide-react';
import { classNames } from '../lib/format';

const ACCENTS: { id: AccentTheme; label: string; color: string }[] = [
  { id: 'blue', label: 'Blue', color: '#3366ff' },
  { id: 'purple', label: 'Purple', color: '#8b5cf6' },
  { id: 'emerald', label: 'Emerald', color: '#10b981' },
];

const TOGGLES = [
  { id: 'notifications', label: 'Push Notifications', desc: 'Get alerts for transactions and bills', icon: Bell, on: true },
  { id: '2fa', label: 'Two-Factor Authentication', desc: 'Add an extra layer of security', icon: Shield, on: true },
  { id: 'biometric', label: 'Biometric Login', desc: 'Use fingerprint or face unlock', icon: Shield, on: false },
  { id: 'weekly', label: 'Weekly Summary Email', desc: 'Receive a weekly financial digest', icon: Globe, on: true },
];

export function SettingsView() {
  const { mode, setMode, accent, setAccent } = useTheme();
  const { toast } = useToast();

  return (
    <div className="space-y-6">
      <PageHeader title="Settings" subtitle="Manage your account and preferences" />

      {/* Profile */}
      <Card>
        <CardHeader title="Profile" subtitle="Your account information" />
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-center">
          <div className="accent-bg flex h-20 w-20 items-center justify-center rounded-full text-2xl font-bold text-white">
            {user.initials}
          </div>
          <div className="flex-1 text-center sm:text-left">
            <p className="font-display text-lg font-semibold text-slate-900 dark:text-white">{user.name}</p>
            <p className="text-sm text-slate-400">{user.email}</p>
            <Badge variant="info">{user.plan} member</Badge>
          </div>
          <Button variant="outline" onClick={() => toast({ type: 'info', title: 'Edit profile' })}>Edit Profile</Button>
        </div>
      </Card>

      {/* Appearance */}
      <Card>
        <CardHeader title="Appearance" subtitle="Customize the look and feel" />
        <div className="space-y-5">
          <div>
            <p className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
              <Palette className="h-4 w-4" /> Theme Mode
            </p>
            <div className="grid grid-cols-2 gap-3 sm:max-w-md">
              <button
                onClick={() => setMode('light')}
                className={classNames(
                  'flex items-center gap-3 rounded-xl border p-3 transition-colors',
                  mode === 'light' ? 'accent-bg border-transparent text-white' : 'border-slate-500/10 text-slate-700 hover:bg-slate-500/10 dark:text-slate-200',
                )}
              >
                <Sun className="h-5 w-5" /> Light
                {mode === 'light' && <Check className="ml-auto h-4 w-4" />}
              </button>
              <button
                onClick={() => setMode('dark')}
                className={classNames(
                  'flex items-center gap-3 rounded-xl border p-3 transition-colors',
                  mode === 'dark' ? 'accent-bg border-transparent text-white' : 'border-slate-500/10 text-slate-700 hover:bg-slate-500/10 dark:text-slate-200',
                )}
              >
                <Moon className="h-5 w-5" /> Dark
                {mode === 'dark' && <Check className="ml-auto h-4 w-4" />}
              </button>
            </div>
          </div>

          <div>
            <p className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
              <Palette className="h-4 w-4" /> Accent Color
            </p>
            <div className="flex flex-wrap gap-3">
              {ACCENTS.map((a) => (
                <button
                  key={a.id}
                  onClick={() => {
                    setAccent(a.id);
                    toast({ type: 'success', title: `${a.label} accent applied` });
                  }}
                  className={classNames(
                    'flex items-center gap-2.5 rounded-xl border p-3 transition-all',
                    accent === a.id ? 'border-transparent ring-2 ring-offset-2 ring-offset-white dark:ring-offset-slate-900' : 'border-slate-500/10 hover:bg-slate-500/10',
                  )}
                  style={accent === a.id ? ({ '--tw-ring-color': a.color } as React.CSSProperties) : undefined}
                >
                  <span className="h-6 w-6 rounded-full" style={{ backgroundColor: a.color }} />
                  <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{a.label}</span>
                  {accent === a.id && <Check className="h-4 w-4 accent-text" />}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Card>

      {/* Preferences */}
      <Card>
        <CardHeader title="Preferences" subtitle="Notifications and security" />
        <div className="space-y-3">
          {TOGGLES.map((t) => {
            const Icon = t.icon;
            return (
              <div key={t.id} className="flex items-center gap-3 rounded-xl border border-slate-500/10 p-3.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-500/10 text-slate-500">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-slate-900 dark:text-white">{t.label}</p>
                  <p className="text-[11px] text-slate-400">{t.desc}</p>
                </div>
                <button
                  onClick={() => toast({ type: 'info', title: `${t.label} toggled` })}
                  className={classNames(
                    'relative h-6 w-11 rounded-full transition-colors',
                    t.on ? 'accent-bg' : 'bg-slate-500/30',
                  )}
                  aria-pressed={t.on}
                >
                  <span
                    className={classNames(
                      'absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform',
                      t.on ? 'translate-x-5' : 'translate-x-0.5',
                    )}
                  />
                </button>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Billing */}
      <Card>
        <CardHeader title="Billing" subtitle="Your subscription" />
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 text-white">
              <CreditCard className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{user.plan} Plan</p>
              <p className="text-[11px] text-slate-400">₹999/month • Renews on Jul 15, 2026</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => toast({ type: 'info', title: 'Manage billing' })}>Manage</Button>
            <Button onClick={() => toast({ type: 'info', title: 'Upgrade plan' })}>Upgrade</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
