import { StyleSheet } from "@react-pdf/renderer";

export const styles = StyleSheet.create({
  page: {
    paddingTop: 32,
    paddingBottom: 40,
    paddingHorizontal: 32,
    fontSize: 11,
    fontFamily: "Helvetica",
    color: "#111827",
    backgroundColor: "#ffffff",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#1e40af",
  },

  subtitle: {
    fontSize: 14,
    marginBottom: 20,
    color: "#6b7280",
  },

  section: {
    marginBottom: 14,
  },

  heading: {
    fontSize: 15,
    fontWeight: "bold",
    marginBottom: 6,
    color: "#111827",
  },

  text: {
    fontSize: 11,
    lineHeight: 1.6,
    marginBottom: 6,
  },

  table: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#d1d5db",
    marginTop: 10,
  },

  row: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#e5e7eb",
  },

  cellHeader: {
    flex: 1,
    padding: 6,
    fontSize: 11,
    fontWeight: "bold",
    backgroundColor: "#f3f4f6",
  },

  cell: {
    flex: 1,
    padding: 6,
    fontSize: 10,
  },

  footer: {
    position: "absolute",
    bottom: 20,
    left: 40,
    right: 40,
    textAlign: "center",
    fontSize: 9,
    color: "#6b7280",
  },

  paragraph: {
    fontSize: 11,
    lineHeight: 1.6,
    marginBottom: 6,
    color: "#374151",
  },

  card: {
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 6,
    padding: 8,
    marginBottom: 6,
    backgroundColor: "#f9fafb",
  },

  label: {
    fontSize: 10,
    color: "#6b7280",
    marginBottom: 4,
  },

  value: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#111827",
  },
});