function HomePage() {
    return (
        <section style={styles.heroSection}>
            <div style={styles.overlay}>
                <h1 style={styles.heading}>
                    Book Your Dream Motorcycle
                </h1>

                <p style={styles.subText}>
                    Explore premium bikes, schedule test rides,
                    and reserve your favorite motorcycle instantly.
                </p>

                <button style={styles.button}>
                    Explore Bikes
                </button>
            </div>
        </section>
    )
}

const styles = {
    heroSection: {
        height: '90vh',
        backgroundImage:
            "url('https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=1400&auto=format&fit=crop')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        fontFamily: 'Arial'
    },

    overlay: {
        backgroundColor: 'rgba(0,0,0,0.6)',
        padding: '20px',
        borderRadius: '16px',
        textAlign: 'center',
        color: 'white',
        width: '80%',
        maxWidth: '700px'
    },

    heading: {
        fontSize: '52px',
        marginBottom: '20px'
    },

    subText: {
        fontSize: '18px',
        lineHeight: '1.6',
        marginBottom: '30px',
        color: '#d1d5db'
    },

    button: {
        padding: '14px 28px',
        fontSize: '16px',
        border: 'none',
        borderRadius: '8px',
        backgroundColor: '#f97316',
        color: 'white',
        cursor: 'pointer',
        fontWeight: 'bold'
    }
}

export default HomePage
