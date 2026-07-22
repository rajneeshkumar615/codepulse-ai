import { View, Text } from "@react-pdf/renderer";
import { styles } from "./styles";

interface Props {
  report: any;
}

export default function MetricsTable({ report }: Props) {
  const metrics = [
    ["Architecture", report.metrics.architecture],
    ["Security", report.metrics.security],
    ["Performance", report.metrics.performance],
    ["Maintainability", report.metrics.maintainability],
    ["Testing", report.metrics.testing],
    ["Documentation", report.metrics.documentation],
  ];

  return (
    <View style={styles.section}>
      <Text style={styles.heading}>
        Engineering Metrics
      </Text>

      <View style={styles.table}>
        <View style={styles.row}>
          <Text style={styles.cellHeader}>
            Metric
          </Text>

          <Text style={styles.cellHeader}>
            Score
          </Text>
        </View>

        {metrics.map(([name, score]) => (
          <View
            key={name}
            style={styles.row}
          >
            <Text style={styles.cell}>
              {name}
            </Text>

            <Text style={styles.cell}>
              {score}/100
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}