/**
 * Dashboard Page - Phase 1 Skeleton
 */
export default function Dashboard() {
    return (
        <div style={{ padding: '2rem' }}>
            <header style={{
                backgroundColor: 'white',
                padding: '1rem 2rem',
                marginBottom: '2rem',
                borderRadius: '8px',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
                <h1 style={{ margin: 0 }}>Salon Dashboard</h1>
            </header>

            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '1rem',
                marginBottom: '2rem'
            }}>
                {/* Stats Cards */}
                <div style={{
                    backgroundColor: 'white',
                    padding: '1.5rem',
                    borderRadius: '8px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}>
                    <h3 style={{ margin: '0 0 0.5rem 0', color: '#666' }}>Total Bookings</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: 0 }}>0</p>
                </div>

                <div style={{
                    backgroundColor: 'white',
                    padding: '1.5rem',
                    borderRadius: '8px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}>
                    <h3 style={{ margin: '0 0 0.5rem 0', color: '#666' }}>Pending Requests</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: 0 }}>0</p>
                </div>

                <div style={{
                    backgroundColor: 'white',
                    padding: '1.5rem',
                    borderRadius: '8px',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}>
                    <h3 style={{ margin: '0 0 0.5rem 0', color: '#666' }}>Services</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: 0 }}>0</p>
                </div>
            </div>

            <div style={{
                backgroundColor: 'white',
                padding: '2rem',
                borderRadius: '8px',
                boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
            }}>
                <h2 style={{ marginTop: 0 }}>Welcome to Your Salon Dashboard</h2>
                <p style={{ color: '#666' }}>
                    This is the Phase 1 skeleton. Full functionality will be added in upcoming phases.
                </p>

                <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
                    <a
                        href="/dashboard/services"
                        style={{
                            padding: '0.75rem 1.5rem',
                            backgroundColor: '#007bff',
                            color: 'white',
                            textDecoration: 'none',
                            borderRadius: '4px'
                        }}
                    >
                        Manage Services
                    </a>

                    <a
                        href="/dashboard/bookings"
                        style={{
                            padding: '0.75rem 1.5rem',
                            backgroundColor: '#28a745',
                            color: 'white',
                            textDecoration: 'none',
                            borderRadius: '4px'
                        }}
                    >
                        View Bookings
                    </a>
                </div>
            </div>
        </div>
    )
}
