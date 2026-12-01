import { useState, type FormEvent } from 'react'
import { ArrowRight, Eye, EyeOff, LockKeyhole, ShieldCheck } from 'lucide-react'

export function AdminLoginPage({ onLogin }: { onLogin: () => void }) {
  const [showPassword, setShowPassword] = useState(false)

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onLogin()
  }

  return (
    <div className="admin-login-page">
      <section className="admin-login-story">
        <a className="admin-brand admin-login-brand" href="/"><span className="admin-brand-image"><img src="/images/ahir-samaj-vadodara-logo.png" alt="" /></span><div><strong>Vadodara Ahir</strong><small>Community administration</small></div></a>
        <div><p className="eyebrow light">Trusted community management</p><h1>Protect every profile.<br /><em>Serve every family.</em></h1><p>Review memberships, confirm family connections and keep the Vadodara community directory accurate.</p></div>
        <div className="admin-login-promise"><ShieldCheck /><span><strong>Private by design</strong><small>Administrative actions are recorded and member privacy remains visible.</small></span></div>
      </section>
      <section className="admin-login-card">
        <div className="admin-login-icon"><LockKeyhole /></div>
        <p className="eyebrow">Administrator access</p><h2>Welcome back</h2><p>Use the preview credentials below. Supabase Auth will replace this preview session when connected.</p>
        <form onSubmit={submit}>
          <label>Email address<input required type="email" defaultValue="admin@vadodaraahir.org" /></label>
          <label>Password<div className="admin-password"><input required type={showPassword ? 'text' : 'password'} defaultValue="admin-preview" /><button type="button" onClick={() => setShowPassword(value => !value)} aria-label="Show password">{showPassword ? <EyeOff /> : <Eye />}</button></div></label>
          <button className="button button-solid button-large full-width" type="submit">Open admin workspace <ArrowRight size={18} /></button>
        </form>
        <a className="admin-back-link" href="/">← Return to community website</a>
      </section>
    </div>
  )
}