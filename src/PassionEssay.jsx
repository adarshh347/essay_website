import React from "react";
import { Heart } from "lucide-react";

export default function PassionEssay() {
  const styles = {
    page: {
      backgroundColor: "#f8f9fa",
      minHeight: "100vh",
      padding: "4rem 1rem",
      fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
      color: "#1f2937",
    },
    container: {
      backgroundColor: "#ffffff",
      maxWidth: "760px",
      margin: "0 auto",
      padding: "3rem 3rem",
      borderRadius: "12px",
      boxShadow: "0 2px 12px rgba(0, 0, 0, 0.05)",
      lineHeight: 1.7,
    },
    title: {
      fontSize: "2.8rem",
      fontWeight: 700,
      marginBottom: "0.75rem",
      textAlign: "center",
      color: "#111827",
    },
    subtitle: {
      textAlign: "center",
      color: "#6b7280",
      fontSize: "1.1rem",
      marginBottom: "3rem",
    },
    sectionTitle: {
      fontSize: "1.5rem",
      fontWeight: 600,
      color: "#111827",
      marginTop: "2.5rem",
      marginBottom: "0.75rem",
    },
    paragraph: {
      fontSize: "1.05rem",
      color: "#374151",
      marginBottom: "1rem",
    },
    quote: {
      fontStyle: "italic",
      color: "#4b5563",
      borderLeft: "4px solid #e5e7eb",
      paddingLeft: "1rem",
      margin: "2rem 0",
    },
    footer: {
      textAlign: "center",
      color: "#6b7280",
      fontSize: "0.95rem",
      marginTop: "3rem",
      borderTop: "1px solid #e5e7eb",
      paddingTop: "1.5rem",
    },
  };

  return (
    <div style={styles.page}>
      <article style={styles.container}>
        <h1 style={styles.title}>Finding Your Passion</h1>
        <p style={styles.subtitle}>
          A calm reflection on meaning, curiosity, and purpose.
        </p>

        <p style={styles.paragraph}>
          Passion is not a sudden lightning strike of clarity—it’s a quiet,
          ongoing conversation between your curiosity and your courage. For
          some, it appears early; for others, it’s something you cultivate
          through small acts of exploration and patience.
        </p>

        <h2 style={styles.sectionTitle}>1. Curiosity as the Starting Point</h2>
        <p style={styles.paragraph}>
          Everything begins with curiosity. Before passion becomes strong or
          defined, it’s simply an interest—a question that keeps returning. When
          you follow these questions, even in small ways, you begin forming the
          threads of purpose. Don’t overthink the destination; stay with what
          feels naturally engaging.
        </p>

        <h2 style={styles.sectionTitle}>2. Embracing the Slow Process</h2>
        <p style={styles.paragraph}>
          Many people search for a passion as if it’s a hidden treasure waiting
          to be found. In truth, passion grows slowly, shaped by consistency and
          experience. The moments that feel uncertain are often where growth is
          quietly happening.
        </p>

        <h2 style={styles.sectionTitle}>3. Reconnecting With Early Joys</h2>
        <p style={styles.paragraph}>
          Think back to the activities that absorbed you as a child—those
          timeless moments of joy and immersion. Childhood fascinations are
          often raw expressions of curiosity before practicality and pressure
          entered the picture. Revisiting them may reignite what feels most
          natural to you.
        </p>

        <h2 style={styles.sectionTitle}>4. Passion Through Action</h2>
        <p style={styles.paragraph}>
          Waiting for inspiration rarely works. Action creates clarity. Try,
          observe, reflect, adjust. Through doing, you learn what excites you
          and what doesn’t. Passion rewards movement, not just thought.
        </p>

        <h2 style={styles.sectionTitle}>5. The Beauty of Ongoing Discovery</h2>
        <p style={styles.paragraph}>
          Passion is not a final state; it’s a rhythm of becoming. As you
          evolve, so do your interests. The ability to stay open—to begin again
          with curiosity—is what keeps life meaningful and dynamic.
        </p>

        <div style={styles.quote}>
          “Passion isn’t something you find—it’s something you grow into.”
        </div>

        <p style={styles.paragraph}>
          Be gentle with yourself. Some seasons are meant for exploration, some
          for quiet reflection. Each teaches you something about where your joy
          resides. Keep paying attention.
        </p>

        <div style={styles.footer}>
          <Heart size={20} color="#ef4444" />
          <p style={{ marginTop: "0.5rem" }}>
            “The only way to do great work is to love what you do.” — Steve Jobs
          </p>
        </div>
      </article>
    </div>
  );
}
