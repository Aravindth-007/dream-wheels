function Navbar() {
    return (
        <nav style={styles.navbar}>
            <h1 style={styles.logo}>Dream Wheels</h1>

            <button style={styles.button}>
                Login
            </button>
        </nav>
    )
}

const styles = {
    navbar: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px 40px',
        backgroundColor: '#111827',
        color: 'white',
        boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
        fontFamily: 'Arial'
    },

    logo: {
        margin: 0,
        fontSize: '28px',
        fontWeight: 'bold',
        color: '#f97316'
    },

    navText: {
        fontSize: '16px',
        color: '#d1d5db'
    },

    button: {
        padding: '10px 18px',
        border: 'none',
        borderRadius: '8px',
        backgroundColor: '#f97316',
        color: 'white',
        fontSize: '15px',
        fontWeight: 'bold',
        cursor: 'pointer'
    }
}

export default Navbar
