import { View, Text } from "@react-pdf/renderer";
import { styles } from "./styles";

interface Props {
  report: any;
}

export default function StrengthsWeaknesses({ report }: Props) {
  return (
    <View style={styles.section}>
      <Text style={styles.heading}>Strengths</Text>

      {report.strengths?.map((item: string, index: number) => (
        <Text key={index} style={styles.text}>
          • {item}
        </Text>
      ))}

      <Text style={[styles.heading, { marginTop: 20 }]}>
        Weaknesses
      </Text>

      {report.weaknesses?.map((item: string, index: number) => (
        <Text key={index} style={styles.text}>
          • {item}
        </Text>
      ))}
    </View>
  );
}