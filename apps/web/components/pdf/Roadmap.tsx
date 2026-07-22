import { View, Text } from "@react-pdf/renderer";
import { styles } from "./styles";

interface Props {
  report: any;
}

export default function Roadmap({ report }: Props) {
  return (
    <View style={styles.section}>
      <Text style={styles.heading}>
        Engineering Roadmap
      </Text>

      {report.recommendations?.map((item: any, index: number) => (
        <View key={index} style={{ marginBottom: 14 }}>
          <Text style={styles.text}>
            STEP {String(index + 1).padStart(2, "0")}
          </Text>

          <Text style={styles.text}>
            {item.title}
          </Text>

          <Text style={styles.text}>
            Expected Outcome:
          </Text>

          <Text style={styles.text}>
            {item.expectedOutcome}
          </Text>

          <Text style={styles.text}>
            Effort: {item.engineeringEffort}
          </Text>
        </View>
      ))}
    </View>
  );
}