const brands = ['TVS', 'Bajaj', 'Hero', 'Yamaha', 'KTM', 'Honda', 'Kawaski', 'Royal Enfield']

function renderBrandName(brands) {
    return brands.map(name => (
        <li key={name} style={styles.brandItem}>
            {name}
        </li>
    ))
}

function BrandSideModal() {
    return (
        <aside style={styles.sidebar}>
            <h2 style={styles.heading}>
                Bike Brands
            </h2>

            <ul style={styles.list}>
                {renderBrandName(brands)}
            </ul>
        </aside>
    )
}

const styles = {
    sidebar: {
        width: '260px',
        height: '100vh',
        backgroundColor: '#111827',
        color: 'white',
        padding: '25px',
        boxShadow: '2px 0 10px rgba(0,0,0,0.2)',
        fontFamily: 'Arial'
    },

    heading: {
        fontSize: '28px',
        marginBottom: '25px',
        color: '#f97316',
        borderBottom: '2px solid #f97316',
        paddingBottom: '10px'
    },

    list: {
        listStyle: 'none',
        padding: 0,
        margin: 0
    },

    brandItem: {
        padding: '14px 18px',
        marginBottom: '12px',
        backgroundColor: '#1f2937',
        borderRadius: '10px',
        cursor: 'pointer',
        transition: '0.3s',
        fontSize: '17px'
    }
}

export default BrandSideModal
