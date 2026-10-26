// The whole site after the Oct 19, 2026 shutdown. Standalone on purpose: no auth, theme or
// Supabase dependencies, so it keeps working after the backend project is deleted.
export default function ShutDown() {
  return (
    <main
      className="min-h-screen flex items-center justify-center px-6 py-16"
      style={{ background: '#0a0a0a', color: '#f2ede4', fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, Arial, sans-serif" }}
    >
      <div className="w-full max-w-md">
        <img src="/logo-dark.png" alt="prmptVAULT" style={{ height: 32, width: 'auto' }} />

        <h1 className="mt-10 text-4xl font-black uppercase leading-none tracking-tight">
          We've closed<br /><span style={{ color: '#3d7fff' }}>the vault.</span>
        </h1>

        <p className="mt-8 text-[15px] leading-relaxed" style={{ color: '#9e9488' }}>
          prmptVAULT shut down on October 19, 2026. Accounts, prompts and generated files are being
          permanently deleted, and billing is off, so nobody will be charged.
        </p>
        <p className="mt-4 text-[15px] leading-relaxed" style={{ color: '#9e9488' }}>
          Thank you to everyone who made something here.
        </p>

        <p className="mt-10 pt-5 text-sm" style={{ color: '#726c62', borderTop: '1px solid #302d29' }}>
          — Nick, prmptVAULT
        </p>
      </div>
    </main>
  )
}
