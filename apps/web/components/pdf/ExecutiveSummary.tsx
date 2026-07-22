import { View, Text } from "@react-pdf/renderer";
import { styles } from "./styles";

interface Props {
  report: any;
}

export default function ExecutiveSummary({ report }: Props) {
  return (
    <View style={styles.section}>
      <Text style={styles.heading}>Executive Summary</Text>

      <Text style={styles.paragraph}>
        {report.summary}
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>
          Overall Engineering Score
        </Text>

        <Text style={styles.value}>
          {report.score}/100
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>
          Repository Health
        </Text>

        <Text style={styles.value}>
          {report.health}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>
          Repository Maturity
        </Text>

        <Text style={styles.value}>
          {report.repositoryMaturity?.level ?? "Unknown"}
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>
          Risk Level
        </Text>

        <Text style={styles.value}>
          {report.riskAnalysis?.level ?? "Unknown"}
        </Text>
      </View>
    </View>
  );
}