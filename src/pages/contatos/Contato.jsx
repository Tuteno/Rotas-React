import styles from './Contato.module.css';

const Contato = () => {
    return (
        <div className={styles.page}>
            <h1>Contato</h1>
            <p><strong>Entre em Contato Conosco!</strong></p>
            <p><strong>Email:</strong> contato@exemplo.com</p>
            <p><strong>Telefone:</strong> (11) 1234-5678</p>
            <p><strong>Endereço:</strong> Rua Exemplo, 123 - São Paulo/SP</p>
        </div>
    );
};

export default Contato;