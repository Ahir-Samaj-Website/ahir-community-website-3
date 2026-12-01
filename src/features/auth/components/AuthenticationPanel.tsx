import { ArrowRight, CheckCircle2, Clock3, LockKeyhole, Mail, ShieldCheck } from 'lucide-react'
type Props = { onGooglePreview: () => void; onApprovedPreview: () => void; onPendingPreview: () => void; onCreateProfile: () => void }
function GoogleMark() { return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.8 3-4.3 3-7.3Z"/><path fill="#34A853" d="M12 22c2.7 0 5-.9 6.6-2.4L15.4 17c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22Z"/><path fill="#FBBC05" d="M6.4 13.9A6 6 0 0 1 6.1 12c0-.7.1-1.3.3-1.9V7.5H3.1A10 10 0 0 0 2 12c0 1.6.4 3.1 1.1 4.5l3.3-2.6Z"/><path fill="#EA4335" d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.8A9.7 9.7 0 0 0 12 2a10 10 0 0 0-8.9 5.5l3.3 2.6C7.2 7.8 9.4 6 12 6Z"/></svg> }
export function AuthenticationPanel({ onGooglePreview, onApprovedPreview, onPendingPreview, onCreateProfile }: Props) {
  return <div className="member-auth-panel google-auth-panel">
    <div className="modal-icon"><LockKeyhole /></div><p className="eyebrow"><span /> Secure member access</p><h2>Welcome back</h2><p>Each family member can use their own Gmail account. New accounts create a profile for community review before private access opens.</p>
    <button className="google-signin" onClick={onGooglePreview}><GoogleMark /><span>Continue with Google</span><ArrowRight /></button>
    <div className="auth-divider"><span>or preview the member journey</span></div>
    <div className="member-preview-actions"><button className="member-preview-card" onClick={onApprovedPreview}><span className="approved"><CheckCircle2 /></span><div><strong>Approved member</strong><small>Open directory and family workspace</small></div><ArrowRight /></button><button className="member-preview-card" onClick={onPendingPreview}><span className="pending"><Clock3 /></span><div><strong>Pending member</strong><small>See profile review status</small></div><ArrowRight /></button></div>
    <div className="member-auth-security"><ShieldCheck /><span><strong>One Gmail, one member profile</strong><small>Production sign-in will use Google OAuth through Supabase.</small></span></div>
    <button className="auth-create-link" onClick={onCreateProfile}><Mail /> New to the community? Create your profile</button>
    <p className="member-preview-note">Google sign-in is demonstrated in preview mode until Supabase project credentials are connected.</p>
  </div>
}
