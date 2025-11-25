const Footer = () => {
  return (
    <footer style={styles.footer}>
      © 2025 Gestión CRUD Productos y Categorías
    </footer>
  );
};

const styles = {
  footer: {
    marginTop: "50px",
    padding: "20px",
    textAlign: "center",
    fontSize: "14px",
    color: "#aaa",
    borderTop: "1px solid #ddd",
  },
};

export default Footer;
