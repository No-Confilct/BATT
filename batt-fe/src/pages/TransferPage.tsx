import TransferTicketList from "../components/transfer/TransferTicketList";
import styles from "../styles/TransferPage.module.css";

const TransferPage = () => {
  return (
    <div className={styles.container}>
      <TransferTicketList />
    </div>
  );
};

export default TransferPage;
