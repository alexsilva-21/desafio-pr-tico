import styles from './Home.module.css';

const Home = () => {
    return(
        <div className={styles.page}>
        <h1>Bem vindo à Home</h1>
        <p> Este é o ponto de partida da nossa aplicação com React Router.</p>
        </div>
    );
};

export default Home;

