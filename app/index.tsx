import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.maincontainer}>
      <Text style={styles.title}>welcome to brazil</Text>

      <Text style={[styles.txtwel, { fontSize: 20 }]}>
        welcome to sau
      </Text>

      <Text style={[styles.txtwel, { fontSize: 10 }]}>
        welcome to dti
      </Text>

      {/* ปุ่ม Sign in / Sign up */}
      <View style={styles.buttonRow}>
        <Link href="/signin" style={styles.boxButton}>
          Sign In
        </Link>

        <Link href="/signup" style={styles.boxButton}>
          Sign Up
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  maincontainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 15,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "blue",
  },
  txtwel: {
    color: "red",
    textDecorationLine: "underline",
  },
  buttonRow: {
    flexDirection: "row",
    gap: 15, // ระยะห่างระหว่างปุ่ม
    marginTop: 20,
  },
  boxButton: {
    borderWidth: 1,
    borderColor: "blue",
    paddingHorizontal: 25,
    paddingVertical: 15,
    borderRadius: 10,
    color: "blue",
    fontWeight: "bold",
    textAlign: "center",
    minWidth: 100,
  },
});
