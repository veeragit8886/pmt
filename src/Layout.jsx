// src/components/Layout.jsx
import './index.css' // Your global styles

function Layout({ children }) {
  return (
    <div style={{ fontFamily: 'Geist, sans-serif' }}>
      {children}
    </div>
  )
}

export default Layout;
