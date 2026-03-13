"use client";
import { motion } from "framer-motion";
import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <section className={styles.contactSection} id="contact">
      <div className={styles.container}>
        <div className={styles.grid}>
          
          {/* Vänster: Info */}
          <div className={styles.infoSide}>
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className={styles.badge}
            >
              GET IN TOUCH
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className={styles.title}
            >
              Låt oss skapa <br />
              <span className={styles.gradientText}>nästa kapitel.</span>
            </motion.h2>
            <p className={styles.desc}>
              Har du ett projekt i åtanke? Vi är alltid öppna för nya samarbeten och utmaningar.
            </p>
            
            <div className={styles.contactDetails}>
              <div className={styles.detailItem}>
                <span>Email</span>
                <p>hello@zetterprod.com</p>
              </div>
              <div className={styles.detailItem}>
                <span>Location</span>
                <p>Malmö, SE</p>
              </div>
            </div>
          </div>

          {/* Höger: Formulär */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className={styles.formCard}
          >
            <form className={styles.form}>
              <div className={styles.inputGroup}>
                <label>Namn</label>
                <input type="text" placeholder="Ditt namn" />
              </div>
              <div className={styles.inputGroup}>
                <label>Email</label>
                <input type="email" placeholder="din@mail.se" />
              </div>
              <div className={styles.inputGroup}>
                <label>Meddelande</label>
                <textarea rows={5} placeholder="Berätta kort om ditt projekt..." />
              </div>
              <button type="submit" className={styles.submitBtn}>
                Skicka Meddelande
              </button>
            </form>
            <div className={styles.cardGlow} />
          </motion.div>

        </div>
      </div>
    </section>
  );
}