import { Button, StyleSheet, Text, View } from "react-native";

export default function Profile() {
  return (
    <View style={styles.container}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>Jaafar</Text>
        <Text style={styles.studentText}>SADT Student of SAIT</Text>
      </View>

      <View style={styles.stats}>
        <StatItem label="Posts" value="100" />
        <StatItem label="Followers" value="250" />
        <StatItem label="Following" value="180" />
      </View>
      <View style={styles.buttonContainer}>
        <Button title="Follow" onPress={() => {}} />
      </View>
    </View>
  );
}

function StatItem({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.statItem}>
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 40,
    marginBottom: 10,
    flex: 1,
  },
  avatar: {
    marginBottom: 24,
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#ccc",
    justifyContent: "center",
    alignItems: "center",
  },
  studentText: {
    fontSize: 12,
    color: "#666",
    position: "absolute",
    bottom: -40,
    textAlign: "center",
  },
  avatarText: {
    fontSize: 18,
    fontWeight: "bold",
  },
  buttonContainer: {
    position: "absolute",
    marginTop: 120,
    right: 160,
    textAlign: "center",
  },
  stats: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 24,
  },
  statItem: {
    alignItems: "center",
  },
  value: {
    fontSize: 16,
    fontWeight: "bold",
  },
  label: {
    fontSize: 14,
    color: "#666",
  },
});
