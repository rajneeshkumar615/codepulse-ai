import { View, Text } from "@react-pdf/renderer";
import { styles } from "./styles";

interface Props {
  report: any;
}

export default function Recommendations({ report }: Props) {
    console.log(report.recommendations);
  return (
    <View style={styles.section}>
      <Text style={styles.heading}>AI Recommendations</Text>

      {(report.recommendations ?? []).map(
        (item: any, index: number) => (
          <View key={index} style={{ marginBottom: 10 }}>
            <Text style={styles.text}>
              {index + 1}. {item.title ?? "Untitled"}
            </Text>

            <Text style={styles.text}>
              Priority: {item.priority ?? "-"}
            </Text>

            <Text style={styles.text}>
              Impact: {item.impact ?? "-"}
            </Text>

            <Text style={styles.text}>
              Reason: {item.reason ?? "-"}
            </Text>
          </View>
        )
      )}
    </View>
  );
}