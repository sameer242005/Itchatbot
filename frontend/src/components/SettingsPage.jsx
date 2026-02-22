import { useState } from 'react'

function SettingsPage() {
  const [profile, setProfile] = useState({ name: 'Admin User', email: 'admin@company.com' })
  const [passwords, setPasswords] = useState({ current: '', newPass: '', confirm: '' })
  const [saved, setSaved] = useState(false)
  const [pwError, setPwError] = useState('')
  const [pwSaved, setPwSaved] = useState(false)

  const handleProfileSave = (e) => {
    e.preventDefault()
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const handlePasswordSave = (e) => {
    e.preventDefault()
    setPwError('')
    if (passwords.newPass !== passwords.confirm) { setPwError('Passwords do not match'); return }
    if (passwords.newPass.length < 6) { setPwError('Minimum 6 characters required'); return }
    setPwSaved(true)
    setPasswords({ current: '', newPass: '', confirm: '' })
    setTimeout(() => setPwSaved(false), 2500)
  }

  const card = {background:'white', borderRadius:'12px', border:'1px solid #f1f5f9', boxShadow:'0 1px 3px rgba(0,0,0,0.04)', overflow:'hidden', marginBottom:'16px'}
  const cardHeader = {padding:'16px 24px', borderBottom:'1px solid #f1f5f9'}
  const cardBody = {padding:'20px 24px'}
  const label = {display:'block', fontSize:'12px', fontWeight:'500', color:'#64748b', marginBottom:'6px'}
  const input = {width:'100%', padding:'10px 14px', fontSize:'13px', border:'1px solid #e2e8f0', borderRadius:'8px', outline:'none', background:'#f8fafc', color:'#334155', boxSizing:'border-box'}

  return (
    <div>
      <div style={{marginBottom:'24px'}}>
        <h1 style={{fontSize:'20px', fontWeight:'600', color:'#1e293b'}}>Settings</h1>
        <p style={{fontSize:'13px', color:'#94a3b8', marginTop:'4px'}}>Manage your account preferences.</p>
      </div>

      <div style={{maxWidth:'940px'}}>

        {/* Profile Card */}
        <div style={card}>
          <div style={cardHeader}>
            <p style={{fontSize:'13px', fontWeight:'600', color:'#334155'}}>Profile Information</p>
            <p style={{fontSize:'12px', color:'#94a3b8', marginTop:'2px'}}>Update your name and email address.</p>
          </div>
          <form onSubmit={handleProfileSave} style={cardBody}>
            <div style={{marginBottom:'14px'}}>
              <label style={label}>Full Name</label>
              <input style={input} type="text" value={profile.name} onChange={(e) => setProfile({...profile, name: e.target.value})} />
            </div>
            <div style={{marginBottom:'18px'}}>
              <label style={label}>Email Address</label>
              <input style={input} type="email" value={profile.email} onChange={(e) => setProfile({...profile, email: e.target.value})} />
            </div>
            <div style={{display:'flex', alignItems:'center', gap:'12px'}}>
              <button type="submit" style={{padding:'9px 20px', background:'#2563eb', color:'white', border:'none', borderRadius:'8px', fontSize:'13px', fontWeight:'500', cursor:'pointer'}}>
                {saved ? '✓ Saved' : 'Save Changes'}
              </button>
              {saved && <span style={{fontSize:'12px', color:'#16a34a'}}>Profile updated successfully</span>}
            </div>
          </form>
        </div>

        {/* Password Card */}
        <div style={card}>
          <div style={cardHeader}>
            <p style={{fontSize:'13px', fontWeight:'600', color:'#334155'}}>Change Password</p>
            <p style={{fontSize:'12px', color:'#94a3b8', marginTop:'2px'}}>Use a strong password you don't use elsewhere.</p>
          </div>
          <form onSubmit={handlePasswordSave} style={cardBody}>
            {pwError && (
              <div style={{padding:'10px 14px', background:'#fef2f2', border:'1px solid #fee2e2', borderRadius:'8px', color:'#ef4444', fontSize:'12px', marginBottom:'14px'}}>
                {pwError}
              </div>
            )}
            <div style={{marginBottom:'14px'}}>
              <label style={label}>Current Password</label>
              <input style={input} type="password" placeholder="••••••••" value={passwords.current} onChange={(e) => setPasswords({...passwords, current: e.target.value})} />
            </div>
            <div style={{marginBottom:'14px'}}>
              <label style={label}>New Password</label>
              <input style={input} type="password" placeholder="••••••••" value={passwords.newPass} onChange={(e) => setPasswords({...passwords, newPass: e.target.value})} />
            </div>
            <div style={{marginBottom:'18px'}}>
              <label style={label}>Confirm New Password</label>
              <input style={input} type="password" placeholder="••••••••" value={passwords.confirm} onChange={(e) => setPasswords({...passwords, confirm: e.target.value})} />
            </div>
            <div style={{display:'flex', alignItems:'center', gap:'12px'}}>
              <button type="submit" style={{padding:'9px 20px', background:'#1e293b', color:'white', border:'none', borderRadius:'8px', fontSize:'13px', fontWeight:'500', cursor:'pointer'}}>
                Update Password
              </button>
              {pwSaved && <span style={{fontSize:'12px', color:'#16a34a'}}>Password updated successfully</span>}
            </div>
          </form>
        </div>

        {/* Danger Zone */}
        <div style={{...card, border:'1px solid #fee2e2'}}>
          <div style={{...cardHeader, borderBottom:'1px solid #fef2f2'}}>
            <p style={{fontSize:'13px', fontWeight:'600', color:'#ef4444'}}>Danger Zone</p>
            <p style={{fontSize:'12px', color:'#94a3b8', marginTop:'2px'}}>Permanent actions that cannot be undone.</p>
          </div>
          <div style={{...cardBody, display:'flex', alignItems:'center', justifyContent:'space-between'}}>
            <div>
              <p style={{fontSize:'13px', fontWeight:'500', color:'#334155'}}>Delete Account</p>
              <p style={{fontSize:'12px', color:'#94a3b8', marginTop:'2px'}}>All your data will be permanently removed.</p>
            </div>
            <button style={{padding:'8px 16px', border:'1px solid #fca5a5', background:'white', color:'#ef4444', borderRadius:'8px', fontSize:'13px', fontWeight:'500', cursor:'pointer'}}>
              Delete
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}

export default SettingsPage