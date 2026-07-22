import { View, Text } from "@react-pdf/renderer";
import { styles } from "./styles";

interface Props {
  report: any;
}

export default function RiskAnalysis({ report }: Props) {
  return (
    <View style={styles.section}>
      <Text style={styles.heading}>
        Risk Analysis
      </Text>

      <Text style={styles.text}>
        Risk Level: {report.riskAnalysis?.level}
      </Text>

      <Text style={styles.text}>
        Risk Score: {report.riskAnalysis?.score ?? "N/A"}
      </Text>

      {report.riskAnalysis?.issues?.map(
        (item: string, index: number) => (
          <Text key={index} style={styles.text}>
            • {item}
          </Text>
        )
      )}
    </View>
  );
}